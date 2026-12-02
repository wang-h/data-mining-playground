import {E,circleExt,formulaExt,lineExt,lessonScene,tiles,go,svgExt,txtExt,rectExt} from "../lecture-2/scene.js";
import {motionLineExt} from "../full-lecture/core.js";
import {clusterPages} from "./plan.js";
import {color} from "./model.js";

export const titles=page=>clusterPages[page-1][0];
export const board=(host,page)=>lessonScene(host,titles(page));
export const number=(n,digits=2)=>Number(n.toFixed(digits)).toString();
export const point=(i,prefix="p")=>prefix+(i+1);
export const groupName=(node,prefix="p")=>node.members.length===1?point(node.members[0],prefix):"{"+node.members.map(i=>point(i,prefix)).join(", ")+"}";

export const sections=[
 ["认识聚类","对象、距离与粒度",4],
 ["K 均值","质心、误差与初始化",20],
 ["层次聚类","距离矩阵、连接与树状图",54],
 ["DBSCAN","密度、邻域与噪声",89],
 ["聚类评价","随机基线与外部标签",98]
];

export function navigation(s,items){
 tiles(s.graphic,items.map(([name,description,page])=>[name,description,"第 "+page+" 页 ↗"]),{select:i=>go(items[i][2])});
}

export function math(s,label,markup){
 formulaExt(s.formula,label,markup);
}

export function scatter(host,{points,labels=[],centers=[],from=[],edges=[],focus=-1,neighbors=[],radius=0,types=[],label="样本散点图",names=[],size=3.4,tight=false,animate=false,priorLabels=null}){
 const width=tight?310:600,height=240;
 const extent=points.concat(centers,from);
 const xValues=extent.map(p=>p[0]),yValues=extent.map(p=>p[1]);
 const xmin=Math.min(...xValues),xmax=Math.max(...xValues),ymin=Math.min(...yValues),ymax=Math.max(...yValues);
 const padding=Math.max(8,radius+2);
 const unit=Math.min((width-26)/(xmax-xmin+2*padding),(height-26)/(ymax-ymin+2*padding));
 const px=x=>width/2+(x-(xmin+xmax)/2)*unit,py=y=>height/2-(y-(ymin+ymax)/2)*unit;
 const grid=Array.from({length:9},(_,i)=>{
  const x=20+(width-40)*i/8,y=16+(height-32)*i/8;
  return lineExt(x,16,x,height-16,"#e4ecf5",'stroke-width="1"')+lineExt(20,y,width-20,y,"#e4ecf5",'stroke-width="1"');
 }).join("");
 let marks=rectExt(0,0,width,height,"#fff",'stroke="#e2ebf4"')+grid;
 if(focus>=0&&radius>0){
  marks+=circleExt(px(points[focus][0]),py(points[focus][1]),radius*unit,"#dfedff",'fill-opacity=".6" stroke="#1b5b9e" stroke-width="1.5" stroke-dasharray="4 3"');
 }
 marks+=edges.map(([a,b])=>(animate?motionLineExt:lineExt)(px(points[a][0]),py(points[a][1]),px(points[b][0]),py(points[b][1]),"#7299bf")).join("");
 const adjacent=new Set(neighbors);
 for(const [i,[x,y]] of points.entries()){
  const fill=color(labels[i]??-1);
  const emphasis=focus===i;
  const r=emphasis?size+3:adjacent.has(i)?size+1.4:size;
  const type=types[i];
  const attrs=emphasis?'stroke="#122d48" stroke-width="2.2"':type==="边界"?'stroke="'+fill+'" stroke-width="1.8"':'stroke="#fff" stroke-width=".65"';
  const change=priorLabels&&priorLabels[i]!==labels[i]?' class="cluster-point-changing" style="--prior-color:'+color(priorLabels[i])+'"':"";
  marks+=circleExt(px(x),py(y),r,type==="边界"?"#fff":fill,attrs+change);
  if(names[i])marks+=txtExt(px(x),py(y)-8,names[i],'font-size="13" font-weight="700"');
 }
 for(const [i,[x,y]] of centers.entries()){
  const value=px(x),vertical=py(y);
  if(from[i]){
   const [a,b]=from[i];
   marks+=circleExt(px(a),py(b),6,"#fff",'stroke="'+color(i)+'" stroke-width="1.4" stroke-dasharray="2 2"');
   marks+=(animate?motionLineExt:lineExt)(px(a),py(b),value,vertical,color(i));
  }
  marks+='<g class="'+(animate&&from[i]?"cluster-center-moving":"cluster-center")+'" style="--center-x:'+(from[i]?px(from[i][0])-value:0)+'px;--center-y:'+(from[i]?py(from[i][1])-vertical:0)+'px">';
  marks+=rectExt(value-5,vertical-5,10,10,"#fff",'stroke="'+color(i)+'" stroke-width="2.2" transform="rotate(45 '+value+' '+vertical+')"');
  marks+='</g>';
 }
 host.innerHTML=svgExt(marks,"0 0 "+width+" "+height,label);
}

export function comparison(host,groups){
 const frame=E("div","cluster-comparison");
 for(const [title,draw] of groups){
  const panel=E("div","cluster-panel");
  const graphic=E("div");
  panel.append(E("b","",title),graphic);
  draw(graphic);
  frame.append(panel);
 }
 host.replaceChildren(frame);
}

export function selectPoint(host,label,points,initial,draw){
 const field=E("label","cluster-point-select");
 const select=E("select");
 select.setAttribute("aria-label",label);
 points.forEach((name,i)=>{
  const option=E("option","",name);
  option.value=String(i);
  select.append(option);
 });
 select.value=String(initial);
 select.addEventListener("change",()=>draw(Number(select.value)));
 field.append(E("span","",label),select);
 host.append(field);
}
