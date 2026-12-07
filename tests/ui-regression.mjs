import { chromium } from "playwright";
import {createServer} from "node:http";
import {readFile,mkdir,stat} from "node:fs/promises";
import {resolve,extname} from "node:path";
import assert from "node:assert/strict";
import {clusterChapters,clusterPages} from "../web/src/lecture-4/plan.js";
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

async function checkSlideGeometry(page,width){
  const info=await page.evaluate(()=>{
    const st=document.querySelector(".slidewrap"),sl=document.querySelector(".slide"),lab=document.querySelector(".experiment"),body=document.querySelector(".lab-body:not([hidden])"),d=document.querySelector(".dock");
    const r=x=>{const t=x.getBoundingClientRect();return {x:t.x,y:t.y,width:t.width,height:t.height,right:t.right,bottom:t.bottom}};
    return {stage:r(st),slide:r(sl),lab:r(lab),body:r(body),dock:r(d),viewport:innerWidth,docWidth:document.documentElement.scrollWidth}
  });
  assert(info.stage.width>0&&info.stage.height>0,"empty stage");
  assert(info.slide.width>0&&info.slide.height>0,"empty slide");
  assert(info.docWidth<=info.viewport+2,"document horizontal overflow");
  if(width>800){
    assert(info.slide.x>=info.stage.x-2&&info.slide.right<=info.stage.right+2,"slide horizontal overflow");
    assert(info.slide.y>=info.stage.y-2&&info.slide.bottom<=info.stage.bottom+2,"slide vertical overflow");
    assert(info.body.y>=info.lab.y-2&&info.body.bottom<=info.lab.bottom+3,"experiment vertical overflow");
    assert(info.body.x>=info.lab.x-2&&info.body.right<=info.lab.right+3,"experiment horizontal overflow");
  }
}

const root=process.cwd();
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://localhost").pathname;
    const file=resolve(root,"."+ (path.endsWith("/")?path+"index.html":path));
    if(!file.startsWith(root+"/")){res.writeHead(403).end();return}
    const ext=extname(file);const types={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".svg":"image/svg+xml"};
    const bytes=await readFile(file);
    res.writeHead(200,{"Content-Type":types[ext]||"application/octet-stream"});res.end(bytes)
  }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(4179,"127.0.0.1",r));
const captureScreenshots=!process.env.CI;
if(captureScreenshots)await mkdir("test-results",{recursive:true});
const browser=await chromium.launch({headless:true});
const failures=[];let checks=0;
try{
for(const version of ["static","react"]){
  const url="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size});
    const errors=[];page.on("pageerror",e=>errors.push(e.message));
    await page.goto(url+"#p1");
    for(let n=1;n<=152;n++){
      try{
        await jump(page,n);
        await page.waitForFunction(n=>location.hash==="#p"+n&&document.querySelector(".lab-body:not([hidden])")?.children.length>0,n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
        await checkSlideGeometry(page,size.width);
        assert(await page.locator(".course-source.integrated-lesson:not([hidden])").getAttribute("data-source-page")===String(n),"integrated lecture missing");
        assert(await page.locator(".experiment > .lab-body").count()===1,"separate lesson bodies remain");
        if(n>=30){assert(await page.locator(".ann-studio[data-studio-page=\""+n+"\"]").count()===1,"ANN studio not rendered");assert(await page.locator(".ext-knowledge,.ext-original-text,.chapter-source-scroll").count()===0,"raw PPT column remains");assert(await page.locator(".ann-graphic").count()===1,"missing ANN visual narrative");}if(n>30){assert(await page.locator(".extended-lesson[data-status=interactive]").count()===1,"extended page is not interactive");assert(await page.locator(".ext-graphic").count()===1,"missing visual scene");assert(await page.locator(".ext-controls button,.ext-controls input").count()>0,"missing teaching controls");assert(await page.locator(".chapter-preview").count()===0,"placeholder still present");}
        if(captureScreenshots&&size.width===1440)await page.screenshot({path:"test-results/"+version+"-integrated-"+String(n).padStart(2,"0")+".png"});
        checks++;
      }catch(e){failures.push(version+" "+size.width+"x"+size.height+" slide "+n+": "+e.message)}
    }
    if(size.width===1440){
      try{
        const accent = "rgb(29, 87, 148)";
        assert.equal(await page.locator(".brandmark").evaluate(el=>getComputedStyle(el).backgroundColor),accent,"brand should use the blue interface accent");
        assert.equal(await page.locator(".slide .lead").evaluate(el=>getComputedStyle(el).color),accent,"slide text should use the blue interface accent");
        assert.equal(await page.locator(".toolbtn[aria-pressed=true]").first().evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(226, 239, 255)","pressed tools should use the light blue state");
        // Resize the left and bottom panels with real mouse gestures.
        const side=page.getByRole("separator",{name:"调整左侧目录宽度"});
        const sb=await side.boundingBox();assert(sb,"sidebar splitter missing");
        const w0=await page.locator(".sidebar").evaluate(e=>e.getBoundingClientRect().width);
        await page.mouse.move(sb.x+sb.width/2,sb.y+sb.height/2);await page.mouse.down();await page.mouse.move(sb.x+sb.width/2+75,sb.y+sb.height/2,{steps:8});await page.mouse.up();
        const w1=await page.locator(".sidebar").evaluate(e=>e.getBoundingClientRect().width);assert(w1>w0+40,"sidebar width did not increase");
        const dock=page.getByRole("separator",{name:"调整底部面板高度"});
        const db=await dock.boundingBox();assert(db,"dock splitter missing");
        const h0=await page.locator(".dockbody").evaluate(e=>e.getBoundingClientRect().height);
        await page.mouse.move(db.x+db.width/2,db.y+db.height/2);await page.mouse.down();await page.mouse.move(db.x+db.width/2,db.y+db.height/2-75,{steps:8});await page.mouse.up();
        const h1=await page.locator(".dockbody").evaluate(e=>e.getBoundingClientRect().height);assert(h1>h0+40,"dock height did not increase");
        await page.reload();
        await page.waitForFunction(()=>{
          const workbench=document.querySelector(".workbench");
          return workbench && parseFloat(getComputedStyle(workbench).getPropertyValue("--sidebar-width"))>280;
        });
        assert(Math.abs(await page.locator(".dockbody").evaluate(e=>e.getBoundingClientRect().height)-h1)<3,"dock height not persisted");
        await side.dblclick();await dock.dblclick();
        // Select menus must be visible, outside slide clipping, and update data.
        await jump(page,5);await selectValue(page,"已购买商品","3");
        assert(await page.locator("#item").inputValue()==="3","recommendation select not updated");
        await jump(page,6);
        assert(await page.locator(".animal-scene").getAttribute("data-phase")==="0","animal scene must start without answer");
        assert(!(await page.locator("#mysteryName").textContent()).includes("鸭嘴兽"),"answer leaked in initial animal scene");
        assert(!(await page.locator(".dockbody").innerText()).includes("鸭嘴兽"),"answer leaked in classroom question");
        assert(await page.locator(".animal-illustration").count()===3,"animal visual anchors missing");
        await page.getByRole("button",{name:"像鸟类",exact:true}).click();
        assert(await page.locator(".animal-scene").getAttribute("data-phase")==="1","guess did not reveal the next feature");
        await page.getByRole("button",{name:"下一步 →",exact:true}).click();
        assert((await page.locator("#mysteryName").textContent()).includes("鸭嘴兽"),"animal identity not revealed");
        await page.getByRole("button",{name:"下一步 →",exact:true}).click();
        await selectValue(page,"未知对象","2");
        assert(await page.locator("#animal").inputValue()==="2","animal select not updated");
        await page.locator("#f1").uncheck();assert(await page.locator("#f1").isChecked()===false,"checkbox not updated");
        await selectValue(page,"未知对象","1");
        for(const id of ["f0","f1","f3"])await page.locator("#"+id).uncheck();
        assert((await page.locator(".animal-prediction").textContent()).includes("水獭"),"selected hair feature should favor mammal example");
        await page.getByRole("button",{name:"从头演示",exact:true}).click();
        assert(await page.locator(".animal-scene").getAttribute("data-phase")==="0","animal reset not working");
        await jump(page,14);await selectValue(page,"添加样本类别","1");
        assert(await page.locator("#label").inputValue()==="1","sample class not updated");
        await jump(page,19);await selectValue(page,"向量维度","1536");
        assert(await page.locator("#d").inputValue()==="1536","dimension not updated");
        const combo=page.getByRole("combobox",{name:"跳转页码",exact:true});
        await combo.focus();await combo.press("ArrowDown");await page.getByRole("listbox",{name:"跳转页码"}).waitFor();await combo.press("Home");await combo.press("Enter");await page.waitForFunction(()=>location.hash==="#p1");
        // Formula, highlighting, editor, local draft, reset and separate dock heights.
        await jump(page,7);
        await page.locator(".formula-panel math").first().waitFor({state:"visible"});
        assert(await page.locator(".code-preview .syn-keyword").count()>0,"syntax highlight missing");
        await page.getByRole("button",{name:"编辑完整代码 ↗"}).click();
        const editor=page.getByRole("textbox",{name:"Python 代码编辑器"});
        await editor.waitFor({state:"visible"});
        assert.equal(await page.getByRole("button",{name:"运行 Python",exact:true}).evaluate(el=>getComputedStyle(el).backgroundColor),accent,"editor run button should use the blue interface accent");
        const original=await editor.inputValue();
        await editor.fill(original+"\n# classroom draft\n");
        assert((await page.locator(".editor-paint").textContent()).includes("classroom draft"),"live highlighting not updated");
        await editor.press("End");await editor.press("Tab");
        const edited=await editor.inputValue();assert(edited.includes("classroom draft"),"edit was lost");
        await page.reload();await page.getByText("Code / 代码",{exact:true}).click();
        await editor.waitFor();assert(await editor.inputValue()===edited,"code draft not restored");
        await page.getByRole("button",{name:"恢复原始代码"}).click();assert(await editor.inputValue()===original,"reset code failed");
        await page.getByText("课堂问题",{exact:true}).click();
        await page.waitForFunction(()=>document.querySelector(".dockbody").clientHeight<200);
        await jump(page,27);await page.getByText("Code / 代码",{exact:true}).click();
        assert(await page.getByRole("button",{name:"本地 PyTorch"}).isDisabled(),"unsupported PyTorch browser execution enabled");
        await jump(page,30);assert(await page.locator(".ann-studio math").count()>=3,"weight update formulas missing");
        // Source-specific content, original code variants and view state.
        
        await jump(page,3);assert(await page.locator(".course-source .source-table tbody tr").count()===6,"classifier overview lost");
        await jump(page,11);assert((await page.locator(".course-source").textContent()).includes("权重为"),"original inverse-square weighting missing");
        await page.getByRole("button",{name:"曼哈顿距离 L1",exact:true}).click();assert(await page.locator("#res .stat:last-child strong").textContent()==="B","Manhattan distance result wrong");assert(await page.locator(".metric-route").count()===2,"animated distance path missing");
        await jump(page,19);assert((await page.locator(".course-source").textContent()).includes("训练集压缩"),"training-set compression missing");
        await jump(page,21);assert(await page.locator(".course-source .source-table tbody tr").count()===8,"truth table missing");assert(await page.locator("#x0").isVisible(),"black box experiment not integrated");
        await jump(page,14);await page.getByRole("button",{name:"K = 5",exact:true}).click();assert(await page.locator("#k").inputValue()==="5","boundary preset did not update the live chart");
        await jump(page,16);
        assert(await page.locator("#plot polygon").count()===6,"Voronoi map did not draw the six exact cells");
        assert((await page.locator("#res .stat").first().innerText()).includes("2"),"initial nearest station is incorrect");
        await page.getByRole("slider",{name:"位置 x",exact:true}).press("End");
        assert((await page.locator("#res .stat").first().innerText()).includes("3"),"moving the query did not change the nearest station");
        await jump(page,21);
        await page.waitForFunction(()=>[...document.querySelectorAll("[data-truth]")].filter(e=>e.textContent==="?").length===7);
        await page.getByRole("button",{name:"揭示完整真值表",exact:true}).click();
        await page.waitForFunction(()=>![...document.querySelectorAll("[data-truth]")].some(e=>e.textContent==="?"));
        await jump(page,28);
        await page.getByRole("button",{name:"执行一次更新",exact:true}).click();
        assert((await page.locator("#res").innerText()).includes("0.50"),"one perceptron update did not change the score");
        await jump(page,99);
        const parentCount=page.getByRole("slider",{name:"二值父节点数",exact:true});
        await parentCount.press("End");
        assert(await page.locator(".ann-graphic svg circle").count()===6,"CPT graph did not grow with the parent count");
        assert(await page.locator(".ann-graphic tbody tr").count()===32,"CPT did not enumerate binary combinations");
        await parentCount.press("Home");
        assert(await page.locator(".ann-graphic tbody tr").count()===1,"root prior did not collapse to one row");
        for(const n of [114,115]){
          await jump(page,n);
          assert(await page.locator(".chapter-table-block").first().locator("tbody tr").count()===5,"original bag rows are missing");
        }
        await jump(page,116);assert(await page.locator(".ann-graphic tbody tr").count()===10,"the ten original stumps are not visible by default");
        await jump(page,129);
        assert.equal(await page.locator(".ext-matrix-cell.good").first().evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(224, 240, 232)","correct outcomes should retain their category color");
        assert.equal(await page.locator(".ext-matrix-cell.good").first().evaluate(el=>getComputedStyle(el).color),"rgb(8, 127, 116)","correct outcome text should retain its category color");
        assert.equal(await page.locator(".ext-matrix-cell.bad").first().evaluate(el=>getComputedStyle(el).backgroundColor),"rgb(250, 230, 217)","error outcomes should retain their category color");
        await jump(page,141);
        assert((await page.locator(".ext-feedback").innerText()).includes("0.669"),"original tree routed the default sample to the wrong leaf");
        await page.getByRole("slider",{name:"属性 x₁",exact:true}).press("Home");
        assert((await page.locator(".ext-feedback").innerText()).includes("0.107"),"changing the tree input did not route to another leaf");
        await jump(page,146);
        assert(await page.locator(".chapter-table-block th").filter({hasText:"0.85*"}).count()===2,"the two invalid tied-score columns were not marked");
        for(let i=0;i<4;i++)await page.getByRole("button",{name:"下一阈值",exact:true}).click();
        assert((await page.locator(".ext-feedback").innerText()).includes("60%")&&(await page.locator(".ext-feedback").innerText()).includes("0.56"),"grouped ROC scores or AUC are incorrect");
        assert.equal(await page.locator(".ann-graphic svg rect[fill='#087f74']").count(),6,"positive predictions in ROC should keep their green encoding");
        assert.equal(await page.locator(".ann-graphic svg circle").evaluate(el=>getComputedStyle(el).fill),accent,"current ROC point should use the blue interface accent");
        await page.getByRole("button",{name:"原表逐列",exact:true}).click();
        for(let i=0;i<4;i++)await page.getByRole("button",{name:"下一阈值",exact:true}).click();
        assert((await page.locator(".ext-feedback").innerText()).includes("20%"),"original path did not reproduce the intermediate tied-score count");
        await jump(page,27);
        assert(await page.locator(".source-code-options button").count()===3,"original code versions missing");
        await page.getByRole("button",{name:"感知机 · 自定义",exact:true}).click();
        await page.getByRole("button",{name:"在 Code 面板中编辑 ↗",exact:true}).click();
        await page.getByRole("textbox",{name:"Python 代码编辑器"}).waitFor();
        assert((await page.getByRole("textbox",{name:"Python 代码编辑器"}).inputValue()).includes("torch.matmul"),"original custom implementation not loaded");
        await page.getByText("课堂问题",{exact:true}).click();
        await jump(page,29);assert((await page.locator(".source-code-raw").textContent()).includes("train_perceptron"),"original training function missing");
        
        await jump(page,10);
        await page.waitForSelector("#k");
        assert(await page.locator(".scene-stepper").getAttribute("data-step")==="0","KNN initial prediction should be hidden");
        await page.getByRole("button",{name:"A 类",exact:true}).click();
        assert(await page.locator(".distance-edge").count()===10,"distance animation must include all samples");
        await page.getByRole("button",{name:"下一步 →",exact:true}).click();
        assert(await page.locator(".neighbor-edge").count()===6,"selected K neighbors not rendered");
        await page.getByRole("button",{name:"下一步 →",exact:true}).click();
        assert(await page.locator("#res .stat:last-child strong").textContent()==="A","K=6 prediction wrong");
        await page.locator("#k").press("Home");await page.locator("#k").press("ArrowRight");await page.locator("#k").press("ArrowRight");
        await page.waitForFunction(()=>document.querySelector("#res .stat:last-child strong")?.textContent==="B");
        await jump(page,29);
        await page.waitForSelector("#run");
        await page.locator("#step").click();assert(await page.locator(".train-trace").getAttribute("data-sample")==="1","training step did not advance");
        await page.locator("#trainPlay").click();await page.waitForFunction(()=>Number(document.querySelector(".train-trace")?.dataset.sample)>=3);
        await page.locator("#trainPlay").click();assert((await page.locator("#trainPlay").textContent()).includes("自动训练"),"pause failed");
        await page.locator("#run").click();
        await page.waitForFunction(()=>document.querySelector("#res")?.textContent?.includes("已收敛"));
        await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
        await page.waitForFunction(()=>document.querySelector(".workbench")?.classList.contains("projector"));
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        const fullscreenOk=await page.evaluate(()=>{const el=document.querySelector(".workspace");const r=el.getBoundingClientRect();return r.width>=innerWidth-3&&r.height>=innerHeight-3});
        assert(fullscreenOk,"projection workspace does not fill the viewport");
        await jump(page,19);await selectValue(page,"向量维度","128");assert(await page.locator("#d").inputValue()==="128","fullscreen menu does not update");
        await page.getByRole("separator",{name:"调整底部面板高度"}).focus();await page.keyboard.press("ArrowUp");
      }catch(e){failures.push(version+" interaction: "+e.message)}
    }
    if(errors.length)failures.push(version+" "+size.width+": page errors: "+errors.join("; "));
    await page.close();
  }
}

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

let introChecks=0;
for(const version of ["static","react"]){
  const rootUrl="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  const url=rootUrl+"lecture-1/";
  for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    try{
      assert.equal((await page.goto(url)).status(),200);
      await page.locator(".lecture-one[data-source-page='1']").waitFor();
      assert.equal(await page.locator(".page-total").innerText(),"/ 28");
      for(let n=1;n<=28;n++){
        await jump(page,n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        await checkSlideGeometry(page,size.width);
        assert.equal(await page.locator(".lecture-one[data-source-page='"+n+"'] .lecture-one-example > .ann-graphic").count(),1);
        if(captureScreenshots&&size.width===1440){
          await page.screenshot({path:"test-results/"+version+"-lecture-1-"+String(n).padStart(2,"0")+".png"});
        }
        introChecks++;
      }

      if(size.width===1440){
        assert.equal((await page.goto(url+"chapters/tasks/")).status(),200);
        await page.locator(".lecture-one[data-source-page='12']").waitFor();
        assert(page.url().endsWith("/chapters/tasks/#p12"),"Lecture 1 chapter default page is incorrect");

        await jump(page,13);
        await page.getByRole("button",{name:"分配样本",exact:true}).click();
        assert((await page.locator(".ann-feedback").innerText()).includes("最近的中心"));
        await page.getByRole("button",{name:"更新中心",exact:true}).click();
        assert((await page.locator(".ext-facts").innerText()).includes("3.4, 6.2"));
        await page.getByRole("button",{name:"分配样本",exact:true}).click();
        await page.getByRole("button",{name:"更新中心",exact:true}).click();
        assert((await page.locator(".ext-facts").innerText()).includes("2.75, 7.25"));

        await jump(page,16);
        const example=page.locator(".lecture-one-example");
        assert.equal(await example.locator(".lecture-one-basket-picture").count(),3);
        assert.equal(await example.locator(".lecture-one-basket.both").count(),2);
        assert((await example.locator(".ext-facts").innerText()).includes("2/3"));
        assert(await example.locator(".ext-formula-math").evaluate(el=>el.scrollWidth<=el.clientWidth+2),"basket formula is clipped");
        await example.getByRole("group",{name:"观察商品"}).getByRole("button",{name:"苹果",exact:true}).click();
        assert.equal(await example.locator(".lecture-one-basket.both").count(),0);
        assert((await example.locator(".ext-facts").innerText()).includes("0/3"));
        assert((await example.locator(".ext-formula-label").innerText()).includes("面包 → 苹果"));

        await jump(page,17);
        const threshold=page.getByRole("slider",{name:"异常阈值（℃）",exact:true});
        assert((await page.locator(".ext-facts").innerText()).includes("观测序号\n6"));
        await threshold.press("End");
        assert((await page.locator(".ext-facts").innerText()).includes("观测序号\n无"));

        await jump(page,19);
        await page.getByRole("button",{name:"分类",exact:true}).click();
        assert(!(await page.locator(".ann-feedback").innerText()).includes("判断正确"));
        await page.getByRole("button",{name:"核对判断",exact:true}).click();
        assert((await page.locator(".ann-feedback").innerText()).includes("判断正确"));

        await jump(page,22);
        assert((await page.locator(".ext-facts").innerText()).includes("准确率\n95%"));
        assert((await page.locator(".ext-facts").innerText()).includes("故障召回率\n0%"));
        await page.getByRole("slider",{name:"发现的故障",exact:true}).press("End");
        assert((await page.locator(".ext-facts").innerText()).includes("故障召回率\n100%"));
        await page.getByRole("button",{name:"恢复原例：全判正常",exact:true}).click();
        assert((await page.locator(".ext-facts").innerText()).includes("漏报\n5"));

        await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
        await page.waitForFunction(()=>document.fullscreenElement===document.querySelector(".workspace"));
        await jump(page,15);
        const metrics=await page.locator(".ext-facts").innerText();
        assert(metrics.includes("3.6 件")&&metrics.includes("7.6 件"),"regression baseline must use matching dates");
        await page.evaluate(()=>localStorage.setItem("hint-code-draft-v1:15","# Old lecture draft"));
        await page.getByRole("button",{name:"< > Python 代码 ↗",exact:true}).click();
        const editor=page.getByRole("textbox",{name:"Python 代码编辑器",exact:true});
        const source=await editor.inputValue();
        assert(source.includes("sales = [40,46,43,55,50,62]"),"wrong lecture or original sales missing");
        await editor.fill(source+"\n# Lecture 1 draft\n");
        assert((await page.locator(".editor-paint").textContent()).includes("Lecture 1 draft"));
        assert.equal(await page.evaluate(()=>localStorage.getItem("hint-code-draft-v1:15")),"# Old lecture draft");
        assert.equal(await page.evaluate(()=>document.fullscreenElement===document.querySelector(".workspace")),true);
        await page.getByRole("button",{name:"恢复原始代码",exact:true}).click();
        assert.equal(await editor.inputValue(),source);
        await page.evaluate(()=>document.exitFullscreen());
        await page.getByRole("link",{name:/Lecture 3\.3/}).click();
        await page.locator(".course-source[data-source-page='1']:not(.lecture-one)").waitFor();
        assert.equal(await page.locator(".page-total").innerText(),"/ 152");
        await page.getByRole("link",{name:/Lecture 1 · 数据挖掘导论/}).click();
        await page.locator(".lecture-one[data-source-page='1']").waitFor();
        assert(page.url().startsWith(url),"lecture switch must retain the hosting prefix");
      }
    }catch(err){failures.push(version+" Lecture 1 "+size.width+"x"+size.height+" "+page.url()+": "+err.message)}
    finally{
      if(errors.length)failures.push(version+" Lecture 1 browser errors: "+errors.join("; "));
      await page.close();
    }
  }
}
console.log("Lecture 1 layout checks completed:",introChecks,"/ 168");


let secondChecks=0;
for(const version of ["static","react"]){
  const rootUrl="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  const url=rootUrl+"lecture-2/";
  for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    const ready=n=>page.waitForFunction(n=>document.querySelector("#experiment")?.dataset.renderedPage===String(n),n);
    const open=async n=>{await page.evaluate(n=>{location.hash="#p"+n},n);await ready(n);};
    const feedback=()=>page.locator(".lecture-two .ann-feedback").innerText();
    const clickButton=name=>page.getByRole("button",{name,exact:true}).click();
    try{
      assert.equal((await page.goto(url)).status(),200);
      await ready(1);
      assert.equal(await page.locator(".page-total").innerText(),"/ 107");
      for(let n=1;n<=107;n++){
        if(n>1)await open(n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        await checkSlideGeometry(page,size.width);
        assert.equal(await page.locator(".lecture-two[data-source-page='"+n+"'] .lecture-one-example > .ann-graphic").count(),1);
        if(captureScreenshots&&size.width===1440){
          await page.screenshot({path:"test-results/"+version+"-lecture-2-"+String(n).padStart(3,"0")+".png"});
        }
        secondChecks++;
      }

      if(size.width===1440){
        assert.equal((await page.goto(url+"chapters/quality/")).status(),200);
        await ready(38);
        assert(page.url().endsWith("/chapters/quality/#p38"),"Lecture 2 lower section deep link is incorrect");
        assert.equal((await page.goto(url+"chapters/derivations/")).status(),200);
        await ready(98);

        await jump(page,11);
        assert.equal(await page.locator(".lecture-two .lecture-one-basket-picture").count(),2);
        assert((await feedback()).includes("0.333"));
        await page.locator(".lecture-two-set").first().getByRole("button",{name:"苹果",exact:true}).click();
        assert((await feedback()).includes("0.667"));
        assert.equal(await page.locator(".lecture-two-overlap").count(),4);
        await open(15);
        assert((await feedback()).includes("0.7"));
        await open(34);
        assert((await feedback()).includes("0.1625"));

        await open(41);
        assert((await feedback()).includes("15 分钟"));
        await clickButton("把缺失填成 0");
        assert((await feedback()).includes("10 分钟"));
        await open(47);
        assert.match(await feedback(),/正面\s+16/);
        assert.match(await feedback(),/负面\s+4/);
        await open(51);
        assert((await feedback()).includes("超出"));
        assert((await page.locator(".ext-formula-math").innerText()).includes("1.5"));
        await open(59);
        assert.equal(await page.locator(".lecture-two .ann-graphic svg circle").count(),150);

        await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
        await page.waitForFunction(()=>document.fullscreenElement===document.querySelector(".workspace"));
        await jump(page,69);
        assert((await page.locator(".lecture-two .ann-graphic").innerText()).includes("(79, 79)"));
        await open(74);
        assert.match(await feedback(),/总平方重建误差\s+8/);
        await page.getByRole("checkbox",{name:"同时保留第二个成分",exact:true}).check();
        assert.match(await feedback(),/总平方重建误差\s+0/);
        await open(79);
        assert.match(await feedback(),/拟合均值\s+20/);
        await clickButton("混入测试集");
        assert.match(await feedback(),/拟合均值\s+346.7/);
        await open(91);
        assert((await feedback()).includes("2.236 / 2"));
        await open(102);
        assert((await feedback()).includes("98.78%"));
        await clickButton("沿两次差异");
        assert.match(await feedback(),/当前方向方差\s+2.667/);
        await page.getByRole("button",{name:"< > Python 代码 ↗",exact:true}).click();
        const editor=page.getByRole("textbox",{name:"Python 代码编辑器",exact:true});
        const source=await editor.inputValue();
        assert(source.includes("vectors =")&&source.includes("variance"));
        await editor.fill(source+"\n# Lecture 2 draft\n");
        assert((await page.locator(".editor-paint").textContent()).includes("Lecture 2 draft"));
        await page.getByRole("button",{name:"恢复原始代码",exact:true}).click();
        assert.equal(await editor.inputValue(),source);
        assert.equal(await page.evaluate(()=>document.fullscreenElement===document.querySelector(".workspace")),true);
        await open(107);
        assert((await feedback()).includes("96.15%"));
        await page.evaluate(()=>document.exitFullscreen());
        await page.getByRole("link",{name:/Lecture 1 · 数据挖掘导论/}).click();
        await page.locator(".lecture-one[data-source-page='1']").waitFor();
        await page.getByRole("link",{name:/Lecture 2 · 认识数据与预处理/}).click();
        await page.locator(".lecture-two[data-source-page='1']").waitFor();
      }
    }catch(err){failures.push(version+" Lecture 2 "+size.width+"x"+size.height+" "+page.url()+": "+err.message)}
    finally{
      if(errors.length)failures.push(version+" Lecture 2 browser errors: "+errors.join("; "));
      await page.close();
    }
  }
}
console.log("Lecture 2 layout checks completed:",secondChecks,"/ 642");


let classificationChecks=0;
for(const version of ["static","react"]){
  const rootUrl="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  for(const [part,count,chapter,start] of [[1,57,"thresholds",35],[2,33,"pruning",26]]){
    const url=rootUrl+"lecture-3-"+part+"/";
    for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
      const page=await browser.newPage({viewport:size});
      const errors=[];
      page.on("pageerror",err=>errors.push(err.message));
      const ready=n=>page.waitForFunction(n=>document.querySelector("#experiment")?.dataset.renderedPage===String(n),n);
      const open=async n=>{await page.evaluate(n=>{location.hash="#p"+n},n);await ready(n);};
      const facts=()=>page.locator(".lecture-three .ext-facts").innerText();
      const button=name=>page.getByRole("button",{name,exact:true}).click();
      try{
        assert.equal((await page.goto(url)).status(),200);
        await ready(1);
        assert.equal(await page.locator(".page-total").innerText(),"/ "+count);
        assert.equal(await page.locator(".lecture-switch").filter({hasText:/Lecture 3\.3 · 其他分类器/}).count(),1);
        for(let n=1;n<=count;n++){
          if(n>1)await open(n);
          await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
          await checkSlideGeometry(page,size.width);
          assert.equal(await page.locator(".lecture-three[data-source-page='"+n+"'] .lecture-one-example > .ann-graphic").count(),1);
          if(captureScreenshots&&size.width===1440){
            await page.screenshot({path:"test-results/"+version+"-lecture-3-"+part+"-"+String(n).padStart(2,"0")+".png"});
          }
          classificationChecks++;
        }

        if(size.width===1440){
          assert.equal((await page.goto(url+"chapters/"+chapter+"/")).status(),200);
          await ready(start);
          assert(page.url().endsWith("/chapters/"+chapter+"/#p"+start));
          if(part===1){
            await jump(page,10);
            assert.match(await facts(),/待展开/);
            await button("展开当前路径");
            assert.match(await facts(),/预测\s+未违约/);
            assert.match(await facts(),/访问的测试结点\s+2/);
            await open(14);
            await button("有房");
            assert.match(await facts(),/未违约\s+3/);
            assert.match(await facts(),/违约\s+0/);
            await open(34);
            assert.match(await facts(),/加权子结点\s+0.1625/);
            await open(41);
            assert.match(await facts(),/97.5 千/);
            assert.match(await facts(),/加权基尼\s+0.3/);
            await page.getByRole("slider",{name:"候选阈值序号",exact:true}).press("ArrowLeft");
            assert.match(await facts(),/92.5 千/);
            await open(47);
            await button("运动／其余");
            assert.match(await facts(),/增益率\s+0.628/);
          }else{
            await jump(page,8);
            const slider=page.getByRole("slider",{name:"分裂结点数",exact:true});
            await slider.press("End");
            assert.match(await facts(),/训练误差\s+11.48%/);
            assert.match(await facts(),/测试误差\s+21.36%/);
            await open(15);
            assert.match(await facts(),/至少一人达标\s+93.99%/);
            await open(22);
            assert.match(await facts(),/当前选择\s+树乙/);
            await page.getByRole("slider",{name:"每叶相对代价 Ω",exact:true}).press("Home");
            assert.match(await facts(),/当前选择\s+树甲/);
            await open(25);
            assert.match(await facts(),/不拆分\s+3.521/);
            assert.match(await facts(),/拆分\s+4.098/);
            await open(28);
            assert.match(await facts(),/当前准则建议\s+剪枝/);
          }
          await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
          await page.waitForFunction(()=>document.fullscreenElement===document.querySelector(".workspace"));
          await jump(page,part===1?41:15);
          await page.getByRole("button",{name:"< > Python 代码 ↗",exact:true}).click();
          const editor=page.getByRole("textbox",{name:"Python 代码编辑器",exact:true});
          const source=await editor.inputValue();
          assert(source.includes(part===1?"weighted":"comb"));
          await editor.fill(source+"\n# Chapter 3 draft\n");
          assert((await page.locator(".editor-paint").textContent()).includes("Chapter 3 draft"));
          await page.getByRole("button",{name:"恢复原始代码",exact:true}).click();
          assert.equal(await editor.inputValue(),source);
          assert(await page.evaluate(()=>document.fullscreenElement===document.querySelector(".workspace")));
          await page.evaluate(()=>document.exitFullscreen());
          await page.getByRole("link",{name:/Lecture 3\.3 · 其他分类器/}).click();
          await page.locator(".course-source[data-source-page='1']:not(.lecture-three)").waitFor();
          assert.equal(await page.locator(".page-total").innerText(),"/ 152");
        }
      }catch(err){failures.push(version+" Lecture 3."+part+" "+size.width+"x"+size.height+" "+page.url()+": "+err.message)}
      finally{
        if(errors.length)failures.push(version+" Lecture 3."+part+" browser errors: "+errors.join("; "));
        await page.close();
      }
    }
  }
}
console.log("Lectures 3.1 and 3.2 layout checks completed:",classificationChecks,"/ 540");

let clusterChecks=0;
for(const version of ["static","react"]){
  const rootUrl="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  const url=rootUrl+"lecture-4/";
  for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size});
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    const ready=n=>page.waitForFunction(n=>document.querySelector("#experiment")?.dataset.renderedPage===String(n),n);
    const open=async n=>{await page.evaluate(n=>{location.hash="#p"+n;},n);await ready(n);};
    const example=page.locator(".lecture-four .lecture-one-example");
    const facts=()=>example.locator(".ext-facts").innerText();
    const feedback=()=>example.locator(".ext-feedback-text").innerText();
    const button=name=>example.getByRole("button",{name,exact:true}).click();
    try{
      assert.equal((await page.goto(url)).status(),200);
      await ready(1);
      assert.equal(await page.locator(".page-total").innerText(),"/ 102");
      for(let n=1;n<=clusterPages.length;n++){
        if(n>1)await open(n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        await checkSlideGeometry(page,size.width);
        const topic=page.locator(".lecture-four[data-source-page='"+n+"']");
        assert.equal(await topic.locator(".lecture-one-example > .ann-graphic > *").count()>0,true,"case board missing on "+n);
        assert.equal(await topic.locator(".ext-original-text,.chapter-source-scroll").count(),0);
        if(captureScreenshots&&size.width===1440){
          await page.screenshot({path:"test-results/"+version+"-lecture-4-"+String(n).padStart(3,"0")+".png"});
        }
        clusterChecks++;
      }

      if(size.width===1440){
        for(const {slug,start} of clusterChapters){
          assert.equal((await page.goto(url+"chapters/"+slug+"/")).status(),200);
          await ready(start);
          assert(page.url().endsWith("/chapters/"+slug+"/#p"+start));
        }

        await open(6);
        assert.equal(await example.locator("tbody tr").count(),6);
        await button("日用品");
        assert.match(await facts(),/C、F/);
        await open(21);
        assert.equal(await example.locator(".cluster-center-moving").count(),0);
        await button("下一步 →");
        const assigned=Number((await facts()).match(/SSE\s+([\d.]+)/)[1]);
        await button("下一步 →");
        assert(Number((await facts()).match(/SSE\s+([\d.]+)/)[1])<assigned);
        assert(await example.locator(".cluster-center-moving").count()>0);
        await button("上一步");
        assert.equal(await example.locator(".cluster-center-moving").count(),0);
        await open(24);
        assert.match(await facts(),/在第几轮停止\s+8/);
        await button("变动不超过 1%");
        assert.match(await facts(),/在第几轮停止\s+6/);
        await open(29);
        const high=Number((await facts()).match(/SSE\s+([\d.]+)/)[1]);
        await button("三个区域各一个");
        assert(Number((await facts()).match(/SSE\s+([\d.]+)/)[1])<high);
        await open(30);
        assert.match(await facts(),/近似概率\s+0.0003629/);
        await open(35);
        await button("下一步 →");
        assert.match(await facts(),/已选中心\s+1/);
        await open(46);
        assert.match(await facts(),/当前簇数\s+11/);
        assert.equal(await example.locator(".cluster-point-changing").count(),0);
        await button("上一步");
        assert.match(await facts(),/当前簇数\s+10/);
        await button("下一步 →");
        assert(await example.locator(".cluster-point-changing").count()>0);

        await open(68);
        assert.equal(await example.locator("tbody tr").count(),6);
        assert.equal(await example.locator("td.cluster-matrix-hl").last().innerText(),"0.11");
        await button("下一步 →");
        assert.equal(await example.locator("tbody tr").count(),5);
        await open(71);
        assert.match(await feedback(),/同高平局/);
        await open(79);
        assert.match(await feedback(),/高度 0.39/);
        await open(83);
        assert.match(await feedback(),/高度 0.28/);
        await open(86);
        assert.equal(await example.locator(".cluster-panel svg").count(),4);

        await open(92);
        const pointPicker=example.getByRole("combobox",{name:"观察点",exact:true});
        assert.match(await feedback(),/A 是核心点/);
        await pointPicker.selectOption("1");
        assert.match(await feedback(),/B 是边界点/);
        await pointPicker.selectOption("2");
        assert.match(await feedback(),/C 是噪声点/);
        await open(94);
        await button("下一步 →");
        assert.match(await facts(),/核心点\s+\d+/);
        await button("下一步 →");
        assert(await example.locator(".motion-edge").count()>0);
        await open(97);
        assert.match(await facts(),/噪声点\s+0/);
        await button("ε = 9.75");
        assert.match(await facts(),/噪声点\s+10/);
        await open(100);
        assert.equal(await example.locator(".cluster-panel svg").count(),4);
        await open(101);
        const initial=await facts();
        await button("三分之一标签重编码");
        const replaced=await facts();
        assert.equal(initial.split("加权标签熵")[0],replaced.split("加权标签熵")[0]);
        assert.notEqual(initial,replaced);

        await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
        await page.waitForFunction(()=>document.fullscreenElement===document.querySelector(".workspace"));
        await jump(page,94);
        await button("下一步 →");
        assert.match(await facts(),/核心点\s+\d+/);
        await page.getByRole("button",{name:"< > Python 代码 ↗",exact:true}).click();
        const editor=page.getByRole("textbox",{name:"Python 代码编辑器",exact:true});
        const original=await editor.inputValue();
        assert(original.includes("min_pts"));
        await editor.fill(original+"\n# Lecture 4 draft\n");
        assert((await page.locator(".editor-paint").textContent()).includes("Lecture 4 draft"));
        await page.getByRole("button",{name:"恢复原始代码",exact:true}).click();
        assert.equal(await editor.inputValue(),original);
        assert(await page.evaluate(()=>document.fullscreenElement===document.querySelector(".workspace")));
        await page.evaluate(()=>document.exitFullscreen());

        await page.getByRole("link",{name:/Lecture 1 · 数据挖掘导论/}).click();
        await page.locator(".lecture-one[data-source-page='1']").waitFor();
        await page.getByRole("link",{name:/Lecture 4 · 聚类/}).click();
        await ready(1);
      }
    }catch(err){failures.push(version+" Lecture 4 "+size.width+"x"+size.height+" "+page.url()+": "+err.message);}
    finally{
      if(errors.length)failures.push(version+" Lecture 4 browser errors: "+errors.join("; "));
      await page.close();
    }
  }
}
console.log("Lecture 4 layout checks completed:",clusterChecks,"/ 612");

}finally{await browser.close();server.close()}
console.log("Layout checks completed:",checks,"/ 912");
for(const failure of failures)console.error(failure);
if(failures.length)process.exitCode=1;
