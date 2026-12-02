import {E,buttonExt,chooseExt,rangeExt,stepsExt,svgExt,rectExt,fmtExt,paletteExt as C} from "../full-lecture/core.js";
import {lessonScene,tiles,explain,go,writingField} from "./scene.js";
import {tasks} from "./data.js";

export function exercise(host) {
  const s=lessonScene(host,"三道题，先选再核对");
  const questions=[
    ["评论","判断一条评论是正面还是负面。","分类","输出是预先定义的类别。"],
    ["愿望","把全班的 AI 愿望分成若干组。","聚类","题目没有提供类别，要找相似组。"],
    ["到馆人数","预测明天有多少人到图书馆。","回归","希望得到一个数值。"]
  ];
  const answers=questions.map(()=>"");
  let index=0,checked=false;
  const choose=chooseExt(s.controls,"选择任务类型",tasks.map(t=>t[1]),"",v=>{answers[index]=v;checked=false;draw()});
  const check=buttonExt(s.controls,"核对判断",()=>{checked=true;draw()});
  stepsExt(s.steps,questions.map(q=>q[0]),i=>{index=i;checked=false;choose.set(answers[index],false);draw();},undefined,{autoplay:false});
  function draw(){
    const [topic,text,correct,reason]=questions[index];
    check.disabled=!answers[index];
    tiles(s.graphic,[[topic,text]]);
    explain(s,checked?(answers[index]===correct?"判断正确。":"这题更适合「"+correct+"」。")+reason
      :"先独立选一个任务，说出它的输出，再核对选择。");
  }
  draw();
}

export function explainAnswer(host) {
  const s=lessonScene(host,"只改变输出，看看任务怎样变");
  let mode="正面或负面";
  chooseExt(s.controls,"想要的输出",["正面或负面","0–100 分"],mode,v=>{mode=v;draw()});
  function draw(){
    const classify=mode==="正面或负面";
    tiles(s.graphic,[["已知","一条评论"],["希望得到",mode],["因此是",classify?"分类 · 类别":"回归 · 数值"]]);
    explain(s,"说明任务时可以用这个句式：已知的是____，希望得到的是____，所以这是____任务。");
  }
  draw();
}

export function sampling(host) {
  const s=lessonScene(host,"换一批回答，分布会变吗");
  const labels=["整理笔记","练习口语","安排时间"];
  const volunteers=[18,7,5],added=[4,11,15];
  let group="只看自愿回答";
  chooseExt(s.controls,"模拟样本范围",["只看自愿回答","再纳入一批回答"],group,v=>{group=v;draw()});
  function draw(){
    const counts=group==="只看自愿回答"?volunteers:volunteers.map((n,i)=>n+added[i]);
    const total=counts.reduce((sum,n)=>sum+n,0);
    const bars=E("div","lecture-one-bars");
    counts.forEach((count,i)=>{
      const item=E("div","lecture-one-bar"),track=E("div","lecture-one-bar-track"),bar=E("i");
      bar.style.width=count/total*100+"%";track.append(bar);
      item.append(E("span","",labels[i]),track,E("strong","",count+" 人"));bars.append(item);
    });
    s.graphic.replaceChildren(bars);
    explain(s,"模拟分组计数。自愿回答者和后续纳入者的需求可能不同。要推广到更大群体，先检查抽样范围与无回答情况。",
      [["纳入人数",total],["笔记占比",fmtExt(counts[0]/total*100,1)+"%"]]);
  }
  draw();
}

export function accuracy(host) {
  const s=lessonScene(host,"一百次观测里的五次故障");
  let hit=0,falseAlarms=0;
  const hits=rangeExt(s.controls,"发现的故障",0,5,1,hit,v=>{hit=v;draw()});
  const alarms=rangeExt(s.controls,"正常记录中的误报",0,95,1,falseAlarms,v=>{falseAlarms=v;draw()});
  buttonExt(s.controls,"恢复原例：全判正常",()=>{
    hit=0;falseAlarms=0;hits.set(0,false);alarms.set(0,false);draw();
  });
  function draw(){
    let art="";
    for(let i=0;i<100;i++){
      const fault=i>=95;
      const alarm=fault?i-95<hit:i<falseAlarms;
      art+=rectExt(30+(i%20)*29,21+Math.floor(i/20)*32,20,20,fault?C.orange:C.blue,
        alarm?'rx="3" stroke="#192737" stroke-width="3"':'rx="3"');
    }
    s.graphic.innerHTML=svgExt(art,"0 0 620 179","蓝色正常点、橙色故障点，黑框表示预警");
    const legend=E("p","lecture-one-legend","蓝色 95 次正常，橙色 5 次故障，黑框表示预警。");
    s.graphic.append(legend);
    explain(s,hit===0&&falseAlarms===0?"原例全部预测正常。猜对 95 次，五次故障全部漏报。":
      "保持同一批 100 次观测。发现故障和误报是不同的结果，应分别统计。",
      [["准确率",95-falseAlarms+hit+"%"],["故障召回率",hit*20+"%"],["漏报",5-hit],["误报",falseAlarms]]);
  }
  draw();
}

export function pilot(host) {
  const s=lessonScene(host,"试用一节课的笔记助手");
  const stages=[
    ["缩小范围","只整理一节课的笔记","请几位同学分别用原方法和助手整理同一节课。"],
    ["核对结果","记录用时、漏掉的重点、错误内容","预先列出重点和事实清单，采用相同的核对标准。"],
    ["决定怎样改","用试用发现的问题安排修改","先修复遗漏和错误，再检查节省时间的效果能否复现。"]
  ];
  let stage=0;
  stepsExt(s.steps,stages.map(x=>x[0]),i=>{stage=i;draw()},undefined,{autoplay:false});
  function draw(){
    tiles(s.graphic,stages.map(([title,task])=>[title,task]),{active:stage});
    explain(s,stages[stage][2]);
  }
  draw();
}

export function threeQuestions(host) {
  const s=lessonScene(host,"把三件事落到同一个例子上");
  const choices=["聚类资料推荐","笔记助手"];
  const cases=[
    ["帮初学者选一份看得懂的聚类资料","资料内容、前置要求、试学反馈","对照关键词搜索或人工推荐，查看新题完成情况"],
    ["帮助同学整理一节课的笔记","课堂材料、重点清单、试用记录","与原方法比较用时、遗漏和错误"]
  ];
  let index=0;
  chooseExt(s.controls,"切换问题",choices,choices[index],v=>{index=choices.indexOf(v);draw()});
  function draw(){
    tiles(s.graphic,["要解决什么","手里有什么数据","怎样判断有效"].map((name,i)=>[name,cases[index][i]]));
    explain(s,"从验证办法倒推还需要收集哪些记录。");
  }
  draw();
}

export function debate(host) {
  const s=lessonScene(host,"课堂讨论 · 笔记助手的优先级");
  const quote=E("blockquote","lecture-one-quote","想要笔记助手的人最多，所以应该优先开发它。");
  s.graphic.append(quote);
  const drafts=E("div","lecture-one-debate");
  writingField(drafts,"一个支持理由","这些愿望说明了哪些需求？");
  writingField(drafts,"一个担心的问题","受访者、可行性或内容正确性还缺什么证据？");
  writingField(drafts,"一个验证办法","如何通过小范围试用得到证据？");
  s.graphic.append(drafts);
  buttonExt(s.controls,"回看试用设计 ↗",()=>go(23));
  explain(s,"可以查资料或使用 AI。分享时请说明你自己的判断和理由。输入只在当前页使用。");
}
