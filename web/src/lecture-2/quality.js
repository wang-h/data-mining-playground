import {E,buttonExt,chooseExt,rangeExt,checkboxExt,lessonScene,tiles,explain,showTable,bars,steps,tableStudy,cover,fmtExt,seededExt,C} from "./scene.js";
import {sourceTimes,mean} from "./data.js";

export const lowerOpening=host=>cover(host,"下篇 · 数据预处理",[
  ["清洗与抽样","认出单位、缺失、异常、重复和选择偏差。",39],
  ["缩放与编码","让不同尺度的属性可以一起使用。",49],
  ["降维与验证","看主成分保留什么，最后检查数据泄漏。",63]
]);

export function cleanTime(host,page){
  const title=page===8?"检查原始时长":page===39?"修正单位和统计口径，再算平均":"把已知结果放到同一单位";
  const s=lessonScene(host,title);
  const rows=page===8?sourceTimes.slice(0,4):page===39?sourceTimes:sourceTimes.slice(0,3);
  let convert=page===9,dropDuplicate=false,keepExtreme=false;
  checkboxExt(s.controls,"已确认单位并换算",convert,v=>{convert=v;draw()});
  if(page===39){
    checkboxExt(s.controls,"合并已确认的重复导入",dropDuplicate,v=>{dropDuplicate=v;draw()});
    checkboxExt(s.controls,"把待复核的极端值算入",keepExtreme,v=>{keepExtreme=v;draw()});
  }
  function draw(){
    const statuses=["可用","单位不同","未知","待核查","重复导入"];
    showTable(s,["资料","原始值","状态","衍生的分钟值"],rows.map(([name,value,unit],i)=>{
      const derived=value===null?"仍缺失":unit==="秒"?(convert?value/60:"待确认"):(i===4&&dropDuplicate?"合并":value);
      return [name,value===null?"空白":value+unit,statuses[i],derived];
    }));
    const eligible=rows.filter(([_,v],i)=>v!==null&&(i!==3||keepExtreme)&&(i!==4||!dropDuplicate));
    const numbers=eligible.map(([_,v,unit])=>unit==="秒"?v/60:v);
    explain(s,"保留原值和原单位。只有确认单位后才换算秒。未知值继续为空，极端值需核查。",
      page===39?[["参与记录",eligible.length],["均值",convert?fmtExt(mean(numbers),2)+" 分钟":"需先统一单位"]]:
        [["B 的转换",convert?"20 分钟":"1200 秒"],["C 的状态","未知"]]);
  }
  draw();
}

export function zeros(host){
  const s=lessonScene(host,"同样三条记录，第三项怎样参与");
  let fill=false;
  chooseExt(s.controls,"处理方案",[[false,"使用有效观测"],[true,"把缺失填成 0"]],fill,v=>{fill=v;draw()});
  function draw(){
    const shown=[10,20,fill?0:null];
    bars(s.graphic,shown.map((n,i)=>["资料 "+["A","B","C"][i],n??0,n===null?"未知":n+" 分钟",i===2?C.orange:C.blue]),20);
    const values=shown.filter(n=>n!==null);
    explain(s,fill?"把未知当 0 会改变分母，也会压低均值。请确认 0 是否真的观测到。":"用两条有效观测算统计量，C 仍然是未知。",
      [["参加的值",values.join("、")],["均值",mean(values)+" 分钟"]]);
  }
  draw();
}

export const missingStrategies=host=>tableStudy(host,"针对 C 的缺失记录选择处理策略",
  ["策略","适用条件","对下游的影响"],[
    ["回查来源","可访问可信日志","查到时填真实值，没有证据则仍缺失"],
    ["保留缺失","后续方法能识别缺失","继续标为 NaN 或 None"],
    ["规则估计","确需完整数值","示例均值 (10+20)/2 = 15，是估计值"],
    ["删除记录","损失可接受","记录数可能减少并改变样本构成"]
  ],["优先确认原始记录是否存在。","要明确计算如何跳过或处理缺失。","给估计值加来源标记，不替代原始字段。","检查被删除的记录是否来自某一特殊群体。"]);

export function duplicates(host){
  const s=lessonScene(host,"按什么键去重，取决于要数什么");
  const rows=[["E01","甲","09:00"],["E01","甲","09:00"],["E02","甲","10:00"]];
  let method="记录数";
  chooseExt(s.controls,"统计目标",["记录数","下载次数","独立用户"],method,v=>{method=v;draw()});
  function draw(){
    const column=method==="独立用户"?1:0;
    const seen=new Set();
    const table=rows.map(row=>{
      const keep=method==="记录数"||!seen.has(row[column]);
      seen.add(row[column]);
      return [...row,keep?"计入":"不再计数"];
    });
    showTable(s,["事件 ID","用户","时间","处理"],table);
    explain(s,method==="下载次数"?"两条 E01 是同一个下载事件。不同事件 E02 应独立计数。":"原表同时有事件 ID 和用户 ID。换一个统计问题，去重键也会变。",
      [[method,table.filter(row=>row[3]==="计入").length]]);
  }
  draw();
}

export const outlierReview=host=>steps(host,"对 10000 分钟的记录走一次核查流程",["识别极端记录","回查来源","做处理决定"],(s,i)=>{
  const cases=[
    [["资料 D","10000 分钟"],["需要确认","比同批资料高出很多，先记为疑似异常。"]],
    [["检查单位","它说的是分钟、秒，还是整套课程累计时长？"],["检查来源","确认录入系统以及统计口径。"]],
    [["证实有误","按可溯源记录修正并保留改动日志。"],["证实为真实","保留，并考虑按整套课程另做分析。"]]
  ];
  tiles(s.graphic,cases[i]);
  explain(s,"大数值只是核查线索。实际处理要依据可验证的来源。");
});

export function aggregation(host){
  const s=lessonScene(host,"三笔商品明细按用户求和");
  const rows=[["101123","机械键盘","用户A",120],["101123","无线鼠标","用户A",80],["101124","智能手环","用户B",250]];
  let grouped=false;
  chooseExt(s.controls,"显示",[[false,"交易明细"],[true,"按用户汇总"]],grouped,v=>{grouped=v;draw()});
  function draw(){
    if(grouped){
      const totals=new Map();
      for(const [,,name,value] of rows)totals.set(name,(totals.get(name)||0)+value);
      bars(s.graphic,[...totals].map(([name,value])=>[name,value,value.toFixed(2)+" 元"]));
    }else showTable(s,["交易号","商品","用户","金额（元）"],rows);
    explain(s,"原例 A 的合计为 120 + 80 = 200 元，B 为 250 元。汇总会舍弃商品明细。",
      [["对象数量",grouped?"2 名用户":"3 条商品明细"],["金额总计","450 元"]]);
  }
  draw();
}

export function selectionBias(host){
  const s=lessonScene(host,"对照总体构成和采样机制");
  let convenient=true;
  chooseExt(s.controls,"教学模拟样本",[[true,"只看活跃用户"],[false,"按比例覆盖三组"]],convenient,v=>{convenient=v;draw()});
  const population=[50,30,20],names=["活跃","偶尔参与","沉默"];
  function draw(){
    const captured=convenient?[20,0,0]:[10,6,4];
    showTable(s,["用户分组","总体人数","20 个样本里的数量"],names.map((name,i)=>[name,population[i],captured[i]]));
    explain(s,convenient?"样本仍有 20 人，但后两组完全没被观察。增加便利样本也可能继续遗漏这两组。":"同样 20 个样本，按层分配后保留总体比例。真实抽样还要检查层内选择过程。");
  }
  draw();
}

function shuffle(values,seed){
  const next=seededExt(seed),copy=[...values];
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(next()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

export function stratified(host){
  const s=lessonScene(host,"从 80 条正面、20 条负面评论按比例抽样");
  let n=20,seed=410;
  rangeExt(s.controls,"样本量",5,100,5,n,v=>{n=v;draw()});
  buttonExt(s.controls,"层内再随机抽一次",()=>{seed++;draw()});
  function draw(){
    const positive=Math.round(n*.8),negative=n-positive;
    const drawIds=(prefix,total,size,salt)=>shuffle(Array.from({length:total},(_,i)=>prefix+(i+1)),seed+salt).slice(0,size);
    const samples=[drawIds("P",80,positive,1),drawIds("N",20,negative,2)];
    showTable(s,["层","总体","抽取","部分编号"],[
      ["正面",80,positive,samples[0].slice(0,4).join("、")],
      ["负面",20,negative,samples[1].slice(0,4).join("、")]
    ]);
    explain(s,`两层分别随机抽取，改变随机种子只改变层内编号。当前正类占比 ${fmtExt(100*positive/n,1)}%。`,
      [["样本量",n],["正面",positive],["负面",negative]]);
  }
  draw();
}

const populationPoints=(()=>{
  const next=seededExt(73),points=[];
  for(let i=0;i<8000;i++){
    const angle=next()*Math.PI*2,band=i%3,radial=24+band*27+(next()-.5)*8;
    points.push(i<48?[60+next()*500,15+next()*187,true]:
      [308+Math.cos(angle)*radial*2.4,108+Math.sin(angle)*radial,false]);
  }
  return shuffle(points,218);
})();

export function sampleShape(host){
  const s=lessonScene(host,"同一模拟点云，按固定次序查看不同大小的子样本");
  const canvas=E("canvas","lecture-two-canvas");
  Object.assign(canvas,{width:620,height:215});
  canvas.setAttribute("aria-label","样本量变化时模拟点云与稀有点分布");
  s.graphic.append(canvas);
  let n=8000;
  chooseExt(s.controls,"观察样本量",[[8000,"8000"],[2000,"2000"],[500,"500"]],n,v=>{n=v;draw()});
  function draw(){
    const ctx=canvas.getContext("2d");
    ctx.clearRect(0,0,620,215);
    const points=populationPoints.slice(0,n);
    for(const [x,y,rare] of points){
      ctx.fillStyle=rare?"#bc7325":"#3b639579";
      ctx.fillRect(x,y,rare?3:1.7,rare?3:1.7);
    }
    explain(s,"教学模拟。蓝色是密集带，橙色是稀有点。小样本会漏掉一些稀有位置；样本多仍不能纠正只从某一组取样的偏差。",
      [["当前点数",n],["橙色点",points.filter(([, , rare])=>rare).length]]);
  }
  draw();
}
