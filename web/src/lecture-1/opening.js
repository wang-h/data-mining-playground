import {E,buttonExt,chooseExt,stepsExt} from "../full-lecture/core.js";
import {lessonScene,tiles,explain,showTable,go,writingField} from "./scene.js";
import {resources,evidence} from "./data.js";

const goals = [
  ["解释数据挖掘","从一组数据中找可描述、可检验的规律。","看第 9 页",9],
  ["辨别五类任务","从期待的输出判断任务类型。","看第 18 页",18],
  ["看懂评价反例","识别高准确率掩盖的漏报。","看第 22 页",22]
];
export function cover(host) {
  const s=lessonScene(host,"Lecture 1 · 数据挖掘导论");
  const cover=E("div","lecture-one-cover");
  const copy=E("div","lecture-one-cover-copy");
  copy.append(E("p","","2026 年秋季学期"),E("h3","","问题、任务与证据"),
    E("p","","上海大学计算机工程与科学学院 · 王昊"));
  buttonExt(copy,"开始第一课 →",()=>go(2));
  const sequence=E("ol","lecture-one-cover-sequence");
  for(const [tag,body] of [["问题","为谁解决什么？"],["任务","要得到哪种结果？"],["证据","怎样知道它有用？"]]){
    const item=E("li");item.append(E("b","",tag),E("span","",body));sequence.append(item);
  }
  cover.append(copy,sequence);
  s.graphic.append(cover);
}

export function objectives(host) {
  const s=lessonScene(host,"本讲学习目标");
  tiles(s.graphic,goals,{select:i=>go(goals[i][3])});
  explain(s,"选一个目标快速跳转，或者按顺序从第 3 页的愿望案例开始。");
}

export function wish(host) {
  const s=lessonScene(host,"把愿望写成一项具体任务");
  let selected="资料推荐";
  const options={
    "资料推荐":["帮初学者寻找聚类入门资料","推荐一份能读懂的图解","能用自己的话说出什么是聚类"],
    "整理笔记":["帮刚上完一节课的同学整理笔记","生成可复习的提纲","新题能答对，提纲没有漏掉关键结论"],
    "练习口语":["帮初学者练习点餐对话","模拟一轮点餐并给反馈","能在新对话里准确说出需求"]
  };
  chooseExt(s.controls,"换一个愿望",Object.keys(options),selected,key=>{selected=key;draw()});
  writingField(s.side,"写下自己的愿望","我想让 AI 帮……，完成……，用……来检验。");
  explain(s,"这只是课堂草稿，随本页重置或离开而清空。");
  function draw(){
    const values=options[selected];
    tiles(s.graphic,["为谁、在什么情境","要做什么","怎样看出有帮助"].map((t,i)=>[t,values[i]]));
  }
  draw();
}

export function recommendation(host,page) {
  const s=lessonScene(host,page===4?"三个候选资料":"按学习目标与基础初筛");
  const purposes=["理解聚类","实现算法","比较方法"];
  const backgrounds=["刚入门","会 Python","学过机器学习"];
  let goal=0,level=0,selected=-1;
  chooseExt(s.controls,"学习目标",purposes,purposes[goal],v=>{goal=purposes.indexOf(v);selected=-1;draw()});
  if(page===7)chooseExt(s.controls,"已有基础",backgrounds,backgrounds[level],v=>{level=backgrounds.indexOf(v);draw()});
  function draw(){
    if(page===4){
      tiles(s.graphic,resources.map(([id,name,,,form])=>[id+" · "+name,form]),{active:selected,select:i=>{selected=i;draw()}});
    }else{
      showTable(s,["资料","主要内容","所需基础","形式"],resources.map(([id,name,body,req,form])=>[id+" · "+name,body,req,form]),goal);
    }
    const i=page===7?goal:selected;
    if(i<0){explain(s,"请先选一份资料，再解释你的选择。");return}
    const [,name,body,req]=resources[i];
    const note=i!==goal?"这份材料的主题和当前目标有差别。想一想另一份资料能否直接回答问题。":
      i>level?"内容符合目标。先补上所需基础，再安排这份资料。":"主题和已有基础匹配。试学后还需要检查是否真正看懂。";
    explain(s,note,[["候选资料",name],["主要内容",body],["所需基础",req]]);
  }
  draw();
}

export function learningEvidence(host) {
  const s=lessonScene(host,"同一批试学学生，三个不同的指标");
  const criteria=[
    ["内容相关","学生确认资料回答了聚类入门问题。",[28,26]],
    ["难度合适","学生无需额外帮助就看懂了材料。",[23,17]],
    ["学有所获","学生能够独立完成一道新题。",[20,12]],
    ["点击次数","记录试学期间的点击，允许重复。",[32,48]]
  ];
  const options=criteria.map(c=>c[0]);
  let chosen=2;
  chooseExt(s.controls,"观察哪项证据",options,options[chosen],v=>{chosen=options.indexOf(v);draw()});
  function draw(){
    const [name,detail,values]=criteria[chosen];
    showTable(s,["资料","观察项","记录数"],[
      ["A · 图解",name,values[0]],["B · 代码实战",name,values[1]]
    ]);
    explain(s,"模拟数据。"+detail+(chosen===3?" 点击不是学习成绩。":" 可再查看点击量，比较选材决定会不会改变。"));
  }
  draw();
}

export function requirements(host) {
  const s=lessonScene(host,"信息来源怎样支持判断");
  let index=0;
  function draw(){
    showTable(s,["要了解什么","可以收集什么","帮助判断"],evidence,index);
    explain(s,["知道学习目标和基础，才能确定要找入门图解、实现教程还是方法综述。","看正文和前置要求，才能判断主题是否相关、难度是否合适。","只有实际困难和练习结果，才能进一步检验资料是否有帮助。"][index]);
  }
  stepsExt(s.steps,["了解学生","检查资料","观察反馈"],i=>{index=i;draw()},undefined,{autoplay:false});
  draw();
}

export function clicks(host) {
  const s=lessonScene(host,"从点开资料到做出新题");
  const sets={
    "资料 A":[120,66,24],
    "资料 B":[80,58,36]
  };
  let selected="资料 A",stage=0;
  const stages=["点开","读完","独立完成新题"];
  chooseExt(s.controls,"模拟试学记录",Object.keys(sets),selected,key=>{selected=key;draw()});
  stepsExt(s.steps,stages,i=>{stage=i;draw();},undefined,{autoplay:false});
  function draw(){
    const values=sets[selected];
    const bars=E("div","lecture-one-bars");
    stages.forEach((name,i)=>{
      const item=E("div","lecture-one-bar");
      const bar=E("div","lecture-one-bar-track"),fill=E("i");
      fill.style.width=(i<=stage?values[i]/120*100:0)+"%";
      item.append(E("span","",name),bar,E("strong","",i<=stage?values[i]+" 人":"待观察"));
      bar.append(fill);bars.append(item);
    });
    s.graphic.replaceChildren(bars);
    explain(s,"模拟数据。同一个人只计一次。"+["目前只有点开人数。","读完也不能直接说明已经学会。","新题表现提供另一层证据。可以对照 B 的点击与做题人数。"][stage]);
  }
  draw();
}

export function patterns(host) {
  const s=lessonScene(host,"从一批记录得到什么模式");
  const examples=[
    ["愿望记录","相似意思反复出现","把学习整理和语言练习分成不同组。",13],
    ["购物篮","两个商品经常一起出现","看面包和牛奶的共购是否比基线更常见。",16],
    ["销量记录","利用已有记录做预测","估计明天的销量，并检查预测误差。",15]
  ];
  let index=0;
  chooseExt(s.controls,"切换例子",examples.map(x=>x[0]),examples[0][0],v=>{index=examples.findIndex(x=>x[0]===v);draw()});
  buttonExt(s.controls,"打开这个实验 ↗",()=>go(examples[index][3]));
  function draw(){
    const [source,pattern,output]=examples[index];
    tiles(s.graphic,[["原始记录",source],["发现模式",pattern],["支持行动",output]]);
    explain(s,"数据挖掘从已有记录中提炼分组、关联或预测规律。");
  }
  draw();
}

export function process(host) {
  const s=lessonScene(host,"给聚类初学者推荐资料的五步");
  const rows=[
    ["提出问题","向刚开始学聚类的同学推荐资料","先说明对象、目标和适用场景。"],
    ["准备数据","收集正文、前置知识和学习反馈","检查数据能否回答原问题。"],
    ["分析与建模","生成资料推荐排序","排序只是一个待检验的结果。"],
    ["评价结果","比较关键词搜索或人工推荐","对照基线才能判断是否有改进。"],
    ["实际使用","试学、记录困难、调整推荐","使用反馈可以触发下一轮分析。"]
  ];
  let index=0;
  stepsExt(s.steps,rows.map(row=>row[0]),i=>{index=i;draw()},undefined,{autoplay:false});
  function draw(){
    showTable(s,["环节","这一步做什么"],rows.map(row=>row.slice(0,2)),index);
    explain(s,rows[index][2]);
  }
  draw();
}

export function applications(host) {
  const s=lessonScene(host,"从观测记录到可以检查的行动");
  const rows=[
    ["商店补货","销售和库存","识别即将缺货的商品","安排补货，观察缺货率"],
    ["遥感观测","不同波段的影像","识别地表覆盖变化","核对现场资料"],
    ["基因表达","不同条件下的表达量","找出一起变化的基因","设计后续实验"],
    ["天文观测","图像、亮度和形状","找出候选天体或异常记录","申请复测"],
    ["能源与环境","用电和环境传感器记录","发现异常用量或异常读数","与工况和设备记录核对"]
  ];
  let at=0;
  chooseExt(s.controls,"选择应用",rows.map(r=>r[0]),rows[0][0],v=>{at=rows.findIndex(r=>r[0]===v);draw()});
  function draw(){
    const [name,input,result,use]=rows[at];
    tiles(s.graphic,[["可用数据",input],["可能发现",result],["下一步",use]]);
    explain(s,at===0?name+"用于实际决策。":"科学数据挖掘提供研究线索，随后要用独立证据检验。");
  }
  draw();
}
