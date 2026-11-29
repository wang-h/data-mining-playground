// Shared presentation primitives for the 51–152 chapter redesign.
// Original source transcripts remain review material; they never become a right-hand text dump.
export * from "./core.js";
import {E,buttonExt,paletteExt,formulaExt as baseFormula,stepsExt as baseSteps} from "./core.js";
import {scene,txtExt,lineExt,arrow,signalArrow,movingPoint,neuronArt} from "./ann-studio-core.js";
import {extendedPlan} from "./page-plan.js";
import {sampleFor} from "./code-examples.js";
export {txtExt,lineExt,arrow,signalArrow,movingPoint,neuronArt};
export function stageExt(host,title,layout="split"){
 const s=scene(host,title,layout);
 s.wrap=s.section;s.heading=s.section.querySelector(".ann-scene-title");s.graphic.setAttribute("role","region");s.graphic.setAttribute("aria-label",title);
 s.feedback.setAttribute("aria-live","polite");
 host.__chapterScene=s;
 return s;
}
export function formulaExt(host,label,markup){return baseFormula(host.__chapterScene?.formula||host,label,markup)}
export function stepsExt(host,labels,onStep,delay=1250,options={}){return baseSteps(host,labels,onStep,delay,{autoplay:false,...options})}
// A connector is not a simulation of movement. Repeated redraws are static.
export function motionLineExt(x,y,u,v,c=paletteExt.focus,delay=0){return arrow(x,y,u,v,c)}
export function note(host,text,cls="chapter-note"){const p=E("p",cls,text);host.append(p);return p}
export function visualTable(host,title,table){const block=E("section","chapter-table-block");block.append(E("h3","",title),table);host.append(block);return block}
export function labelRows(host,rows){const block=E("div","chapter-label-rows");rows.forEach(([label,value])=>{const r=E("div","chapter-label-row");r.append(E("b","",label),E("span","",value));block.append(r)});host.append(block);return block}
export function goPage(page){location.hash="#p"+page}
const plans=new Map(extendedPlan.map(p=>[p.page,p]));
export function mountChapterStudio(root,page,render){
 const plan=plans.get(page);if(!plan)throw Error("No page plan "+page);
 root.replaceChildren();root.dataset.lab=plan.scene;
 const body=E("div","lab-body course-source integrated-lesson extended-lesson ann-studio chapter-studio");body.dataset.sourcePage=String(page);body.dataset.studioPage=String(page);body.dataset.scene=plan.scene;body.dataset.status="interactive";root.append(body);
 const dispose=render(body,plan),s=body.__chapterScene;
 if(!s)throw Error("Missing scene for page "+page);
 const header=E("div","ann-scene-header");s.heading.before(header);header.append(s.heading);
 if(sampleFor(plan)){const actions=E("div","ann-scene-actions");buttonExt(actions,"< > Python 代码 ↗",()=>root.closest(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:"supplement"}})),"ext-code-link");header.append(actions)}
 // Long derivations occupy their own full-width math strip, not a narrow sidebar.
 if([59,61,62,66,70,71,77,83,88,92,97,99,101,104,120,121,132,133,134,136,145,148,149].includes(page)&&s.formula.childElementCount){header.after(s.formula);s.formula.classList.add("ann-math-wide")}
 return typeof dispose==="function"?dispose:()=>{};
}
export function sectionIntro(host,{title,subtitle,topics,visual}){
 const s=stageExt(host,title,"wide"),art=E("div","chapter-opening");
 art.append(E("div","chapter-opening-kicker","LECTURE 3.3"),E("h3","",subtitle));
 if(visual){const a=E("div","chapter-opening-visual");a.innerHTML=visual;art.append(a)}
 const list=E("div","chapter-opening-topics");topics.forEach(([n,label,desc])=>{const box=E("div","chapter-topic");box.append(E("small","",String(n)),E("b","",label),E("span","",desc));list.append(box);buttonExt(s.controls,label+" ↗",()=>goPage(n))});art.append(list);s.graphic.append(art);
 note(s.feedback,"选择一个知识点进入学习，或按下一页沿原课件顺序授课。");
}
