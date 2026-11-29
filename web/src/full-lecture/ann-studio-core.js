import {E,buttonExt,rangeExt,chooseExt,checkboxExt,stepsExt,svgExt,escExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,fmtExt,formulaExt,mathExt as M,paletteExt as C,seededExt,svgPointExt} from "./core.js";
export {E,buttonExt,rangeExt,chooseExt,checkboxExt,stepsExt,svgExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,fmtExt,formulaExt,M,C,seededExt,svgPointExt};
// Avoid duplicated SVG attributes so explicit label styles take effect.
export const txtExt=(x,y,text,opts="")=>'<text x="'+x+'" y="'+y+'" '+(!/\bfill=/.test(opts)?'fill="#40576c" ':"")+(!/\bfont-size=/.test(opts)?'font-size="15" ':"")+(!/\btext-anchor=/.test(opts)?'text-anchor="middle" ':"")+opts+'>'+escExt(text)+'</text>';
export const lineExt=(x,y,x2,y2,color="#9baebe",opts="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" '+(!/\bstroke-width=/.test(opts)?'stroke-width="1.7" ':"")+opts+'/>';
export const f=fmtExt;
export const sig=z=>1/(1+Math.exp(-z));
export const relu=z=>Math.max(0,z);
export const sign=z=>z>=-1e-10?1:-1;
export const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
export const X=[[1,0,0],[1,0,1],[1,1,0],[1,1,1],[0,0,1],[0,1,0],[0,1,1],[0,0,0]],Y=X.map(x=>x.reduce((a,b)=>a+b,0)>=2?1:-1);
export function scene(host,title,layout="split"){
 const section=E("section","ann-scene ann-"+layout),heading=E("h2","ann-scene-title",title),grid=E("div","ann-scene-grid"),graphic=E("div","ext-graphic ann-graphic"),side=E("div","ann-inspector"),controls=E("div","ext-controls ann-controls"),feedback=E("div","ext-feedback ann-feedback"),steps=E("div","ann-steps"),formula=E("div","ann-formulas");
 side.append(formula,controls,feedback);grid.append(graphic,side);section.append(heading,grid,steps);host.append(section);
 return {section,graphic,side,controls,feedback,steps,formula};
}
export function info(s,caption,pairs=[]){
 s.feedback.replaceChildren();
 if(pairs.length){const grid=E("div","ann-values");for(const [label,val,kind] of pairs){const item=E("div","ann-value "+(kind||""));item.append(E("small","",label),E("strong","",String(val)));grid.append(item)}s.feedback.append(grid)}
 if(caption)s.feedback.append(E("p","ann-insight",caption));
}
export function eq(s,label,markup){return formulaExt(s.formula,label,markup)}
export function row(host,label,content,kind=""){const box=E("div","ann-detail "+kind);box.append(E("b","",label),E("span","",content));host.append(box);return box}
export function card(host,title,content){const el=E("section","ann-card");el.append(E("h3","",title),E("p","",content));host.append(el);return el}
export function formulaHTML(s,label,html){return eq(s,label,'<mrow>'+html+'</mrow>')}
export function plainFormula(s,label,text){return eq(s,label,M.t(text))}
export const W='<mi mathvariant="bold">w</mi>',xx='<mi mathvariant="bold">x</mi>',yh='<mover><mi>y</mi><mo>ˆ</mo></mover>',eta='<mi>λ</mi>';
export function setGraph(s,art,label,view="0 0 620 300"){s.graphic.innerHTML=svgExt(art,view,label)}
export function codeButton(host){buttonExt(host,"< > Python 代码 ↗",()=>document.querySelector(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:"supplement"}})),"ext-code-link")}
export function track(host,prefix,values,labels,colors){const div=E("div","ann-track-list");values.forEach((v,j)=>{const line=E("div","ann-track");line.append(E("span","",labels[j]));const bg=E("div","ann-track-bg"),fill=E("i");fill.style.width=Math.max(0,Math.min(100,v*100))+"%";fill.style.background=colors?.[j]||C.focus;bg.append(fill);line.append(bg,E("b","",prefix+f(v,4)));div.append(line)});host.append(div)}
// Conceptual steps are not a video. Only explicit process demonstrations may autoplay.
export function stepControl(s,labels,draw,{autoplay=false}={}){
 let previous=0;
 return stepsExt(s.steps,labels,next=>{
  s.transition={from:previous,to:next,forward:next===previous+1};
  previous=next;
  try{draw(next)}finally{s.transition=null}
 },1250,{autoplay});
}
export function neuronArt(x,y,label,value,color=C.blue,r=24){return circleExt(x,y,r,color,'stroke="white" stroke-width="2"')+txtExt(x,y-4,label,'fill="white" font-weight="700" font-size="14"')+txtExt(x,y+13,value,'fill="white" font-size="12"')}
// Connectors express structure. A moving token is reserved for a NEW, meaningful transition.
export function arrow(x,y,u,v,color=C.focus,delay=0){
 if(Math.hypot(u-x,v-y)<.01)return "";
 const a=Math.atan2(v-y,u-x),p=[u-8*Math.cos(a-.55),v-8*Math.sin(a-.55)],q=[u-8*Math.cos(a+.55),v-8*Math.sin(a+.55)];
 return lineExt(x,y,u,v,color,'stroke-width="2"')+'<path d="M'+p.join(" ")+'L'+u+' '+v+'L'+q.join(" ")+'" stroke="'+color+'" fill="none" stroke-width="2"/>';
}
export function movingPoint(x,y,u,v,color=C.focus,{active=false,delay=0,duration=350,radius=4,meaning="state"}={}){
 if(!active||Math.hypot(u-x,v-y)<.01||window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)return "";
 const dur=duration+"ms",begin=Math.max(0,delay)+"ms";
 return '<circle cx="0" cy="0" r="'+radius+'" fill="'+color+'" stroke="white" stroke-width="1.5" opacity="0" pointer-events="none" data-semantic-motion="'+meaning+'"><animateMotion path="M'+x+' '+y+' L'+u+' '+v+'" begin="'+begin+'" dur="'+dur+'" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.8;1" begin="'+begin+'" dur="'+dur+'" fill="freeze"/></circle>';
}
export function signalArrow(x,y,u,v,color=C.focus,{active=false,delay=0,meaning="signal"}={}){
 return arrow(x,y,u,v,color)+movingPoint(x,y,u,v,color,{active,delay,meaning});
}

export function wrapLesson(root,page,render){
 root.replaceChildren();root.dataset.lab="ann-studio";
 const body=E("div","lab-body course-source integrated-lesson extended-lesson ann-studio");body.dataset.sourcePage=String(page);body.dataset.status="interactive";body.dataset.studioPage=String(page);root.append(body);
 const cleanup=render(body,page);return typeof cleanup==="function"?cleanup:()=>{};
}
