import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,seededExt,paletteExt as C,note,visualTable,sectionIntro,goPage} from "./chapter-studio-core.js";
const div=(a,b)=>b?a/b:NaN,percent=x=>Number.isFinite(x)?fmtExt(x*100,2)+"%":"未定义";
function metrics(tp,fn,fp,tn){return {acc:div(tp+tn,tp+fn+fp+tn),precision:div(tp,tp+fp),recall:div(tp,tp+fn),f1:div(2*tp,2*tp+fn+fp),fpr:div(fp,fp+tn),tnr:div(tn,tn+fp),fnr:div(fn,fn+tp)}}
function matrixExt(tp,fn,fp,tn){
 const el=E("div","ext-confusion-matrix");el.append(E("div","ext-matrix-axis","真实 / 预测"),E("div","ext-matrix-axis","正类"),E("div","ext-matrix-axis","负类"),E("div","ext-matrix-axis","正类"));
 for(const [v,l,c] of [[tp,"TP 真正","good"],[fn,"FN 漏报","bad"]]){const d=E("div","ext-matrix-cell "+c);d.append(E("small","",l),E("strong","",String(v)));el.append(d)}
 el.append(E("div","ext-matrix-axis","负类"));for(const [v,l,c] of [[fp,"FP 误报","bad"],[tn,"TN 真负","good"]]){const d=E("div","ext-matrix-cell "+c);d.append(E("small","",l),E("strong","",String(v)));el.append(d)}return el;
}
function metricsFormula(host,page){
 const labels=page===130||page===131?["Accuracy"]:page===136?["Recall","FPR","FNR"]:["Precision","Recall","F1"];
 const forms={Accuracy:'<mfrac><mrow><mi>TP</mi><mo>+</mo><mi>TN</mi></mrow><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi><mo>+</mo><mi>FN</mi><mo>+</mo><mi>TN</mi></mrow></mfrac>',Precision:'<mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi></mrow></mfrac>',Recall:'<mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac>',F1:'<mfrac><mrow><mn>2</mn><mi>P</mi><mi>R</mi></mrow><mrow><mi>P</mi><mo>+</mo><mi>R</mi></mrow></mfrac>',FPR:'<mfrac><mi>FP</mi><mrow><mi>FP</mi><mo>+</mo><mi>TN</mi></mrow></mfrac>',FNR:'<mfrac><mi>FN</mi><mrow><mi>FN</mi><mo>+</mo><mi>TP</mi></mrow></mfrac>'};
 formulaExt(host,"评估指标",'<mrow>'+labels.map(l=>'<mi>'+l+'</mi><mo>=</mo>'+forms[l]).join('<mo>，</mo>')+'</mrow>');
}
function imbalance(host,page){
 const s=stageExt(host,page===128?"99%准确率为什么仍然可能没有价值？":"1000条记录：找出少数类");let positive=10,recall=page===128?0:80,fpr=page===128?0:5,phase=0;
 const st=stepsExt(s.steps,["真实分布","模型报警","查看错误"],v=>{phase=v;draw()});rangeExt(s.controls,"正类样本数",1,100,1,positive,v=>{positive=v;draw()});rangeExt(s.controls,"检出率 (%)",0,100,1,recall,v=>{recall=v;draw()});rangeExt(s.controls,"误报率 (%)",0,30,1,fpr,v=>{fpr=v;draw()});
 buttonExt(s.controls,"全部预测为正常",()=>{recall=0;fpr=0;st.go(2)});
 function draw(){const tp=Math.round(positive*recall/100),fn=positive-tp,fp=Math.round((1000-positive)*fpr/100),tn=1000-positive-fp;let art="";
 for(let j=0;j<1000;j++){const x=22+(j%50)*11.65,y=15+Math.floor(j/50)*10.5,isPos=j<positive,alarmed=isPos?j<tp:j-positive<fp;art+=rectExt(x,y,8,7,phase===0?(isPos?C.orange:"#dae5ed"):phase===1?(alarmed?C.blue:"#e0e8ee"):isPos?(alarmed?C.green:C.red):(alarmed?"#e6a43d":"#dce6ec"),'rx="1"')}
 art+=txtExt(310,240,phase===0?"橙色：真实异常；灰色：正常":phase===1?"蓝色：模型报警；灰色：不报警":"绿：检出 TP；红：漏报 FN；橙：误报 FP；灰：真负 TN",'font-size="12"');s.graphic.innerHTML=svgExt(art,"0 0 620 255","1000个记录的类别比例");const m=metrics(tp,fn,fp,tn);feedbackExt(s,phase===0?"少数类虽然只占很小比例，却常是我们最想检测的类别。":phase===1?"只看报警结果还不知道模型是否准确。":"必须同时查看准确率与少数类检出情况。",phase===2?[["Accuracy",percent(m.acc)],["Recall",percent(m.recall)],["漏报数",fn]]:[["正类",positive],["负类",1000-positive]])}
 draw();return ()=>st.stop();
}
function confusion(host,page){
 const presets={129:[40,10,10,40],130:[40,10,10,40],131:[0,10,0,990],132:[8,2,15,975],133:[10,0,10,980],134:[1,9,0,990],135:[40,10,1000,4000],136:[40,10,10,40]};let [tp,fn,fp,tn]=presets[page]||presets[129],pos=tp+fn,neg=fp+tn;
 const s=stageExt(host,({129:"四个格子分别是哪一种判断？",130:"准确率只计算两个对角格",131:"全判负类时的99%准确率",132:"精确率与召回率的分母不同",133:"原例：10个异常全部检出",134:"原例：只报警一个且正确",136:"从混淆矩阵推导各项指标"})[page]||"混淆矩阵");
 const t=rangeExt(s.controls,"真正 TP",0,pos,1,tp,v=>{tp=v;fn=pos-v;draw()}),f=rangeExt(s.controls,"假正 FP",0,neg,1,fp,v=>{fp=v;tn=neg-v;draw()});
 function set(a){[tp,fn,fp,tn]=a;pos=tp+fn;neg=fp+tn;t.input.max=pos;f.input.max=neg;t.set(tp,false);f.set(fp,false);draw()}
 buttonExt(s.controls,"原例 / 重置",()=>set(presets[page]||presets[129]));buttonExt(s.controls,"全判负类",()=>set([0,pos,0,neg]));buttonExt(s.controls,"全判正类",()=>set([pos,0,neg,0]));
 if(page===135)chooseExt(s.controls,"数据比例",[["balanced","50:50"],["skewed","50:5000"]],"skewed",v=>set(v==="balanced"?[40,10,10,40]:[40,10,1000,4000]));
 function draw(){const m=metrics(tp,fn,fp,tn),wrap=E("div","ext-confusion-layout");wrap.append(matrixExt(tp,fn,fp,tn));const visual=E("div","ext-confusion-bars");const vals=page===130?[["Accuracy",m.acc],["Error",1-m.acc]]:page===136?[["Accuracy",m.acc],["Precision",m.precision],["Recall / TPR",m.recall],["Specificity / TNR",m.tnr],["FPR / α",m.fpr],["FNR / β",m.fnr]]:[["Accuracy",m.acc],["Precision",m.precision],["Recall",m.recall],["F1",m.f1],["FPR",m.fpr],["FNR",m.fnr]];
 vals.forEach(([l,v],i)=>{const row=E("div","ext-prob-row");row.append(E("span","",l));const track=E("div","ext-prob-track"),fill=E("i");fill.style.width=(Number.isFinite(v)?v*100:0)+"%";fill.style.background=i>3?C.orange:C.blue;track.append(fill);row.append(track,E("b","",percent(v)));visual.append(row)});wrap.append(visual);s.graphic.replaceChildren(wrap);
  if(page===129)note(s.graphic,"以真实类别为行、预测类别为列：TP、TN 是正确判断，FP 是误报，FN 是漏报。");
  if([130,131,132,133,134,136].includes(page)){
   const fractions=[["Accuracy",(tp+tn)+"/"+(tp+fn+fp+tn),percent(m.acc)],["Precision",tp+"/"+(tp+fp),percent(m.precision)],["Recall",tp+"/"+(tp+fn),percent(m.recall)],["F1",(2*tp)+"/"+(2*tp+fn+fp),percent(m.f1)]];
   if(page===136)fractions.push(["Specificity",tn+"/"+(fp+tn),percent(m.tnr)],["FPR",fp+"/"+(fp+tn),percent(m.fpr)],["FNR",fn+"/"+(tp+fn),percent(m.fnr)]);
   visualTable(s.graphic,"用当前矩阵代入",tableExt(["指标","实际分数","结果"],page===130?fractions.slice(0,1):fractions));
  }
  feedbackExt(s,page===129||page===136?"以正常类为 H₀ 时，FPR 是第一类错误率，FNR 是第二类错误率；第129页原文字编号与此约定不一致。":page===135?"两组 TPR=0.8、FPR=0.2 相同，但类别比例改变了 Precision。":"无预测正类时 Precision 未定义；不要把未定义的比例硬写成100%。",[["总样本",tp+fn+fp+tn],["预测正类",tp+fp],["真实正类",tp+fn]])}
 if(page!==129)metricsFormula(host,page);draw();
}
// Slide 146 supplies the scores and true labels. Its printed path removes
// tied samples one by one; only grouped threshold positions are deployable.
const scoreData=[[.25,1],[.43,0],[.53,1],[.76,0],[.85,0],[.85,0],[.85,1],[.87,0],[.93,1],[.95,1]];
const originalRoc=[
 [.25,5,5],[.43,4,5],[.53,4,4],[.76,3,4],[.85,3,3],[.85,3,2],
 [.85,3,1],[.87,2,1],[.93,2,0],[.95,1,0],[1,0,0]
];
function rocPoint(t,tp,fp,positive,negative){
 return {t,tp,fp,fn:positive-tp,tn:negative-fp,x:div(fp,negative),y:div(tp,positive)};
}
function scorePoints(data){
 const positive=data.filter(([,y])=>y===1).length,negative=data.length-positive;
 return [1,...new Set(data.map(([score])=>score).sort((a,b)=>b-a))].map(t=>{
  const predicted=data.filter(([score])=>score>=t);
  const tp=predicted.filter(([,y])=>y===1).length;
  return rocPoint(t,tp,predicted.length-tp,positive,negative);
 });
}
function auc(pts){return pts.slice(1).reduce((sum,b,j)=>sum+(b.x-pts[j].x)*(b.y+pts[j].y)/2,0)}
function roc(host,page){
 const isOriginal=page===146;
 const title={137:"阈值改变 TPR 与 FPR",140:"连续分数如何变成类别",143:"分数与 ROC 工作点同步变化",145:"逐阈值构造 ROC",146:"同分样本如何改变 ROC"};
 const s=stageExt(host,title[page],"wide");
 const grouped=scorePoints(scoreData);
 const printed=originalRoc.map(([t,tp,fp])=>rocPoint(t,tp,fp,5,5));
 const originalOrder=printed.slice().reverse();
 let useOriginal=false,step=0,timer=null;
 const currentPoints=()=>useOriginal?originalOrder:grouped;
 if(isOriginal)chooseExt(s.controls,"计数规则",[["grouped","同分成组"],["original","原表逐列"]],"grouped",value=>{
  useOriginal=value==="original";
  control.input.max=currentPoints().length-1;
  setStep(0);
 });
 const control=rangeExt(s.controls,"阈值排序步骤",0,grouped.length-1,1,step,v=>setStep(v));
 const play=buttonExt(s.controls,"▶ 扫描阈值",()=>{
  if(timer){stop();return}
  if(step===currentPoints().length-1)setStep(0);
  play.textContent="Ⅱ 暂停";
  timer=setInterval(()=>{
   if(!s.wrap.isConnected){stop();return}
   setStep(step+1,true);
   if(step===currentPoints().length-1)stop();
  },650);
 });
 buttonExt(s.controls,"上一阈值",()=>setStep(step-1));
 buttonExt(s.controls,"下一阈值",()=>setStep(step+1));
 buttonExt(s.controls,"全负",()=>setStep(0));
 buttonExt(s.controls,"全正",()=>setStep(currentPoints().length-1));
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 扫描阈值"}
 function setStep(value,playing=false){
  if(!playing)stop();
  step=Math.min(currentPoints().length-1,Math.max(0,value));
  control.set(step,false);
  draw();
 }
 const atThreshold=p=>grouped.find(row=>row.t===p.t);
 const isValid=p=>atThreshold(p).tp===p.tp&&atThreshold(p).fp===p.fp;
 const scoreLabel=t=>t.toFixed(2);
 function draw(){
  const points=currentPoints(),p=points[step],m=plotFrameExt({left:50,top:18,width:280,height:226,xlabel:"FPR",ylabel:"TPR",grid:5});
  const path=(values,color,dash="")=>'<path d="'+values.map((v,j)=>(j?"L":"M")+m.px(v.x)+" "+m.py(v.y)).join(" ")+'" fill="none" stroke="'+color+'" stroke-width="3" '+dash+'/>';
  let art=m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="5 4"');
  if(isOriginal)art+=path(useOriginal?grouped:originalOrder,"#bc792b",'stroke-dasharray="6 4"');
  art+=path(points.slice(0,step+1),C.blue)+circleExt(m.px(p.x),m.py(p.y),7,C.focus,'stroke="white" stroke-width="2"');
  art+=txtExt(478,20,"真实类别 · 原课件评分",'font-weight="700"');
  const xx=371,w=207;
  scoreData.forEach(([score,y],j)=>{
   const yy=41+j*21,active=useOriginal?j>=scoreData.length-step:score>=p.t;
   art+=txtExt(xx-12,yy+4,y?"+":"−",'font-weight="700"')
     +rectExt(xx,yy-8,w,14,"#e7eef3",'rx="3"')
     +rectExt(xx,yy-8,w*score,14,active?C.green:"#a3b3c0",'rx="3"')
     +txtExt(598,yy+4,scoreLabel(score),'font-size="12"');
  });
  art+=txtExt(478,267,"绿色 = 预测为正类",'font-size="12"');
  s.graphic.innerHTML=svgExt(art,"0 0 620 286","ROC 工作点与样本分数");
  if(page===145){
   visualTable(s.graphic,"按不同分数成组统计",tableExt(["阈值","TP","FP","TN","FN","TPR","FPR"],points.map(v=>[scoreLabel(v.t),v.tp,v.fp,v.tn,v.fn,fmtExt(v.y),fmtExt(v.x)]),{active:step}));
  }else if(isOriginal){
   const rows=[["TP","tp"],["FP","fp"],["TN","tn"],["FN","fn"],["TPR","y"],["FPR","x"]];
   const t=tableExt(["指标",...printed.map(v=>scoreLabel(v.t)+(isValid(v)?"":"*"))],rows.map(([l,key])=>[l,...printed.map(v=>v[key])]));
   const column=printed.findIndex(v=>v.t===p.t&&v.tp===p.tp&&v.fp===p.fp)+1;
   t.querySelectorAll("tr").forEach(tr=>tr.cells[column]?.classList.add("chapter-selected-col"));
   visualTable(s.graphic,"原课件计数表（按评分 ≥ 阈值）",t);
   note(s.graphic,"* 两列拆开了 0.85 同分样本，无法由同一个阈值得到。橙色虚线供两种曲线对照。");
  }else{
   s.graphic.append(matrixExt(p.tp,p.fn,p.fp,p.tn));
  }
  feedbackExt(s,useOriginal?"按原表逐列回放，观察哪些状态可以用同一个评分阈值实现。":"使用评分 ≥ 阈值的规则。同为 0.85 的三条记录在一次阈值变动中一起进入正类。",
    [["阈值",scoreLabel(p.t)+(useOriginal&&!isValid(p)?"*":"")],["TPR",percent(p.y)],["FPR",percent(p.x)],["标准 AUC",fmtExt(auc(grouped),3)]]);
 }
 const tpr='<mi>TPR</mi><mo>=</mo><mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac>';
 const fpr='<mi>FPR</mi><mo>=</mo><mfrac><mi>FP</mi><mrow><mi>FP</mi><mo>+</mo><mi>TN</mi></mrow></mfrac>';
 const axes=isOriginal?'<mtable columnalign="left"><mtr><mtd><mrow>'+tpr+'</mrow></mtd></mtr><mtr><mtd><mrow>'+fpr+'</mrow></mtd></mtr></mtable>':'<mrow>'+tpr+'<mo>，</mo>'+fpr+'</mrow>';
 formulaExt(host,"ROC 的横纵轴",axes);
 draw();
 return stop;
}
function compareRoc(host){
 const s=stageExt(host,"ROC 曲线交叉时，结合业务 FPR 预算");let budget=.15;
 const a=[{x:0,y:0},{x:.05,y:.45},{x:.15,y:.65},{x:.45,y:.77},{x:1,y:1}],b=[{x:0,y:0},{x:.05,y:.20},{x:.15,y:.55},{x:.45,y:.94},{x:1,y:1}];
 rangeExt(s.controls,"允许 FPR 上限",0,1,.01,budget,v=>{budget=v;draw()});function val(p,x){const j=Math.max(1,p.findIndex(v=>v.x>=x)),u=p[j-1],v=p[j];return u.y+(v.y-u.y)*(x-u.x)/(v.x-u.x||1)}
 function draw(){const m=plotFrameExt({xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"FPR",ylabel:"TPR",height:225});let art=m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="4 3"');[a,b].forEach((p,j)=>{art+='<path d="'+p.map((v,k)=>(k?"L":"M")+m.px(v.x)+" "+m.py(v.y)).join(" ")+'" fill="none" stroke="'+(j?C.orange:C.blue)+'" stroke-width="3"/>'+circleExt(m.px(budget),m.py(val(p,budget)),7,j?C.orange:C.blue)});art+=lineExt(m.px(budget),m.py(0),m.px(budget),m.py(1),C.focus,'stroke-dasharray="5 3"');s.graphic.innerHTML=svgExt(art,"0 0 620 300","两个交叉 ROC 示意曲线");feedbackExt(s,"示意曲线：M1 蓝、M2 橙。AUC 较大不代表任意 FPR 下都更好；应根据业务工作点选择。",[["M1 TPR",percent(val(a,budget))],["M2 TPR",percent(val(b,budget))],["M1 AUC",fmtExt(auc(a))],["M2 AUC",fmtExt(auc(b))]])}draw();
}
// Each leaf carries its score and the mark shown before scoring in the source.
const scoredTree=["x₂",12.63,
 ["x₁",13.29,["x₁",6.56,[.107,"+"],["x₂",8.64,["x₂",1.38,[.143,"+"],[.669,"○"]],[.164,"+"]]], [.059,"+"]],
 ["x₂",17.35,["x₁",2.15,[.071,"+"],["x₁",7.24,[.727,"○"],["x₁",12.11,[.271,"+"],["x₁",18.88,[.654,"○"],[0,"+"]]]]], [.220,"+"]]
];
function treeScore(host){
 const s=stageExt(host,"给原决策树的叶节点加上分数","wide");
 let x1=9,x2=4,threshold=.5;
 rangeExt(s.controls,"属性 x₁",0,22,.01,x1,v=>{x1=v;draw()});
 rangeExt(s.controls,"属性 x₂",0,22,.01,x2,v=>{x2=v;draw()});
 rangeExt(s.controls,"分类阈值",0,1,.01,threshold,v=>{threshold=v;draw()});
 formulaExt(host,"叶节点分数",'<mrow><mi>s</mi><mo>=</mo><mfrac><mtext>叶内正类训练样本数</mtext><mtext>叶内训练样本总数</mtext></mfrac></mrow>');
 function draw(){
  const sample={"x₁":x1,"x₂":x2};
  let edges="",nodes="",leafIndex=0,selected=null;
  function visit(node,depth,active){
   const y=24+depth*45;
   if(node.length===2){
    const [score,mark]=node,x=39+leafIndex++*66;
    nodes+=rectExt(x-29,y-15,58,40,active?C.focusFill:"#eef3f7",'rx="5"')
      +txtExt(x,y+1,score.toFixed(3),'font-size="16" font-weight="700"')
      +txtExt(x,y+17,mark,'font-size="14"');
    if(active)selected={score,mark};
    return [x,y];
   }
   const [attr,split,left,right]=node,useLeft=sample[attr]<split;
   const l=visit(left,depth+1,active&&useLeft),r=visit(right,depth+1,active&&!useLeft);
   const x=(l[0]+r[0])/2;
   for(const [child,chosen] of [[l,useLeft],[r,!useLeft]]){
    const on=active&&chosen;
    edges+=lineExt(x,y+8,child[0],child[1]-9,on?C.focus:"#94a9ba",on?'stroke-width="4"':'');
   }
   nodes+=rectExt(x-46,y-14,92,28,active?C.focusFill:"#e7eef4",'rx="5"')
    +txtExt(x,y+5,attr+" < "+split,'font-weight="700"');
   return [x,y];
  }
  visit(scoredTree,0,true);
  s.graphic.innerHTML=svgExt(edges+nodes,"0 0 740 332","原课件决策树、叶节点分数及查询路径");
  note(s.graphic,"满足分裂条件走左支。叶节点显示原图分数和标记，蓝线跟踪当前样本。");
  feedbackExt(s,"叶节点分数来自原课件。样本达到同一个叶节点后仍可改变分类阈值，检验硬标签如何由分数产生。",
   [["叶节点分数",selected.score.toFixed(3)],["原图标记",selected.mark],["阈值",fmtExt(threshold)],["预测",selected.score>=threshold?"正类":"负类"]]);
 }
 draw();
}
function cost(host,page){
 const s=stageExt(host,"原课件 M1 / M2：准确率与代价同时比较","wide");let miss=100,falseAlarm=1,tpCost=-1,tnCost=0;
 const matrices=[[150,50,50,250],[160,70,10,260]];
 rangeExt(s.controls,"漏报 FN 代价",0,200,5,miss,v=>{miss=v;draw()});rangeExt(s.controls,"误报 FP 代价",0,50,1,falseAlarm,v=>{falseAlarm=v;draw()});rangeExt(s.controls,"真正 TP 代价",-10,10,1,tpCost,v=>{tpCost=v;draw()});rangeExt(s.controls,"真负 TN 代价",0,10,1,tnCost,v=>{tnCost=v;draw()});
 function draw(){const wrap=E("div","ext-cost-layout"),values=matrices.map(([tp,fn,fp,tn])=>tp*tpCost+fn*miss+fp*falseAlarm+tn*tnCost);matrices.forEach(([tp,fn,fp,tn],j)=>{const card=E("section","ext-cost-card "+(values[j]===Math.min(...values)?"winner":""));card.append(E("h3","","M"+(j+1)),matrixExt(tp,fn,fp,tn),E("div","ext-cost-formula",tp+"×"+tpCost+" + "+fn+"×"+miss+" + "+fp+"×"+falseAlarm+" + "+tn+"×"+tnCost+" = "+values[j]),E("strong","ext-cost-number","Accuracy "+percent(metrics(tp,fn,fp,tn).acc)+" · Cost "+values[j]));wrap.append(card)});s.graphic.replaceChildren(wrap);visualTable(s.graphic,"当前代价矩阵",matrixExt(tpCost,miss,falseAlarm,tnCost));feedbackExt(s,"使用原课件 M1/M2 矩阵和代价定义。两组实际类分布不同，严格比较还应固定测试集或使用期望代价。",[["M1 Cost",values[0]],["M2 Cost",values[1]],["当前较低代价",values[0]===values[1]?"相同":values[0]<values[1]?"M1":"M2"]])}
 formulaExt(host,"总代价",'<mrow><mi>Cost</mi><mo>=</mo><mi>TP</mi><mi>C</mi><mo>(</mo><mi>TP</mi><mo>)</mo><mo>+</mo><mi>FP</mi><mi>C</mi><mo>(</mo><mi>FP</mi><mo>)</mo><mo>+</mo><mi>FN</mi><mi>C</mi><mo>(</mo><mi>FN</mi><mo>)</mo><mo>+</mo><mi>TN</mi><mi>C</mi><mo>(</mo><mi>TN</mi><mo>)</mo></mrow>');draw();
}
function sampling(host){
 const s=stageExt(host,"训练集采样：欠采样、重复过采样与插值");let mode="original",ratio=1,seed=9;const gen=()=>{const rng=seededExt(seed);return [...Array.from({length:60},()=>[rng()*4-2,rng()*4-2,-1]),...Array.from({length:8},()=>[.5+rng()*.9,-.1+rng()*.9,1])]};let orig=gen();
 chooseExt(s.controls,"方法",[["original","原数据"],["under","欠采样"],["over","复制过采样"],["smote","邻域插值"]],mode,v=>{mode=v;draw()});rangeExt(s.controls,"目标少数:多数比例",.2,1,.1,ratio,v=>{ratio=v;draw()});buttonExt(s.controls,"重新生成模拟数据",()=>{seed++;orig=gen();draw()});
 function draw(){const rng=seededExt(seed+100),major=orig.filter(p=>p[2]===-1),minor=orig.filter(p=>p[2]===1),selected=mode==="under"?major.slice(0,Math.max(8,Math.round(8/ratio))):major,extras=[];if(mode==="over"||mode==="smote")for(let j=0;j<Math.max(0,Math.round(selected.length*ratio)-minor.length);j++){const p=minor[Math.floor(rng()*minor.length)],q=minor.filter(v=>v!==p).sort((a,b)=>Math.hypot(a[0]-p[0],a[1]-p[1])-Math.hypot(b[0]-p[0],b[1]-p[1]))[0],a=rng();extras.push(mode==="over"?[...p]:[p[0]+a*(q[0]-p[0]),p[1]+a*(q[1]-p[1]),1])}const m=plotFrameExt({xMin:-2,xMax:2,yMin:-2,yMax:2,xlabel:"特征1",ylabel:"特征2",height:225});let art=m.s;major.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),4,C.blue,'opacity="'+(selected.includes(p)?.75:.13)+'"'));minor.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),7,C.orange));extras.forEach((p,j)=>art+=mode==="smote"?circleExt(m.px(p[0]),m.py(p[1]),4,C.green,'class="ext-reveal"'):circleExt(m.px(p[0]),m.py(p[1]),9+(j%4)*2,"none",'stroke="'+C.orange+'" opacity=".35"'));s.graphic.innerHTML=svgExt(art,"0 0 620 300","不同采样方法下的样本");feedbackExt(s,mode==="under"?"灰掉的多数类点被删除，可能丢失有意义的实例（例如 SVM 支持向量），并改变经验方差。":mode==="over"?"重复样本仍在原位置，未创造新信息，可能人为改变训练分布与方差、影响泛化。":mode==="smote"?"绿色点为最近少数类样本之间的随机插值，演示 SMOTE 思想，不保证标签正确。":"观察不平衡的原始训练集。所有点是教学模拟。",[["多数类",selected.length],["少数类",minor.length+extras.length],["新样本",extras.length]])}draw();
}
function selection(host,page){
 const s=stageExt(host,"分类器工程选型：先确定任务约束");let size="small",features="table",explain=false,latency=false;
 chooseExt(s.controls,"规模",[["small","中小规模"],["large","大规模"]],size,v=>{size=v;draw()});chooseExt(s.controls,"数据",[["table","结构化表格"],["text","高维稀疏文本"],["image","图像/语音"],["vector","向量相似检索"]],features,v=>{features=v;draw()});checkboxExt(s.controls,"可解释性优先",explain,v=>{explain=v;draw()});checkboxExt(s.controls,"低延迟优先",latency,v=>{latency=v;draw()});
 const models=[["决策树","强解释、表格"],["KNN","低维邻域、向量"],["MLP","学习复杂表示"],["SVM","高维、中小样本"],["朴素贝叶斯","快速文本基线"],["集成树","表格数据强基线"]];
 function draw(){const scores=models.map((m,j)=>{let score=0;if(features==="table")score+=[3,1,1,1,1,3][j];if(features==="text")score+=[0,0,2,3,3,1][j];if(features==="image")score+=[0,0,4,1,0,0][j];if(features==="vector")score+=[0,4,1,1,0,0][j];if(size==="large")score+=[1,-1,2,-2,2,1][j];if(explain)score+=[3,0,-2,0,1,0][j];if(latency)score+=[2,-2,1,0,2,0][j];return score});const rows=models.map(([name,reason],j)=>[name,reason,scores[j]]).sort((a,b)=>b[2]-a[2]);s.graphic.replaceChildren(tableExt(["候选模型","典型优势","教学规则分"],rows));feedbackExt(s,"这是明确标注的启发式选型演示，不是性能预测。候选基线需要在相同训练/验证划分及指标下实际实验。",[["先尝试",rows[0][0]],["另一候选",rows[1][0]]]);if(page===152)s.graphic.append(E("p","ext-next-lecture","下一讲：当训练数据没有标签时，如何发现隐藏结构？聚类分析。"))}draw();
}

function applications(host){
 const s=stageExt(host,"哪一种罕见事件最值得检出？","wide");let task="fraud",rare=10;
 const data={fraud:["信用卡诈骗","正常交易","欺诈交易"],intrusion:["网络入侵检测","正常访问","入侵事件"],factory:["生产线质检","合格产品","瑕疵产品"]};
 chooseExt(s.controls,"应用场景",[["fraud","信用卡诈骗"],["intrusion","网络入侵"],["factory","生产瑕疵"]],task,v=>{task=v;draw()});rangeExt(s.controls,"每1000条异常数",1,100,1,rare,v=>{rare=v;draw()});
 function draw(){const [title,normal,anomaly]=data[task];let art=txtExt(310,20,title,'font-weight="700"');
 const icons=task==="fraud"?'<rect x="-22" y="-14" width="44" height="28" rx="4" fill="#dceaf4" stroke="#698da7"/><path d="M-22 -6H22" stroke="#698da7" stroke-width="4"/><rect x="-15" y="2" width="10" height="7" rx="2" fill="#d6ae64"/>':task==="intrusion"?'<rect x="-15" y="-16" width="30" height="32" rx="4" fill="#dceaf4" stroke="#698da7"/><path d="M-10 -6H10M-10 4H10" stroke="#698da7" stroke-width="2"/>':'<path d="M-20 -10L0 -19L20 -10V12L0 20L-20 12Z" fill="#e3edf3" stroke="#698da7"/><path d="M-20 -10L0 0L20 -10M0 0V20" fill="none" stroke="#698da7"/>';
 for(let j=0;j<30;j++){const x=42+j%10*60,y=55+Math.floor(j/10)*55;art+='<g transform="translate('+x+' '+y+')">'+icons+'</g>'}
 art+=rectExt(35,220,550*(1000-rare)/1000,24,"#a9c4d7",'rx="3"')+rectExt(35+550*(1000-rare)/1000,220,550*rare/1000,C.orange,'rx="3"')+txtExt(310,270,normal+" "+(1000-rare)+" / "+anomaly+" "+rare,'font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 285","行业场景与类别比例");
 feedbackExt(s,"少数类可能是业务最关心的对象。图标是应用场景示意，比例条严格按设定样本数计算；不能只以整体准确率评价。",[["正常",1000-rare],["异常",rare],["异常占比",percent(rare/1000)]])}draw();
}
function prevalence(host){
 const s=stageExt(host,"相同 TPR / FPR，却产生截然不同的精确率","wide");let n=5000,tpr=.8,fpr=.2;
 rangeExt(s.controls,"右侧负类数",50,5000,50,n,v=>{n=v;draw()});rangeExt(s.controls,"TPR",0,1,.1,tpr,v=>{tpr=v;draw()});rangeExt(s.controls,"FPR",0,1,.1,fpr,v=>{fpr=v;draw()});
 function draw(){const a=[50, n].map(neg=>{const tp=Math.round(50*tpr),fp=Math.round(neg*fpr);return [tp,50-tp,fp,neg-fp]});const grid=E("div","ext-cost-layout");a.forEach((v,j)=>{const c=E("section","ext-cost-card");c.append(E("h3","",j?"不平衡对照":"平衡原例"),matrixExt(...v));const m=metrics(...v);c.append(tableExt(["指标","值"],[["Accuracy",percent(m.acc)],["Precision",percent(m.precision)],["Recall",percent(m.recall)],["F1",percent(m.f1)]]));grid.append(c)});s.graphic.replaceChildren(grid);feedbackExt(s,"原课件右侧负类5000、左侧50，TPR=0.8、FPR=0.2。准确率相同，精确率由80%降至约3.85%。改变右侧基准率观察差别。",[["左 Precision",percent(metrics(...a[0]).precision)],["右 Precision",percent(metrics(...a[1]).precision)]])}draw();
}
function specialROC(host,page){
 const s=stageExt(host,page===138?"ROC 的三个特殊点":"随机猜测的对角线基准");let state="negative",p=.5;
 if(page===138)chooseExt(s.controls,"分类行为",[["negative","全部判负"],["positive","全部判正"],["perfect","完美分类"]],state,v=>{state=v;draw()});
 else rangeExt(s.controls,"随机判正概率 p",0,1,.05,p,v=>{p=v;draw()});
 function draw(){const m=plotFrameExt({xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"FPR",ylabel:"TPR",height:225}),pos=page===138?(state==="negative"?[0,0]:state==="positive"?[1,1]:[0,1]):[p,p];let art=m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="4 3"');
 if(page===138){[[0,0,"A"],[1,1,"B"],[0,1,"C"]].forEach(([x,y,l])=>{art+=circleExt(m.px(x),m.py(y),7,C.blue)+txtExt(m.px(x)+14,m.py(y)-9,l,'font-weight="700"')})}
 else {art+=curveExt(x=>Math.sqrt(x),[0,1],m,C.blue)+curveExt(x=>x*x,[0,1],m,C.orange)+txtExt(390,70,"较好排序",'fill="'+C.blue+'"')+txtExt(420,205,"反向排序",'fill="'+C.orange+'"')}
 art+=circleExt(m.px(pos[0]),m.py(pos[1]),10,C.focus,'stroke="white" stroke-width="2"');s.graphic.innerHTML=svgExt(art,"0 0 620 300","ROC 特殊点和随机基准");feedbackExt(s,page===138?"A=(0,0)全负、B=(1,1)全正、C=(0,1)无错误；三种状态直接比较，不需播放动画。":"独立随机判正时，期望 FPR=TPR=p，曲线为对角线；低于对角线意味着排序方向可能有问题。蓝橙曲线为示意。",[["FPR",percent(pos[0])],["TPR",percent(pos[1])]])}draw();
}
function originalThresholds(host){
 const s=stageExt(host,"原第142页：两个评分参数的混淆矩阵","wide");let chosen=0;
 const a=[[948,298,209,645],[1168,78,673,181]],names=["α = 0.3","α = 0.7"];
 chooseExt(s.controls,"查看工作点",[[0,names[0]],[1,names[1]]],chosen,v=>{chosen=v;draw()});
 function draw(){const grid=E("div","ext-cost-layout");a.forEach((v,j)=>{const c=E("section","ext-cost-card "+(chosen===j?"winner":""));c.append(E("h3","",names[j]),matrixExt(...v));const m=metrics(...v);c.append(tableExt(["TPR","FPR","Precision"],[[percent(m.recall),percent(m.fpr),percent(m.precision)]]));grid.append(c)});s.graphic.replaceChildren(grid);const m=plotFrameExt({left:65,top:10,width:485,height:110,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"FPR",ylabel:"TPR",grid:4});let art=m.s;a.forEach((v,j)=>{const d=metrics(...v);art+=circleExt(m.px(d.fpr),m.py(d.recall),chosen===j?8:5,j?C.orange:C.blue)+txtExt(m.px(d.fpr)+18,m.py(d.recall)-8,names[j],'font-size="11"')});const fig=E("div","chapter-mini-plot");fig.innerHTML=svgExt(art,"0 0 620 170","原始两个工作点");s.graphic.append(fig);feedbackExt(s,"原图 α=0.3 与 α=0.7 的计数如上。这里 α 增大时预测正类增多，原图未明确 α 的阈值方向，不能将其直接当作通常的 score≥t 阈值。",[["当前 TPR",percent(metrics(...a[chosen]).recall)],["当前 FPR",percent(metrics(...a[chosen]).fpr)]])}draw();
}
function methods(host){
 const s=stageExt(host,"三种处理类不平衡的方法","wide");let mode="cost",p=.08,fn=100,fp=1;
 const choices=[["priority","优先学习少数类","例如 RIPPER 优先生成少数类规则。"],["cost","代价敏感分类","漏报与误报采用不同业务代价。"],["sample","训练集采样","欠采样、过采样与合成实例。"]];
 chooseExt(s.controls,"选择方法",choices.map(c=>[c[0],c[1]]),mode,v=>{mode=v;draw()});rangeExt(s.controls,"少数类后验 p",.01,.99,.01,p,v=>{p=v;draw()});rangeExt(s.controls,"漏报代价",1,200,1,fn,v=>{fn=v;draw()});rangeExt(s.controls,"误报代价",1,50,1,fp,v=>{fp=v;draw()});
 function draw(){const grid=E("div","chapter-property-grid");choices.forEach(([id,t,d])=>{const c=E("div","chapter-property"+(id===mode?" active":""));c.append(E("b","",t),E("p","",d));grid.append(c)});s.graphic.replaceChildren(grid);const cp=(1-p)*fp,cn=p*fn;
 if(mode==="cost")visualTable(s.graphic,"在 TP、TN 代价为0的简化条件下",tableExt(["预测","期望成本"],[["正类",(1-p).toFixed(2)+"×"+fp+" = "+fmtExt(cp)],["负类",p.toFixed(2)+"×"+fn+" = "+fmtExt(cn)]]));
 feedbackExt(s,mode==="cost"?"比较条件期望代价；更昂贵的漏报使正类判定阈值降低。按明确 FP / FN 术语，避免原文错误类型编号冲突。":choices.find(c=>c[0]===mode)[2],mode==="cost"?[["成本最优预测",cp<cn?"正类":cp>cn?"负类":"平票"],["代价阈值",fmtExt(fp/(fp+fn),4)]]:[])}draw();
}
function costMatrixLesson(host){
 const s=stageExt(host,"混淆频数与代价矩阵逐格相乘","wide");let v=[150,50,50,250],c=[-1,100,1,0];
 ["TP","FN","FP","TN"].forEach((l,j)=>rangeExt(s.controls,l+" 频数",0,300,10,v[j],x=>{v[j]=x;draw()}));
 ["TP","FN","FP","TN"].forEach((l,j)=>rangeExt(s.controls,l+" 代价",j===0?-10:0,j===1?200:20,j===1?5:1,c[j],x=>{c[j]=x;draw()}));
 function draw(){const grid=E("div","ext-cost-layout");const a=E("div","ext-cost-card"),b=E("div","ext-cost-card");a.append(E("h3","","频数 f"),matrixExt(...v));b.append(E("h3","","代价 C"),matrixExt(...c));grid.append(a,b);s.graphic.replaceChildren(grid);
 const vals=v.map((x,j)=>x*c[j]);visualTable(s.graphic,"逐格贡献",tableExt(["格","f","C","f×C"],["TP","FN","FP","TN"].map((l,j)=>[l,v[j],c[j],vals[j]])));feedbackExt(s,"总体代价是四个格子的乘积之和。预测正确也可以带来收益（负代价）。下一页对照两个原始模型。",[["总成本",vals.reduce((a,b)=>a+b,0)],["总样本",v.reduce((a,b)=>a+b,0)]])}
 formulaExt(host,"成本函数",'<mrow><mi>Cost</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>TP</mi><mo>)</mo><mi>C</mi><mo>(</mo><mi>TP</mi><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><mi>FP</mi><mo>)</mo><mi>C</mi><mo>(</mo><mi>FP</mi><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><mi>FN</mi><mo>)</mo><mi>C</mi><mo>(</mo><mi>FN</mi><mo>)</mo><mo>+</mo><mi>f</mi><mo>(</mo><mi>TN</mi><mo>)</mo><mi>C</mi><mo>(</mo><mi>TN</mi><mo>)</mo></mrow>');draw();
}
function engineeringTable(host){
 const s=stageExt(host,"六大分类器工程选型速查","wide");let target="table";
 const rows=[["决策树","训练 O(Nd log N)；预测 O(depth)","低","依实现","深度、叶样本、剪枝","可解释表格"],["KNN","存储实例；预测 O(Nd) / ANN","高","困难","k、距离、降维","低维小样本、向量"],["MLP","迭代梯度；矩阵乘推理","高","先处理","学习率、Dropout、L2、早停","图像、文本、语音"],["SVM","线性快；核 O(N²d~N³) 粗估","高","困难","核、C、γ","中小样本高维"],["朴素贝叶斯","训练 O(Nd)；预测 O(cd)","离散低","忽略缺失项","平滑、去冗余","高维文本基线"],["集成学习","多基模型；Bagging 可并行","树基低","依基模型","树数、学习率、采样比例","表格强基线"]];
 const choices={table:[0,5],text:[3,4],vector:[1],media:[2]};
 chooseExt(s.controls,"数据场景",[["table","表格"],["text","稀疏文本"],["vector","向量检索"],["media","图像 / 语音"]],target,v=>{target=v;draw()});
 function draw(){const t=tableExt(["分类器","训练 / 预测","尺度敏感","缺失值","调优与泛化","应用"],rows);Array.from(t.tBodies[0].rows).forEach((tr,j)=>{if(choices[target].includes(j))tr.classList.add("ext-current-row")});s.graphic.replaceChildren(t);feedbackExt(s,"保留原课件六项工程比较，复杂度是算法与实现相关的粗估。KNN 的 O(1) 不含读入、存储与建索引。候选高亮只用于初始基线建议，不能代替验证实验。",[["优先试验",choices[target].map(j=>rows[j][0]).join(" / ")]])}draw();
}
function recap(host){
 const s=stageExt(host,"从单一决策树到完整分类器工具箱","wide");const items=[[151,"没有万能模型","规模、维度、尺度、解释与时延"],[14,"边界决定表达","树轴平行 · KNN局部 · MLP复合非线性 · SVM间隔 · 贝叶斯概率"],[50,"泛化决定表现","k 平滑 · Dropout · C · Bagging / Boosting"],[132,"评估匹配业务","Precision / Recall · F1 · ROC-AUC · 代价"]];
 const grid=E("div","chapter-recap-grid");items.forEach(([p,t,d],j)=>{const c=E("section","chapter-property");c.append(E("small","","0"+(j+1)),E("b","",t),E("p","",d));buttonExt(c,"回看第 "+p+" 页 ↗",()=>goPage(p));grid.append(c)});s.graphic.append(grid);s.graphic.append(E("p","ext-next-lecture","Lecture 4：没有标签时，如何发现隐藏结构？聚类分析（Clustering）"));buttonExt(s.controls,"回到全章工程选型表",()=>goPage(151));feedbackExt(s,"知识不是模型名称清单，而是对具体问题选择表示、边界、泛化控制和评估方式。");
}
export function renderEvaluation(host,plan){const p=plan.page;if(p===126)return sectionIntro(host,{title:"类不平衡与模型评价",subtitle:"99%的准确率可能掩盖真正的失败",topics:[[127,"罕见事件","业务中的少数类"],[129,"混淆矩阵","识别错误类型"],[137,"ROC","阈值与工作点"],[147,"分类策略","代价与采样"]]});if(p===127)return applications(host);if(p===135)return prevalence(host);if(p===138||p===139)return specialROC(host,p);if(p===142)return originalThresholds(host);if(p===147)return methods(host);if(p===148)return costMatrixLesson(host);if(p===151)return engineeringTable(host);if(p===152)return recap(host);switch(plan.scene){case "imbalance":return imbalance(host,p);case "confusion":return confusion(host,p);case "roc":return roc(host,p);case "roc-compare":return compareRoc(host);case "tree-score":return treeScore(host);case "cost":return cost(host,p);case "sampling":return sampling(host);case "selection":return selection(host,p);default:throw Error("Unknown evaluation scene "+plan.scene)}}
