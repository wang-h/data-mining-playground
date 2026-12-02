import {chooseExt,tiles,explain,showTable,rangeExt} from "../lecture-2/scene.js";
import {board,scatter,navigation,sections,math,number} from "./visuals.js";
import {color,distance,lloyd,mean,seededGroups,threeGroups} from "./model.js";

const membership=[
 ["互斥",["每个点只选一簇","A ∈ C₁ · B ∈ C₂ · X ∈ C₁"],"边界点根据距离和并列规则分配给一个簇。"],
 ["可重叠",["一个点可以属于两簇","X ∈ C₁，同时 X ∈ C₂"],"同一条记录可以有两份归属。"],
 ["模糊",["给各组连续隶属度","u₁(X) = 0.55，u₂(X) = 0.45"],"例中的两项隶属度之和为 1。"],
 ["完全覆盖",["全部对象都分配","A ∈ C₁ · B ∈ C₂ · X ∈ C₂"],"三个对象均有归属。"],
 ["部分覆盖",["允许暂留对象","A ∈ C₁ · B ∈ C₂ · X 未分配"],"有些任务会忽略噪声或不确定记录。"]
];
const criteria=[
 ["充分分离","全部簇内距离小于任何跨簇距离",13],
 ["原型","到所属原型最近",14],
 ["邻接","由一串相邻样本连接",15],
 ["密度","由密集邻域连接",16],
 ["目标与属性","共享属性，或优化量化目标",17]
];

const shop=[
 ["A",6,1,0],["B",1,6,1],["C",0,1,5],["D",5,0,1],["E",0,5,1],["F",1,0,6]
];
function customers(s){
 const labels=[0,1,2,0,1,2];
 const rows=shop.map(([id,...counts],i)=>[id,...counts,["烤肠","饮料","日用品"][labels[i]]]);
 function draw(group){
  showTable(s,["顾客","烤肠","饮料","日用品","分组"],rows);
  s.graphic.querySelectorAll("tbody tr").forEach((row,i)=>{
   if(labels[i]!==group)return;
   row.classList.add("ext-current-row");
   row.style.setProperty("--cluster-row",color(group));
  });
  explain(s,"最近一个月购买次数为原课件中的虚构数据。"+["A、D 买得最多的是烤肠。","B、E 的饮料量最高。","C、F 有较多日用品。"][group],[["顾客",["A、D","B、E","C、F"][group]],["陈列假设",["烤肠附近摆即食搭配","饮料区试做组合促销","日用品集中陈列"][group]]]);
 }
 chooseExt(s.controls,"选择顾客群",[[0,"烤肠"],[1,"饮料"],[2,"日用品"]],0,draw);
 draw(0);
}

function scale(s,page){
 const points=seededGroups([[13,20,4,6,5],[28,31,4,6,5],[26,12,4,6,5],[65,26,4,6,5],[78,35,4,6,5],[83,13,4,6,5]],42);
 function draw(k){
  const initial=(k===2?[0,25]:k===4?[0,5,15,20]:[0,5,10,15,20,25]).map(i=>points[i]);
  const values=k?lloyd(points,initial).at(-1):null;
  scatter(s.graphic,{points,labels:values?.labels,centers:page===9?values.updated:[],label:k?k+" 个簇的样本划分":"原始点集"});
  explain(s,k===0?"先找你认为相邻的点团，再试不同划分。":k===2?"相邻的小点团可组成两个更大的区域。":"细分后每个点仍只占有一个组别。",[["簇数",k||"未分组"],["点数",points.length]]);
 }
 const options=[[2,"两组"],[4,"四组"],[6,"六组"]];
 if(page===7)options.unshift([0,"原始点"]);
 chooseExt(s.controls,"分组粒度",options,page===9?4:0,draw);
 draw(page===9?4:0);
}

function separation(s,page){
 const points=[[-9,0],[-7,12],[-1,-7],[1,7],[17,2],[20,-6],[21,11],[26,3]];
 function draw(offset){
  const moved=points.map(([x,y],i)=>[x+(i>=4?offset:0),y]);
  const within=moved.slice(0,4).flatMap(a=>moved.slice(0,4).map(b=>distance(a,b))).concat(moved.slice(4).flatMap(a=>moved.slice(4).map(b=>distance(a,b))));
  const between=moved.slice(0,4).flatMap(a=>moved.slice(4).map(b=>distance(a,b)));
  const max=Math.max(...within),min=Math.min(...between);
  scatter(s.graphic,{points:moved,labels:moved.map((_,i)=>Number(i>=4)),label:"两簇之间的间隔"});
  explain(s,min>max?"当前满足充分分离条件。":"仍可尝试分组。当前有跨簇点对比最远的簇内点对更近。",[["最大簇内距离",number(max)],["最小跨簇距离",number(min)]]);
 }
 rangeExt(s.controls,"右簇水平偏移",-16,27,1,page===13?18:8,draw);
 math(s,"充分分离",'<mrow><msub><mo>max</mo><mtext>簇内</mtext></msub><mi>d</mi><mo>&lt;</mo><msub><mo>min</mo><mtext>跨簇</mtext></msub><mi>d</mi></mrow>');
 draw(page===13?18:8);
}

function prototype(s){
 const points=[[10,12],[15,26],[24,49],[34,39],[56,13]];
 const centroid=mean(points);
 const medoid=points.reduce((best,p)=>points.reduce((sum,q)=>sum+distance(p,q),0)<points.reduce((sum,q)=>sum+distance(best,q),0)?p:best);
 function draw(med){
  scatter(s.graphic,{points,labels:points.map(()=>0),centers:[med?medoid:centroid],focus:med?points.indexOf(medoid):-1,label:med?"选定中心样本":"画出均值质心"});
  explain(s,med?"枚举五个样本，取到全部样本的距离总和最小者。":"分别求两个坐标的平均，菱形标记可位于任意位置。",[["代表位置",(med?medoid:centroid).map(v=>number(v)).join(", ")]]);
 }
 chooseExt(s.controls,"原型",[[0,"质心"],[1,"中心样本"]],0,draw);
 draw(0);
}

function adjacency(s){
 const points=Array.from({length:12},(_,i)=>[i*6,15*Math.sin(i*.55)]);
 function draw(eps){
  const edges=points.slice(1).flatMap((p,i)=>distance(p,points[i])<=eps?[[i,i+1]]:[]);
  const labels=[0];
  for(let i=0;i<points.length-1;i++)labels.push(labels[i]+Number(distance(points[i],points[i+1])>eps));
  scatter(s.graphic,{points,labels,edges,label:"相邻样本连接的曲线"});
  explain(s,"这里只在沿曲线相邻的两点之间尝试连边。两个端点可由多条短边串联。",[["连通分量",points.length-edges.length],["保留边",edges.length]]);
 }
 rangeExt(s.controls,"相邻连线的最大距离",5,13,.5,8,draw);
 draw(8);
}

function features(s,page){
 const points=threeGroups.filter((_,i)=>i%3===0).concat([[88,57,1],[57,27,2]]);
 function draw(mode){
  const transformed=mode===1?points.map(([x,y,g])=>[x,y*.16,g]):points;
  const centers=[transformed[0],transformed[16],transformed[21]];
  const fit=lloyd(transformed,centers).at(-1);
  const labels=mode===2?transformed.map(p=>p[2]):fit.labels;
  scatter(s.graphic,{points:transformed,labels,centers:mode===2?[]:fit.updated,label:mode===2?"按共享属性分组":"按欧氏距离分组"});
  explain(s,mode===2?"同属性可以跨越几何间隔。":mode===1?"压缩 y 轴后，横向差异在距离中权重更大。":"当前保留原始坐标尺度。",mode===2?[]:[["SSE",number(fit.sse)]]);
 }
 chooseExt(s.controls,page===17?"分组依据":"量纲比较",page===17?[[0,"最小化 SSE"],[2,"共享属性"]]:[[0,"原始尺度"],[1,"压缩 y 轴"],[2,"参考属性"]],0,draw);
 draw(0);
}

export function overview(host,page){
 const s=board(host,page);
 if(page===1||page===2||page===3||page===19){
  navigation(s,page===19?sections.slice(1):sections);
  return;
 }
 if(page===4){
  navigation(s,[["看数据","用购物数量定义相似度",6],["定粒度","比较粗分与细分",7],["选定义","比较五种簇定义",12]]);
  return;
 }
 if(page===5||page===13){separation(s,page);return;}
 if(page===6){customers(s);return;}
 if(page===7||page===9){scale(s,page);return;}
 if(page===8){
  navigation(s,[["划分","同一层只保留一份归属",9],["层次","从单点到大簇，保留合并历史",10]]);
  return;
 }
 if(page===11){
  function draw(i){
   const [name,[rule,outcome],feedback]=membership[i];
   tiles(s.graphic,[[name,rule],[outcome,"用同一个边界对象 X 比较"]]);
   explain(s,feedback);
  }
  chooseExt(s.controls,"归属方式",membership.map(([name],i)=>[i,name]),0,draw);
  draw(0);
  return;
 }
 if(page===12){navigation(s,criteria);return;}
 if(page===14){prototype(s);return;}
 if(page===15){adjacency(s);return;}
 if(page===17||page===18){features(s,page);return;}
}
