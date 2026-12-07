import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile, mkdir} from "node:fs/promises";
import {extname, resolve, sep} from "node:path";
import {chromium} from "playwright";
import {recommendationChapters, recommendationPages} from "../web/src/lecture-6/plan.js";

const root = resolve(".");
const remote = process.env.COURSEWARE_URL;
const types = {".html":"text/html", ".js":"text/javascript", ".css":"text/css", ".svg":"image/svg+xml"};
const screenshots = process.env.COURSEWARE_SCREENSHOTS;
const server = remote ? null : createServer(async (request, response) => {
  const {pathname} = new URL(request.url, "http://localhost");
  const path = resolve(root, "." + pathname + (pathname.endsWith("/") ? "index.html" : ""));
  if (!path.startsWith(root + sep)) return response.writeHead(403).end();
  try {
    const data = await readFile(path);
    response.writeHead(200, {"Content-Type": types[extname(path)] || "application/octet-stream"}).end(data);
  } catch {
    response.writeHead(404).end();
  }
});

function chapter(page) {
  return recommendationChapters.find(c => page >= c.start && page <= c.end).slug;
}

async function screenshot(page, name) {
  if (screenshots) await page.screenshot({path: resolve(screenshots, name + ".png")});
}

async function editSample(page, runPython) {
  await page.getByRole("button", {name: /Python 代码/}).first().click();
  const editor = page.getByRole("textbox", {name:"Python 代码编辑器"});
  const original = await editor.inputValue();
  assert(original.length > 40, "No usable Python example");
  const edited = original + "\nprint('lecture6-editor-ok')\n";
  await editor.fill(edited);
  await editor.press("ArrowLeft");
  assert.match(await page.locator(".editor-paint").textContent(), /lecture6-editor-ok/);
  assert.equal(await editor.inputValue(), edited);
  if (runPython) {
    await page.getByRole("button", {name:/运行 Python|运行代码|^运行$/}).click();
    await page.waitForFunction(() => document.querySelector(".code-output-text")?.textContent.includes("lecture6-editor-ok"), null, {timeout:65000});
  }
  await page.getByRole("button", {name:"恢复原始代码"}).click();
  assert.equal(await editor.inputValue(), original);
}

async function openPage(page, base, n) {
  await page.goto(new URL(`lecture-6/chapters/${chapter(n)}/#p${n}`, base).href);
  await ready(page, n);
}

function ready(page, n) {
  return page.locator(`.lecture-six[data-source-page="${n}"] .ann-graphic`).waitFor();
}

async function exhaustive(page, base) {
  let count = 0;
  for (const ch of recommendationChapters) {
    await page.goto(new URL(`lecture-6/chapters/${ch.slug}/`, base).href);
    for (let n = ch.start; n <= ch.end; n++) {
      if (n > ch.start) await page.keyboard.press("ArrowRight");
      await ready(page, n);
      const scene = page.locator(".lecture-six .ann-graphic");
      assert((await scene.textContent()).trim().length > 0 || await scene.locator("svg").count(), `Empty scene at page ${n}`);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const geometry = await page.evaluate(() => {
        const root = document.documentElement;
        const stage = document.querySelector(".slidewrap").getBoundingClientRect();
        const slide = document.querySelector(".slide").getBoundingClientRect();
        return {
          horizontal: root.scrollWidth <= innerWidth + 2,
          fits: slide.left >= stage.left - 2 && slide.right <= stage.right + 2 &&
                slide.top >= stage.top - 2 && slide.bottom <= stage.bottom + 3,
        };
      });
      assert(geometry.horizontal, `Document overflow at page ${n}`);
      if (page.viewportSize().width > 800) assert(geometry.fits, `Slide overflow at page ${n}`);
      if ([3, 8, 10, 11, 18, 23, 25, 29, 33, 36, 39, 46, 48].includes(n)) {
        const edition = remote ? "live" : base.includes("/dist/") ? "react" : "static";
        await screenshot(page, `${edition}-${page.viewportSize().width}-${n}`);
      }
      count++;
    }
  }
  return count;
}

async function interactions(page, base, runPython) {
  await openPage(page, base, 9);
  await page.getByRole("button", {name:/计算 UserCF/}).click();
  assert.match(await page.locator(".lecture-six").innerText(), /4\.50/);

  await openPage(page, base, 10);
  await page.getByRole("button", {name:/扣除个人均分/}).click();
  assert.match(await page.locator(".lecture-six").innerText(), /0\.749/);

  await openPage(page, base, 11);
  await page.getByRole("button", {name:/计算 ItemCF/}).click();
  assert.match(await page.locator(".lecture-six").innerText(), /4\.43/);

  await openPage(page, base, 32);
  const positiveScore = page.getByRole("slider", {name:/正样本 B/});
  assert.match(await page.locator(".lecture-six").innerText(), /0\.750/);
  await positiveScore.fill("0.8");
  assert.match(await page.locator(".lecture-six").innerText(), /0\.875/);

  await openPage(page, base, 36);
  const project = page.locator('.lesson-tools button[title="投影模式 (F)"]');
  await project.click();
  await page.waitForFunction(() => document.fullscreenElement === document.querySelector(".workspace"));
  const margin = page.getByRole("slider", {name:/分数差/});
  await margin.fill("2");
  assert.match(await page.locator(".lecture-six").innerText(), /0\.127/);
  await editSample(page, runPython);
  assert(await page.evaluate(() => document.fullscreenElement === document.querySelector(".workspace")));
  await page.keyboard.press("ArrowRight");
  await ready(page, 37);
  await page.keyboard.press("ArrowRight");
  await ready(page, 38);
  await page.keyboard.press("ArrowRight");
  await ready(page, 39);
  assert.match(page.url(), /\/rerank\/#p39$/);
  assert(await page.evaluate(() => document.fullscreenElement === document.querySelector(".workspace")));
  await page.locator(".lecture-six").getByRole("button", {name:/加入 MMR/}).click();
  assert.match(await page.locator(".lecture-six .ext-facts").innerText(), /1 → 4/);
  await page.evaluate(() => document.exitFullscreen());
}

async function main() {
  assert.equal(recommendationPages.length, 48);
  if (screenshots) await mkdir(screenshots, {recursive:true});
  if (server) await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  let browser;
  try {
    browser = await chromium.launch({headless:true});
    const local = server && `http://127.0.0.1:${server.address().port}/`;
    for (const base of remote ? [new URL(remote).href] : [local, local + "dist/"]) {
      for (const viewport of (remote ? [{width:1440,height:900}] :
        [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}])) {
        const page = await browser.newPage({viewport});
        const errors = [];
        page.on("pageerror", error => errors.push(error.message));
        try {
          const count = await exhaustive(page, base);
          if (viewport.width === 1440) await interactions(page, base, !!process.env.COURSEWARE_RUN_PYTHON);
          assert.deepEqual(errors, []);
          console.log(`${base} ${viewport.width}×${viewport.height}: ${count} pages passed`);
        } catch (error) {
          throw new Error(`Recommendation test failed at ${page.url()}`, {cause:error});
        } finally {
          await page.close();
        }
      }
    }
  } finally {
    await browser?.close();
    await new Promise(resolve => server ? server.close(resolve) : resolve());
  }
}

await main();
