import {E,buttonExt,chooseExt,rangeExt,checkboxExt,lessonScene,explain,showTable,plot,bars,lineExt,circleExt,formulaExt,fmtExt,C} from "./scene.js";
import {entropy,hairCounts,gradeCounts,gradeGroups,jointMetrics,resources} from "./data.js";

export function uncertainty(host,page){
  const s=lessonScene(host,page===92?"二值概率与信息熵的关系":"从结果分布读平均不确定性");
  if(page===92){
    let p=.5;
    rangeExt(s.controls,"正面概率 (%)",0,100,1,50,v=>{p=v/100;draw()});
    function draw(){
      plot(s.graphic,"二值信息熵随正面概率的变化",Array.from({length:41},(_,i)=>[i/40,entropy([i,40-i]),1.5]),
        {xMax:1,yMax:1,xlabel:"正面概率",ylabel:"熵（bit）",grid:4},
        m=>circleExt(m.px(p),m.py(entropy([p,1-p])),6,C.orange),C.blue);
      explain(s,"概率 0 或 1 时不用猜。两种结果机会均等时，不确定性最大。",[["正面概率",fmtExt(p,2)],["熵（bit）",fmtExt(entropy([p,1-p]),4)]]);
    }
    draw();
    return;
  }
  let sides=2;
  chooseExt(s.controls,"原课件分布",[[1,"一定正面"],[2,"公平硬币"],[6,"公平骰子"]],sides,n=>{sides=n;draw()});
  formulaExt(s.formula,"信息熵","<mrow><mi>H</mi><mo>=</mo><mo>−</mo><mo>∑</mo><mi>p</mi><msub><mi>log</mi><mn>2</mn></msub><mi>p</mi></mrow>");
  function draw(){
    const counts=Array(sides).fill(1),labels=sides===1?["正面"]:sides===2?["正面","反面"]:["1 点","2 点","3 点","4 点","5 点","6 点"];
    bars(s.graphic,counts.map((_,i)=>[labels[i],1/sides,sides===1?"1":"1/"+sides]),1);
    explain(s,"把每个结果的信息量按其概率进行加权。等可能结果更多时，这个分布要用更多平均信息才能区分。",
      [["等可能结果",sides],["熵（bit）",fmtExt(entropy(counts),3)]]);
  }
  draw();
}

export function contributions(host){
  const s=lessonScene(host,"原课件发色频数与单项熵贡献");
  let index=0;
  chooseExt(s.controls,"聚焦一个类别",hairCounts.map(([name],i)=>[i,name]),index,n=>{index=n;draw()});
  function draw(){
    showTable(s,["发色","人数","概率","贡献（bit）"],hairCounts.map(([name,n])=>{
      const p=n/100;
      return [name,n,fmtExt(p,2),fmtExt(p?-p*Math.log2(p):0,4)];
    }),index);
    const [name,n]=hairCounts[index];
    explain(s,n?`将「${name}」的概率 ${n}/100 代入 −p log₂p。再把所有类别的贡献相加。`:"p=0 时，−p log₂p 按极限取 0。",
      [["人数合计",100],["总熵（bit）",fmtExt(entropy(hairCounts.map(row=>row[1])),4)]]);
  }
  draw();
}

export function grades(host,page){
  const s=lessonScene(host,page===33?"本科生与研究生的成绩条件分布":"从原频数逐项得到三种熵");
  let choice=0;
  const metrics=jointMetrics(gradeCounts);
  const options=page===33?["整体","本科生","研究生"]:["H(X)","H(Y)","H(X,Y)"];
  chooseExt(s.controls,"查看分布",options.map((name,i)=>[i,name]),choice,i=>{choice=i;draw()});
  function draw(){
    const rows=gradeCounts.map((r,i)=>[gradeGroups[i],...r,metrics.x[i]]);
    showTable(s,["学生类型","A","B","C","合计"],[...rows,["合计",...metrics.y,metrics.n]],page===33?(choice?choice-1:2):-1);
    if(page===33){
      const count=choice?gradeCounts[choice-1][0]:metrics.y[0],n=choice?metrics.x[choice-1]:metrics.n;
      explain(s,`先选定统计范围，再用该范围的总人数作分母。`,
        [["A 的人数",count],["分母",n],["A 的比例",fmtExt(count/n*100,1)+"%"]]);
    }else{
      const raw=[metrics.x,metrics.y,gradeCounts.flat()][choice],h=[metrics.hx,metrics.hy,metrics.hxy][choice];
      explain(s,`当前概率：${raw.map(v=>fmtExt(v/metrics.n,2)).join("、")}。I(X;Y)=H(X)+H(Y)−H(X,Y)。`,
        [[options[choice]+"（bit）",fmtExt(h,4)],["互信息（bit）",fmtExt(metrics.mi,4)]]);
    }
  }
  draw();
}

export function coins(host){
  const s=lessonScene(host,"用联合概率比较两种告知方式");
  let same=false;
  chooseExt(s.controls,"知道的 Y 是什么",[[false,"另一枚独立硬币"],[true,"同一枚硬币的结果"]],same,v=>{same=v;draw()});
  function draw(){
    const matrix=same?[[2,0],[0,2]]:[[1,1],[1,1]];
    const {hx,conditional,mi}=jointMetrics(matrix);
    showTable(s,["X 的结果","Y 为正面","Y 为反面"],matrix.map((row,i)=>[i?"反面":"正面",...row.map(v=>v+"/4")]));
    explain(s,same?"已知 Y 等于直接知道 X，条件熵为 0。":"Y 的两个结果下，X 都正反各半，并没有额外信息。",
      [["H(X) · bit",fmtExt(hx)],["H(X|Y) · bit",fmtExt(conditional)],["I(X;Y) · bit",fmtExt(mi)]]);
  }
  draw();
}

export function weighted(host,page){
  const s=lessonScene(host,"逐项相似度与加权贡献");
  const labels=["主题","难度","时长"],similarities=[1,.5,.8];
  let weights=[50,30,20],valid=page===95?[true,true,false]:[true,true,true],zero=false;
  if(page===36){
    labels.forEach((label,i)=>rangeExt(s.controls,label+"权重",0,100,1,weights[i],v=>{weights[i]=v;draw()}));
  }else{
    labels.forEach((label,i)=>checkboxExt(s.controls,label+"可比较",valid[i],v=>{valid[i]=v;draw()}));
    if(page===94)checkboxExt(s.controls,"加入共同未出现的非对称标签",true,v=>{zero=v;draw()});
    zero=page===94;
  }
  function draw(){
    const effective=weights.map((w,i)=>valid[i]?w:0),total=effective.reduce((s,w)=>s+w,0);
    const rows=labels.map((label,i)=>[
      label,valid[i]?fmtExt(similarities[i],2):"缺失 / 忽略",
      weights[i]+"/100",total?fmtExt(effective[i]/total,3):"—",
      total&&valid[i]?fmtExt(effective[i]*similarities[i]/total,3):"—"
    ]);
    if(zero)rows.push(["额外标签：双方均无","非对称共同 0","未设定","0","不参与"]);
    showTable(s,["属性","单项相似度","原始权重","有效占比","加权贡献"],rows);
    const result=total?effective.reduce((sum,w,i)=>sum+w*similarities[i],0)/total:NaN;
    explain(s,total?"权重按参与比较的项目重新归一化。改变权重或缺失条件，表和综合分一起更新。":"有效权重总和为 0，两个对象无法比较。",
      [["有效权重合计",fmtExt(total/100,3)],["综合相似度",total?fmtExt(result,4):"无法比较"]]);
  }
  draw();
}

export function reviewResources(host){
  const s=lessonScene(host,"先限制可用时长，再比较剩余资料");
  let limit=15,filterTopic=false;
  const candidates=[...resources.slice(1),["E","分类","入门",18]];
  rangeExt(s.controls,"时间预算（分钟）",8,25,1,limit,v=>{limit=v;draw()});
  checkboxExt(s.controls,"把主题限定为分类",filterTopic,v=>{filterTopic=v;draw()});
  function draw(){
    const rows=candidates.map(([id,topic,level,time])=>{
      const excluded=time>limit?"时间超出":filterTopic&&topic!=="分类"?"主题不符":"";
      const score=((topic==="分类"?1:0)*.6+(level==="入门"?1:.5)*.3+(1-Math.min(Math.abs(time-10)/20,1))*.1);
      return {excluded,score,row:[id,topic,level,time+" 分钟",excluded||fmtExt(score,3)]};
    });
    const eligible=rows.filter(r=>!r.excluded).sort((a,b)=>b.score-a.score);
    showTable(s,["资料","主题","难度","时长","得分或排除理由"],[...eligible,...rows.filter(r=>r.excluded)].map(r=>r.row),eligible.length?0:-1);
    explain(s,"教学模拟。硬约束先过滤。剩下的资料以主题 60%、难度 30%、时长 10% 加权，比较目标为「分类 · 入门 · 10 分钟」。",
      [["可比较资料",eligible.length],["推荐第一名",eligible[0]?.row[0]||"无"]]);
  }
  draw();
}
