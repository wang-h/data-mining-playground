import {chooseExt,explain,plot,rangeExt,stepsExt,lineExt,txtExt,seededExt} from "../lecture-2/scene.js";
import {board,comparison,math,navigation,number,point,scatter,selectPoint} from "./visuals.js";
import {dbscan,distances,geometry,seededGroups} from "./model.js";

const marked=[[55,35],[46,35],[19,34],[58,32],[59,38],[54,40],[60,35],[55,30],[61,36],[16,38],[21,42],[19,22],[32,46],[67,54]];
const glyphs=[
 ["1110","1001","1001","1001","1001","1001","1110"],
 ["1110","1001","1001","1110","1001","1001","1110"]
];
const random=seededExt(704);
const letters=glyphs.flatMap((glyph,g)=>glyph.flatMap((row,y)=>[...row].flatMap((solid,x)=>solid==="1"?Array.from({length:6},()=>
 [14+g*56+x*8+random()*6,61-y*8+random()*7]):[])));
const dotNoise=Array.from({length:58},()=>[random()*115,random()*75]);
const letterPoints=letters.concat(dotNoise);
const curved=geometry(2).concat([[1,50],[90,33],[72,12],[50,63],[37,12],[80,53],[14,23],[96,57],[48,6],[61,71]]);
const unequal=Array.from({length:6},(_,i)=>[[9.83*i,28],[9.83*i,28.55]]).flat()
 .concat(seededGroups([[63,28,9,7,35],[83,17,6,5,15],[83,47,5,5,17]],68));

function configurations(page){
 if(page<=92)return {points:marked,prefix:["A","B","C"],eps:10,minPts:7,focus:page===91?1:0,note:"原例中的 A、B、C 采用可计算坐标重画。"};
 if(page===93||page===96)return {points:letterPoints,eps:10,minPts:4,focus:-1,note:"原图的密集字形与稀疏背景用可复算点集重画。"};
 if(page===97)return {points:unequal,eps:9.92,minPts:4,focus:-1,note:"模拟两种局部密度，保留原例的两个半径。高维数据中距离和密度的区分力还可能下降。"};
 return {points:curved,eps:page===16?5.5:5,minPts:4,focus:page===94?0:-1,note:"用弯曲点带和零散背景模拟原例。"};
}

function densityLab(s,page){
 const {points:initialPoints,prefix=[],note,...defaults}=configurations(page);
 let points=initialPoints,matrix=distances(points);
 const names=initialPoints.map((_,i)=>prefix[i]??point(i));
 let {eps,minPts,focus}=defaults;
 let stage=page===94?0:4,display=0,animate=false,step;
 const stateColors=[2,0,-1];
 function draw(){
  const result=dbscan(matrix,eps,minPts);
  const {labels,types,neighbors,clusters,core}=result;
  const typeLabels=types.map(t=>stateColors[["核心","边界","噪声"].indexOf(t)]);
  const classification=stage===1?core.map(flag=>flag?2:-1):typeLabels;
  const grouped=labels.map((g,i)=>stage===2&&!core[i]?-1:g);
  const colorBy=stage===0?[]:stage<=1||page===93&&!display?classification:grouped;
  const marks=stage===0?[]:types.map(t=>stage<=2&&t==="边界"?"":t);
  const edges=stage===2?neighbors.flatMap((row,i)=>core[i]?row.filter(j=>j>i&&core[j]).map(j=>[i,j]):[]):[];
  const opts={points,labels:colorBy,types:marks,focus,neighbors:focus>=0?neighbors[focus]:[],radius:eps,edges,animate,
   names:points.map((_,i)=>prefix[i]??(i===focus?names[i]:"")),label:"密度聚类的"+(stage?"当前状态":"原始点集"),size:points===letterPoints?2.4:4};
  if(page===93||page===96){
   comparison(s.graphic,[["原始点",host=>scatter(host,{points,tight:true,label:"原始点集",size:opts.size})],
    [page===96||display?"簇归属":"点类型",host=>scatter(host,{...opts,tight:true})]]);
  }else scatter(s.graphic,opts);
  const byType=type=>types.filter(t=>t===type).length;
  const facts=focus<0?[]:[["观察点",names[focus]],["邻域含自身",neighbors[focus].length]];
  if(stage>=1)facts.push(["核心点",byType("核心")]);
  if(stage>=2)facts.push(["簇数",clusters]);
  if(stage>=3)facts.push(["边界点",byType("边界")]);
  if(stage>=4)facts.push(["噪声点",byType("噪声")]);
  const stages=["观察原始点，先给定 ε 与 MinPts。","数出每个点 ε 邻域内的样本。达到 MinPts 的点标为核心。","只沿核心点之间的邻接边搜索连通分量。","非核心点若看得到核心点，归入该核心所在簇。多个候选时按点序选首个核心。","实心彩点是核心，空心彩点是边界，灰点是噪声。"];
  const selected=stage===4&&focus>=0?" 选中的 "+names[focus]+" 是"+types[focus]+"点。":"";
  const source=points===curved?"用弯曲点带与离散背景重画。":note;
  explain(s,stages[stage]+selected+" "+source,facts);
  animate=false;
 }
 if(page===97){
  chooseExt(s.controls,"对照原例的 ε",[[9.75,"ε = 9.75"],[9.92,"ε = 9.92"]],eps,v=>{eps=v;draw();});
 }else{
  if(page===96)chooseExt(s.controls,"点集",[[0,"密集字形"],[1,"弯曲点带"]],0,v=>{
   points=v?curved:letterPoints;
   matrix=distances(points);
   draw();
  });
  rangeExt(s.controls,"邻域半径 ε",1,17,.5,eps,v=>{eps=v;step?.stop();draw();});
 }
 rangeExt(s.controls,"最少点数 MinPts",2,10,1,minPts,v=>{minPts=v;step?.stop();draw();});
 if(page<=92||page===94)selectPoint(s.controls,"观察点",names,focus<0?0:focus,v=>{focus=v;step?.stop();draw();});
 if(page===93)chooseExt(s.controls,"按什么着色",[[0,"核心、边界、噪声"],[1,"簇归属"]],display,v=>{display=v;draw();});
 if(page===94)step=stepsExt(s.steps,["设定邻域","标记核心","核心连通","归入边界","标记噪声"],v=>{animate=v===2&&stage===1;stage=v;draw();},1050);
 if(page===90||page===91)math(s,"核心点条件",'<mrow><mo>|</mo><msub><mi>N</mi><mi>ε</mi></msub><mo>(</mo><mi>p</mi><mo>)</mo><mo>|</mo><mo>≥</mo><mi>MinPts</mi></mrow>');
 draw();
}

function kDistance(s){
 const points=curved,matrix=distances(points);
 let k=4,eps=5,include=false;
 function draw(){
  const sorted=matrix.map((row,i)=>row.filter((_,j)=>include||i!==j).sort((a,b)=>a-b)[k-1]).sort((a,b)=>a-b);
  const max=sorted.at(-1);
  const result=dbscan(matrix,eps,k+Number(!include));
  plot(s.graphic,"排序后的第 k 近邻距离",sorted.map((d,i)=>[i+1,d,2.2,d>eps?"#a14a2d":"#216cb5"]),
   {xMin:1,xMax:points.length,yMin:0,yMax:Math.max(max,eps)*1.05,xlabel:"按距离排序的样本",ylabel:"第 k 近邻距离"},scale=>
    lineExt(scale.px(1),scale.py(eps),scale.px(points.length),scale.py(eps),"#a64e23",'stroke-dasharray="6 4"')+
    txtExt(scale.px(5),scale.py(eps)-5,"ε",'text-anchor="start" fill="#a64e23"'),"#5e81a6");
  explain(s,"从平缓处向陡升转折挑一个半径试验。当前 "+(include?"计入自身，因此 MinPts = k。":"排除自身，因此 MinPts = k + 1。"),[["簇数",result.clusters],["噪声",result.labels.filter(label=>label<0).length],["MinPts",k+Number(!include)]]);
 }
 chooseExt(s.controls,"自身是否是一个邻居",[[false,"排除自身"],[true,"计入自身"]],include,v=>{include=v;draw();});
 rangeExt(s.controls,"第 k 个近邻",2,8,1,k,v=>{k=v;draw();});
 rangeExt(s.controls,"候选半径 ε",1,20,.5,eps,v=>{eps=v;draw();});
 draw();
}

export function density(host,page){
 const s=board(host,page);
 if(page===89){
  navigation(s,[["看邻域","用 ε 和 MinPts 判断核心",90],["分类型","比较核心、边界与噪声",92],["跑算法","连接核心并扩张簇",94],["选半径","看第 k 距离曲线",95]]);
 }else if(page===95)kDistance(s);
 else densityLab(s,page);
}
