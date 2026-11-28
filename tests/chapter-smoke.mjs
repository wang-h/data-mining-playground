import { chromium } from "playwright";
import {createServer} from "node:http";
import {readFile,mkdir,stat} from "node:fs/promises";
import {resolve,extname} from "node:path";
import assert from "node:assert/strict";
async function selectValue(page,label,value){
  const combo=page.getByRole("combobox",{name:label,exact:true});
  await combo.click();
  const box=page.getByRole("listbox",{name:label,exact:true});
  await box.waitFor({state:"visible"});
  const option=box.locator('[data-value="'+value+'"]');
  await option.click();
  await box.waitFor({state:"detached"});
}
async function jump(page,n){await selectValue(page,"跳转页码",String(n));await page.waitForFunction(n=>location.hash==="#p"+n&&!!document.querySelector(".course-source[data-source-page=\""+n+"\"]"),n)}

const root=process.cwd();
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://localhost").pathname;
    const file=resolve(root,"."+ (path.endsWith("/")?path+"index.html":path));
    if(!file.startsWith(root+"/")){res.writeHead(403).end();return}
    const ext=extname(file);const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml"};
    res.writeHead(200,{"Content-Type":types[ext]||"application/octet-stream"});res.end(await readFile(file))
  }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(4179,"127.0.0.1",r));
await mkdir("test-results",{recursive:true});
const browser=await chromium.launch({headless:true});
const failures=[];let checks=0;
try{
// Real chapter HTML entries and shared shell navigation.
// Chapter routing and source-aligned interactive scenes.
const chapterRanges=[{"slug":"intro","title":"导论","start":1,"end":3},{"slug":"knn","title":"最近邻分类器","start":4,"end":19},{"slug":"ann","title":"人工神经网络","start":20,"end":50},{"slug":"svm","title":"支持向量机","start":51,"end":75},{"slug":"bayes","title":"贝叶斯分类器","start":76,"end":101},{"slug":"ensemble","title":"集成学习","start":102,"end":125},{"slug":"evaluation","title":"类不平衡与评估","start":126,"end":150},{"slug":"summary","title":"全章总结","start":151,"end":152}];
const chapterPage=await browser.newPage({viewport:{width:1440,height:900}});
try{
  for(const c of chapterRanges){
    const response=await chapterPage.goto("http://127.0.0.1:4179/dist/chapters/"+c.slug+"/");
    assert(response?.ok(),"chapter entry unavailable "+c.slug);
    await chapterPage.waitForFunction(n=>document.querySelector("#experiment")?.dataset.renderedPage===String(n),c.start);
    assert(chapterPage.url().endsWith("#p"+c.start),"default slide is wrong "+c.slug);
    assert(await chapterPage.locator(".chapter-link.active").count()===1,"active chapter missing");
  }
  await chapterPage.goto("http://127.0.0.1:4179/dist/#p30");
  await chapterPage.waitForFunction(()=>document.querySelector("#experiment")?.dataset.renderedPage==="30");
  await chapterPage.evaluate(()=>{window.__chapterSession="preserved"});
  await jump(chapterPage,51);
  assert(chapterPage.url().includes("/chapters/svm/#p51"),"chapter URL not updated");
  assert(await chapterPage.evaluate(()=>window.__chapterSession)==="preserved","cross-chapter navigation reloaded the shell");
  await chapterPage.reload();await chapterPage.waitForFunction(()=>document.querySelector("#experiment")?.dataset.renderedPage==="51");
  await jump(chapterPage,152);assert(chapterPage.url().includes("/chapters/summary/#p152"),"final page missing");

  // Actual content checks beyond route availability.
  await jump(chapterPage,33);await chapterPage.getByRole("button",{name:"尝试分类",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("/4"),"XOR evaluation missing");
  await jump(chapterPage,35);
  assert(await chapterPage.locator(".ann-graphic [data-semantic-motion]").count()===0,"initial graph animates without an operation");
  await chapterPage.getByRole("button",{name:"下一步 →",exact:true}).click();
  assert(await chapterPage.locator('[data-semantic-motion="feature-mapping"]').count()===1,"selected sample mapping should have exactly one moving token");
  await chapterPage.getByRole("button",{name:"(0,0)",exact:true}).click();
  assert(await chapterPage.locator(".ann-graphic [data-semantic-motion]").count()===0,"selection replayed old motion");
  await chapterPage.getByRole("button",{name:"下一步 →",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("4/4"),"XOR hidden map not separable");
  await jump(chapterPage,44);await chapterPage.getByRole("button",{name:"下一步 →",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("0.25"),"sigmoid derivative wrong");

  await jump(chapterPage,30);await chapterPage.getByRole("button",{name:"4 · 验证新内积",exact:true}).click();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("0.5"),"weight update dot-product identity not rendered");
  await jump(chapterPage,31);await chapterPage.getByRole("button",{name:"第6轮结束",exact:true}).click();assert(await chapterPage.locator(".ann-three-tables table").count()===3,"original three training tables missing");assert((await chapterPage.locator(".ann-three-tables").innerText()).includes("-0.6"),"sixth epoch weight missing");
  await jump(chapterPage,31);await chapterPage.getByRole("button",{name:"从头训练",exact:true}).click();await chapterPage.getByRole("button",{name:"下一样本",exact:true}).click();
  assert(await chapterPage.getByRole("slider",{name:"已处理样本",exact:true}).inputValue()==="1","sample-by-sample training skipped an example");
  await chapterPage.getByRole("button",{name:"▶ 连续训练",exact:true}).click();
  await chapterPage.waitForFunction(()=>Number(document.querySelector('input[aria-label="已处理样本"]').value)>=2);
  await chapterPage.getByRole("button",{name:"Ⅱ 暂停训练",exact:true}).click();
  const stoppedAt=await chapterPage.getByRole("slider",{name:"已处理样本",exact:true}).inputValue();
  await chapterPage.waitForTimeout(750);assert(await chapterPage.getByRole("slider",{name:"已处理样本",exact:true}).inputValue()===stoppedAt,"continuous training did not pause");
  await jump(chapterPage,34);
  await chapterPage.getByRole("button",{name:"下一步 →",exact:true}).click();
  assert(await chapterPage.locator('[data-semantic-motion="input-to-hidden"]').count()===5,"forward motion does not follow the selected neuron");
  await chapterPage.getByRole("slider",{name:"输入 x₁",exact:true}).press("ArrowLeft");
  assert(await chapterPage.locator("[data-semantic-motion]").count()===0,"parameter adjustment replayed prior signal motion");
  await chapterPage.getByRole("button",{name:"4 · 输出层",exact:true}).click();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("ŷ"),"MLP forward result missing");
  await jump(chapterPage,36);const pixelBefore=await chapterPage.locator(".ann-graphic").innerText();await chapterPage.getByRole("button",{name:"检查下一个像素",exact:true}).click();assert(await chapterPage.locator(".ann-graphic").innerText()!==pixelBefore,"local neighborhood did not change");assert(await chapterPage.locator(".ann-steps .ext-stepper").count()===0,"feature illustration has a redundant animation sequence");
  await jump(chapterPage,37);assert(await chapterPage.locator(".ann-act-card").count()===5,"original activation gallery missing");
  await jump(chapterPage,40);await chapterPage.getByRole("button",{name:"走一步",exact:true}).click();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("∂E/∂b"),"bias gradient missing");
  await jump(chapterPage,42);await chapterPage.getByRole("button",{name:"5 · 三项相乘",exact:true}).click();assert(!(await chapterPage.locator(".ann-feedback").innerText()).includes("待相乘"),"chain product not revealed");
  await jump(chapterPage,45);await chapterPage.getByRole("button",{name:"5 · 数值校验",exact:true}).click();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("绝对差"),"numerical gradient check missing");
  await chapterPage.getByRole("button",{name:"执行一次更新",exact:true}).click();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("更新后 Loss"),"training update missing");
  await jump(chapterPage,47);await chapterPage.getByRole("button",{name:"缺失值",exact:true}).click();await chapterPage.getByRole("checkbox",{name:"删除第二个属性",exact:true}).check();assert((await chapterPage.locator(".ann-feedback").innerText()).includes("不能直接处理"),"missing input scenario missing");
  await jump(chapterPage,48);assert(await chapterPage.locator(".ann-steps .ext-stepper").count()===0,"deep network merely plays layer illumination");
  await jump(chapterPage,50);
  assert(await chapterPage.locator(".ann-steps .ext-stepper").count()===0,"independent concepts forced into a sequential animation");
  const transferBefore=await chapterPage.locator(".ann-values .ann-value").first().innerText();
  await chapterPage.getByRole("button",{name:"微调一步",exact:true}).click();
  assert(await chapterPage.locator(".ann-values .ann-value").first().innerText()!==transferBefore,"fine-tuning loss did not change");
  await chapterPage.getByRole("checkbox",{name:"训练模式",exact:true}).uncheck();
  assert((await chapterPage.locator(".ann-feedback").innerText()).includes("10/10"),"inference dropout should preserve every unit");

  await jump(chapterPage,56);assert(await chapterPage.locator(".ann-graphic table").count()===1,"boundary comparison missing");
  await jump(chapterPage,59);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("最小函数间隔为1"),"distance normalization explanation missing");
  await jump(chapterPage,70);assert((await chapterPage.locator(".ann-graphic").innerText()).includes("显式内积"),"kernel identity missing");
  await jump(chapterPage,73);await chapterPage.getByRole("button",{name:"反内积（反例）",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("-4"),"non-PSD kernel counterexample missing");
  await jump(chapterPage,92);assert(await chapterPage.locator("math").count()>=3,"three probability estimators missing");
  await jump(chapterPage,100);await chapterPage.getByRole("button",{name:"CP",exact:true}).click();assert((await chapterPage.locator(".ann-graphic").innerText()).includes("0.4"),"original CPT row missing");
  await jump(chapterPage,109);assert(await chapterPage.locator("[data-semantic-motion]").count()===0,"bootstrap initially animates");
  await chapterPage.getByRole("button",{name:"抽下一次",exact:true}).click();
  assert(await chapterPage.locator('[data-semantic-motion="bootstrap-draw"]').count()===1,"bootstrap does not move exactly the newly drawn item");
  await jump(chapterPage,110);await chapterPage.getByRole("button",{name:"训练下一袋",exact:true}).click();assert((await chapterPage.locator(".ann-graphic").innerText()).includes("袋内错分"),"bagging did not train a stump");
  await jump(chapterPage,117);assert(await chapterPage.locator(".ann-graphic table tbody tr").count()===12,"full original vote matrix missing");
  await jump(chapterPage,119);await chapterPage.getByRole("button",{name:"Round 3",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("第4号出现"),"original difficult sample frequencies missing");
  await jump(chapterPage,125);assert((await chapterPage.locator(".ann-graphic").innerText()).includes("5.1599"),"original weighted votes incorrect");
  await jump(chapterPage,135);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("3.85%"),"prevalence example wrong");
  await jump(chapterPage,142);assert((await chapterPage.locator(".ann-graphic").innerText()).includes("1168"),"original threshold counts lost");
  await jump(chapterPage,146);assert(await chapterPage.locator(".chapter-table-block table tbody tr").count()===6,"complete ROC count table missing");
  await jump(chapterPage,151);assert(await chapterPage.locator(".ann-graphic table tbody tr").count()===6,"six classifier engineering comparison rows missing");
  await jump(chapterPage,57);await chapterPage.getByRole("button",{name:"寻找最大间隔",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("单侧最小间隔"),"margin not computed");
  await jump(chapterPage,88);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("No"),"loan prediction missing");
  await jump(chapterPage,91);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("未定义"),"zero probability failure not represented");
  await jump(chapterPage,109);await chapterPage.getByRole("button",{name:"抽下一次",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("已抽取"),"bootstrap step missing");
  await jump(chapterPage,117);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("10/10"),"original bagging ensemble mismatch");
  await jump(chapterPage,124);await chapterPage.getByRole("button",{name:"训练下一轮",exact:true}).click();assert(await chapterPage.locator(".ext-table").count()>0,"boosting table missing");
  await jump(chapterPage,134);assert((await chapterPage.locator(".ext-graphic").innerText()).includes("18.18%"),"F1 example incorrect");
  await jump(chapterPage,146);await chapterPage.getByRole("button",{name:"全正",exact:true}).click();assert((await chapterPage.locator(".ext-feedback").innerText()).includes("100%"),"ROC endpoint wrong");
  await jump(chapterPage,149);assert((await chapterPage.locator(".ext-feedback").innerText()).includes("4900")&&(await chapterPage.locator(".ext-feedback").innerText()).includes("6850"),"original cost example mismatch");
  await jump(chapterPage,44);await chapterPage.getByRole("button",{name:"< > Python 代码 ↗",exact:true}).click();await chapterPage.getByRole("textbox",{name:"Python 代码编辑器"}).waitFor();assert((await chapterPage.getByRole("textbox",{name:"Python 代码编辑器"}).inputValue()).includes("exp"),"extended editor unavailable");
  console.log("Eight chapter entries, all extended scenes and representative calculations: passed");
  await chapterPage.goto("http://127.0.0.1:4179/chapters/bayes/#p88");
  await chapterPage.waitForFunction(()=>document.querySelector("#experiment")?.dataset.renderedPage==="88");
  assert(await chapterPage.locator(".extended-lesson[data-status=interactive]").count()===1,"direct branch publication missing full course");
}catch(e){failures.push("chapter routing: "+e.message)}finally{await chapterPage.close()}

}finally{await browser.close();server.close()}
console.log("Chapter interaction smoke test finished");
for(const failure of failures)console.error(failure);
if(failures.length)process.exitCode=1;
