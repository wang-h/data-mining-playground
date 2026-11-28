import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,seededExt,paletteExt as C} from "./core.js";
const div=(a,b)=>b?a/b:NaN,percent=x=>Number.isFinite(x)?fmtExt(x*100,2)+"%":"未定义";
function metrics(tp,fn,fp,tn){return {acc:div(tp+tn,tp+fn+fp+tn),precision:div(tp,tp+fp),recall:div(tp,tp+fn),f1:div(2*tp,2*tp+fn+fp),fpr:div(fp,fp+tn),tnr:div(tn,tn+fp),fnr:div(fn,fn+tp)}}
function matrixExt(tp,fn,fp,tn){
 const el=E("div","ext-confusion-matrix");el.append(E("div","ext-matrix-axis","真实 / 预测"),E("div","ext-matrix-axis","正类"),E("div","ext-matrix-axis","负类"),E("div","ext-matrix-axis","正类"));
 for(const [v,l,c] of [[tp,"TP 真正","good"],[fn,"FN 漏报","bad"]]){const d=E("div","ext-matrix-cell "+c);d.append(E("small","",l),E("strong","",String(v)));el.append(d)}
 el.append(E("div","ext-matrix-axis","负类"));for(const [v,l,c] of [[fp,"FP 误报","bad"],[tn,"TN 真负","good"]]){const d=E("div","ext-matrix-cell "+c);d.append(E("small","",l),E("strong","",String(v)));el.append(d)}return el;
}
function metricsFormula(host,page){
 const labels=page===130?["Accuracy"]:page===136?["Recall","FPR","FNR"]:["Precision","Recall","F1"];
 const forms={Accuracy:'<mfrac><mrow><mi>TP</mi><mo>+</mo><mi>TN</mi></mrow><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi><mo>+</mo><mi>FN</mi><mo>+</mo><mi>TN</mi></mrow></mfrac>',Precision:'<mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FP</mi></mrow></mfrac>',Recall:'<mfrac><mi>TP</mi><mrow><mi>TP</mi><mo>+</mo><mi>FN</mi></mrow></mfrac>',F1:'<mfrac><mrow><mn>2</mn><mi>P</mi><mi>R</mi></mrow><mrow><mi>P</mi><mo>+</mo><mi>R</mi></mrow></mfrac>',FPR:'<mfrac><mi>FP</mi><mrow><mi>FP</mi><mo>+</mo><mi>TN</mi></mrow></mfrac>',FNR:'<mfrac><mi>FN</mi><mrow><mi>FN</mi><mo>+</mo><mi>TP</mi></mrow></mfrac>'};
 formulaExt(host,"评估指标",'<mrow>'+labels.map(l=>'<mi>'+l+'</mi><mo>=</mo>'+forms[l]).join('<mo>，</mo>')+'</mrow>');
}
function imbalance(host,page){
 const s=stageExt(host,"1000条记录：找出少数类");let positive=10,recall=page===128?0:80,fpr=page===128?0:5,phase=0;
 const st=stepsExt(s.controls,["真实分布","模型报警","查看错误"],v=>{phase=v;draw()});rangeExt(s.controls,"正类样本数",1,100,1,positive,v=>{positive=v;draw()});rangeExt(s.controls,"检出率 (%)",0,100,1,recall,v=>{recall=v;draw()});rangeExt(s.controls,"误报率 (%)",0,30,1,fpr,v=>{fpr=v;draw()});
 buttonExt(s.controls,"全部预测为正常",()=>{recall=0;fpr=0;st.go(2)});
 function draw(){const tp=Math.round(positive*recall/100),fn=positive-tp,fp=Math.round((1000-positive)*fpr/100),tn=1000-positive-fp;let art="";
 for(let j=0;j<1000;j++){const x=22+(j%50)*11.65,y=15+Math.floor(j/50)*10.5,isPos=j<positive,alarmed=isPos?j<tp:j-positive<fp;art+=rectExt(x,y,8,7,phase===0?(isPos?C.orange:"#dae5ed"):phase===1?(alarmed?C.blue:"#e0e8ee"):isPos?(alarmed?C.green:C.red):(alarmed?"#e6a43d":"#dce6ec"),'rx="1"')}
 art+=txtExt(310,240,phase===0?"橙色：真实异常；灰色：正常":phase===1?"蓝色：模型报警；灰色：不报警":"绿：检出 TP；红：漏报 FN；橙：误报 FP；灰：真负 TN",'font-size="12"');s.graphic.innerHTML=svgExt(art,"0 0 620 255","1000个记录的类别比例");const m=metrics(tp,fn,fp,tn);feedbackExt(s,phase===0?"少数类虽然只占很小比例，却常是我们最想检测的类别。":phase===1?"只看报警结果还不知道模型是否准确。":"必须同时查看准确率与少数类检出情况。",phase===2?[["Accuracy",percent(m.acc)],["Recall",percent(m.recall)],["漏报数",fn]]:[["正类",positive],["负类",1000-positive]])}
 draw();return ()=>st.stop();
}
function confusion(host,page){
 const presets={129:[40,10,10,40],130:[40,10,10,40],131:[0,10,0,990],132:[8,2,15,975],133:[10,0,10,980],134:[1,9,0,990],135:[40,10,1000,4000],136:[40,10,10,40]};let [tp,fn,fp,tn]=presets[page]||presets[129],pos=tp+fn,neg=fp+tn;
 const s=stageExt(host,"混淆矩阵的四个格子与评价指标");
 const t=rangeExt(s.controls,"真正 TP",0,pos,1,tp,v=>{tp=v;fn=pos-v;draw()}),f=rangeExt(s.controls,"假正 FP",0,neg,1,fp,v=>{fp=v;tn=neg-v;draw()});
 function set(a){[tp,fn,fp,tn]=a;pos=tp+fn;neg=fp+tn;t.input.max=pos;f.input.max=neg;t.set(tp,false);f.set(fp,false);draw()}
 buttonExt(s.controls,"原例 / 重置",()=>set(presets[page]||presets[129]));buttonExt(s.controls,"全判负类",()=>set([0,pos,0,neg]));buttonExt(s.controls,"全判正类",()=>set([pos,0,neg,0]));
 if(page===135)chooseExt(s.controls,"数据比例",[["balanced","50:50"],["skewed","50:5000"]],"skewed",v=>set(v==="balanced"?[40,10,10,40]:[40,10,1000,4000]));
 function draw(){const m=metrics(tp,fn,fp,tn),wrap=E("div","ext-confusion-layout");wrap.append(matrixExt(tp,fn,fp,tn));const visual=E("div","ext-confusion-bars");const vals=[["Accuracy",m.acc],["Precision",m.precision],["Recall",m.recall],["F1",m.f1],["FPR",m.fpr],["FNR",m.fnr]];
 vals.forEach(([l,v],i)=>{const row=E("div","ext-prob-row");row.append(E("span","",l));const track=E("div","ext-prob-track"),fill=E("i");fill.style.width=(Number.isFinite(v)?v*100:0)+"%";fill.style.background=i>3?C.orange:C.blue;track.append(fill);row.append(track,E("b","",percent(v)));visual.append(row)});wrap.append(visual);s.graphic.replaceChildren(wrap);feedbackExt(s,page===129||page===136?"以正常类为 H₀ 时，FPR 是第一类错误率，FNR 是第二类错误率；第129页原文字编号与此约定不一致。":page===135?"两组 TPR=0.8、FPR=0.2 相同，但类别比例改变了 Precision。":"无预测正类时 Precision 未定义；不要把未定义的比例硬写成100%。",[["总样本",tp+fn+fp+tn],["预测正类",tp+fp],["真实正类",tp+fn]])}
 metricsFormula(host,page);draw();
}
// Original ROC example's 11 points. The score ties in the original slide are
// not uniquely recoverable; use its exact count path, and a separate scored set
// for valid grouped-threshold sweeps.
const originalRoc=[[5,5],[4,5],[4,4],[3,4],[3,3],[3,2],[3,1],[2,1],[2,0],[1,0],[0,0]];
const scoreData=[[.25,1],[.43,0],[.53,1],[.76,0],[.85,0],[.85,0],[.85,1],[.87,0],[.93,1],[.95,1]];
function scorePoints(data){const ts=[1.001,...Array.from(new Set(data.map(r=>r[0]))).sort((a,b)=>b-a),-.001];return ts.map(t=>{let tp=0,fp=0,tn=0,fn=0;data.forEach(([s,y])=>{const p=s>=t;if(y)p?tp++:fn++;else p?fp++:tn++});return {t,tp,fp,tn,fn,x:div(fp,fp+tn),y:div(tp,tp+fn)}})}
function auc(pts){return pts.slice(1).reduce((sum,b,j)=>sum+(b.x-pts[j].x)*(b.y+pts[j].y)/2,0)}
function roc(host,page){
 const isOriginal=page===146,s=stageExt(host,isOriginal?"沿原课件的11个计数状态构建 ROC":"改变分数阈值，让工作点沿 ROC 移动");let step=page===138?0:page===142?4:0;
 const points=isOriginal?originalRoc.slice().reverse().map(([tp,fp],j)=>({t:null,tp,fp,fn:5-tp,tn:5-fp,x:fp/5,y:tp/5})):scorePoints(scoreData);
 const control=rangeExt(s.controls,isOriginal?"原表计数步骤":"阈值排序步骤",0,points.length-1,1,step,v=>{step=v;draw()});let timer=null;const play=buttonExt(s.controls,"▶ 扫描阈值",()=>{if(timer){stop();return}if(step===points.length-1)step=0;play.textContent="Ⅱ 暂停";timer=setInterval(()=>{if(!s.wrap.isConnected||step>=points.length-1){stop();return}step++;control.set(step,false);draw()},650)});buttonExt(s.controls,"下一阈值",()=>{stop();step=Math.min(points.length-1,step+1);control.set(step,false);draw()});buttonExt(s.controls,"全负",()=>{stop();step=0;control.set(0,false);draw()});buttonExt(s.controls,"全正",()=>{stop();step=points.length-1;control.set(step,false);draw()});
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 扫描阈值"}
 function draw(){const p=points[step],m=plotFrameExt({left:62,top:16,width:270,height:230,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"FPR",ylabel:"TPR",grid:5}),arr=page===139?points:points.slice(0,step+1);let art=m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="5 4"');
 if(page===138){art+=circleExt(m.px(0),m.py(1),6,C.blue)+txtExt(m.px(0)+38,m.py(1)+13,"C 完美")};art+='<path d="'+arr.map((v,j)=>(j?"L":"M")+m.px(v.x)+" "+m.py(v.y)).join(" ")+'" fill="none" stroke="'+C.blue+'" stroke-width="3" class="ext-reveal"/>'+circleExt(m.px(p.x),m.py(p.y),7,C.green,'stroke="white" stroke-width="2"');
 art+=txtExt(470,20,isOriginal?"原始计数表工作点":"样本分数与阈值",'font-weight="700"');
 if(!isOriginal){const xx=370,w=210;scoreData.forEach(([v,y],j)=>{const yy=35+j*21,active=v>=p.t;art+=txtExt(xx-9,yy+4,y?"＋":"−",'fill="'+(y?C.blue:C.orange)+'"')+rectExt(xx,yy-7,w,13,"#edf1f5",'rx="3"')+rectExt(xx,yy-7,w*v,13,active?C.green:"#a3b3c0",'rx="3"')+txtExt(590,yy+4,v,'font-size="10"')})}else{originalRoc.slice().reverse().forEach(([tp,fp],j)=>{let y=34+j*18;art+=rectExt(370,y-11,225,17,j===step?"#d9eee7":"#f1f5f8",'rx="2"')+txtExt(482,y+1,"步骤 "+j+"    TP "+tp+"    FP "+fp,'font-size="11"')})}
 s.graphic.innerHTML=svgExt(art,"0 0 620 300","ROC 逐阈值轨迹");s.graphic.append(matrixExt(p.tp,p.fn,p.fp,p.tn));
 feedbackExt(s,isOriginal?"按原表计数重绘；原表存在相同分数及逐样本排序问题，因此不虚构每一步精确阈值。":"分数相同时成组更新，避免人为排序同分对象。AUC 用完整曲线梯形积分。",[["阈值",isOriginal?"步骤 "+step:fmtExt(p.t,3)],["TPR",percent(p.y)],["FPR",percent(p.x)],["AUC",fmtExt(auc(points),3)]])}
 metricsFormula(host,136);draw();return stop;
}
function compareRoc(host){
 const s=stageExt(host,"ROC 曲线交叉时，结合业务 FPR 预算");let budget=.15;
 const a=[{x:0,y:0},{x:.05,y:.45},{x:.15,y:.65},{x:.45,y:.77},{x:1,y:1}],b=[{x:0,y:0},{x:.05,y:.20},{x:.15,y:.55},{x:.45,y:.94},{x:1,y:1}];
 rangeExt(s.controls,"允许 FPR 上限",0,1,.01,budget,v=>{budget=v;draw()});function val(p,x){const j=Math.max(1,p.findIndex(v=>v.x>=x)),u=p[j-1],v=p[j];return u.y+(v.y-u.y)*(x-u.x)/(v.x-u.x||1)}
 function draw(){const m=plotFrameExt({xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"FPR",ylabel:"TPR",height:225});let art=m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="4 3"');[a,b].forEach((p,j)=>{art+='<path d="'+p.map((v,k)=>(k?"L":"M")+m.px(v.x)+" "+m.py(v.y)).join(" ")+'" fill="none" stroke="'+(j?C.orange:C.blue)+'" stroke-width="3"/>'+circleExt(m.px(budget),m.py(val(p,budget)),7,j?C.orange:C.blue)});art+=lineExt(m.px(budget),m.py(0),m.px(budget),m.py(1),C.green,'stroke-dasharray="5 3"');s.graphic.innerHTML=svgExt(art,"0 0 620 300","两个交叉 ROC 示意曲线");feedbackExt(s,"示意曲线：M1 蓝、M2 橙。AUC 较大不代表任意 FPR 下都更好；应根据业务工作点选择。",[["M1 TPR",percent(val(a,budget))],["M2 TPR",percent(val(b,budget))],["M1 AUC",fmtExt(auc(a))],["M2 AUC",fmtExt(auc(b))]])}draw();
}
function treeScore(host){
 const s=stageExt(host,"决策树叶节点中的正类比例");let leaf=0,t=.5;
 const leaves=[[8,2],[3,7],[1,9],[6,4]];chooseExt(s.controls,"测试样本到达",[[0,"叶1"],[1,"叶2"],[2,"叶3"],[3,"叶4"]],leaf,v=>{leaf=v;draw()});rangeExt(s.controls,"分类阈值",0,1,.05,t,v=>{t=v;draw()});
 function draw(){let art="";const ns=[[310,30],[155,105],[465,105]],ls=[[80,200],[230,200],[390,200],[540,200]];[[0,1],[0,2]].forEach(([a,b])=>art+=lineExt(...ns[a],...ns[b],C.gray));ls.forEach((p,j)=>art+=j===leaf?motionLineExt(...ns[j<2?1:2],...p,C.green):lineExt(...ns[j<2?1:2],...p,C.gray));ns.forEach(([x,y],j)=>art+=rectExt(x-49,y-16,98,32,"#e4edf4",'rx="5"')+txtExt(x,y+4,j?"属性分支":"根节点"));ls.forEach(([x,y],j)=>{const [p,n]=leaves[j];art+=rectExt(x-54,y-23,108,46,j===leaf?"#d6eee5":"#eef3f7",'rx="6"')+txtExt(x,y-3,"+ "+p+" / − "+n)+txtExt(x,y+15,"score="+fmtExt(p/(p+n)),'font-weight="700"')});s.graphic.innerHTML=svgExt(art,"0 0 620 250","树叶概率分数");const [p,n]=leaves[leaf],score=p/(p+n);feedbackExt(s,"模拟叶节点计数。叶内正类频率可用作评分；分数不一定是校准良好的概率。",[["叶节点分数",fmtExt(score)],["阈值",fmtExt(t)],["预测",score>=t?"正类":"负类"]])}draw();
}
function cost(host,page){
 const s=stageExt(host,"准确率与业务代价的冲突");let miss=100,falseAlarm=1,tpCost=-1,tnCost=0;
 const matrices=[[150,50,50,250],[160,70,10,260]];
 rangeExt(s.controls,"漏报 FN 代价",0,200,5,miss,v=>{miss=v;draw()});rangeExt(s.controls,"误报 FP 代价",0,50,1,falseAlarm,v=>{falseAlarm=v;draw()});rangeExt(s.controls,"真正 TP 代价",-10,10,1,tpCost,v=>{tpCost=v;draw()});rangeExt(s.controls,"真负 TN 代价",0,10,1,tnCost,v=>{tnCost=v;draw()});
 function draw(){const wrap=E("div","ext-cost-layout"),values=matrices.map(([tp,fn,fp,tn])=>tp*tpCost+fn*miss+fp*falseAlarm+tn*tnCost);matrices.forEach(([tp,fn,fp,tn],j)=>{const card=E("section","ext-cost-card "+(values[j]===Math.min(...values)?"winner":""));card.append(E("h3","","M"+(j+1)),matrixExt(tp,fn,fp,tn),E("div","ext-cost-formula",tp+"×"+tpCost+" + "+fn+"×"+miss+" + "+fp+"×"+falseAlarm+" + "+tn+"×"+tnCost+" = "+values[j]),E("strong","ext-cost-number","Accuracy "+percent(metrics(tp,fn,fp,tn).acc)+" · Cost "+values[j]));wrap.append(card)});s.graphic.replaceChildren(wrap);feedbackExt(s,"使用原课件 M1/M2 矩阵和代价定义。两组实际类分布不同，严格比较还应固定测试集或使用期望代价。",[["M1 Cost",values[0]],["M2 Cost",values[1]],["当前较低代价",values[0]===values[1]?"相同":values[0]<values[1]?"M1":"M2"]])}
 formulaExt(host,"总代价",'<mrow><mi>Cost</mi><mo>=</mo><mi>TP</mi><mi>C</mi><mo>(</mo><mi>TP</mi><mo>)</mo><mo>+</mo><mi>FP</mi><mi>C</mi><mo>(</mo><mi>FP</mi><mo>)</mo><mo>+</mo><mi>FN</mi><mi>C</mi><mo>(</mo><mi>FN</mi><mo>)</mo><mo>+</mo><mi>TN</mi><mi>C</mi><mo>(</mo><mi>TN</mi><mo>)</mo></mrow>');draw();
}
function sampling(host){
 const s=stageExt(host,"训练集采样：欠采样、重复过采样与插值");let mode="original",ratio=1,seed=9;const gen=()=>{const rng=seededExt(seed);return [...Array.from({length:60},()=>[rng()*4-2,rng()*4-2,-1]),...Array.from({length:8},()=>[.5+rng()*.9,-.1+rng()*.9,1])]};let orig=gen();
 chooseExt(s.controls,"方法",[["original","原数据"],["under","欠采样"],["over","复制过采样"],["smote","邻域插值"]],mode,v=>{mode=v;draw()});rangeExt(s.controls,"目标少数:多数比例",.2,1,.1,ratio,v=>{ratio=v;draw()});buttonExt(s.controls,"重新生成模拟数据",()=>{seed++;orig=gen();draw()});
 function draw(){const rng=seededExt(seed+100),major=orig.filter(p=>p[2]===-1),minor=orig.filter(p=>p[2]===1),selected=mode==="under"?major.slice(0,Math.max(8,Math.round(8/ratio))):major,extras=[];if(mode==="over"||mode==="smote")for(let j=0;j<Math.max(0,Math.round(selected.length*ratio)-minor.length);j++){const p=minor[Math.floor(rng()*minor.length)],q=minor.filter(v=>v!==p).sort((a,b)=>Math.hypot(a[0]-p[0],a[1]-p[1])-Math.hypot(b[0]-p[0],b[1]-p[1]))[0],a=rng();extras.push(mode==="over"?[...p]:[p[0]+a*(q[0]-p[0]),p[1]+a*(q[1]-p[1]),1])}const m=plotFrameExt({xMin:-2,xMax:2,yMin:-2,yMax:2,xlabel:"特征1",ylabel:"特征2",height:225});let art=m.s;major.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),4,C.blue,'opacity="'+(selected.includes(p)?.75:.13)+'"'));minor.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),7,C.orange));extras.forEach((p,j)=>art+=mode==="smote"?circleExt(m.px(p[0]),m.py(p[1]),4,C.green,'class="ext-reveal"'):circleExt(m.px(p[0]),m.py(p[1]),9+(j%4)*2,"none",'stroke="'+C.orange+'" opacity=".35"'));s.graphic.innerHTML=svgExt(art,"0 0 620 300","不同采样方法下的样本");feedbackExt(s,mode==="under"?"灰掉的多数类点被删除，可能丢失信息。":mode==="over"?"重复样本仍位于原位置，没有创造新信息。":mode==="smote"?"绿色点为最近少数类样本之间的随机插值，演示 SMOTE 思想，不保证标签正确。":"观察不平衡的原始训练集。所有点是教学模拟。",[["多数类",selected.length],["少数类",minor.length+extras.length],["新样本",extras.length]])}draw();
}
function selection(host,page){
 const s=stageExt(host,"分类器工程选型：先确定任务约束");let size="small",features="table",explain=false,latency=false;
 chooseExt(s.controls,"规模",[["small","中小规模"],["large","大规模"]],size,v=>{size=v;draw()});chooseExt(s.controls,"数据",[["table","结构化表格"],["text","高维稀疏文本"],["image","图像/语音"],["vector","向量相似检索"]],features,v=>{features=v;draw()});checkboxExt(s.controls,"可解释性优先",explain,v=>{explain=v;draw()});checkboxExt(s.controls,"低延迟优先",latency,v=>{latency=v;draw()});
 const models=[["决策树","强解释、表格"],["KNN","低维邻域、向量"],["MLP","学习复杂表示"],["SVM","高维、中小样本"],["朴素贝叶斯","快速文本基线"],["集成树","表格数据强基线"]];
 function draw(){const scores=models.map((m,j)=>{let score=0;if(features==="table")score+=[3,1,1,1,1,3][j];if(features==="text")score+=[0,0,2,3,3,1][j];if(features==="image")score+=[0,0,4,1,0,0][j];if(features==="vector")score+=[0,4,1,1,0,0][j];if(size==="large")score+=[1,-1,2,-2,2,1][j];if(explain)score+=[3,0,-2,0,1,0][j];if(latency)score+=[2,-2,1,0,2,0][j];return score});const rows=models.map(([name,reason],j)=>[name,reason,scores[j]]).sort((a,b)=>b[2]-a[2]);s.graphic.replaceChildren(tableExt(["候选模型","典型优势","教学规则分"],rows));feedbackExt(s,"这是明确标注的启发式选型演示，不是性能预测。候选基线需要在相同训练/验证划分及指标下实际实验。",[["先尝试",rows[0][0]],["另一候选",rows[1][0]]]);if(page===152)s.graphic.append(E("p","ext-next-lecture","下一讲：当训练数据没有标签时，如何发现隐藏结构？聚类分析。"))}draw();
}
export function renderEvaluation(host,plan){switch(plan.scene){case "imbalance":return imbalance(host,plan.page);case "confusion":return confusion(host,plan.page);case "roc":return roc(host,plan.page);case "roc-compare":return compareRoc(host);case "tree-score":return treeScore(host);case "cost":return cost(host,plan.page);case "sampling":return sampling(host);case "selection":return selection(host,plan.page);default:throw Error("Unknown evaluation scene "+plan.scene)}}
