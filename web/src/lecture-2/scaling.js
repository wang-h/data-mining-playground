import {E,chooseExt,rangeExt,checkboxExt,lessonScene,explain,showTable,formulaExt,plot,bars,steps,lineExt,fmtExt,seededExt,C} from "./scene.js";
import {distribution,mean,variance,norm,distance} from "./data.js";
import {iris} from "./iris.js";

export function scaleDistance(host,page){
  const s=lessonScene(host,"保留单位变化前后的两个分量");
  let unit="分钟";
  chooseExt(s.controls,"比较方案",page===21?["分钟","秒"]:["分钟","秒","Min-Max"],unit,v=>{unit=v;draw()});
  function draw(){
    const delta=unit==="分钟"?[10,1]:unit==="秒"?[600,1]:[.5,.5];
    showTable(s,["维度","两资料相差","平方贡献"],[
      ["时长",delta[0]+(unit==="Min-Max"?"":unit),delta[0]**2],["例题数",delta[1],delta[1]**2]
    ]);
    const sum=delta.reduce((total,v)=>total+v*v,0);
    explain(s,unit==="Min-Max"?"用三条资料的范围 10–30 分钟、1–3 道分别缩放后，两个分量的差都是 0.5。转成秒本身无助于平衡贡献。":"示例比较 A=(10 分钟, 1 道) 与 B=(20 分钟, 2 道)。同一对资料只换时间单位，距离平方就变了。",
      [["距离平方",sum],["欧氏距离",fmtExt(norm(delta),3)]]);
  }
  draw();
}

export function minmax(host,page){
  const s=lessonScene(host,"固定训练范围 10–30，把原值映射到新轴上");
  let x=page===51?40:20;
  rangeExt(s.controls,page===51?"测试时长（分钟）":"待转换时长（分钟）",0,50,1,x,v=>{x=v;draw()});
  function draw(){
    const data=[10,20,30].map(v=>[String(v),"训练范围内",fmtExt((v-10)/20,2)]);
    const y=(x-10)/20;
    showTable(s,["时长（分钟）","来源","Min-Max"],[...data,[x,"当前选中的值",fmtExt(y,2)]],3);
    s.formula.replaceChildren();
    formulaExt(s.formula,"Min-Max = (原值 − 训练最小值) ÷ 训练极差",
      `<mrow><mfrac><mrow><mn>${x}</mn><mo>−</mo><mn>10</mn></mrow><mrow><mn>30</mn><mo>−</mo><mn>10</mn></mrow></mfrac><mo>=</mo><mn>${fmtExt(y,2)}</mn></mrow>`);
    explain(s,y<0||y>1?"当前值超出了训练取值范围，映射值也超出 [0,1]。继续沿用原来拟合的 10 和 30。":"原课件三个训练值映射为 0、0.5、1。训练范围固定，移动当前值即可验证。");
  }
  draw();
}

export function moments(host,page){
  const sample=page===96||page===97;
  const starting=sample?[10,20,30]:[10,10,30,30];
  const s=lessonScene(host,page===97?"区分个体方差与均值的波动":"先算均值，再用离差描述离散程度");
  let x=starting.at(-1),population=!sample,n=3;
  if(page!==97)rangeExt(s.controls,"改最后一条观测（分钟）",10,50,1,x,v=>{x=v;draw()});
  if(page===53||page===96)chooseExt(s.controls,"方差分母",[[true,"总体式 n"],[false,"样本式 n−1"]],population,v=>{population=v;draw()});
  if(page===97)rangeExt(s.controls,"样本均值涉及几条记录",1,20,1,n,v=>{n=v;draw()});
  function draw(){
    const values=[...starting.slice(0,-1),x],average=mean(values);
    const count=population?values.length:values.length-1,v=variance(values,count),sd=Math.sqrt(v);
    const data=page===54?[[10,"检查点"],[20,"检查点"],[30,"检查点"]]:values.map(v=>[v,"样本"]);
    showTable(s,["时长","类型","与均值的差",page===54?"z 得分":"平方离差"],data.map(([value,label])=>[
      value,label,fmtExt(value-average,2),page===54?(sd?fmtExt((value-average)/sd,3):"无法标准化"):fmtExt((value-average)**2,2)
    ]));
    if(page===97){
      explain(s,"按独立同分布抽样，个体方差估计为 100。均值由 n 个记录平均时，估计方差为 100/n。",
        [["样本均值方差",fmtExt(v/n,2)],["标准误",fmtExt(sd/Math.sqrt(n),2)]]);
    }else{
      explain(s,page===52?"只做中心化，原来分散的程度不会改变。现在每个值表示相对均值的偏离。":page===54?"z 反映距离均值有几个标准差。这里的 20 是展示转换的检查点，没有加入标准差的拟合。":`平方离差求和后除以 ${count}，开平方的结果回到分钟。`,
        [["均值",fmtExt(average,2)],["方差",fmtExt(v,3)],["标准差",fmtExt(sd,3)+" 分钟"]]);
    }
  }
  draw();
}

export function sameShape(host){
  const s=lessonScene(host,"用同一份 10、10、20、30、50 观察横轴的变化");
  let method="原始值";
  chooseExt(s.controls,"横轴尺度",["原始值","Min-Max","Z-score"],method,v=>{method=v;draw()});
  function draw(){
    const m=mean(distribution),sd=Math.sqrt(variance(distribution));
    const output=[...new Set(distribution)].map(v=>{
      const label=method==="Min-Max"?fmtExt((v-10)/40,2):method==="Z-score"?fmtExt((v-m)/sd,2):String(v);
      const count=distribution.filter(x=>x===v).length;
      return [label,count,count+" 次"];
    });
    bars(s.graphic,output,2);
    explain(s,"各柱的高度始终是出现次数。等比例移动、缩放横轴时，出现次数和稀疏/密集形状保留。");
  }
  draw();
}

export function encode(host,page){
  const s=lessonScene(host,page===56?"换编号，看无序类别的距离如何被制造":"观察完整独热编码的不同列");
  const labels=["分类","聚类","推荐"];
  let swap=false,other=1;
  if(page===56)checkboxExt(s.controls,"互换「聚类」和「推荐」的代号",false,v=>{swap=v;draw()});
  chooseExt(s.controls,"把分类和谁比较",[[1,"聚类"],[2,"推荐"]],other,v=>{other=v;draw()});
  function draw(){
    const ids=swap?[1,3,2]:[1,2,3],vectors=[[1,0,0],[0,1,0],[0,0,1]];
    if(page===56)showTable(s,["主题","人为指定的代号"],labels.map((name,i)=>[name,ids[i]]),other);
    else showTable(s,["主题","分类维度","聚类维度","推荐维度"],labels.map((name,i)=>[name,...vectors[i]]),other);
    explain(s,page===56?"换编号会改变数值差，主题之间的同异并没有变。":"每个类别只在自己的指示列上有一个 1。不同类别的完整独热向量点积为 0。",
      [[page===56?"编号绝对差":"独热 L2 距离",page===56?Math.abs(ids[other]-ids[0]):fmtExt(distance(vectors[0],vectors[other]),3)]]);
  }
  draw();
}

export function durationBins(host){
  const s=lessonScene(host,"测试短、中、长的区间边界");
  let time=19;
  rangeExt(s.controls,"待分箱时长（分钟）",0,35,1,time,v=>{time=v;draw()});
  function draw(){
    const index=time<10?0:time<20?1:2;
    showTable(s,["时长区间","箱标签","原例"],[
      ["< 10","短","9"],["[10,20)","中","10、11、19"],["≥ 20","长","20、30"]
    ],index);
    explain(s,"把数字换成区间标签后，同一个箱内的 11 和 19 无法再区分。",
      [["当前值",time+" 分钟"],["所在箱",["短","中","长"][index]]]);
  }
  draw();
}

export function irisBins(host){
  const s=lessonScene(host,"用 150 条花瓣测量验证原课件边界");
  const species=["山鸢尾","变色鸢尾","维吉尼亚鸢尾"],colors=[C.blue,C.orange,C.green];
  let mode="物种",low=2.5,high=5;
  chooseExt(s.controls,"散点颜色表示",["物种","长度分箱"],mode,v=>{mode=v;draw()});
  rangeExt(s.controls,"第一个边界（cm）",1.5,3,.1,low,v=>{low=v;draw()});
  rangeExt(s.controls,"第二个边界（cm）",4,6,.1,high,v=>{high=v;draw()});
  function draw(){
    const bin=x=>x<low?0:x<high?1:2;
    const counts=[0,0,0];
    const points=iris.map(([x,y,kind])=>{const group=bin(x);counts[group]++;return [x,y,3,colors[mode==="物种"?kind:group]]});
    plot(s.graphic,"鸢尾花花瓣长度与宽度，虚线为长度区间边界",points,
      {xMax:7,yMax:2.6,xlabel:"花瓣长度（cm）",ylabel:"花瓣宽度（cm）"},m=>
        [low,high].map(x=>lineExt(m.px(x),m.py(0),m.px(x),m.py(2.6),C.gray,'stroke-dasharray="5 4" stroke-width="2"')).join(""));
    const credit=E("p","lecture-one-legend");
    credit.append(document.createTextNode((mode==="物种"?species:["低","中","高"]).join(" / ")+" 对应蓝、橙、绿。数据来源 "));
    const link=E("a","","Fisher Iris · UCI（CC BY 4.0）");link.href="https://archive.ics.uci.edu/dataset/53/iris";link.target="_blank";link.rel="noopener";
    credit.append(link);s.graphic.append(credit);
    explain(s,"原课件默认边界是 2.5 和 5.0 cm。区间左端纳入、右端不纳入。移动边界会改变箱内计数，物种标签不受影响。",
      [["低箱",counts[0]],["中箱",counts[1]],["高箱",counts[2]]]);
  }
  draw();
}

const samples=(()=>{
  const random=seededExt(240);
  return [0,...[4.6,7.5,9.3,14.8].flatMap(c=>Array.from({length:12},()=>c+(random()-.5)*.92)),20].sort((a,b)=>a-b);
})();
function splitBins(values,k,method){
  if(method==="等宽"){
    const lo=values[0],step=(values.at(-1)-lo)/k;
    return {groups:values.map(v=>Math.min(k-1,Math.floor((v-lo)/step))),edges:Array.from({length:k-1},(_,i)=>lo+(i+1)*step)};
  }
  if(method==="等频"){
    const groups=values.map((_,i)=>Math.floor(i*k/values.length));
    return {groups,edges:values.flatMap((v,i)=>i&&groups[i]!==groups[i-1]?[(values[i-1]+v)/2]:[])};
  }
  let centers=Array.from({length:k},(_,i)=>values[Math.round((i+.5)*(values.length-1)/k)]);
  const assign=()=>values.map(v=>centers.reduce((best,c,i)=>Math.abs(v-c)<Math.abs(v-centers[best])?i:best,0));
  for(let pass=0;pass<15;pass++){
    const grouping=assign();
    centers=centers.map((c,i)=>{const group=values.filter((_,j)=>grouping[j]===i);return group.length?mean(group):c});
  }
  return {groups:assign(),edges:centers.slice(1).map((c,i)=>(c+centers[i])/2)};
}

export function compareBins(host,page){
  const s=lessonScene(host,"同一批点在不同区间规则下的分布");
  let method=page===60?"等宽":"等频",outliers=true,k=4;
  if(page===61)chooseExt(s.controls,"分箱规则",["等宽","等频","聚类"],method,v=>{method=v;draw()});
  checkboxExt(s.controls,"包含两个极端点",outliers,v=>{outliers=v;draw()});
  rangeExt(s.controls,"箱数",2,6,1,k,v=>{k=v;draw()});
  function draw(){
    const data=outliers?samples:samples.slice(1,-1);
    const {groups,edges}=splitBins(data,k,method),counts=Array(k).fill(0),colors=[C.blue,C.orange,C.green,C.red,"#6169a6","#6e7884"];
    groups.forEach(i=>counts[i]++);
    plot(s.graphic,"四簇模拟点、极端值和分箱边界",data.map((x,i)=>[x,.15+(i%11)/13,4,colors[groups[i]]]),
      {xMax:20,yMax:1,xlabel:"要离散化的属性",ylabel:"辅助散布（示意）",grid:4},
      m=>edges.map(x=>lineExt(m.px(x),m.py(0),m.px(x),m.py(1),C.gray,'stroke-dasharray="5 4"')).join(""));
    explain(s,"模拟四个密集簇。等宽以极差定宽，等频按排序分配个数，聚类按一维中心分组。虚线标示边界。",
      counts.map((n,i)=>["箱 "+(i+1),n+" 条"]));
  }
  draw();
}
