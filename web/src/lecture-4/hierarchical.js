import {E,chooseExt,stepsExt,rangeExt,svgExt,lineExt,txtExt,tableExt,explain,tiles} from "../lecture-2/scene.js";
import {board,comparison,groupName,math,navigation,number,point,scatter} from "./visuals.js";
import {color,distances,geometry,hierarchy,labelsFor,linkageDistance,mean,seededGroups,sixMatrix} from "./model.js";

const sixPoints=[[40,53],[22,39],[35,32],[27,19],[8,42],[46,30]];
const names=sixPoints.map((_,i)=>point(i));
const linkedModes=[["min","MIN"],["max","MAX"],["avg","组平均"],["centroid","质心"],["ward","Ward"]];
const sixTrees=Object.fromEntries(linkedModes.slice(0,3).map(([mode])=>[mode,hierarchy(sixMatrix,mode)]));
const centroidLabel='<mrow><mi>d</mi><mo>=</mo><mo>‖</mo><msub><mi>μ</mi><mi>A</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>B</mi></msub><mo>‖</mo></mrow>';
const wardLabel='<mrow><mi>ΔSSE</mi><mo>=</mo><mfrac><mrow><msub><mi>n</mi><mi>A</mi></msub><msub><mi>n</mi><mi>B</mi></msub></mrow><mrow><msub><mi>n</mi><mi>A</mi></msub><mo>+</mo><msub><mi>n</mi><mi>B</mi></msub></mrow></mfrac><msup><mrow><mo>‖</mo><msub><mi>μ</mi><mi>A</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>B</mi></msub><mo>‖</mo></mrow><mn>2</mn></msup></mrow>';
const minLabel='<mrow><mi>d</mi><mo>=</mo><munder><mo>min</mo><mrow><mi>a</mi><mo>∈</mo><mi>A</mi><mo>,</mo><mi>b</mi><mo>∈</mo><mi>B</mi></mrow></munder><mi>d</mi><mo>(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo>)</mo></mrow>';
const avgLabel='<mrow><mi>d</mi><mo>=</mo><mfrac><mrow><munder><mo>∑</mo><mrow><mi>a</mi><mo>∈</mo><mi>A</mi><mo>,</mo><mi>b</mi><mo>∈</mo><mi>B</mi></mrow></munder><mi>d</mi><mo>(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo>)</mo></mrow><mrow><mo>|</mo><mi>A</mi><mo>|</mo><mo>|</mo><mi>B</mi><mo>|</mo></mrow></mfrac></mrow>';
const formulas={min:minLabel,max:minLabel.replace("min","max"),avg:avgLabel,centroid:centroidLabel,ward:wardLabel};

function matrixView(host,nodes,measure,labelOf=groupName,highlight=[]){
 const labels=nodes.map(labelOf);
 const rows=nodes.map((a,i)=>[labels[i],...nodes.map(b=>a===b?"0":number(measure(a,b),3))]);
 const table=tableExt(["簇",...labels],rows,{className:"cluster-matrix"});
 const scroll=E("div","cluster-matrix-scroll");
 scroll.append(table);
 for(const id of highlight){
  const index=nodes.findIndex(n=>n.id===id);
  if(index<0)continue;
  table.tHead.rows[0].cells[index+1].classList.add("cluster-matrix-hl");
  table.tBodies[0].rows[index].cells[0].classList.add("cluster-matrix-hl");
 }
 if(highlight.length===2){
  const [a,b]=highlight.map(id=>nodes.findIndex(n=>n.id===id));
  if(a>=0&&b>=0){
   table.tBodies[0].rows[a].cells[b+1].classList.add("cluster-matrix-hl");
   table.tBodies[0].rows[b].cells[a+1].classList.add("cluster-matrix-hl");
  }
 }
 host.replaceChildren(scroll);
}

function dendrogram(host,trace,stage){
 const root=trace.at(-1).merged;
 const active=trace[stage].groups;
 const colors=labelsFor(active,trace.length);
 const cutoff=stage?trace[stage].merged.height:0;
 const nextHeight=trace[stage+1]?.merged.height??cutoff;
 const cutHeight=(cutoff+nextHeight)/2;
 const ceiling=root.height*1.12;
 const y=h=>183-h/ceiling*144;
 const x=i=>85+i*405/(trace.length-1);
 let leaves=0;
 let marks=lineExt(45,183,520,183,"#a7bad0")+lineExt(45,23,45,183,"#7d95ad");
 for(let n=0;n<=4;n++){
  const h=root.height*n/4,baseline=y(h);
  marks+=lineExt(45,baseline,520,baseline,"#e2ebf4")+txtExt(38,baseline+4,number(h,3),'text-anchor="end" font-size="12"');
 }
 function draw(node){
  const hue=color(colors[node.members[0]]);
  if(!node.children){
   const left=x(leaves++);
   marks+=txtExt(left,206,point(node.members[0]),'fill="'+hue+'" font-size="15" font-weight="700"');
   return left;
  }
  const [a,b]=node.children;
  const ax=draw(a),bx=draw(b),height=y(node.height);
  const joined=node.id<trace.length+stage;
  const stroke=joined?hue:"#7a8795";
  marks+=lineExt(ax,y(a.height),ax,height,stroke)+lineExt(bx,y(b.height),bx,height,stroke)+lineExt(ax,height,bx,height,stroke);
  return (ax+bx)/2;
 }
 draw(root);
 // A ranked step can fall inside a tie; no horizontal threshold can separate tied merges.
 if(cutoff!==nextHeight||stage===trace.length-1){
  const cutY=y(stage===trace.length-1?cutoff*1.05:cutHeight);
  marks+=lineExt(45,cutY,520,cutY,"#2069ab",'stroke-dasharray="6 4"');
  marks+=txtExt(527,cutY+4,"切线",'text-anchor="start" fill="#2069ab"');
 }
 host.innerHTML=svgExt(marks,"0 0 600 218","六个对象的层次树与当前切割");
}

function sixDemo(s,page){
 let mode=page>=75&&page<=79?"max":page>=82?"avg":"min";
 let stage=page>=68&&page<=72?(page===72?5:page-68):page>=75&&page<=79?(page===79?5:page-75):page===82?0:page===83?5:[10,55,56,88].includes(page)?3:1;
 let view=[55,56,72,79,83,88].includes(page)?1:0;
 let steps;
 function draw(){
  const trace=sixTrees[mode],current=trace[stage],next=trace[stage+1]?.merged;
  const selected=next?.children.map(n=>n.id)??[];
  const labels=labelsFor(current.groups,sixPoints.length);
  comparison(s.graphic,[
   ["原例六点位置",host=>scatter(host,{points:sixPoints,labels,names,tight:true,label:"按当前步分组的六个点",size:5})],
   view===0?["当前距离矩阵",host=>matrixView(host,current.groups,(a,b)=>linkageDistance(a,b,mode,sixMatrix),groupName,selected)]
    :["合并高度与切割",host=>dendrogram(host,trace,stage)]
  ]);
  const {merged}=current;
  const detail=merged?"已合并 "+merged.children.map(n=>groupName(n)).join(" 与 ")+"，高度 "+number(merged.height,3)+"。":"初始时各点独占一簇。";
  const forecast=next?"下一步连接 "+next.children.map(n=>groupName(n)).join(" 与 ")+"。":"本轮所有对象已合为一个簇。";
  const tie=next&&merged&&Math.abs(merged.height-next.height)<1e-10?" 当前处于同高平局，用合并轮次查看中间态。":"";
  explain(s,detail+forecast+tie,[["剩余簇数",current.groups.length],["下一合并高度",next?number(next.height,3):"—"]]);
 }
 chooseExt(s.controls,"连接规则",linkedModes.slice(0,3),mode,v=>{mode=v;steps.stop();draw();});
 chooseExt(s.controls,"右侧图示",[[0,"矩阵"],[1,"树状图"]],view,v=>{view=v;steps.stop();draw();});
 steps=stepsExt(s.steps,["六个单点","第一次合并","第二次合并","第三次合并","第四次合并","第五次合并"],v=>{stage=v;draw();},940);
 steps.go(stage);
}

const matrixPoints=seededGroups([[13,25,4,4,2],[31,13,5,4,3],[34,72,8,5,3],[79,52,5,8,2],[49,17,4,4,2]],16);
const matrixData=distances(matrixPoints);
const matrixGroups=Array.from({length:5},(_,i)=>({id:20+i,members:matrixPoints.flatMap((p,j)=>p[2]===i?[j]:[])}));
const matrixStates=[matrixPoints.map((_,i)=>({id:i,members:[i]})),matrixGroups,[matrixGroups[0],{id:25,members:[...matrixGroups[1].members,...matrixGroups[4].members]},matrixGroups[2],matrixGroups[3]]];
const matrixName=n=>n.id<20?point(n.id):n.id===25?"C2∪C5":"C"+(n.id-19);

function matrixSteps(s,page){
 let mode="min",stage=page<=59?0:page===62?3:page-59;
 let step;
 function draw(){
  const nodes=matrixStates[Math.min(2,Math.max(0,stage-1))];
  const measure=(a,b)=>linkageDistance(a,b,mode,matrixData);
  comparison(s.graphic,[
   ["当前簇",host=>scatter(host,{points:matrixPoints,labels:labelsFor(nodes,matrixPoints.length),names:matrixPoints.map((_,i)=>{
    const group=nodes.find(g=>g.members[0]===i);
    return group?matrixName(group):"";
   }),tight:true,label:"用于计算簇间距离的模拟对象",size:5})],
   ["距离矩阵",host=>matrixView(host,nodes,measure,matrixName,stage===2?[21,24]:stage===3?[25]:[])]
  ]);
  const a=measure(matrixGroups[0],matrixGroups[1]),b=measure(matrixGroups[0],matrixGroups[4]);
  const message=[
   "由原示意图重画 12 个对象，初始每个对象占据一行一列。",
   "对照原示意图的 C1 至 C5，共有五簇。表中数值按模拟坐标计算。",
   "高亮 C2、C5 对应的最小距离。下一步合并这两簇。",
   "删除 C2、C5 的旧行列。C1 到新簇的距离等于 "+(mode==="min"?"min":"max")+"("+number(a)+", "+number(b)+") = "+number(measure(matrixGroups[0],matrixStates[2][1]))+"。"
  ];
  explain(s,message[stage],[["矩阵大小",nodes.length+" × "+nodes.length]]);
 }
 chooseExt(s.controls,"簇间距离",linkedModes.slice(0,2),mode,v=>{mode=v;step.stop();draw();});
 step=stepsExt(s.steps,["单点矩阵","得到五簇","找到 C2、C5","更新行列"],v=>{stage=v;draw();},1120);
 step.go(stage);
}

function linkage(s,page){
 const points=[[9,14],[18,34],[28,26],[39,16],[54,31]];
 const a={members:[0,1,2],center:mean(points.slice(0,3))},b={members:[3,4],center:mean(points.slice(3))};
 const matrix=distances(points);
 const initial=page>=64&&page<=67?page-64:page===85?4:0;
 function draw(i){
  const mode=linkedModes[i][0];
  const pairs=a.members.flatMap(x=>b.members.map(y=>[x,y,matrix[x][y]])).sort((x,y)=>x[2]-y[2]);
  const edges=i===0?[pairs[0]]:i===1?[pairs.at(-1)]:i===2?pairs:[];
  scatter(s.graphic,{points,centers:i>=3?[a.center,b.center]:[],labels:[0,0,0,1,1],edges,names:points.map((_,j)=>point(j)),label:linkedModes[i][1]+"定义对应的距离",size:5});
  const notes=["只使用最近跨簇点对。","只使用最远跨簇点对。","图中六条跨簇边参与等权平均。","比较两个菱形之间的欧氏距离。","用两个簇的大小及质心差计算合并后的 SSE 增量。"];
  s.formula.replaceChildren();
  math(s,linkedModes[i][1],formulas[mode]);
  explain(s,notes[i],[[i===4?"ΔSSE":"簇间距离",number(linkageDistance(a,b,mode,matrix))]]);
 }
 chooseExt(s.controls,"连接定义",linkedModes.map(([,name],i)=>[i,name]),initial,draw);
 draw(initial);
}

const shapeCache=new Map();
function shapeData(kind,bridge){
 const key=kind+":"+bridge;
 if(shapeCache.has(key))return shapeCache.get(key);
 let points;
 if(kind===0)points=geometry(2).filter((_,i)=>i%2===0);
 else if(kind===1){
  points=seededGroups([[13,35,8,10,16],[76,35,8,10,16]],44);
  if(bridge)points=points.concat(Array.from({length:8},(_,i)=>[23+i*6,35+Math.sin(i)*2,-1]));
 }else points=seededGroups([[21,34,21,5,24],[59,57,7,6,10],[63,20,6,6,10]],28);
 const matrix=distances(points),k=kind===2?3:2;
 const fits=Object.fromEntries(linkedModes.map(([mode])=>[mode,hierarchy(matrix,mode,points,k).at(-1)]));
 const data={points,k,fits};
 shapeCache.set(key,data);
 return data;
}

function shapeStudy(s,page){
 const kind=page===73?0:page===74||page===80||page===84?1:2;
 let bridge=page!==84;
 let mode=page===73||page===74?"min":page===84?"avg":"max";
 const headline=mode=>linkedModes.find(([id])=>id===mode)[1];
 function draw(){
  const {points,k,fits}=shapeData(kind,bridge);
  scatter(s.graphic,{points,labels:labelsFor(fits[mode].groups,points.length),label:headline(mode)+"的 "+k+" 簇",size:4.2});
  explain(s,["弯曲的模拟点带，比较相同 K 下的分组。","点集两端各有一团。打开或关闭中间桥接点，观察连接规则的变化。","横向拉长的一团与两团小簇。在同一 K 上检查大簇是否被拆开。"][kind],[["点数",points.length],["切树后簇数",k]]);
 }
 chooseExt(s.controls,"连接规则",linkedModes,mode,v=>{mode=v;draw();});
 if(kind===1)chooseExt(s.controls,"桥接点",[[false,"移除桥接点"],[true,"加入桥接点"]],bridge,v=>{bridge=v;draw();});
 draw();
}

const wardTree=hierarchy(distances(sixPoints),"ward",sixPoints);

function fourRules(s){
 function draw(k){
  comparison(s.graphic,[...linkedModes.slice(0,3),linkedModes[4]].map(([key,title])=>[title,host=>{
   const tree=key==="ward"?wardTree:sixTrees[key];
   const cut=tree[sixPoints.length-k];
   scatter(host,{points:sixPoints,labels:labelsFor(cut.groups,sixPoints.length),names,tight:true,label:title+"切成 "+k+" 簇",size:5.5});
  }]));
  explain(s,"MIN、MAX、组平均使用原始矩阵。Ward 用重绘坐标计算合并的 SSE 增量。颜色显示切树后的组别。",[["切树后簇数",k]]);
 }
 rangeExt(s.controls,"切树后簇数",2,5,1,3,draw);
 draw(3);
}

function direction(s){
 const points=sixPoints;
 let mode=0,stage=0;
 const merges=sixTrees.max;
 const divided=[[points.map((_,i)=>i)]];
 while(divided.at(-1).length<points.length){
  const groups=divided.at(-1);
  const biggest=groups.reduce((a,b)=>b.length>a.length?b:a);
  const extent=axis=>Math.max(...biggest.map(i=>points[i][axis]))-Math.min(...biggest.map(i=>points[i][axis]));
  const axis=Number(extent(1)>extent(0));
  const order=[...biggest].sort((i,j)=>points[i][axis]-points[j][axis]);
  const n=Math.ceil(order.length/2);
  divided.push(groups.flatMap(g=>g===biggest?[order.slice(0,n),order.slice(n)]:[g]));
 }
 function draw(){
  const groups=mode===0?merges[stage].groups:divided[stage].map(members=>({members}));
  scatter(s.graphic,{points,labels:labelsFor(groups,points.length),names,label:mode?"自顶向下拆分":"自底向上凝聚",size:5});
  explain(s,mode?"示例策略：取最大的簇，沿坐标跨度较宽的方向按中位顺序拆开。":"沿用原例六点距离矩阵，使用 MAX 合并最近的两簇。",[["当前簇数",groups.length]]);
 }
 chooseExt(s.controls,"构建方向",[[0,"凝聚"],[1,"分裂"]],mode,v=>{mode=v;step.go(0);});
 const step=stepsExt(s.steps,["起点","第一轮","第二轮","第三轮","第四轮","第五轮"],v=>{stage=v;draw();},900);
 draw();
}

function complexity(s){
 function draw(n){
  const cells=n*n;
  const pairs=n*(n-1)/2;
  const comparisons=n*(n-1)*(n+1)/6;
  tiles(s.graphic,[["矩阵存储",cells.toLocaleString()+" 个元素",pairs.toLocaleString()+" 对不同对象"],["重复全扫",comparisons.toLocaleString()+" 次候选比较","按各轮簇数 m 对 C(m,2) 求和"]]);
  explain(s,"按对称矩阵只存一半可节省常数。扫描开销与更新成本取决于实现。");
 }
 rangeExt(s.controls,"对象数 N",10,400,10,100,draw);
 math(s,"重复扫描上三角",'<mrow><munderover><mo>∑</mo><mrow><mi>m</mi><mo>=</mo><mn>2</mn></mrow><mi>N</mi></munderover><mfrac><mrow><mi>m</mi><mo>(</mo><mi>m</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac><mo>=</mo><mi>O</mi><mo>(</mo><msup><mi>N</mi><mn>3</mn></msup><mo>)</mo></mrow>');
 draw(100);
}

function nested(s){
 const points=[[10,47],[20,15],[42,31],[63,31]];
 const traditional=hierarchy([[0,6,6,6],[6,0,2,4],[6,2,0,4],[6,4,4,0]],"max");
 const simultaneous=hierarchy([[0,2,6,6],[2,0,6,6],[6,6,0,2],[6,6,2,0]],"max");
 function draw(tied){
  const trace=tied?simultaneous:traditional;
  comparison(s.graphic,[
   ["合并后得到的簇",host=>scatter(host,{points,labels:labelsFor(trace[2].groups,points.length),names:names.slice(0,4),tight:true,size:5,label:"四点的两个当前簇"})],
   ["簇的嵌套历史",host=>dendrogram(host,trace,2)]
  ]);
  explain(s,tied?"p1、p2 和 p3、p4 在同一高度分别合并。这两次独立合并可以一起显示。":"p2、p3 先合并，然后 p4 加入，最后再纳入 p1。每一步只产生一个新簇。");
 }
 chooseExt(s.controls,"同一层能否并行合并",[[false,"逐一合并"],[true,"同高度并列合并"]],false,draw);
 draw(false);
}

export function hierarchical(host,page){
 const s=board(host,page);
 if(page===10){nested(s);return;}
 if(page===54){navigation(s,[["读树","树枝与合并高度",55],["看计算","原始距离矩阵",59],["比连接","同一组点用不同规则",63]]);return;}
 if(page===57){direction(s);return;}
 if(page>=58&&page<=62){matrixSteps(s,page);return;}
 if((page>=63&&page<=67)||page===85){linkage(s,page);return;}
 if(page===86){fourRules(s);return;}
 if([73,74,80,81,84].includes(page)){shapeStudy(s,page);return;}
 if(page===87){complexity(s);return;}
 sixDemo(s,page);
}
