import {E,buttonExt,chooseExt,rangeExt,lessonScene,tiles,explain,showTable,cover,tableStudy,
  svgExt,plotFrameExt,rectExt,txtExt,formulaExt,fmtExt,C} from "../lecture-2/scene.js";
const f=(v,n=4)=>fmtExt(v,n);
const pct=v=>f(v*100,2)+"%";
const weights=[1,10,45,120,210,252,210,120,45,10,1];
const tail=k=>weights.slice(k).reduce((s,n)=>s+n,0)/1024;

export function randomTrials(host,page){
  const s=lessonScene(host,"十次独立随机猜测的二项分布");
  let people=page===15?50:1,k=8;
  rangeExt(s.controls,"至少猜对几次",0,10,1,k,v=>{k=v;draw()});
  if(page!==14)rangeExt(s.controls,"独立猜测者数量",1,100,1,people,v=>{people=v;draw()});
  function draw(){
    const map=plotFrameExt({left:57,top:20,width:513,height:172,xMax:10,yMax:.26,xlabel:"猜对次数",ylabel:"概率",grid:5});
    let art=map.s;
    weights.forEach((weight,i)=>{
      const x=map.px(i),y=map.py(weight/1024);
      art+=rectExt(x-10,y,20,map.py(0)-y,i>=k?C.orange:C.blue,'rx="2"')+txtExt(x,Math.max(13,y-6),weight,'font-size="10"');
    });
    s.graphic.innerHTML=svgExt(art,"0 0 620 232","猜对零到十次的二项概率分布，橙色为达标");
    const probability=tail(k),chance=1-(1-probability)**people;
    if(page===14){
      const record=E("p","lecture-one-legend","原课件十日结果示例：涨、跌、跌、涨、跌、跌、涨、涨、涨、跌。各日独立随机猜测，假定命中概率为 1/2。");
      s.graphic.append(record);
    }
    s.formula.replaceChildren();
    if(page!==14)formulaExt(s.formula,"至少一个人达标 = 1 − 所有人都未达标",
      `<mtext>1 − (1 − p)${people===50?"⁵⁰":"^"+people} ≈ ${pct(chance)}</mtext>`);
    explain(s,page===10?"把训练中候选最多者挑出的过程抽象为多次独立猜测。人多时有更高机会出现偶然高分。":
      "蓝条未达标，橙条达到及超过门槛。单人概率由这些橙条的总概率得到。",
      [["单人达标",pct(probability)],["尝试人数",people],["至少一人达标",pct(chance)]]);
  }
  draw();
}

export const remedies=host=>cover(host,"针对过拟合分别应对",[
 ["增加代表性数据","对照同一批测试集。",12],
 ["警惕多重比较","重算 50 名随机猜测者中的高分概率。",15],
 ["控制复杂度并独立评价","用代价和剪枝与交叉验证比较。",18]
]);
export const evidence=host=>tableStudy(host,"训练分数升高的两个可能原因",["解释","要查的证据"],[
 ["可重复的规律","在新数据上还能保持收益"],["适应偶然细节","训练好转而验证没有跟上"]
],["用独立新数据重算，而非继续用训练分数。","检查验证表现从什么规模开始分离。"]);

export const modelChoice=host=>cover(host,"用不同证据比较候选模型",[
 ["独立验证","比较候选树或超参数。",19],
 ["复杂度代价","每增加一个叶结点，增加相对代价。",21],
 ["统计上界","样本少时，误差估计更不稳定。",25]
]);

export function dataRoles(host){
  const s=lessonScene(host,"同一套流程里的三份数据");
  const rows=[
    ["训练集","拟合模型与预处理","拟合均值、标准差、分裂条件"],
    ["验证集","比较已经训练好的候选","选择深度或剪枝阈值"],
    ["测试集","方案确定后才用于最终评价","记录对独立新数据的误差估计"]
  ];
  let active=0;
  chooseExt(s.controls,"当前处在哪一步",rows.map(([name],i)=>[i,name]),active,v=>{active=v;draw()});
  function draw(){
    showTable(s,["数据","使用时机","动作"],rows,active);
    explain(s,["如果把验证或测试信息混入拟合，会抬高后面的评价。","反复优化验证集可能适应该集合，需留独立测试。","得到测试结果后不再用该份数据反复调参。"][active]);
  }
  draw();
}

export function simplicity(host){
  const s=lessonScene(host,"教学例子：比较收益差和需要维护的规模");
  let gap=.5,minimum=1;
  rangeExt(s.controls,"大树验证优势（百分点）",0,3,.25,gap,v=>{gap=v;draw()});
  rangeExt(s.controls,"认为有意义的优势",0,3,.25,minimum,v=>{minimum=v;draw()});
  function draw(){
    showTable(s,["模型","叶结点","验证准确率"],[["小树",4,"88%"],["大树",7,f(88+gap,2)+"%"]]);
    const simple=gap<=minimum;
    explain(s,"模拟判据：优势不超过你设的最小有意义差值，两方案可按效果相近处理。差值门槛应根据任务和证据事先约定。",
      [["当前建议",simple?"小树":"大树"],["验证优势",f(gap,2)+" 个百分点"]]);
  }
  draw();
}

const trees={甲:[[3,1],[2,1],[0,2],[1,2],[3,0],[3,1],[0,5]],乙:[[5,2],[1,4],[3,0],[3,6]]};
export function penalized(host,page){
  const s=lessonScene(host,"在原例的 24 条记录上比较两棵树");
  let cost=page===23?0:1,selected="甲";
  rangeExt(s.controls,"每叶相对代价 Ω",0,2,.1,cost,v=>{cost=v;draw()});
  if(page===22)chooseExt(s.controls,"查看哪棵树的叶",["甲","乙"],selected,v=>{selected=v;draw()});
  function draw(){
    const results=Object.entries(trees).map(([name,leaves])=>{
      const mistakes=leaves.reduce((sum,[a,b])=>sum+Math.min(a,b),0);
      return {name,mistakes,leaves:leaves.length,value:(mistakes+leaves.length*cost)/24};
    });
    const best=[...results].sort((a,b)=>a.value-b.value)[0];
    if(page===22){
      const box=E("div","lecture-one-chips lecture-three-records");
      trees[selected].forEach(([a,b],i)=>box.append(E("span","","叶 "+(i+1)+"："+a+" / "+b)));
      s.graphic.replaceChildren(box);
    }else showTable(s,["树","训练错条数","叶结点数","惩罚目标"],results.map(r=>[r.name,r.mistakes,r.leaves,f(r.value)]));
    s.formula.replaceChildren();
    formulaExt(s.formula,"惩罚目标 = (训练错条数 + Ω × 叶结点数) ÷ N",
      "<mtext>甲 "+f(results[0].value)+"　乙 "+f(results[1].value)+"</mtext>");
    const tie=Math.abs(results[0].value-results[1].value)<1e-10;
    explain(s,"每片叶子按多数类预测。把各叶上的错误相加，加入结构代价后除以 24。这个目标用于模型选择。",
      [["当前选择",tie?"两个方案持平":"树"+best.name],["甲的训练错 / 叶数","4 / 7"],["乙的训练错 / 叶数","6 / 4"]]);
  }
  draw();
}

export function mdl(host){
  const s=lessonScene(host,"同时计入模型描述和给定模型后的记录码长");
  const codes=[["较简单模型",12,33],["较复杂模型",24,19]];
  let lambda=1;
  rangeExt(s.controls,"记录码长权重 λ",0,2,.1,lambda,v=>{lambda=v;draw()});
  function draw(){
    const rows=codes.map(([label,tree,data])=>[label,tree,data,tree+lambda*data]);
    showTable(s,["模拟方案","模型码长","给定模型的记录码长","总码长"],rows.map(row=>[...row.slice(0,3),f(row[3],2)]),+(rows[1][3]<rows[0][3]));
    explain(s,"这些码长是教学模拟。模型复杂时描述结构更长，但解释不好的数据可能变少。总长按「模型 + λ×数据」比较。");
  }
  draw();
}

function upperWilson(m,n,z){
  const p=m/n,z2=z*z;
  return (p+z2/(2*n)+z*Math.sqrt((p*(1-p)+z2/(4*n))/n))/(1+z2/n);
}
export function wilson(host){
  const s=lessonScene(host,"同一组父、子样本的 Wilson 双侧区间上界");
  const levels=[[75,1.150349],[90,1.644854],[95,1.959964]];
  let level=0;
  chooseExt(s.controls,"区间置信水平",levels.map(([p],i)=>[i,p+"%"]),level,v=>{level=v;draw()});
  function draw(){
    const z=levels[level][1],samples=[["父结点",2,7],["左子结点",1,4],["右子结点",1,3]];
    const rounded=samples.map(([_,m,n])=>Number(upperWilson(m,n,z).toFixed(3)));
    showTable(s,["位置","错误条数","记录数","Wilson 上界"],samples.map(([title,m,n],i)=>[title,m,n,rounded[i].toFixed(3)]));
    const parent=rounded[0]*7,split=rounded[1]*4+rounded[2]*3;
    explain(s,"按原课件，将表中保留三位小数的上界乘以各结点记录数。数值表示用于比较的估计错误条数。",
      [["z",f(z,4)],["不拆分",f(parent,3)],["拆分",f(split,3)],["当前取舍",parent<=split?"不拆分":"拆分"]]);
  }
  draw();
}

export function postprune(host,page){
  const s=lessonScene(host,"原例三十条记录：保留子树或由多数类预测");
  let keep=page===28,penalty=.5;
  chooseExt(s.controls,"显示当前结构",[[true,"保留四片叶"],[false,"替换成一个叶"]],keep,v=>{keep=v;draw()});
  rangeExt(s.controls,"每叶修正（条）",0,2,.1,penalty,v=>{penalty=v;draw()});
  function draw(){
    const leaves=keep?[[8,4],[3,4],[4,1],[5,1]]:[[20,10]];
    showTable(s,["当前叶","类别 1","类别 2","多数类规则错误"],leaves.map(([a,b],i)=>["叶 "+(i+1),a,b,Math.min(a,b)]));
    const tiny=10+penalty,large=9+4*penalty;
    explain(s,"按原例的修正目标，分别将训练错条数与叶数的修正代价相加。选中方案后能看到原例各叶计数。",
      [["一叶 · 估计错误",f(tiny,2)],["四叶 · 估计错误",f(large,2)],["当前准则建议",tiny===large?"打平":tiny<large?"剪枝":"保留分支"]]);
  }
  draw();
}

export function simplifyRule(host){
  const s=lessonScene(host,"同一局部，剪枝前后经过的判断不同");
  const traces=[
    [["深度 = 1","经过广度等判断","图像页指标 ≤ 0.1333"],["深度 = 1","直接判断图像页指标 ≤ 0.1333"]],
    [["深度 > 1","多代理标记 = 0","继续用多项属性分裂"],["深度 > 1","多代理标记 = 0","叶结点：类别 0"]]
  ];
  let kind=0,pruned=false;
  chooseExt(s.controls,"局部规则",[[0,"子树提升"],[1,"子树替换"]],kind,v=>{kind=v;draw()});
  chooseExt(s.controls,"查看状态",[[false,"简化前"],[true,"简化后"]],pruned,v=>{pruned=v;draw()});
  function draw(){
    const trace=traces[kind][Number(pruned)];
    tiles(s.graphic,trace.map((label,i)=>["第 "+(i+1)+" 步",label]));
    explain(s,kind===0?"原例局部。提升使原来较深的子树直接在上层判断。":"原例局部。替换使原来多层分支统一变成一个预测叶结点。");
  }
  draw();
}

export const validationMethods=host=>tableStudy(host,"用独立数据做可靠比较",["方法","如何划分"],[
 ["留出","固定一部分记录用于验证或测试"],
 ["重复留出","重新随机划分多次，报告结果波动"],
 ["k 折","分成 k 份，每次一份做验证"],
 ["留一","每轮只留一个样本，是 k 等于样本数的情况"]
],["训练拟合、验证选方案、测试作最终评价。","比较时记录划分与重复次数。","每一轮都重新拟合预处理与模型。","当样本数很大时成本较高。"]);

export function crossValidation(host,page){
  const s=lessonScene(host,page===31?"三份原例开发数据轮流做验证":"选择折的策略，然后追踪数据分工");
  let fold=0,mode=page===31?"标准三折":"分层";
  if(page===32)chooseExt(s.controls,"验证形式",["重复","分层","嵌套"],mode,v=>{mode=v;draw()});
  chooseExt(s.controls,"当前折",[[0,"第 1 轮"],[1,"第 2 轮"],[2,"第 3 轮"]],fold,v=>{fold=v;draw()});
  const descriptions={
    "标准三折":"固定同一批开发数据。每轮重新拟合模型和预处理，再汇总三次验证结果。",
    "重复":"新一轮重复会重新划分各折。最终报告平均表现与波动。",
    "分层":"每一折尽量保持原类别比例。这里模拟每折 3 个多数样本、1 个少数样本。",
    "嵌套":"外层留出评价整个流程，内层只用外层训练部分选择超参数。"
  };
  function draw(){
    const phase=mode==="嵌套"?"外层评价":"验证";
    tiles(s.graphic,[0,1,2].map(i=>["第 "+(i+1)+" 份",i===fold?phase:"训练"+(mode==="嵌套"?" · 内层可切分":""),
      mode==="分层"?"模拟类别数：3 / 1":undefined]),{active:fold});
    explain(s,descriptions[mode]);
  }
  draw();
}

export const recap=host=>cover(host,"三项证据放在同一判断里",[
 ["独立表现","用未见数据检查改进是否成立。",8],
 ["复杂度代价","计算选择大小树的成本。",22],
 ["验证设计","重做三折并明确最终测试边界。",31]
]);
