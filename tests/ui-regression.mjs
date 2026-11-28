import { chromium } from "playwright";
import {createServer} from "node:http";
import {readFile,mkdir,stat} from "node:fs/promises";
import {resolve,extname} from "node:path";
import assert from "node:assert/strict";
const root=process.cwd();
const server=createServer(async(req,res)=>{
  try{
    const path=new URL(req.url,"http://localhost").pathname;
    const file=resolve(root,"."+ (path==="/"?"/index.html":path==="/dist/"?"/dist/index.html":path));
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
for(const version of ["static","react"]){
  const url="http://127.0.0.1:4179/"+(version==="react"?"dist/":"");
  for(const size of [{width:1440,height:900},{width:1280,height:720},{width:390,height:844}]){
    const page=await browser.newPage({viewport:size});
    const errors=[];page.on("pageerror",e=>errors.push(e.message));
    await page.goto(url+"#p1");
    for(let n=1;n<=30;n++){
      try{
        await page.locator('select[aria-label="跳转页码"]').selectOption(String(n));
        await page.waitForFunction(n=>location.hash==="#p"+n&&document.querySelector(".lab-body")?.children.length>0,n);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
        const info=await page.evaluate(()=>{
          const st=document.querySelector(".slidewrap"),sl=document.querySelector(".slide"),lab=document.querySelector(".experiment"),body=document.querySelector(".lab-body"),d=document.querySelector(".dock");
          const r=x=>{const t=x.getBoundingClientRect();return {x:t.x,y:t.y,width:t.width,height:t.height,right:t.right,bottom:t.bottom}};
          return {stage:r(st),slide:r(sl),lab:r(lab),body:r(body),dock:r(d),viewport:innerWidth,docWidth:document.documentElement.scrollWidth}
        });
        assert(info.stage.width>0&&info.stage.height>0,"empty stage");
        assert(info.slide.width>0&&info.slide.height>0,"empty slide");
        assert(info.docWidth<=info.viewport+2,"document horizontal overflow");
        if(size.width>800){
          assert(info.slide.x>=info.stage.x-2&&info.slide.right<=info.stage.right+2,"slide horizontal overflow");
          assert(info.slide.y>=info.stage.y-2&&info.slide.bottom<=info.stage.bottom+2,"slide vertical overflow");
          assert(info.body.y>=info.lab.y-2&&info.body.bottom<=info.lab.bottom+3,"experiment vertical overflow");
          assert(info.body.x>=info.lab.x-2&&info.body.right<=info.lab.right+3,"experiment horizontal overflow");
        }
        if(size.width===1440)await page.screenshot({path:"test-results/"+version+"-"+String(n).padStart(2,"0")+".png"});
        checks++;
      }catch(e){failures.push(version+" "+size.width+"x"+size.height+" slide "+n+": "+e.message)}
    }
    if(size.width===1440){
      try{
        await page.locator('select[aria-label="跳转页码"]').selectOption("10");
        await page.waitForSelector("#k");await page.locator("#k").press("Home");await page.locator("#k").press("ArrowRight");await page.locator("#k").press("ArrowRight");
        await page.waitForFunction(()=>document.querySelector("#res .stat:last-child strong")?.textContent==="B");
        await page.locator('select[aria-label="跳转页码"]').selectOption("29");
        await page.waitForSelector("#run");await page.locator("#run").click();
        await page.waitForFunction(()=>document.querySelector("#res")?.textContent?.includes("已收敛"));
        await page.locator('.lesson-tools button[title="投影模式 (F)"]').click();
        await page.waitForFunction(()=>document.querySelector(".workbench")?.classList.contains("projector"));
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        const fullscreenOk=await page.evaluate(()=>{const el=document.querySelector(".workspace");const r=el.getBoundingClientRect();return r.width>=innerWidth-3&&r.height>=innerHeight-3});
        assert(fullscreenOk,"projection workspace does not fill the viewport");
      }catch(e){failures.push(version+" interaction: "+e.message)}
    }
    if(errors.length)failures.push(version+" "+size.width+": page errors: "+errors.join("; "));
    await page.close();
  }
}
}finally{await browser.close();server.close()}
console.log("Layout checks completed:",checks,"/ 180");
for(const failure of failures)console.error(failure);
if(failures.length)process.exitCode=1;
