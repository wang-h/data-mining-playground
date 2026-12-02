import {E,chooseExt,stepsExt,svgExt,circleExt,txtExt,rangeExt,explain,plot,seededExt,tiles} from "../lecture-2/scene.js";
import {board,comparison,scatter,math,navigation,number,point} from "./visuals.js";
import {bisect,distances,geometry,hierarchy,labelsFor,lloyd,mean,plusPlus,seededGroups,tenGroups,threeGroups,color} from "./model.js";

const clusterTitles=["不同尺寸","不同密度","非球形"];
const sourceNote="教学模拟，保持原例的点团布局与比较顺序。";
const choicePoints=seededGroups([[49,68,22,16,48],[31,23,6,6,14],[67,23,6,6,14]],82);
const common=[choicePoints[4],choicePoints[52],choicePoints[65]];
const crowded=[choicePoints[3],choicePoints[11],choicePoints[48]];
const other=[threeGroups[0],threeGroups[7],threeGroups[19]];
const sseFormula='<mrow><mi>SSE</mi><mo>=</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>K</mi></munderover><munder><mo>∑</mo><mrow><mi>x</mi><mo>∈</mo><msub><mi>C</mi><mi>k</mi></msub></mrow></munder><msup><mrow><mo>‖</mo><mi>x</mi><mo>−</mo><msub><mi>μ</mi><mi>k</mi></msub><mo>‖</mo></mrow><mn>2</mn></msup></mrow>';

const stopPoints=seededGroups([[49,64,20,15,108],[23,22,6,6,26],[75,22,6,6,26]],7);

function lloydDemo(s,page){
 const seededExample=page>=26;
 const compareSeeds=page===26||page===29;
 const points=seededExample?choicePoints:page===24?stopPoints:threeGroups;
 const initialSeeds=page===24?[points[0],points[7],points[19]]:other;
 const fits=seededExample?[lloyd(points,common),lloyd(points,crowded)]
  :page===24?[lloyd(points,initialSeeds),lloyd(points,initialSeeds,.01)]:[lloyd(points,initialSeeds)];
 let mode=Number(page>=28),iteration=-1,stepper;
 function render(state){
  const animate=state===iteration+1&&iteration>=0;
  iteration=state;
  const fitted=fits[mode];
  const round=compareSeeds?fitted.length-1:Math.max(0,Math.floor((iteration-1)/2));
  const fit=fitted[round];
  const update=iteration%2===0||compareSeeds;
  const initial=!compareSeeds&&iteration===0;
  const opts={points,labels:initial?[]:fit.labels,centers:initial?fit.centers:update?fit.updated:fit.centers,
   from:update&&!initial&&!compareSeeds?fit.centers:[],animate,label:initial?"初始中心":"第 "+fit.iteration+" 轮 K 均值",
   names:points.map((_,i)=>page===29?({0:"A",48:"B",62:"C"}[i]||""):"")};
  if(page===26){
   const outcomes=fits.map(trace=>trace.at(-1));
   comparison(s.graphic,[
    ["原始点",host=>scatter(host,{points,tight:true,label:"待分组的点"})],
    ...outcomes.map((value,i)=>[(i?"起点乙":"起点甲")+" · SSE "+number(value.sse,1),
     host=>scatter(host,{points,labels:value.labels,centers:value.updated,tight:true,label:i?"较高 SSE 的稳定结果":"较低 SSE 的稳定结果"})])
   ]);
  }else if(page===25){
   comparison(s.graphic,[
    ["本轮分组",host=>scatter(host,{...opts,tight:true})],
    ["每轮更新后的 SSE",host=>plot(host,"SSE 随迭代次数变化",fitted.slice(0,Math.max(fit.iteration,1)).map((value,i)=>[i+1,value.sse,i===round?8:4,color(0)]),
     {xMin:1,xMax:Math.max(2,fitted.length),yMin:0,yMax:Math.max(...fitted.map(f=>f.sse))*1.1,xlabel:"迭代",ylabel:"SSE"},undefined,color(0))]
   ]);
  }else scatter(s.graphic,opts);
  const info=page===26?"同一数据分别从两个起点运行到稳定。":initial?"菱形是起点。下一步用距离给样本上色。":compareSeeds?"可切换起点并比较同一组点的收敛结果。":update?"新菱形是当前簇均值，虚线连到旧中心。":"点按最近的当前中心分配。";
  const facts=initial?[["初始中心",3]]:[["轮次",fit.iteration],["更换归属",fit.changes],["SSE",number(update?fit.sse:fit.assignedSse,1)]];
  if(page===24)facts.push(["在第几轮停止",fitted.length]);
  explain(s,info+" "+sourceNote,page===26?[]:facts);
 }
 function setStepper(start){
  stepper?.stop();
  s.steps.replaceChildren();
  iteration=-1;
  const labels=["选中心",...fits[mode].flatMap(({iteration:i})=>[`第 ${i} 轮分配`,`第 ${i} 轮更新`])];
  stepper=stepsExt(s.steps,labels,render,750);
  stepper.go(Math.min(start,labels.length-1));
 }
 if(compareSeeds){
  if(page===29)chooseExt(s.controls,"初始中心",[[0,"三个区域各一个"],[1,"两个挤在上方"]],mode,v=>{mode=v;render(0);});
  render(0);
  return;
 }
 if(page===24)chooseExt(s.controls,"停止规则",[[0,"归属完全稳定"],[1,"变动不超过 1%"]],0,v=>{mode=v;setStepper(0);});
 if(seededExample)chooseExt(s.controls,"初始中心",[[0,"三个区域各一个"],[1,"两个挤在上方"]],mode,v=>{mode=v;setStepper(0);});
 setStepper(page===21||seededExample?0:page===22?2*fits[mode].length:page===23?3:2);
}

function probability(s){
 let k=10,n=30;
 function draw(){
  let approx=1,exact=1;
  for(let i=0;i<k;i++){
   approx*=((i+1)/k);
   exact*=((i+1)*n)/(k*n-i);
  }
  const cols=Math.ceil(k/2);
  const spacing=550/cols;
  const marks=Array.from({length:k},(_,i)=>{
   const x=35+spacing*(i%cols+.5),y=40+64*Math.floor(i/cols);
   let dots=circleExt(x,y,21,"#f0f6fc",'stroke="#adc6df"');
   [[-9,8],[11,9],[3,-11],[-12,-6],[0,0]].forEach(([dx,dy],j)=>{
    dots+=circleExt(x+dx,y+dy,j===4?4.8:2.3,j===4?color(i):"#a3bad2");
   });
   return dots+txtExt(x,y+36,"簇 "+(i+1),'font-size="13"');
  }).join("");
  s.graphic.innerHTML=svgExt(marks,"0 0 620 147","抽到每个真簇恰好一个点");
  explain(s,"每簇等大且样本够多时，用独立等概率抽样近似不放回抽样。",[["近似概率",approx.toPrecision(4)],["不放回精确概率",exact.toPrecision(4)]]);
 }
 rangeExt(s.controls,"簇数 K",2,14,1,k,v=>{k=v;draw();});
 rangeExt(s.controls,"每簇样本数 n",2,100,1,n,v=>{n=v;draw();});
 math(s,"恰好覆盖全部簇",'<mrow><msub><mi>P</mi><mtext>近似</mtext></msub><mo>=</mo><mfrac><mrow><mi>K</mi><mo>!</mo></mrow><msup><mi>K</mi><mi>K</mi></msup></mfrac><mspace width="1em"/><msub><mi>P</mi><mtext>精确</mtext></msub><mo>=</mo><mfrac><msup><mi>n</mi><mi>K</mi></msup><mrow><mo>(</mo><mfrac linethickness="0"><mrow><mi>K</mi><mi>n</mi></mrow><mi>K</mi></mfrac><mo>)</mo></mrow></mfrac></mrow>');
 draw();
}

function tenDemo(s,page){
 const inner=Array.from({length:10},(_,i)=>Array.from({length:12},(_,j)=>i*12+j).reduce((best,index)=>
  (i<5?tenGroups[index][1]<tenGroups[best][1]:tenGroups[index][1]>tenGroups[best][1])?index:best));
 const configs=[
  Array.from({length:10},(_,i)=>i*12),
  inner,
  [0,5,12,17,35,48,62,64,86,110]
 ];
 let selected=page-31,stage=page===31?0:1;
 let step;
 function draw(){
  const points=tenGroups,initial=configs[selected].map(i=>points[i]);
  const fit=lloyd(points,initial).at(-1);
  const labels=stage===2?fit.labels:points.map(p=>p[2]);
  scatter(s.graphic,{points,labels,centers:stage===0?[]:stage===1?initial:fit.updated,label:"十簇点集与初始化比较"});
  explain(s,stage===0?"颜色表示生成时的十个组。":stage===1?"菱形表示用于初始化的样本。":"颜色现在表示迭代收敛后得到的分组。"+sourceNote,stage===2?[["SSE",number(fit.sse,1)]]:[]);
 }
 chooseExt(s.controls,"初始中心分布",[[0,"每簇各一个"],[1,"成对分布"],[2,"分布不均"]],selected,v=>{selected=v;step.stop();draw();});
 step=stepsExt(s.steps,["原点集","加中心","看结果"],i=>{stage=i;draw();},900);
 step.go(stage);
}

function randomCenters(points,k,seed){
 const random=seededExt(seed);
 const candidates=[...points];
 return Array.from({length:k},()=>candidates.splice(Math.floor(random()*candidates.length),1)[0]);
}

function initialization(s){
 const points=threeGroups.filter((_,i)=>i%2===0),k=3;
 const mat=distances(points);
 const byTree=hierarchy(mat,"max",null,k).at(-1).groups.map(g=>mean(g.members.map(i=>points[i])));
 const bySplit=bisect(points,k).at(-1).groups.map(g=>mean(g.indices.map(i=>points[i])));
 let seed=28;
 function draw(){
  const fits=[
   ["一次随机",lloyd(points,randomCenters(points,k,seed)).at(-1)],
   ["六次重启取最小",Array.from({length:6},(_,i)=>lloyd(points,randomCenters(points,k,seed+i)).at(-1)).reduce((a,b)=>b.sse<a.sse?b:a)],
   ["K-means++",lloyd(points,plusPlus(points,k,seed).centers).at(-1)],
   ["层次聚类起点",lloyd(points,byTree).at(-1)],
   ["二分聚类起点",lloyd(points,bySplit).at(-1)]
  ];
  tiles(s.graphic,fits.map(([name,fit])=>[name,"SSE "+number(fit.sse,1),"迭代 "+fit.iteration+" 轮"]));
  explain(s,"全部方法使用相同的点集和 K=3。层次法与二分法先求三个簇作为 Lloyd 的起点。");
 }
 rangeExt(s.controls,"随机种子",1,60,1,seed,v=>{seed=v;draw();});
 draw();
}

function plusDemo(s){
 const points=threeGroups.filter((_,i)=>i%2===0);
 let seed=18,stage=0;
 let step;
 function draw(){
  const {trace}=plusPlus(points,3,seed);
  const {chosen,indices,probabilities}=trace[stage];
  const largest=Math.max(...probabilities);
  const labels=probabilities.map(p=>p>=largest*.55?1:-1);
  scatter(s.graphic,{points,labels,centers:indices.map(i=>points[i]),focus:chosen,names:points.map((_,i)=>i===chosen?point(i):""),label:"颜色表示较高的抽中概率"});
  explain(s,stage?"橙点的概率至少为本轮最高概率的 55%，黑圈圈出实际抽中的点。":"第一个中心等概率抽取。黑圈圈出本轮抽中样本。",[["已选中心",indices.length],["抽中",point(chosen)],["抽中点的概率",number(probabilities[chosen]*100,2)+"%"]]);
 }
 rangeExt(s.controls,"随机种子",1,90,1,seed,v=>{seed=v;step.stop();draw();});
 step=stepsExt(s.steps,["均匀抽样","距第一中心","距最近中心"],v=>{stage=v;draw();},850);
 math(s,"后续抽样概率",'<mrow><mi>P</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><msup><mi>D</mi><mn>2</mn></msup><mrow><munder><mo>∑</mo><mi>y</mi></munder><msup><mi>D</mi><mn>2</mn></msup><mo>(</mo><mi>y</mi><mo>)</mo></mrow></mfrac><mspace width="1em"/><mi>D</mi><mo>=</mo><mtext>到最近中心的距离</mtext></mrow>');
 draw();
}

let bisections;
export function bisectDemo(host,page){
 const s=board(host,page);
 bisections??=bisect(tenGroups,11);
 let previous=-2;
 function draw(round){
  const data=bisections[round];
  const labels=labelsFor(data.groups,tenGroups.length);
  const priorLabels=round===previous+1&&previous>=0?labelsFor(bisections[previous].groups,tenGroups.length):null;
  previous=round;
  scatter(s.graphic,{points:tenGroups,labels,priorLabels,label:round?"第 "+round+" 轮二分后的点集":"初始化的一个簇"});
  const metrics=[["当前簇数",data.groups.length],["总 SSE",number(data.sse,1)]];
  if(round)metrics.push(["本轮减少",number(bisections[round-1].sse-data.sse,1)],["被拆簇样本",data.split.indices.length+" → "+data.children.map(g=>g.indices.length).join(" + ")]);
  explain(s,(round?"挑上一轮 SSE 最大且可拆的簇，运行六次 K=2，保留 SSE 最小的分裂。":"把所有样本先放进同一个簇。")+" "+sourceNote,metrics);
 }
 const step=stepsExt(s.steps,["一个簇",...Array.from({length:10},(_,i)=>"第 "+(i+1)+" 轮")],draw,820);
 step.go(page-36);
}

const remedies=new Map();
function remedy(kind){
 if(remedies.has(kind))return remedies.get(kind);
 const points=geometry(kind);
 const count=kind===2?2:3;
 const direct=lloyd(points,plusPlus(points,count,77).centers).at(-1);
 const fine=lloyd(points,plusPlus(points,kind===2?12:10,77).centers).at(-1);
 const sub=fine.updated.map((_,c)=>points.flatMap((p,i)=>fine.labels[i]===c?[p]:[])).filter(members=>members.length);
 const matrix=sub.map(a=>sub.map(b=>Math.min(...a.flatMap(p=>b.map(q=>Math.hypot(p[0]-q[0],p[1]-q[1]))))));
 const groupMap=labelsFor(hierarchy(matrix,"min",null,count).at(-1).groups,sub.length);
 const labelOf=new Map();
 sub.forEach((list,i)=>list.forEach(p=>labelOf.set(p,groupMap[i])));
 const merged=points.map(p=>labelOf.get(p));
 const value={points,direct,fine,merged,count};
 remedies.set(kind,value);
 return value;
}

export function limitDemo(host,page){
 const s=board(host,page);
 if(page===47){
  const options=E("div");
  s.side.append(options);
  tiles(options,clusterTitles.map((name,i)=>[name,"第 "+(48+i)+" 页 ↗"]),{select:i=>{location.hash="#p"+(48+i);}});
  function draw(outlier){
   const points=threeGroups.concat(outlier?[[125,82]]:[]);
   const fit=lloyd(points,[points[4],points[52],points[65]]).at(-1);
   scatter(s.graphic,{points,labels:fit.labels,centers:fit.updated,focus:outlier?points.length-1:-1,label:"加入离群点对均值的影响"});
   explain(s,"黑圈标记加入的远端点。留意最近的簇质心如何被它拉动。",[["SSE",number(fit.sse,1)],["样本量",points.length]]);
  }
  chooseExt(s.controls,"数据预处理",[[false,"原点集"],[true,"加入离群点"]],false,draw);
  draw(false);
  return;
 }
 const kind=(page-48)%3;
 const {points,direct,fine,merged,count}=remedy(kind);
 function draw(mode){
  const labels=[points.map(p=>p[2]),direct.labels,fine.labels,merged][mode];
  const centers=mode===1?direct.updated:mode===2?fine.updated:[];
  scatter(s.graphic,{points,labels,centers,label:clusterTitles[kind]+"点集："+["生成组","直接分组","细分","合并子簇"][mode]});
  explain(s,["颜色是独立的生成组。","菱形为质心，颜色是最近中心得到的组。","扩大 K，先分成结构更简单的子簇。","取两个子簇跨簇点的最短距离，逐步合并到目标簇数。结果仍依赖样本的几何结构。"][mode]+" "+sourceNote,[["目标簇数",count],["当前簇数",new Set(labels).size]]);
 }
 const step=stepsExt(s.steps,["生成组","直接 K 均值","细分子簇","单链合并"],draw,950);
 step.go(page>=51?2:1);
}

export function partition(host,page){
 const s=board(host,page);
 if(page===20){
  navigation(s,[["迭代","分配与更新",21],["SSE","用目标比较两轮",25],["初始化","改善起点覆盖",35],["二分","从一个大簇开始",36]]);
 }else if(page<=29){
  if(page===25)math(s,"簇内平方误差和",sseFormula);
  lloydDemo(s,page);
 }else if(page===30)probability(s);
 else if(page<=33)tenDemo(s,page);
 else if(page===34)initialization(s);
 else plusDemo(s);
}

export {sseFormula};
