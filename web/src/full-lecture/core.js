// Shared teaching primitives, not an external visualization library.
export const E=(tag,cls="",text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
export const escExt=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const clampExt=(x,a,b)=>Math.max(a,Math.min(b,x));
export const fmtExt=(x,n=3)=>Number.isFinite(x)?(Math.abs(x)>0&&Math.abs(x)<10**(-n)?x.toExponential(2):Number(x.toFixed(n)).toString()):"—";
export const paletteExt={blue:"#1878ba",orange:"#d78b26",green:"#087f74",focus:"var(--ui-accent)",focusFill:"var(--ui-soft)",red:"#bd5456",ink:"#24374a",gray:"#879aad",light:"#e4ebf1"};
export function buttonExt(host,label,fn,cls="ext-button"){
  const b=E("button",cls,label);b.type="button";b.addEventListener("click",fn);host.append(b);return b;
}
export function rangeExt(host,label,min,max,step,value,fn){
  const row=E("label","ext-range"),name=E("span","ext-range-name",label),out=E("output","ext-range-value",fmtExt(value,3)),input=E("input");
  input.type="range";Object.assign(input,{min,max,step,value});input.setAttribute("aria-label",label);
  row.append(name,out,input);host.append(row);
  const emit=()=>{out.textContent=fmtExt(+input.value,3);input.style.setProperty("--range-progress",((+input.value-(+input.min))/((+input.max)-(+input.min)||1)*100)+"%");fn(+input.value)};
  input.addEventListener("input",emit);input.style.setProperty("--range-progress",((value-min)/(max-min||1)*100)+"%");
  return {input,get value(){return +input.value},set(v,notify=true){input.value=v;out.textContent=fmtExt(+input.value,3);input.style.setProperty("--range-progress",((+input.value-(+input.min))/((+input.max)-(+input.min)||1)*100)+"%");if(notify)emit()}};
}
export function chooseExt(host,label,opts,current,fn){
  const group=E("div","ext-choice");group.setAttribute("role","group");group.setAttribute("aria-label",label);
  if(label)group.append(E("span","ext-choice-label",label));
  const buttons=[];
  function set(v,notify=true){buttons.forEach(([id,b])=>{b.setAttribute("aria-pressed",String(id===v));b.classList.toggle("active",id===v)});if(notify)fn(v)}
  for(const item of opts){const [id,title]=Array.isArray(item)?item:[item,item];const b=buttonExt(group,title,()=>set(id));buttons.push([id,b])}
  host.append(group);set(current,false);return {set};
}
export function checkboxExt(host,label,value,fn){
  const l=E("label","ui-check-field ext-check");const i=E("input");i.type="checkbox";i.checked=value;i.setAttribute("aria-label",label);i.addEventListener("change",()=>fn(i.checked));l.append(i,document.createTextNode(label));host.append(l);return i;
}
export function stageExt(host,title){
  const wrap=E("section","ext-visual");wrap.setAttribute("aria-label",title);
  const heading=E("div","ext-visual-title",title),graphic=E("div","ext-graphic"),controls=E("div","ext-controls"),feedback=E("div","ext-feedback");
  feedback.setAttribute("aria-live","polite");wrap.append(heading,graphic,controls,feedback);host.append(wrap);return {wrap,heading,graphic,controls,feedback};
}
export function stepsExt(host,labels,onStep,delay=1250,{autoplay=true}={}){
  const box=E("div","ext-stepper"),chips=E("div","ext-step-chips"),actions=E("div","ext-step-actions");box.append(chips,actions);host.append(box);
  let current=0,timer=null;const items=labels.map((l,i)=>buttonExt(chips,(i+1)+" · "+l,()=>go(i),"ext-step"));
  const prev=buttonExt(actions,"上一步",()=>go(current-1)),next=buttonExt(actions,"下一步 →",()=>go(current+1)),play=buttonExt(actions,"▶ 播放",()=>{
    if(timer){stop();return}if(current===labels.length-1)go(0);
    play.textContent="Ⅱ 暂停";
    timer=setInterval(()=>{if(!box.isConnected||current===labels.length-1){stop();return}go(current+1,false);if(current===labels.length-1)stop()},delay)
  }),reset=buttonExt(actions,autoplay?"↺ 重播":"↺ 回到起点",()=>go(0));
  if(!autoplay)play.remove();
  const count=E("span","ext-step-count");actions.append(count);
  function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 播放"}
  function go(i,manual=true){if(manual)stop();current=clampExt(i,0,labels.length-1);items.forEach((b,j)=>{b.classList.toggle("active",j===current);b.setAttribute("aria-current",j===current?"step":"false")});prev.disabled=current===0;next.disabled=current===labels.length-1;count.textContent=(current+1)+"/"+labels.length;onStep(current)}
  // Initial state must be rendered by the caller, after the rest of the controls exist.
  items[0]?.classList.add("active");items[0]?.setAttribute("aria-current","step");prev.disabled=true;next.disabled=labels.length===1;count.textContent="1/"+labels.length;
  return {go,stop,get step(){return current}};
}
export function svgExt(content,view="0 0 620 300",label="教学示意图"){
  return '<svg class="ext-svg" viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+escExt(label)+'">'+content+'</svg>';
}
export function txtExt(x,y,text,options=""){
  const fill=/(^|\s)fill=/.test(options)?"":' fill="#40576c"';
  const size=/(^|\s)font-size=/.test(options)?"":' font-size="13"';
  const anchor=/(^|\s)text-anchor=/.test(options)?"":' text-anchor="middle"';
  return '<text x="'+x+'" y="'+y+'"'+fill+size+anchor+' '+options+'>'+escExt(text)+'</text>';
}
export function lineExt(x,y,x2,y2,color="#9baebe",options=""){
  const width=/(^|\s)stroke-width=/.test(options)?"":' stroke-width="1.7"';
  return '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'"'+width+' '+options+'/>';
}
export const circleExt=(x,y,r,color,opts="")=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'" '+opts+'/>';
export const rectExt=(x,y,w,h,color,opts="")=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" '+opts+'/>';
export const motionLineExt=(x,y,x2,y2,c=paletteExt.focus,delay=0)=>lineExt(x,y,x2,y2,c,'class="motion-edge" pathLength="1" style="--delay:'+delay+'ms"');
export function plotFrameExt({left=50,top=22,width=520,height=238,xlabel="x",ylabel="y",xMin=0,xMax=1,yMin=0,yMax=1,grid=5}={}){
 const px=x=>left+(x-xMin)/(xMax-xMin)*width,py=y=>top+height-(y-yMin)/(yMax-yMin)*height;
 let s=rectExt(left,top,width,height,"#fbfcfd",'stroke="#c7d5df"');
 for(let i=0;i<=grid;i++){
  const x=left+i*width/grid,y=top+i*height/grid;
  s+=lineExt(x,top,x,top+height,"#e3eaf0")+lineExt(left,y,left+width,y,"#e3eaf0");
  s+=txtExt(x,top+height+16,fmtExt(xMin+i*(xMax-xMin)/grid,2),'font-size="10"')+txtExt(left-9,y+4,fmtExt(yMax-i*(yMax-yMin)/grid,2),'font-size="10" text-anchor="end"');
 }
 s+=txtExt(left+width/2,top+height+34,xlabel)+txtExt(left-32,top+height/2,ylabel,'transform="rotate(-90 '+(left-32)+' '+(top+height/2)+')"');
 return {px,py,s,left,top,width,height};
}
export function curveExt(f,domain,mapper,c="#1878ba",opts=""){
  const [a,b]=domain;let d="";
  for(let i=0;i<=140;i++){const x=a+(b-a)*i/140,y=f(x);if(!Number.isFinite(y))continue;d+=(i===0||!d?"M":"L")+mapper.px(x).toFixed(2)+" "+mapper.py(y).toFixed(2)+" "}
  return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" '+opts+'/>';
}
export function tableExt(headers,rows,{active=-1,className=""}={}){
 const t=E("table","ext-table "+className),head=E("thead"),hr=E("tr");headers.forEach(h=>hr.append(E("th","",h)));head.append(hr);
 const body=E("tbody");rows.forEach((r,i)=>{const tr=E("tr",i===active?"ext-current-row":"");r.forEach(v=>tr.append(E("td","",v)));body.append(tr)});t.append(head,body);return t;
}
export function factsExt(host,pairs){
 const row=E("div","ext-facts");for(const [label,val,color] of pairs){const cell=E("div","ext-fact");cell.append(E("small","",label),E("strong",color||"",String(val)));row.append(cell)}host.append(row);return row;
}
export function feedbackExt(s,txt,pairs=[]){s.feedback.replaceChildren();if(pairs.length)factsExt(s.feedback,pairs);if(txt)s.feedback.append(E("p","ext-feedback-text",txt))}
export function noteExt(host,txt){host.append(E("p","ext-note",txt))}
export function barExt(values,colors,labels,max=1){
 const x0=52,w=530,h=24,dy=Math.min(32,230/Math.max(1,values.length));
 let s="";
 values.forEach((v,i)=>{const y=12+i*dy;s+=txtExt(x0-8,y+15,labels[i],'text-anchor="end" font-size="12"')+rectExt(x0,y,w,h,"#e5ecf1",'rx="4"')+rectExt(x0,y,Math.max(0,w*v/(max||1)),h,colors?.[i]||paletteExt.focus,'rx="4" class="ext-bar-grow" style="transform-origin:'+x0+'px center"')+txtExt(x0+w+8,y+15,fmtExt(v,4),'text-anchor="start" font-size="12"')});
 return svgExt(s,"0 0 650 "+(Math.max(70,values.length*dy+15)),"数值对比");
}
export function seededExt(seed=1){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
export function codeLinkExt(host,page){
 buttonExt(host,"打开 Python 示例 ↗",()=>document.querySelector(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:"supplement"}})),"ext-code-link");
}
export const mathExt={
 r:(...a)=>"<mrow>"+a.join("")+"</mrow>",i:s=>"<mi>"+escExt(s)+"</mi>",n:s=>"<mn>"+escExt(s)+"</mn>",o:s=>"<mo>"+escExt(s)+"</mo>",t:s=>"<mtext>"+escExt(s)+"</mtext>",
 sub:(a,b)=>"<msub>"+a+b+"</msub>",sup:(a,b)=>"<msup>"+a+b+"</msup>",frac:(a,b)=>"<mfrac>"+a+b+"</mfrac>",sqrt:a=>"<msqrt>"+a+"</msqrt>",
 sum:(a,b)=>"<munderover><mo>∑</mo>"+a+b+"</munderover>",norm:a=>"<mrow><mo>‖</mo>"+a+"<mo>‖</mo></mrow>",
 par:a=>"<mrow><mo>(</mo>"+a+"<mo>)</mo></mrow>"
};
export function formulaExt(host,label,markup){
 const d=E("div","ext-formula");if(label)d.append(E("span","ext-formula-label",label));
 const m=E("div","ext-formula-math");m.innerHTML='<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+markup+'</math>';d.append(m);host.append(d);return d;
}
export function svgPointExt(svg,e){const m=svg.getScreenCTM();return m?new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()):null}
