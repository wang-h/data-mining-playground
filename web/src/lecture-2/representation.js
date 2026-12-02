import {E,buttonExt,chooseExt,stepsExt,lessonScene,tiles,explain,showTable,go,cover,tableStudy,steps,plot,svgExt,txtExt,lineExt,rectExt,circleExt,bars,C,fmtExt} from "./scene.js";
import {resources} from "./data.js";

export const opening=host=>cover(host,"Lecture 2 · 三部分的学习路线",[
  ["上篇 · 数据与相似性","把资料变成特征，用集合、距离、方向和概率比较。",2],
  ["下篇 · 数据预处理","统一单位、处理缺失、缩放分箱，再到投影和降维。",38],
  ["选学 · 公式与推导","按需重算协方差、马氏距离和 PCA。",81]
]);

export function recommendation(host){
  const s=lessonScene(host,"对照 A 和三份候选资料");
  const options=[["topic","主题相同"],["level","难度相同"],["time","时长最接近"]];
  let by="topic";
  chooseExt(s.controls,"先看哪个条件",options,by,v=>{by=v;draw()});
  function draw(){
    const [a,...choices]=resources;
    const rows=choices.map(([id,topic,level,time])=>{
      const [name,match]=by==="topic"?[topic,topic===a[1]]:by==="level"?[level,level===a[2]]:[`相差 ${Math.abs(time-a[3])} 分钟`,time===a[3]];
      return [id,topic,level,time+" 分钟",name+(match?" ✓":"")];
    });
    showTable(s,["候选资料","主题","难度","时长","当前比较"],rows);
    explain(s,"目标 A 为「分类 · 入门 · 10 分钟」。同主题时 B 和 C 入选，若优先看时长则 C 距离最小。实际使用可约定硬约束和权重。");
  }
  draw();
}

export function attributes(host){
  const s=lessonScene(host,"一张资料表的对象和属性");
  const selections=[["row","看一个对象"],["column","看一个属性"]];
  let focus="row";
  chooseExt(s.controls,"高亮",selections,focus,v=>{focus=v;draw()});
  function draw(){
    showTable(s,["资料","主题","难度","时长"],resources.map(r=>[...r.slice(0,3),r[3]+" 分钟"]),focus==="row"?1:-1);
    if(focus==="column")for(const row of s.graphic.querySelectorAll("tr"))row.lastElementChild.classList.add("ext-current-row");
    explain(s,focus==="row"?"一行 B 由主题、难度和时长共同描述。":"一列时长，在所有资料上记录同一种可以比较的量。");
  }
  draw();
}

const scaleRows=[
  ["定类","主题：分类、聚类","答案只看是否相等"],
  ["定序","难度：入门、进阶","可以排顺序，等级差未必等距"],
  ["区间","温度：10 ℃、20 ℃","可以说相差 10 ℃，不能比倍数"],
  ["比率","时长：10、20 分钟","有实际零点，可以说 20 是 10 的两倍"]
];
export const scales=host=>tableStudy(host,"选择一个属性，判断哪些运算有意义",["尺度","例子","可解释的比较"],scaleRows,
  ["主题可以编码，但编码交换不改变同异。","知道第 2 名比第 3 名靠前，不能由名次推出实际差值。","0 ℃ 不是没有温度。温标转换可改变零点。","0 分钟表示没有持续时间，时间单位统一后可比比例。"],"比较尺度");

export function ranking(host){
  const s=lessonScene(host,"原课件的五条线段");
  const heights=[5,7,8,10,15],names=["A","B","C","D","E"];
  let pair=1;
  chooseExt(s.controls,"比较相邻名次",[[1,"B 和 C"],[3,"D 和 E"]],pair,v=>{pair=v;draw()});
  function draw(){
    bars(s.graphic,names.map((name,i)=>[`第 ${i+1} 名 · ${name}`,heights[i],heights[i]+" 厘米",i===pair||i===pair+1?C.blue:C.gray]));
    explain(s,"两个样本对都相差一名，尺子量出来的实际差异不同。",[
      ["名次差","1 名"],["实际差",heights[pair+1]-heights[pair]+" 厘米"]
    ]);
  }
  draw();
}

export function identifiers(host){
  const s=lessonScene(host,"更换标识符，资料内容保持原样");
  let mode=0;
  chooseExt(s.controls,"编号方案",[[0,"101 和 102"],[1,"101 和 430"]],mode,v=>{mode=v;draw()});
  function draw(){
    const next=mode?430:102;
    showTable(s,["标识符","资料主题","很接近吗？"],[[101,"分类","比较主题需看相等"],[next,"聚类","主题不同"]]);
    explain(s,`${next} − 101 = ${next-101} 只是代号差。换编号不提供新的相似性证据。`);
  }
  draw();
}

export function structures(host){
  const s=lessonScene(host,"表、网络和事件序列能保存不同的信息");
  let mode="表";
  chooseExt(s.controls,"查看数据结构",["表","网络","序列"],mode,v=>{mode=v;draw()});
  function draw(){
    if(mode==="表"){
      showTable(s,["学生","课程","成绩"],[["甲","数据挖掘",85],["乙","数据挖掘",90],["丙","数据挖掘",78]]);
    }else if(mode==="网络"){
      const pts=[[130,48,"甲"],[490,48,"乙"],[310,118,"数据挖掘"],[310,193,"丙"]];
      let art=[0,1,3].map(i=>lineExt(pts[i][0],pts[i][1],310,118,C.gray,'stroke-width="3"')).join("");
      art+=pts.map(([x,y,title],i)=>rectExt(x-54,y-17,108,34,i===2?"#dfedfb":"#ffffff",'rx="5" stroke="#7598bd"')+txtExt(x,y+5,title,'font-weight="700"')).join("");
      s.graphic.innerHTML=svgExt(art,"0 0 620 220","三名学生与课程的连接网络");
    }else{
      tiles(s.graphic,[["1 · 查找","打开课程资料"],["2 · 阅读","查阅第一讲"],["3 · 练习","提交课后题"]]);
    }
    explain(s,{"表":"表保留各个对象在同样特征上的值。","网络":"连线保存对象间的关系。示意网络由原表的选课关系生成。","序列":"示意事件流。顺序是数据的一部分，调换次序会改变解释。"}[mode]);
  }
  draw();
}

const metricsRows=[
  ["集合","标签是否重合","Jaccard","忽略共同缺少的项，比较出现过的标签。",11,84],
  ["数值向量","数值差多少","欧氏距离 / 曼哈顿距离","注意单位，必要时先缩放。",20,85],
  ["词频向量","用词相对比例","余弦相似度","比较方向，零向量不能直接使用。",25,86],
  ["线性关系","共同变化方向","Pearson 相关","先中心化再比较方向。零相关并不排除非线性依赖。",27,87]
];

export function metricGuide(host,page){
  const s=lessonScene(host,page===82?"从动作进入对应推导":"先定表达，再选度量");
  const rows=page===10?metricsRows.slice(0,3):metricsRows;
  let i=0;
  chooseExt(s.controls,"数据表示",rows.map(([name],n)=>[n,name]),i,n=>{i=n;draw()});
  buttonExt(s.controls,page===82?"进入公式页 ↗":"进入算例 ↗",()=>go(rows[i][page===82?5:4]));
  function draw(){
    showTable(s,["数据表示","想比较什么","度量"],rows.map(row=>row.slice(0,3)),i);
    explain(s,rows[i][3]);
  }
  draw();
}
