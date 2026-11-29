import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,seededExt,paletteExt as C,barExt,note,visualTable,sectionIntro,movingPoint} from "./chapter-studio-core.js";
const tail=(N,p)=>{let s=0,c=1;for(let k=0;k<=N;k++){if(k>N/2)s+=c*p**k*(1-p)**(N-k);c=c*(N-k)/(k+1)}return s};
function ensembleScene(host,page){
 const s=stageExt(host,page===104?"25个基分类器：多数失败的二项尾概率":page===105?"基模型错误率与集成收益":"一群基分类器的共同决策");let N=25,p=.35,seed=2,phase=0,correlated=false,guess="";
 const steps=stepsExt(s.steps,["观察基模型","收集投票","计算错误率"],j=>{phase=j;draw()});
 rangeExt(s.controls,"基分类器数（奇数）",3,49,2,N,v=>{N=v;draw()});rangeExt(s.controls,"单模型错误率 ε",0,1,.01,p,v=>{p=v;draw()});
 checkboxExt(s.controls,"完全相关错误（极端对照）",false,v=>{correlated=v;draw()});buttonExt(s.controls,"重新模拟一组预测",()=>{seed++;draw()});
 function draw(){const rng=seededExt(seed),shared=rng()<p,v=Array.from({length:N},()=>correlated?shared:rng()<p),bad=v.filter(Boolean).length,err=correlated?p:tail(N,p);let art="";const cols=10;
 v.forEach((wrong,j)=>{let x=38+(j%cols)*60,y=30+Math.floor(j/cols)*40;art+=rectExt(x-19,y-15,38,30,phase?(wrong?"#f8d9d4":"#d8ece5"):"#e4ebf2",'rx="6" class="ext-reveal"')+txtExt(x,y+4,phase?(wrong?"×":"✓"):String(j+1),'font-size="15" fill="'+(phase?(wrong?C.red:C.green):C.gray)+'" font-weight="700"')});
 art+=txtExt(310,241,phase?"正确与错误来自一次可重复的随机模拟":"先观察一组模型，思考如何汇总它们的判断",'font-size="12"');
 s.graphic.innerHTML=svgExt(art,"0 0 620 260","基模型投票模拟");
 if(page===104||page===105){const m=plotFrameExt({left:60,top:12,width:490,height:132,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"单模型 ε",ylabel:"集成错误率",grid:4});const v=E("div");v.innerHTML=svgExt(m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="4 3"')+curveExt(x=>correlated?x:tail(N,x),[0,1],m,C.blue)+circleExt(m.px(p),m.py(err),6,C.focus),"0 0 620 195","理论错误率曲线");s.graphic.append(v)}
 feedbackExt(s,phase===0?"每个基模型都可能出错，集成不是万能药。":phase===1?(bad>N/2?"本次多数模型预测错误。":"本次多数模型预测正确。"):"独立假设下错误次数服从二项分布；完全相关时，多数票没有理论收益。",[["本次错误数",phase?bad+"/"+N:"待揭示"],["集成理论错误率",phase===2?fmtExt(err,6):"待揭示"]])}
 formulaExt(host,"独立多数投票的错误率",'<mrow><msub><mi>P</mi><mtext>err</mtext></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>&gt;</mo><mi>N</mi><mo>/</mo><mn>2</mn></mrow><mi>N</mi></munderover><mo>(</mo><mfrac linethickness="0"><mi>N</mi><mi>k</mi></mfrac><mo>)</mo><msup><mi>ε</mi><mi>k</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mi>ε</mi><mo>)</mo></mrow><mrow><mi>N</mi><mo>−</mo><mi>k</mi></mrow></msup></mrow>');draw();return ()=>steps.stop();
}
function flowScene(host,page){
 const s=stageExt(host,page===107?"四种产生基模型多样性的方法":page===108?"从一份训练集构建多份训练数据":"数据 → 基模型 → 集成响应");let method="data",phase=page===108?3:0,models=5;
 const steps=stepsExt(s.steps,["训练数据","产生差异","训练模型","集成响应"],v=>{phase=v;draw()});
 if(page!==108)chooseExt(s.controls,"多样性来源",[["data","训练集"],["features","特征"],["labels","类别编码"],["algorithm","算法随机性"]],method,v=>{method=v;draw()});rangeExt(s.controls,"基模型数",2,7,1,models,v=>{models=v;draw()});
 const colors=[C.blue,C.orange,C.green,"#8264ab","#538d91","#bc686c","#648cae"];
 function draw(){let art=rectExt(12,88,116,80,"#e4ecf4",'rx="8"')+txtExt(70,117,"原训练数据",'font-weight="700"')+txtExt(70,142,"X / Y");const labels={data:"不同抽样",features:"特征子集",labels:"类别编码",algorithm:"随机种子"};
 for(let i=0;i<models;i++){let y=20+i*220/(models-1);if(phase>=1){art+=motionLineExt(128,128,203,y+9,colors[i],i*60)+rectExt(203,y-7,118,32,"#ecf3f7",'rx="5"')+txtExt(262,y+13,labels[method]+" "+(i+1),'font-size="11"')}if(phase>=2){art+=motionLineExt(321,y+9,393,y+9,colors[i])+rectExt(393,y-7,88,32,colors[i],'rx="5"')+txtExt(437,y+13,"模型 "+(i+1),'fill="white"')}if(phase===3)art+=motionLineExt(481,y+9,538,128,colors[i])}
 if(phase===3)art+=circleExt(560,128,31,C.green)+txtExt(560,124,"集成",'fill="white"')+txtExt(560,140,"响应",'fill="white"');s.graphic.innerHTML=svgExt(art,"0 0 620 280","基模型生成流程");if(page===107)visualTable(s.graphic,"原课件的四种多样性来源",tableExt(["来源","方法","例子"],[["训练集","重复抽样/改变分布","Bagging / Boosting"],["输入特征","特征子集","随机森林"],["类标签","二类编码","ECOC"],["学习算法","随机初始化或算法随机性","重复拟合"]],{active:["data","features","labels","algorithm"].indexOf(method)}));feedbackExt(s,["输入同一训练数据。","通过"+labels[method]+"产生多样性。",page===111?"Bagging 的基模型可独立并行训练。":"根据各自输入训练基分类器。","收集预测后投票或加权组合；图示为结构流程，不代表已拟合模型。"][phase])}
 if(page===108)steps.go(3);else draw();return ()=>steps.stop();
}
const originalBags=[[7,8,10,8,2,5,10,10,5,9],[1,4,9,1,2,3,2,7,3,2],[1,8,5,10,5,5,9,6,3,7]];
function bootstrap(host,page){
 const s=stageExt(host,"从10个原样本有放回抽取10次","wide");let selected=0,bag=originalBags[0].slice(),count=0,seed=109,timer=null,moved=false;
 const play=buttonExt(s.controls,"▶ 连续抽样",()=>{if(timer){stop();return}if(count===10){count=0;draw()}play.textContent="Ⅱ 暂停";timer=setInterval(()=>{if(!s.wrap.isConnected||count===10){stop();return}count++;moved=true;draw();moved=false;if(count===10)stop()},650)});
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 连续抽样"}
 function reset(){stop();count=0;draw()}
 buttonExt(s.controls,"清空样本袋",reset);
 chooseExt(s.controls,"原课件轮次",[[0,"Round 1"],[1,"Round 2"],[2,"Round 3"]],selected,v=>{selected=v;bag=originalBags[v].slice();reset()});buttonExt(s.controls,"抽下一次",()=>{stop();if(count<10){count++;moved=true;draw();moved=false}});buttonExt(s.controls,"重新随机抽样",()=>{const rng=seededExt(++seed);bag=Array.from({length:10},()=>1+Math.floor(rng()*10));reset()});
 function draw(){let art=txtExt(310,19,"原始训练数据",'font-weight="700"');const freq=Array(10).fill(0);bag.slice(0,count).forEach(id=>freq[id-1]++);for(let i=0;i<10;i++){const x=42+i*58;art+=rectExt(x-20,32,40,40,freq[i]?C.focusFill:"#e7edf3",'rx="6"')+txtExt(x,57,String(i+1),'font-weight="700"')+txtExt(x,88,"×"+freq[i],'font-size="10"');if(freq[i])for(let k=0;k<freq[i];k++)art+=motionLineExt(x,73,42+bag.slice(0,count).map((v,j)=>v===i+1?j:-1).filter(v=>v>=0)[k]*58,140,C.focus,k*50)}
 if(moved&&count)art+=movingPoint(42+(bag[count-1]-1)*58,73,42+(count-1)*58,144,C.focus,{active:true,meaning:"bootstrap-draw",duration:400});art+=txtExt(310,128,"自助样本",'font-weight="700"');for(let j=0;j<10;j++){const x=42+j*58;art+=rectExt(x-20,144,40,40,j<count?C.focus:"#edf2f6",'rx="6" class="ext-reveal"')+txtExt(x,169,j<count?bag[j]:"?",'fill="'+(j<count?"white":"#9aabba")+'" font-weight="700"')}
 s.graphic.innerHTML=svgExt(art,"0 0 620 205","Bootstrap 抽样过程");s.graphic.append(tableExt(["轮次",...Array.from({length:10},(_,j)=>String(j+1))],originalBags.map((b,j)=>["原 "+(j+1),...b]),{active:selected}));
 feedbackExt(s,count===10?"抽样完成：同一对象可能重复出现，未被抽中的对象称为袋外样本。":"每次仍从原来的10个对象等概率抽取。",[["已抽取",count],["不同样本",freq.filter(Boolean).length],["未出现",freq.filter(x=>!x).length],["理论入袋概率",fmtExt(1-(.9)**10)]])}
 formulaExt(host,"至少被抽中一次",'<mrow><mi>P</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>)</mo></mrow><mi>n</mi></msup><mo>→</mo><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mi>e</mi></mfrac></mrow>');draw();return stop;
}
const sample=Array.from({length:10},(_,j)=>[(j+1)/10,j<3||j>=7?1:-1]);
// Exact tree-stump results in original slide 116.
const stumps=[[.35,1,-1],[.7,1,1],[.35,1,-1],[.3,1,-1],[.35,1,-1],[.75,-1,1],[.75,-1,1],[.75,-1,1],[.75,-1,1],[.05,1,1]];
const evalStump=(x,s)=>x<=s[0]+1e-10?s[1]:s[2];
function stumpScene(host,page){
 const s=stageExt(host,page===112||page===123?"一维数据：一棵树桩只能切一次":page===113?"原课件第1轮抽样与规则":page===114?"第1–5轮的不同树桩":page===115?"第6–10轮：右侧正类":page===116?"十棵树桩的分割规则":"原课件十棵树桩与多数投票","wide");let round=page===112||page===123?0:page===113?1:page===114?5:page===115?10:page===116||page===117?10:1,x=.5,cut=.35,left=1,right=-1;
 rangeExt(s.controls,"测试点 x",.1,1,.1,x,v=>{x=v;draw()});rangeExt(s.controls,"参与投票的树数",0,10,1,round,v=>{round=v;draw()});rangeExt(s.controls,"自定义单树分割点",.05,.95,.05,cut,v=>{cut=v;round=0;draw()});chooseExt(s.controls,"左侧预测",[[1,"+1"],[-1,"−1"]],left,v=>{left=v;round=0;draw()});chooseExt(s.controls,"右侧预测",[[1,"+1"],[-1,"−1"]],right,v=>{right=v;round=0;draw()});
 function draw(){const models=round?stumps.slice(0,round):[[cut,left,right]],pred=v=>Math.sign(models.reduce((a,b)=>a+evalStump(v,b),0)),correct=sample.filter(([x,y])=>pred(x)===y).length,m=plotFrameExt({left:48,top:30,width:530,height:106,xMin:0,xMax:1.05,yMin:-.25,yMax:1.25,xlabel:"x",ylabel:"样本",grid:5});let art=m.s;
 for(let z=0;z<1.05;z+=.01)art+=rectExt(m.px(z),m.py(.75),m.width*.01/1.05,m.py(.25)-m.py(.75),pred(z)>0?"#d6eaf5":pred(z)<0?"#f5e2c9":"#ebedf0");
 sample.forEach(([v,y])=>art+=circleExt(m.px(v),m.py(.5),7,y===1?C.blue:C.orange,'stroke="white" stroke-width="1.7"'));art+=lineExt(m.px(x),m.py(0),m.px(x),m.py(1.1),C.focus,'stroke-width="2.5"')+txtExt(m.px(x),20,"x="+fmtExt(x));if(!round)art+=lineExt(m.px(cut),m.py(-.2),m.px(cut),m.py(1.2),C.ink,'stroke-dasharray="4 3"');
 s.graphic.innerHTML=svgExt(art,"0 0 620 185","树桩决策区间");const rows=models.map((v,j)=>[round?j+1:"自定义",fmtExt(v[0]),v[1],v[2],evalStump(x,v)]),scroll=E("div","ext-small-scroll");scroll.append(tableExt(["Round","Split","Left","Right","Vote"],rows));s.graphic.append(scroll);
 const votes=models.map(v=>evalStump(x,v)),sum=votes.reduce((a,b)=>a+b,0);feedbackExt(s,round?"每个树桩独立投票。原第116页的规则精确重算；平票显示0。":"单树只能分割一次；原样本最好的单阈值正确率为70%。",[["投票和",sum],["预测",Math.sign(sum)],["训练准确率",correct+"/10"]])}
 draw();
}
const stumpBags=[
 [.1,.2,.2,.3,.4,.4,.5,.6,.9,.9],
 [.1,.2,.3,.4,.5,.5,.9,1,1,1],
 [.1,.2,.3,.4,.4,.5,.7,.7,.8,.9],
 [.1,.1,.2,.4,.4,.5,.5,.7,.8,.9],
 [.1,.1,.2,.5,.6,.6,.6,1,1,1],
 [.2,.4,.5,.6,.7,.7,.7,.8,.9,1],
 [.1,.4,.4,.6,.7,.8,.9,.9,.9,1],
 [.1,.2,.5,.5,.5,.7,.7,.8,.9,1],
 [.1,.3,.4,.4,.6,.7,.7,.8,1,1],
 [.1,.1,.1,.1,.3,.3,.8,.8,.9,.9]
];
function originalBagLesson(host,page){
 const s=stageExt(host,page===113?"第 1 袋如何决定树桩":page===114?"比较原课件第 1–5 袋":"比较原课件第 6–10 袋","wide");
 const first=page===115?5:0,last=page===113?1:first+5;
 let selected=first,test=.5;
 if(page!==113)chooseExt(s.controls,"查看原始袋",stumpBags.slice(first,last).map((_,j)=>[first+j,"第 "+(first+j+1)+" 袋"]),selected,v=>{selected=v;draw()});
 rangeExt(s.controls,"测试点 x",.1,1,.1,test,v=>{test=v;draw()});
 formulaExt(host,"原课件分割规则",'<mrow><mi>x</mi><mo>≤</mo><mi>t</mi><mo>→</mo><msub><mi>y</mi><mtext>左</mtext></msub><mo>，</mo><mi>x</mi><mo>&gt;</mo><mi>t</mi><mo>→</mo><msub><mi>y</mi><mtext>右</mtext></msub></mrow>');
 function draw(){
  const bag=stumpBags[selected],model=stumps[selected],[split]=model;
  const label=value=>sample[Math.round(value*10)-1][1];
  const errors=bag.filter(x=>evalStump(x,model)!==label(x)).length;
  const m=plotFrameExt({left:48,top:28,width:548,height:126,xMin:0,xMax:1.05,yMin:0,yMax:4,xlabel:"样本属性 x",ylabel:"袋中次数",grid:4});
  let art=m.s+lineExt(m.px(split),m.py(0),m.px(split),m.py(4),C.ink,'stroke-dasharray="5 4"');
  sample.forEach(([x,y])=>{
   const count=bag.filter(v=>v===x).length,wrong=evalStump(x,model)!==y;
   for(let j=0;j<count;j++){
    art+=circleExt(m.px(x),m.py(j+.55),8,y===1?C.blue:C.orange,wrong?'stroke="#b54343" stroke-width="3"':'stroke="white" stroke-width="1.5"');
   }
  });
  art+=lineExt(m.px(test),m.py(0),m.px(test),m.py(4),C.focus,'stroke-width="2.5"')+txtExt(m.px(test),16,"查询 "+fmtExt(test),'font-weight="700"');
  s.graphic.innerHTML=svgExt(art,"0 0 620 192","自助样本频次、原分割点与当前预测");
  const numbers=Array.from({length:10},(_,j)=>String(j+1));
  const shown=stumpBags.slice(first,last);
  visualTable(s.graphic,"原课件自助样本",tableExt(["轮次",...numbers],shown.map((values,j)=>[first+j+1,...values.map(value=>value.toFixed(1))]),{active:selected-first}));
  visualTable(s.graphic,"当前袋的标签与预测",tableExt(["列",...numbers],[["真实",...bag.map(label)],["预测",...bag.map(x=>evalStump(x,model))]]));
  feedbackExt(s,"每个圆表示一次抽中，蓝色为 +1，橙色为 −1，红圈标出当前树桩错分的记录。虚线是原分割点，蓝线是测试点。",
   [["原分割点",fmtExt(split)],["袋内错分",errors+"/10"],["测试点预测",evalStump(test,model)]]);
 }
 draw();
}
function learnStump(weights){
 let best={error:Infinity,model:null};for(let cut of [.05,.15,.25,.35,.45,.55,.65,.75,.85,.95,1.05])for(let l of [-1,1])for(let r of [-1,1]){const m=[cut,l,r],error=sample.reduce((s,[x,y],j)=>s+(evalStump(x,m)!==y?weights[j]:0),0);if(error<best.error-1e-12)best={error,model:m}}
 return best;
}
function boostScene(host,page){
 const s=stageExt(host,page===118?"错误样本下一轮获得更高权重":page===122?"AdaBoost：逐轮训练、评估、更新":"标准 AdaBoost 数值重算","wide");let weights=Array(10).fill(.1),models=[],round=0,x=.2,phase=0,timer=null,learning=1,custom=false,selected=3;
 const play=buttonExt(s.controls,"▶ 连续训练",()=>{if(timer){stop();return}play.textContent="Ⅱ 暂停";timer=setInterval(()=>{if(!s.wrap.isConnected||round>=10){stop();return}advance()},850)});
 buttonExt(s.controls,"训练下一轮",()=>{stop();advance()});buttonExt(s.controls,"重置",reset);rangeExt(s.controls,"测试点 x",.1,1,.1,x,v=>{x=v;draw()});rangeExt(s.controls,"学习率 ν",.1,1,.1,learning,v=>{learning=v;reset()});
 if(page===119)buttonExt(s.controls,"第4号设为本轮唯一错误",()=>{stop();reset();custom=true;const e=.1,alpha=.5*Math.log((1-e)/e),old=weights.slice();weights=weights.map((w,j)=>w*Math.exp(j===3?alpha:-alpha));const total=weights.reduce((a,b)=>a+b,0);weights=weights.map(w=>w/total);models=[{model:null,error:e,alpha,old,miss:sample.map((_,j)=>j===3)}];round=1;draw()});
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 连续训练"}function reset(){stop();weights=Array(10).fill(.1);models=[];round=0;custom=false;draw()}
 function advance(){if(round>=10||custom){stop();return}const {model,error}=learnStump(weights);if(error>=.5-1e-12){stop();return}const e=Math.min(1-1e-9,Math.max(1e-9,error)),alpha=learning*.5*Math.log((1-e)/e),old=weights.slice(),miss=sample.map(([x,y])=>evalStump(x,model)!==y);weights=weights.map((w,j)=>w*Math.exp(miss[j]?alpha:-alpha));const sum=weights.reduce((a,b)=>a+b,0);weights=weights.map(w=>w/sum);models.push({model,error,alpha,old,miss});round++;draw()}
 function draw(){const last=models.at(-1);let art=txtExt(310,17,"样本权重（圆的大小与权重平方根成正比）",'font-size="12"');sample.forEach(([v,y],j)=>{const xx=35+j*61,rr=7+23*Math.sqrt(weights[j]);art+=circleExt(xx,60,rr,y===1?C.blue:C.orange,'class="ext-reveal"');if(last?.miss[j])art+=circleExt(xx,60,rr+4,"none",'stroke="'+C.red+'" stroke-width="2"');art+=txtExt(xx,103,String(j+1))+txtExt(xx,120,fmtExt(weights[j],3),'font-size="11"')});
 if(last){art+=txtExt(310,148,"上一轮分类错误（红环） → 更新下一轮采样权重",'font-size="12"')};s.graphic.innerHTML=svgExt(art,"0 0 620 165","样本权重演变");
 const pred=models.filter(m=>m.model).reduce((v,m)=>v+m.alpha*evalStump(x,m.model),0),rows=models.map((m,j)=>[j+1,m.model?fmtExt(m.model[0]):"示意",fmtExt(m.error),fmtExt(m.alpha),m.model?evalStump(x,m.model):"—"]);if(rows.length){const scroll=E("div","ext-small-scroll");scroll.append(tableExt(["轮次","阈值","ε","α","h(x)"],rows,{active:rows.length-1}));s.graphic.append(scroll)}
 feedbackExt(s,custom?"单个样本错误的演示：归一化后第4号获得0.5权重；此处未训练分类器。":round?"使用真实加权误差选择树桩、计算 α 和更新权重。标准计算与原课件某些示例数值可能不同，原表另保留。":"初始每个样本权重1/10；执行下一轮观察难例。",[["轮数",round],["Σw",fmtExt(weights.reduce((a,b)=>a+b,0))],["最后 α",last?fmtExt(last.alpha):"—"],["集成分数",custom||!round?"—":fmtExt(pred)]])}
 formulaExt(host,page===120?"加权误差与重要性":page===125?"加权分类":"样本权重更新",page===120?'<mrow><mi>α</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>ln</mi><mfrac><mrow><mn>1</mn><mo>−</mo><mi>ε</mi></mrow><mi>ε</mi></mfrac></mrow>':page===125?'<mrow><mi>H</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>sign</mi><mo>(</mo><munder><mo>∑</mo><mi>t</mi></munder><msub><mi>α</mi><mi>t</mi></msub><msub><mi>h</mi><mi>t</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo></mrow>':'<mrow><msubsup><mi>w</mi><mi>i</mi><mo>′</mo></msubsup><mo>=</mo><mfrac><mrow><msub><mi>w</mi><mi>i</mi></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>α</mi><msub><mi>y</mi><mi>i</mi></msub><mi>h</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>)</mo></mrow></msup></mrow><mi>Z</mi></mfrac></mrow>');
 draw();return stop;
}

function directVote(host){
 const s=stageExt(host,"五个基分类器如何组合成一个预测");let votes=[1,1,-1,1,-1];
 const controls=E("div","chapter-vote-controls");votes.forEach((_,j)=>buttonExt(controls,"切换模型 "+(j+1),()=>{votes[j]*=-1;draw()}));s.controls.append(controls);
 function draw(){const sum=votes.reduce((a,b)=>a+b,0);let art=txtExt(310,20,"同一个测试对象 · 五个基分类器",'font-weight="700"');votes.forEach((v,j)=>{const x=70+j*120;art+=rectExt(x-42,48,84,60,"#e7eef3",'rx="8"')+txtExt(x,70,"模型 "+(j+1),'font-weight="700"')+txtExt(x,93,v===1?"+1":"−1",'fill="'+(v===1?C.blue:C.orange)+'" font-size="18" font-weight="700"')+motionLineExt(x,110,310,195,v===1?C.blue:C.orange)});art+=circleExt(310,220,35,sum>0?C.blue:C.orange)+txtExt(310,214,"多数票",'fill="white"')+txtExt(310,237,sum>0?"+1":"−1",'fill="white" font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 272","基分类器的真实投票");feedbackExt(s,"训练多个基分类器，对各自的预测投票。点击切换预测，查看集成决策何时改变。",[["+1 票",votes.filter(v=>v===1).length],["−1 票",votes.filter(v=>v===-1).length],["集成预测",sum>0?"+1":"−1"]])}draw();
}
function bagAlgorithm(host,page){
 const s=stageExt(host,page===111?"独立自助样本上的并行训练":"Bagging：生成自助样本、训练、投票","wide");let count=0,x=.5,seed=110;
 const rounds=[];function make(){const rng=seededExt(++seed),bag=Array.from({length:10},()=>Math.floor(rng()*10));let best={err:Infinity,model:[.35,1,-1]};for(let cut of [.05,.15,.25,.35,.45,.55,.65,.75,.85,.95,1.05])for(let l of [-1,1])for(let r of [-1,1]){const model=[cut,l,r],err=bag.filter(i=>evalStump(sample[i][0],model)!==sample[i][1]).length;if(err<best.err)best={err,model}}return {bag,...best}}
 buttonExt(s.controls,"训练下一袋",()=>{if(count<8){rounds.push(make());count++;draw()}});buttonExt(s.controls,"训练5袋",()=>{rounds.length=0;for(let j=0;j<5;j++)rounds.push(make());count=5;draw()});buttonExt(s.controls,"重置",()=>{rounds.length=0;count=0;draw()});rangeExt(s.controls,"测试点",.1,1,.1,x,v=>{x=v;draw()});
 function draw(){let art=rectExt(18,80,112,80,"#e4edf4",'rx="8"')+txtExt(74,111,"原训练集",'font-weight="700"')+txtExt(74,137,"N = 10");
 const n=Math.max(1,count);rounds.forEach((v,j)=>{const yy=20+j*218/Math.max(1,n-1);art+=motionLineExt(130,120,210,yy+12,C.gray)+rectExt(210,yy,145,25,"#e8f0f5",'rx="4"')+txtExt(282,yy+17,"D"+(j+1)+" : "+v.bag.map(i=>i+1).join(" "),'font-size="10"')+motionLineExt(355,yy+12,390,yy+12,C.blue)+rectExt(390,yy,95,25,C.blue,'rx="4"')+txtExt(437,yy+17,"C"+(j+1)+" = "+evalStump(x,v.model),'fill="white" font-size="11"')+motionLineExt(485,yy+12,555,128,C.green)});
 const sum=rounds.reduce((v,r)=>v+evalStump(x,r.model),0);if(count)art+=circleExt(572,128,24,C.green)+txtExt(572,132,Math.sign(sum),'fill="white" font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 270","Bagging 的实际抽样训练流程");
 if(count)visualTable(s.graphic,"各袋实际拟合的树桩",tableExt(["袋","分割点","左","右","袋内错分","投票"],rounds.map((v,j)=>[j+1,fmtExt(v.model[0]),v.model[1],v.model[2],v.err,evalStump(x,v.model)])));
 feedbackExt(s,"每袋有放回抽取 N 条，独立拟合经验错误率最小的树桩；每袋之间无训练依赖，可并行。最后按类别票数聚合。",[["已训练",count],["投票和",sum],["预测",!count?"待训练":sum===0?"平票":Math.sign(sum)]]);}
 formulaExt(host,"Bagging 投票",'<mrow><mi>C</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><munder><mi>argmax</mi><mi>y</mi></munder><munder><mo>∑</mo><mi>i</mi></munder><mi>𝟙</mi><mo>(</mo><msub><mi>C</mi><mi>i</mi></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>y</mi><mo>)</mo></mrow>');draw();
}
function voteMatrix(host,weighted=false){
 const s=stageExt(host,weighted?"原第125页：三轮分类器的加权票":"原第117页：十轮树桩对十个样本的预测","wide");let col=0,n=weighted?3:10;
 const models=weighted?[[.75,-1,1],[.05,1,1],[.3,1,-1]]:stumps,alpha=weighted?[1.738,2.7784,4.1195]:Array(10).fill(1);
 rangeExt(s.controls,"查看样本",1,10,1,1,v=>{col=v-1;draw()});rangeExt(s.controls,"参与的分类器",1,models.length,1,n,v=>{n=v;draw()});
 function draw(){const vals=sample.map(([x])=>models.slice(0,n).reduce((v,m,j)=>v+alpha[j]*evalStump(x,m),0)),rows=models.map((m,j)=>[(weighted?"α="+alpha[j]:"Round "+(j+1)),...sample.map(([x])=>j<n?evalStump(x,m):"·")]);rows.push(["Sum",...vals.map(v=>fmtExt(v,4))],["Sign",...vals.map(Math.sign)]);
 const t=tableExt(["轮 / 权重",...sample.map(([x])=>x.toFixed(1))],rows);t.querySelectorAll("tr").forEach(tr=>{tr.cells[col+1]?.classList.add("chapter-selected-col")});s.graphic.replaceChildren(t);
 if(weighted)visualTable(s.graphic,"原课件三棵树桩与重要性",tableExt(["轮","阈值","左","右","α"],models.map((v,j)=>[j+1,...v,alpha[j]])));
 const terms=models.slice(0,n).map((m,j)=>fmtExt(alpha[j],4)+"×("+evalStump(sample[col][0],m)+")");note(s.graphic,"x="+sample[col][0]+"： "+terms.join(" + ")+" = "+fmtExt(vals[col],4));
 feedbackExt(s,weighted?"保留原第125页的 α 和分类规则，按它们重算原表的加权分数。该例 α 数值不等于本章标准 AdaBoost 训练示例的 α。":"当前列高亮对应的所有预测，逐行投票后求和；不是每棵树都必须正确。",[["选中 x",sample[col][0]],["投票和",fmtExt(vals[col],4)],["最终 Sign",Math.sign(vals[col])],["训练样本正确率",sample.filter(([x,y],j)=>Math.sign(vals[j])===y).length+"/10"]])}draw();
}
function hardSample(host){
 const s=stageExt(host,"原第119页：第4号样本被越来越频繁地抽中","wide");let round=0;
 const bags=[[7,3,2,8,7,9,4,10,6,3],[5,4,9,4,2,5,1,7,4,2],[4,4,8,10,4,5,4,6,3,4]];
 chooseExt(s.controls,"查看轮次",[[0,"Round 1"],[1,"Round 2"],[2,"Round 3"]],round,v=>{round=v;draw()});
 function draw(){const t=tableExt(["轮",...Array.from({length:10},(_,j)=>j+1)],bags.map((v,j)=>[j+1,...v]),{active:round});Array.from(t.tBodies[0].rows).forEach((tr,j)=>Array.from(tr.cells).slice(1).forEach(td=>{if(td.textContent==="4")td.classList.add("chapter-selected-col")}));s.graphic.replaceChildren(t);let art="";const counts=bags[round].map((_,j)=>bags[round].filter(v=>v===j+1).length);counts.forEach((v,j)=>{const x=33+j*59;art+=rectExt(x,175-v*26,34,v*26,j===3?C.red:C.blue,'rx="3"')+txtExt(x+17,195,j+1)+txtExt(x+17,167-v*26,v)});const div=E("div");div.innerHTML=svgExt(art,"0 0 620 215","每个样本实际被抽取的次数");s.graphic.append(div);feedbackExt(s,"高亮原课件三轮抽样中的第4号样本。抽样次数不是权重本身；权重增大意味着下一轮抽中概率提高。",[["第4号出现",counts[3]],["轮次",round+1]])}draw();
}
function alphaLesson(host,page){
 const s=stageExt(host,page===120?"从加权错误率算出基模型的重要性":"同一轮中，正确与错误样本如何重新分配权重");let error=.3;
 rangeExt(s.controls,"错误样本的总权重 ε",.01,.49,.01,error,v=>{error=v;draw()});
 function draw(){const alpha=.5*Math.log((1-error)/error),good=(1-error)*Math.exp(-alpha),bad=error*Math.exp(alpha),total=good+bad;
 const m=plotFrameExt({xMin:0,xMax:.5,yMin:0,yMax:2.5,xlabel:"ε",ylabel:"α",height:180});let art=m.s+curveExt(e=>.5*Math.log((1-e)/e),[.007,.5],m,C.blue)+circleExt(m.px(error),m.py(alpha),7,C.green);
 if(page===121){art=txtExt(310,25,"归一化前后的两组总权重",'font-weight="700"');[[1-error,error,"更新前"],[good/total,bad/total,"归一化后"]].forEach(([a,b,l],j)=>{const y=65+j*94;art+=txtExt(310,y-12,l)+rectExt(65,y,a*490,34,C.blue)+rectExt(65+a*490,y,b*490,34,C.orange)+txtExt(310,y+22,"正确 "+fmtExt(a,3)+" / 错误 "+fmtExt(b,3),'fill="white" font-weight="700"')})}
 s.graphic.innerHTML=svgExt(art,"0 0 620 270","重要性与样本权重");if(page===121)visualTable(s.graphic,"实际权重计算",tableExt(["组","原权重","乘数","未归一化","新权重"],[["正确",fmtExt(1-error),fmtExt(Math.exp(-alpha)),fmtExt(good),fmtExt(good/total)],["错误",fmtExt(error),fmtExt(Math.exp(alpha)),fmtExt(bad),fmtExt(bad/total)]]));feedbackExt(s,page===120?"弱学习器的归一化加权错误率越低，α越大；ε接近0.5，α接近0。ε=0需特殊停止或截断处理。":"标准二分类 AdaBoost 在 ε<0.5 时提高错分样本的相对权重。归一化后两组权重各0.5；原课件提出 ε>0.5 时重置重抽。",[["ε",fmtExt(error)],["α",fmtExt(alpha)],["Z",fmtExt(total)]])}
 formulaExt(host,"加权错误与重要性",'<mrow><mi>ε</mi><mo>=</mo><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>D</mi><mi>j</mi></msub><mi>𝟙</mi><mo>(</mo><mi>h</mi><mo>≠</mo><mi>y</mi><mo>)</mo><mo>，</mo><mi>α</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>ln</mi><mfrac><mrow><mn>1</mn><mo>−</mo><mi>ε</mi></mrow><mi>ε</mi></mfrac></mrow>');
 if(page===121)formulaExt(host,"归一化更新",'<mrow><msubsup><mi>w</mi><mi>j</mi><mo>′</mo></msubsup><mo>=</mo><mfrac><mrow><msub><mi>w</mi><mi>j</mi></msub><msup><mi>e</mi><mrow><mo>−</mo><mi>α</mi><msub><mi>y</mi><mi>j</mi></msub><msub><mi>h</mi><mi>j</mi></msub></mrow></msup></mrow><mi>Z</mi></mfrac></mrow>');draw();
}
function originalBoost(host){
 const s=stageExt(host,"原课件前三轮权重，与标准 AdaBoost 重算对照","wide");let selected=0,weights=Array(10).fill(.1),hist=[weights.slice()],rounds=[];
 const originals=[Array(10).fill(.1),[.311,.311,.311,.01,.01,.01,.01,.01,.01,.01],[.029,.029,.029,.228,.228,.228,.228,.009,.009,.009]];
 const originalSamples=[[.1,.4,.5,.6,.6,.7,.7,.7,.8,1],[.1,.1,.2,.2,.2,.2,.3,.3,.3,.3],[.2,.2,.4,.4,.4,.4,.5,.6,.6,.7]];
 chooseExt(s.controls,"选中原课件轮次",[[0,"Round 1"],[1,"Round 2"],[2,"Round 3"]],selected,v=>{selected=v;draw()});
 buttonExt(s.controls,"训练下一轮",()=>{const {model,error}=learnStump(weights);if(error>=.5||rounds.length>=10)return;const e=Math.max(error,1e-9),alpha=.5*Math.log((1-e)/e);weights=weights.map((w,j)=>w*Math.exp(-alpha*sample[j][1]*evalStump(sample[j][0],model)));const z=weights.reduce((a,b)=>a+b,0);weights=weights.map(w=>w/z);hist.push(weights.slice());rounds.push([rounds.length+1,fmtExt(error),fmtExt(alpha)]);draw()});buttonExt(s.controls,"重置标准训练",()=>{weights=Array(10).fill(.1);hist=[weights.slice()];rounds=[];draw()});
 function draw(){const head=["Round",...sample.map(([x])=>x.toFixed(1))];s.graphic.replaceChildren();visualTable(s.graphic,"原 PPT 权重（按原值保留）",tableExt(head,originals.map((v,j)=>[j+1,...v]),{active:selected}));visualTable(s.graphic,"原 PPT 抽样实例",tableExt(["x",...originalSamples[selected]],[]));visualTable(s.graphic,"标准公式实际重算",tableExt(head,hist.slice(-4).map((v,j)=>[hist.length-Math.min(hist.length,4)+j+1,...v.map(w=>fmtExt(w,4))])));if(rounds.length)s.graphic.append(tableExt(["已训练轮次","ε","α"],rounds.slice(-2)));feedbackExt(s,"原课件各轮权重保留，但第2、3行合计不恰为1。标准算法以归一化权重训练；初始条件和抽样不同也会产生不同结果。不可把原值伪装成标准重算输出。",[["原行合计",fmtExt(originals[selected].reduce((a,b)=>a+b,0),4)],["标准权重合计",fmtExt(weights.reduce((a,b)=>a+b,0))],["已训练轮次",rounds.length]])}draw();
}
export function renderEnsemble(host,plan){const p=plan.page;if(p===102)return sectionIntro(host,{title:"集成学习",subtitle:"多个基分类器怎样成为更可靠的模型",topics:[[103,"多数投票","组合预测"],[109,"Bootstrap","有放回抽样"],[110,"Bagging","独立训练"],[118,"Boosting","关注困难样本"]]});if(p===103)return directVote(host);if(p===108)return flowScene(host,p);if(p===110||p===111)return bagAlgorithm(host,p);if(p>=113&&p<=115)return originalBagLesson(host,p);if(p===117)return voteMatrix(host);if(p===119)return hardSample(host);if(p===120||p===121)return alphaLesson(host,p);if(p===123)return stumpScene(host,p);if(p===124)return originalBoost(host);if(p===125)return voteMatrix(host,true);switch(plan.scene){case "ensemble":return ensembleScene(host,p);case "ensemble-flow":return flowScene(host,p);case "bootstrap":return bootstrap(host,p);case "bagging":return stumpScene(host,p);case "boost":return boostScene(host,p);default:throw Error("Unknown ensemble scene "+plan.scene)}}
