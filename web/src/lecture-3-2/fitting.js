import {E,buttonExt,chooseExt,rangeExt,checkboxExt,lessonScene,tiles,explain,showTable,cover,tableStudy,
  svgExt,plotFrameExt,rectExt,lineExt,txtExt,circleExt,fmtExt,C} from "../lecture-2/scene.js";
import {studyData,fitted,metrics,train,treeRegions} from "./model.js";

export const opening=host=>cover(host,"Lecture 3.2 · 把模型的拟合与泛化分开看",[
 ["同一棵树的两种误差","用模拟样本重算训练和新数据表现。",3],
 ["选择模型","在验证表现、复杂度和不确定性之间比较。",18],
 ["剪枝与交叉验证","试着简化决策树，保持测试独立。",26]
]);

export const errors=host=>tableStudy(host,"误差名称由使用的数据决定",["指标","使用的数据","可以回答的问题"],[
 ["训练误差","参与模型拟合的记录","对已有记录拟合得怎样？"],
 ["测试误差","未参与拟合与选择的记录","对类似的未见数据表现可能怎样？"]
],["训练分数偏向模型已经适应的记录。","测试只是有限样本估计，不能反过来用它选择参数。"]);

const rate=x=>fmtExt(x*100,2)+"%";
const chartCache=new WeakMap();
function curve(model){
  if(!chartCache.has(model))chartCache.set(model,Array.from({length:model.steps+1},(_,steps)=>metrics(model,steps)));
  return chartCache.get(model);
}
function scatter(model,steps,selected="训练",boundary=true){
  const map=plotFrameExt({left:144,top:20,width:212,height:212,xMax:20,yMax:20,xlabel:"x₁",ylabel:"x₂",grid:4});
  const data=selected==="训练"?model.train:model.test,show=data.filter((_,i)=>i%Math.ceil(data.length/450)===0);
  let art=map.s;
  if(boundary)for(const {area:[x,y,u,v],label} of treeRegions(model.root,steps)){
    art+=rectExt(map.px(x),map.py(v),map.px(u)-map.px(x),map.py(y)-map.py(v),label?"#f8e3c9":"#e3efff",
      'stroke="#8eabc6" stroke-width=".65"');
  }
  for(const [x,y,label] of show){
    if(x>=0&&x<=20&&y>=0&&y<=20)art+=circleExt(map.px(x),map.py(y),1.9,label?C.orange:C.blue);
  }
  art+=txtExt(480,66,selected+"数据",'font-size="16" font-weight="700"')
    +txtExt(480,93,"抽看 "+show.length+" 个点",'font-size="14"')
    +txtExt(480,128,"蓝：○ 类",'font-size="14" fill="#1878ba"')
    +txtExt(480,153,"橙：＋ 类",'font-size="14" fill="#995d14"');
  return svgExt(art,"0 0 620 273",selected+"样本的点分布与树的分类区域");
}
function curves(model,steps,withTest){
  const values=curve(model);
  const map=plotFrameExt({left:62,top:17,width:508,height:188,xMax:50,yMax:.55,xlabel:"当前树的分裂结点数",ylabel:"错误率",grid:5});
  let art=map.s;
  for(let j=0;j<(withTest?2:1);j++){
    const color=j?C.orange:C.blue;
    values.forEach((row,i)=>{
      if(i)art+=lineExt(map.px(i-1),map.py(values[i-1][j]),map.px(i),map.py(row[j]),color,'stroke-width="2"');
      if(i===steps)art+=circleExt(map.px(i),map.py(row[j]),5,color);
    });
    art+=txtExt(101+j*106,32,j?"测试误差":"训练误差",`fill="${color}" font-weight="700"`);
  }
  return svgExt(art,"0 0 620 242","用模拟数据训练实际的树后得到的误差曲线");
}
const boxWithArt=(title,art)=>{
  const wrap=E("div");
  const graphic=E("div");graphic.innerHTML=art;
  wrap.append(E("b","",title),graphic);return wrap;
};

export function exampleData(host){
  const s=lessonScene(host,"保持原教材的样本数与切分，重绘模拟点");
  const model=studyData("base");
  let selected="训练";
  chooseExt(s.controls,"观察数据",["训练","测试"],selected,v=>{selected=v;draw()});
  function draw(){
    s.graphic.innerHTML=scatter(model,0,selected,false);
    explain(s,"重绘的教学模拟。＋类 5400 个点，包括 5000 个以 (10,10) 为中心的高斯点和 400 个均匀噪声点；○类 5400 个均匀点。每类取 10% 训练。",
      [["训练",model.train.length],["独立测试",model.test.length]]);
  }
  draw();
}

export function fitLab(host,page){
  const s=lessonScene(host,"同一批模拟样本上训练轴对齐决策树");
  const comparison=page===6||page===13;
  let kind=page===16?"base30":"base",steps=[5,8,12].includes(page)?14:50,showTest=page!==5&&page!==7;
  const note=page===16?"原例使用 30% 训练、70% 测试。模拟噪声是 100 个独立伪随机维度，每维试三个分位阈值。":
    page>=12?"加倍组额外抽取同分布训练点，两组保留同一批独立测试数据。":"原例为 10% 训练，90% 测试。这里用固定种子重现问题，曲线由该模拟重新训练计算。";
  if(!comparison)rangeExt(s.controls,"分裂结点数",0,50,1,steps,v=>{steps=v;draw()});
  if(page===7)buttonExt(s.controls,"再看独立测试误差",()=>{showTest=true;draw()});
  if(page===12)chooseExt(s.controls,"训练记录规模",[["base","原规模"],["large","加倍"]],kind,v=>{kind=v;draw()});
  if(page===16)chooseExt(s.controls,"可选特征",[["base30","只用 X、Y"],["noise","再加 100 个噪声属性"]],kind,v=>{kind=v;draw()});
  function draw(){
    if(comparison){
      const first=fitted("base"),second=page===6?first:fitted("large"),a=page===6?4:50,b=50;
      const boxes=E("div","lecture-two-compare");
      boxes.append(boxWithArt(page===6?"4 个分裂结点":"50 个结点 · 原规模",scatter(first,a)),
        boxWithArt(page===6?"50 个分裂结点":"50 个结点 · 样本加倍",scatter(second,b)));
      s.graphic.replaceChildren(boxes);
      const both=[metrics(first,a),metrics(second,b)];
      explain(s,note,[["左图训练 / 测试误差",both[0].map(rate).join(" / ")],["右图训练 / 测试误差",both[1].map(rate).join(" / ")]]);
      return;
    }
    const model=fitted(kind);
    const [train,test]=curve(model)[Math.min(model.steps,steps)];
    s.graphic.innerHTML=curves(model,steps,showTest);
    explain(s,note+(showTest?" 蓝线训练，橙线独立测试。":" 请先比较训练曲线，再思考另一条曲线。"),
      [["当前分裂结点数",steps],["训练误差",rate(train)],...(showTest?[["测试误差",rate(test)]]:[])]);
  }
  draw();
}

export const causes=host=>tableStudy(host,"偶然细节为什么会成为判断条件",["来源","怎样进入模型","如何检查"],[
 ["噪声","一些记录的标签与周围不同","观察异常附近是否出现专门切分"],
 ["样本少","少数值可能碰巧偏向某类","增加有代表性的独立观察"],
 ["候选太多","从众多偶然条件里挑高分","独立数据上重算选择结果"]
],["真实业务中的噪声需要回查，不能仅按模型规则删除。","多观察要覆盖真实分布。","重复试验要把筛选过程计入解释。"]);

export function preprune(host){
  const s=lessonScene(host,"用停止参数控制树长到什么规模");
  let depth=3,minimum=8,gain=0;
  rangeExt(s.controls,"最大深度",1,8,1,depth,v=>{depth=v;draw()});
  rangeExt(s.controls,"每个叶子最少记录",2,30,1,minimum,v=>{minimum=v;draw()});
  checkboxExt(s.controls,"要求基尼下降至少 0.015",false,v=>{gain=v?0.015:0;draw()});
  function draw(){
    const model=train("base",{depth,minimum,minGain:gain});
    s.graphic.innerHTML=scatter(model,model.steps);
    const [training,test]=metrics(model,model.steps);
    explain(s,"模拟中，只允许达到深度、最小记录数和增益的分裂。限制过严时，图中的区域会过粗。",
      [["实际分裂",model.steps],["训练误差",rate(training)],["测试误差",rate(test)]]);
  }
  draw();
}
