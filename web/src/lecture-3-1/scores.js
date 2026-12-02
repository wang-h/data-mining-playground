import {E,buttonExt,chooseExt,rangeExt,lessonScene,tiles,explain,showTable,go,cover,tableStudy,
  plot,plotFrameExt,svgExt,txtExt,lineExt,circleExt,rectExt,formulaExt,fmtExt,seededExt,C} from "../lecture-2/scene.js";
import {customers,pairCounts,impurity,splitScore,counts,splitIncome,sortedIncome,thresholds,total} from "./data.js";

const metricNames=["基尼","熵","分类误差"];
const colors=[C.blue,C.orange,C.green];
const f=(value,n=4)=>fmtExt(Math.abs(value)<1e-10?0:value,n);
const format=values=>"("+values.join("、")+")";

export function curves(host,page){
  const s=lessonScene(host,"同一组类别比例下比较曲线和结点构成");
  let n=2,p=50,metric=page===42?"熵":page===48?"分类误差":"基尼";
  const showAll=page===25||page===50;
  if(page===29||page===42||page===48)chooseExt(s.controls,"类别数",[[2,"两类"],[3,"三类"],[4,"四类"]],n,k=>{n=k;draw()});
  rangeExt(s.controls,"第一类比例 (%)",0,100,1,p,v=>{p=v;draw()});
  const distribution=i=>[i,...Array(n-1).fill((100-i)/(n-1))];
  function draw(){
    const active=showAll?metricNames:[metric];
    const top=showAll?1:metric==="熵"?Math.log2(n):1;
    const m=plotFrameExt({left:53,top:15,width:520,height:174,xMax:1,yMax:top,xlabel:"第一类比例 p",ylabel:"不纯度"});
    const art=active.map((name,j)=>{
      const values=Array.from({length:101},(_,i)=>[m.px(i/100),m.py(impurity(distribution(i),name))]);
      let line=values.map(([x,y],i)=>i?lineExt(...values[i-1],x,y,colors[j],'stroke-width="2"'):"").join("");
      line+=circleExt(m.px(p/100),m.py(impurity(distribution(p),name)),5,colors[j]);
      return line+txtExt(115+j*120,28,name,`fill="${colors[j]}" font-weight="700"`);
    }).join("");
    s.graphic.innerHTML=svgExt(m.s+art,"0 0 620 234","当前结点的类别比例与不纯度曲线");
    explain(s,"其余类别平分剩余比重。类比例均匀时达到上限。概率为零时熵贡献约定为零。",
      [["分布 (%)",distribution(p).map(x=>f(x,2)).join(" / ")],...active.map(name=>[name,f(impurity(distribution(p),name))])]);
  }
  draw();
}

export function nodeExamples(host,page){
  const s=lessonScene(host,"在同一结点里数第一类和第二类");
  const root=page===24?[[5,5],[9,1]]:[[0,6],[1,5],[2,4]];
  const metric=page===43?"熵":page===49?"分类误差":"基尼";
  let index=0;
  chooseExt(s.controls,"选一个结点",root.map((n,i)=>[i,n.join(" : ")]),index,v=>{index=v;draw()});
  function draw(){
    const count=root[index],chips=E("div","lecture-one-chips lecture-three-records");
    for(const [i,n] of count.entries())for(let j=0;j<n;j++)chips.append(E("span",i?"consequent":"antecedent","类别 "+(i+1)));
    s.graphic.replaceChildren(chips);
    explain(s,metric==="分类误差"?"多数类预测会错掉其余类别的记录。":"先数标签，再把各类数量除以结点记录数。类别越均匀，结点越混杂。",
      [["结点计数",format(count)],[metric,f(impurity(count,metric))]]);
  }
  draw();
}

export const giniMeaning=host=>tableStudy(host,"两个都叫基尼的量，各自解释什么？",
  ["领域","看什么","怎样理解"],[
    ["经济学","资源分配","描述分配不平等程度"],["分类决策树","结点类别比例","1−各类比例平方和"]
  ],["经济中的定义用来比较分布不平等。","本节只从当前结点标签计数计算基尼不纯度。"],"选择用法",1);

export function twoSplits(host,page){
  const s=lessonScene(host,"把原例的父、子结点放到同一张表");
  const compare=page===27;
  let variant=0;
  const initial=page===44?"熵":page===52?"分类误差":"基尼";
  let metric=initial;
  if(compare)chooseExt(s.controls,"选择候选",[[0,"条件甲"],[1,"条件乙"]],variant,v=>{variant=v;draw()});
  chooseExt(s.controls,"不纯度",metricNames,metric,v=>{metric=v;draw()});
  function draw(){
    const groups=page===51||page===52?[[3,0],[4,3]]:variant?[[4,2],[3,3]]:[[5,1],[2,4]];
    const {parent,before,after,gain}=splitScore(groups,metric);
    showTable(s,["位置","类别 1","类别 2","记录数","不纯度"],[
      ["父结点",...parent,total(parent),f(before)],
      ...groups.map((row,i)=>["子结点 "+(i+1),...row,total(row),f(impurity(row,metric))])
    ]);
    s.formula.replaceChildren();
    formulaExt(s.formula,"父结点不纯度 − 按人数加权的子结点不纯度",`<mtext>${f(before)} − ${f(after)} ≈ ${f(gain)}</mtext>`);
    explain(s,compare?"两种候选用同一个父结点、同一个指标。不是只选其中最纯的子结点。":"各子结点按记录数占比加权。计算保留完整精度，最后才四舍五入。",
      [["加权子结点不纯度",f(after)],["下降量",f(gain)]]);
  }
  draw();
}

export function byAttribute(host,page){
  const s=lessonScene(host,page===34||page===47?"从二十条原始记录重算车型的各组":"选择一个条件，观察二十条记录如何分组");
  const car=page===34||page===47;
  const options=car?["车型三路","家用／其余","运动／其余"]:["性别","车型三路","顾客编号"];
  let kind=page===45?"顾客编号":options[0];
  let metric=page===46||page===47?"熵":"基尼";
  chooseExt(s.controls,"划分方式",options,kind,v=>{kind=v;draw()});
  if(page===23||page===45)chooseExt(s.controls,"使用指标",metricNames,metric,v=>{metric=v;draw()});
  const raw=E("details","lecture-three-source-table");
  raw.append(E("summary","","展开原课件 20 条记录"));
  s.side.append(raw);
  let rawBuilt=false;
  raw.addEventListener("toggle",()=>{
    if(raw.open&&!rawBuilt){
      const rows=E("div","lecture-three-scroll");
      showTable({graphic:rows},["编号","性别","车型","尺码","类别"],customers);
      raw.append(rows);
      rawBuilt=true;
    }
  });
  function draw(){
    const names=kind==="性别"?["男","女"]:kind==="车型三路"?["家用","运动","豪华"]:
      kind==="顾客编号"?customers.map(row=>String(row[0])):kind==="家用／其余"?["其余","家用"]:["运动","其余"];
    const assignment=row=>kind==="性别"?row[1]:kind==="顾客编号"?String(row[0]):kind==="车型三路"?row[2]:
      row[2]===kind.split("／")[0]?row[2]:"其余";
    const partition=names.map(name=>customers.filter(row=>assignment(row)===name));
    const groups=partition.map(pairCounts);
    const {before,after,gain,splitInfo,ratio}=splitScore(groups,metric);
    if(kind==="顾客编号"){
      const chips=E("div","lecture-one-chips lecture-three-records");
      customers.forEach(([id,,,,label])=>chips.append(E("span",label===1?"antecedent":"consequent","ID "+id)));
      s.graphic.replaceChildren(chips);
    }else{
      showTable(s,["分支","类别 1","类别 2","分支大小",metric],groups.map(([a,b],i)=>[names[i],a,b,a+b,f(impurity([a,b],metric))]));
    }
    explain(s,kind==="顾客编号"?"每个已见编号各自形成纯叶。新编号不在原树的分支里，训练纯度不能替代独立检验。":
      "父结点有两类，各 10 条。加权不纯度和原例的计数表可以互相核对。",
      [["父结点",f(before)],["加权子结点",f(after)],["下降量",f(gain)],...(metric==="熵"?[["划分信息",f(splitInfo)],["增益率",f(ratio)]]:[])]);
  }
  draw();
}

export function thresholdLab(host,page){
  const s=lessonScene(host,"按收入排序，并从真实记录计算候选阈值");
  let index=page===39?1:page===38?0:page===41?6:3;
  rangeExt(s.controls,"候选阈值序号",1,thresholds.length,1,index+1,v=>{index=v-1;draw()});
  const scored=thresholds.map(t=>{
    const records=splitIncome(t),groups=records.map(counts);
    return {records,groups,...splitScore(groups)};
  });
  function draw(){
    const t=thresholds[index],{records,groups,after}=scored[index];
    const marks=E("div","lecture-one-chips lecture-three-records");
    sortedIncome.forEach(row=>{
      const mark=E("span",row[4]?"consequent":"antecedent",row[3]+(row[3]<=t?" · 左":" · 右"));
      mark.title="ID "+row[0]+"，"+(row[4]?"违约":"未违约");marks.append(mark);
    });
    if(page===41){
      const m=plotFrameExt({left:54,top:16,width:519,height:125,xMin:55,xMax:230,yMin:.25,yMax:.47,xlabel:"候选阈值（千）",ylabel:"加权基尼",grid:5});
      let art=m.s;
      for(const [i,v] of scored.entries()){
        const x=m.px(thresholds[i]),y=m.py(v.after);
        if(i)art+=lineExt(m.px(thresholds[i-1]),m.py(scored[i-1].after),x,y,C.blue);
        art+=circleExt(x,y,i===index?6:3,i===index?C.orange:C.blue);
      }
      s.graphic.innerHTML=svgExt(art,"0 0 620 182","11 个收入候选阈值及按原记录重算的加权基尼");
      s.graphic.append(marks);
    }else s.graphic.replaceChildren(marks);
    explain(s,records.some(r=>!r.length)?"这一侧为空，不形成有效切分。原表保留两端作对照。":
      "蓝色是真实未违约标签，橙色是真实违约标签。相邻不同取值用中点提出候选，移动后两侧重新计数。",
      [["当前阈值",t+" 千"],["左：未违约 / 违约",groups[0].join(" / ")],["右：未违约 / 违约",groups[1].join(" / ")],["加权基尼",f(after,3)]]);
  }
  draw();
}

export const limitations=host=>tableStudy(host,"什么时候小树有优势？",["优点","局限"],[
 ["小树路径可追踪","贪心选择未必全局最优"],["预测沿树执行","逐属性划分可能遗漏相互作用"],["停止或剪枝可控规模","轴对齐边界可能需要许多切分"]
],["路径中的条件可用于解释一次预测。","下一页用联合属性观察局限。","倾斜边界示意可以看到切分数快速增加。"]);

export function interaction(host,page){
  const s=lessonScene(host,"对照原例分数，并观察一个理想化四点示意");
  let use="X";
  const modes=page===55?["X","Y","X 和 Y","无关 Z"]:["X","Y","X 和 Y"];
  chooseExt(s.controls,"观察哪种条件",modes,use,v=>{use=v;draw()});
  function draw(){
    const points=[[0,0,0],[1,0,1],[0,1,1],[1,1,0]];
    const shown=use==="X 和 Y"?[0,1,2,3].map(i=>[points[i].slice(0,2).join(","),1]):
      use==="无关 Z"?[["模拟 Z 低",2],["模拟 Z 高",2]]:[["当前属性低",2],["当前属性高",2]];
    showTable(s,["理想化分组","记录数"],shown);
    explain(s,use==="X 和 Y"?"四个组合各自可区分。原课件的 X/Y 单独划分后熵均约 0.99。":"原例 X/Y 各约 0.99"+(page===55?"，无关 Z 竟得到约 0.98。":"。")+"这里只用四点说明相互作用，两个课件分数保留作对照。",
      [["示意组数",shown.length],["示意组纯度",use==="X 和 Y"?"每组一类":"分支仍混合"]]);
  }
  draw();
}

export function tiltedBoundary(host){
  const s=lessonScene(host,"轴对齐的阶梯怎样近似倾斜直线");
  const next=seededExt(56),points=Array.from({length:100},(_,i)=>{
    const kind=i%2,mu=kind?12:8;
    const rand=()=>Math.sqrt(-2*Math.log(next()||.001))*Math.cos(2*Math.PI*next())*1.7;
    return [mu+rand(),mu+rand(),kind];
  });
  let cuts=4;
  rangeExt(s.controls,"阶梯段数",1,10,1,cuts,v=>{cuts=v;draw()});
  function draw(){
    const low=3,high=17,step=(high-low)/cuts;
    const boundary=points[0]&&((x)=>20-(low+(Math.min(cuts-1,Math.max(0,Math.floor((x-low)/step)))+.5)*step));
    const shown=points.filter(p=>p[0]>=low&&p[0]<=high&&p[1]>=low&&p[1]<=high);
    const correct=shown.filter(([x,y,label])=>Number(y>=boundary(x))===label).length;
    plot(s.graphic,"两组模拟高斯样本与轴对齐近似",shown.map(([x,y,k])=>[x,y,3,k?C.orange:C.blue]),
      {xMin:low,xMax:high,yMin:low,yMax:high,width:182,left:219,xlabel:"X",ylabel:"Y"},m=>{
      let art=lineExt(m.px(low),m.py(high),m.px(high),m.py(low),C.gray,'stroke-dasharray="4 3"');
      for(let i=0;i<cuts;i++){
        const x=low+i*step,y=boundary(x+step/2);
        art+=lineExt(m.px(x),m.py(y),m.px(x+step),m.py(y),C.blue,'stroke-width="2"');
        if(i>0)art+=lineExt(m.px(x),m.py(y+step),m.px(x),m.py(y),C.blue,'stroke-width="2"');
      }
      return art;
    });
    explain(s,"蓝、橙点是均值为 (8,8) 与 (12,12) 的教学模拟。虚线为 y=20−x。阶梯是按 X 区间给出的近似。",
      [["阶梯段",cuts],["模拟点分类正确",correct+"/"+shown.length]]);
  }
  draw();
}

export const recap=host=>cover(host,"从条件到一棵完整的树",[
 ["提出条件","按属性类型得到可执行的候选。",18],
 ["按同一指标比较","在收入原例中重算全部阈值。",41],
 ["决定停止","复查每个结点如何降低不纯度。",17]
]);
