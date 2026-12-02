import {E,buttonExt,chooseExt,stepsExt,svgExt,plotFrameExt,lineExt,circleExt,txtExt,rectExt,fmtExt,paletteExt as C} from "../full-lecture/core.js";
export {E,buttonExt,chooseExt,stepsExt,svgExt,plotFrameExt,lineExt,circleExt,txtExt,rectExt,fmtExt,paletteExt as C,rangeExt,checkboxExt,formulaExt,tableExt,seededExt} from "../full-lecture/core.js";
export {lessonScene,tiles,explain,showTable,go,writingField} from "../lecture-1/scene.js";
import {lessonScene,tiles,explain,showTable,go} from "../lecture-1/scene.js";

export function cover(host,title,items){
  const s=lessonScene(host,title);
  tiles(s.graphic,items.map(([name,task,page])=>[name,task,`第 ${page} 页 ↗`]),{select:i=>go(items[i][2])});
}

export function tableStudy(host,title,headers,rows,notes,label="观察哪一项",initial=0){
  const s=lessonScene(host,title);
  function draw(i){
    showTable(s,headers,rows,i);
    explain(s,notes[i]);
  }
  chooseExt(s.controls,label,rows.map(([name],i)=>[i,name]),initial,draw);
  draw(initial);
}

export function steps(host,title,sequence,draw){
  const s=lessonScene(host,title);
  stepsExt(s.steps,sequence,i=>draw(s,i),undefined,{autoplay:false});
  draw(s,0);
}

export function plot(host,label,points,options={},decorate=()=>"",series=null){
  const scale=plotFrameExt({left:55,top:17,width:510,height:182,...options});
  const coords=points.map(([x,y])=>[scale.px(x),scale.py(y)]);
  const marks=coords.map(([x,y],i)=>circleExt(x,y,points[i][2]||4,points[i][3]||C.blue)).join("");
  const lines=series
    ? coords.map(([x,y],i)=>i?lineExt(...coords[i-1],x,y,series,'stroke-width="2"'):"").join("")
    : "";
  host.innerHTML=svgExt(scale.s+decorate(scale)+lines+marks,"0 0 620 249",label);
}

export function bars(host,rows,maximum=Math.max(...rows.map(row=>row[1]),1)){
  const graphic=E("div","lecture-two-bars");
  for(const [label,num,caption,color] of rows){
    const line=E("div","lecture-one-bar"),track=E("div","lecture-one-bar-track"),bar=E("i");
    bar.style.width=Math.max(0,num/maximum*100)+"%";
    if(color)bar.style.backgroundColor=color;
    line.append(E("span","",label),track,E("strong","",caption??fmtExt(num,2)));
    track.append(bar);
    graphic.append(line);
  }
  host.replaceChildren(graphic);
}

export function stepsTable(host,title,headers,rows,notes){
  steps(host,title,rows.map(([label])=>label),(s,i)=>{
    showTable(s,headers,rows.slice(0,i+1),i);
    explain(s,notes[i]);
  });
}

export function note(host,text){host.append(E("p","lecture-one-legend",text))}
