import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,seededExt,paletteExt as C,barExt} from "./core.js";
const tail=(N,p)=>{let s=0,c=1;for(let k=0;k<=N;k++){if(k>N/2)s+=c*p**k*(1-p)**(N-k);c=c*(N-k)/(k+1)}return s};
function ensembleScene(host,page){
 const s=stageExt(host,page===104||page===105?"独立基分类器的多数投票错误率":"一群基分类器的共同决策");let N=25,p=.35,seed=2,phase=0,correlated=false,guess="";
 const steps=stepsExt(s.controls,["观察基模型","收集投票","计算错误率"],j=>{phase=j;draw()});
 rangeExt(s.controls,"基分类器数（奇数）",3,49,2,N,v=>{N=v;draw()});rangeExt(s.controls,"单模型错误率 ε",0,1,.01,p,v=>{p=v;draw()});
 checkboxExt(s.controls,"完全相关错误（极端对照）",false,v=>{correlated=v;draw()});buttonExt(s.controls,"重新模拟一组预测",()=>{seed++;draw()});
 function draw(){const rng=seededExt(seed),shared=rng()<p,v=Array.from({length:N},()=>correlated?shared:rng()<p),bad=v.filter(Boolean).length,err=correlated?p:tail(N,p);let art="";const cols=10;
 v.forEach((wrong,j)=>{let x=38+(j%cols)*60,y=30+Math.floor(j/cols)*40;art+=rectExt(x-19,y-15,38,30,phase?(wrong?"#f8d9d4":"#d8ece5"):"#e4ebf2",'rx="6" class="ext-reveal"')+txtExt(x,y+4,phase?(wrong?"×":"✓"):String(j+1),'font-size="15" fill="'+(phase?(wrong?C.red:C.green):C.gray)+'" font-weight="700"')});
 art+=txtExt(310,241,phase?"正确与错误来自一次可重复的随机模拟":"先观察一组模型，思考如何汇总它们的判断",'font-size="12"');
 s.graphic.innerHTML=svgExt(art,"0 0 620 260","基模型投票模拟");
 if(page===104||page===105){const m=plotFrameExt({left:60,top:12,width:490,height:132,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"单模型 ε",ylabel:"集成错误率",grid:4});const v=E("div");v.innerHTML=svgExt(m.s+lineExt(m.px(0),m.py(0),m.px(1),m.py(1),C.gray,'stroke-dasharray="4 3"')+curveExt(x=>correlated?x:tail(N,x),[0,1],m,C.blue)+circleExt(m.px(p),m.py(err),6,C.green),"0 0 620 195","理论错误率曲线");s.graphic.append(v)}
 feedbackExt(s,phase===0?"每个基模型都可能出错，集成不是万能药。":phase===1?(bad>N/2?"本次多数模型预测错误。":"本次多数模型预测正确。"):"独立假设下错误次数服从二项分布；完全相关时，多数票没有理论收益。",[["本次错误数",phase?bad+"/"+N:"待揭示"],["集成理论错误率",phase===2?fmtExt(err,6):"待揭示"]])}
 formulaExt(host,"独立多数投票的错误率",'<mrow><msub><mi>P</mi><mtext>err</mtext></msub><mo>=</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>&gt;</mo><mi>N</mi><mo>/</mo><mn>2</mn></mrow><mi>N</mi></munderover><mo>(</mo><mfrac linethickness="0"><mi>N</mi><mi>k</mi></mfrac><mo>)</mo><msup><mi>ε</mi><mi>k</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mi>ε</mi><mo>)</mo></mrow><mrow><mi>N</mi><mo>−</mo><mi>k</mi></mrow></msup></mrow>');draw();return ()=>steps.stop();
}
function flowScene(host,page){
 const s=stageExt(host,"集成训练如何产生不同的基模型");let method="data",phase=0,models=5;
 const steps=stepsExt(s.controls,["训练数据","产生差异","训练模型","集成响应"],v=>{phase=v;draw()});
 chooseExt(s.controls,"多样性来源",[["data","训练集"],["features","特征"],["labels","类别编码"],["algorithm","算法随机性"]],method,v=>{method=v;draw()});rangeExt(s.controls,"基模型数",2,7,1,models,v=>{models=v;draw()});
 const colors=[C.blue,C.orange,C.green,"#8264ab","#538d91","#bc686c","#648cae"];
 function draw(){let art=rectExt(12,88,116,80,"#e4ecf4",'rx="8"')+txtExt(70,117,"原训练数据",'font-weight="700"')+txtExt(70,142,"X / Y");const labels={data:"不同抽样",features:"特征子集",labels:"类别编码",algorithm:"随机种子"};
 for(let i=0;i<models;i++){let y=20+i*220/(models-1);if(phase>=1){art+=motionLineExt(128,128,203,y+9,colors[i],i*60)+rectExt(203,y-7,118,32,"#ecf3f7",'rx="5"')+txtExt(262,y+13,labels[method]+" "+(i+1),'font-size="11"')}if(phase>=2){art+=motionLineExt(321,y+9,393,y+9,colors[i])+rectExt(393,y-7,88,32,colors[i],'rx="5"')+txtExt(437,y+13,"模型 "+(i+1),'fill="white"')}if(phase===3)art+=motionLineExt(481,y+9,538,128,colors[i])}
 if(phase===3)art+=circleExt(560,128,31,C.green)+txtExt(560,124,"集成",'fill="white"')+txtExt(560,140,"响应",'fill="white"');s.graphic.innerHTML=svgExt(art,"0 0 620 280","基模型生成流程");feedbackExt(s,["输入同一训练数据。","通过"+labels[method]+"产生多样性。",page===111?"Bagging 的基模型可独立并行训练。":"根据各自输入训练基分类器。","收集预测后投票或加权组合；图示为结构流程，不代表已拟合模型。"][phase])}
 draw();return ()=>steps.stop();
}
const originalBags=[[7,8,10,8,2,5,10,10,5,9],[1,4,9,1,2,3,2,7,3,2],[1,8,5,10,5,5,9,6,3,7]];
function bootstrap(host,page){
 const s=stageExt(host,"从10个原样本有放回抽取10次");let selected=0,bag=originalBags[0].slice(),count=0,seed=109;const st=stepsExt(s.controls,["空袋","前3次","前6次","抽样完成"],j=>{count=[0,3,6,bag.length][j];draw()});
 chooseExt(s.controls,"原课件轮次",[[0,"Round 1"],[1,"Round 2"],[2,"Round 3"]],selected,v=>{selected=v;bag=originalBags[v].slice();st.go(0)});buttonExt(s.controls,"抽下一次",()=>{count=Math.min(bag.length,count+1);draw()});buttonExt(s.controls,"重新随机抽样",()=>{const rng=seededExt(++seed);bag=Array.from({length:10},()=>1+Math.floor(rng()*10));st.go(0)});
 function draw(){let art=txtExt(310,19,"原始训练数据",'font-weight="700"');const freq=Array(10).fill(0);bag.slice(0,count).forEach(id=>freq[id-1]++);for(let i=0;i<10;i++){const x=42+i*58;art+=rectExt(x-20,32,40,40,freq[i]?"#dceee9":"#e7edf3",'rx="6"')+txtExt(x,57,String(i+1),'font-weight="700"')+txtExt(x,88,"×"+freq[i],'font-size="10"');if(freq[i])for(let k=0;k<freq[i];k++)art+=motionLineExt(x,73,42+bag.slice(0,count).map((v,j)=>v===i+1?j:-1).filter(v=>v>=0)[k]*58,140,C.green,k*50)}
 art+=txtExt(310,128,"自助样本",'font-weight="700"');for(let j=0;j<10;j++){const x=42+j*58;art+=rectExt(x-20,144,40,40,j<count?"#0e8376":"#edf2f6",'rx="6" class="ext-reveal"')+txtExt(x,169,j<count?bag[j]:"?",'fill="'+(j<count?"white":"#9aabba")+'" font-weight="700"')}
 s.graphic.innerHTML=svgExt(art,"0 0 620 205","Bootstrap 抽样过程");s.graphic.append(tableExt(["轮次",...Array.from({length:10},(_,j)=>String(j+1))],originalBags.map((b,j)=>["原 "+(j+1),...b]),{active:selected}));
 feedbackExt(s,count===10?"抽样完成：同一对象可能重复出现，未被抽中的对象称为袋外样本。":"每次仍从原来的10个对象等概率抽取。",[["已抽取",count],["不同样本",freq.filter(Boolean).length],["未出现",freq.filter(x=>!x).length],["理论入袋概率",fmtExt(1-(.9)**10)]])}
 formulaExt(host,"至少被抽中一次",'<mrow><mi>P</mi><mo>=</mo><mn>1</mn><mo>−</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>)</mo></mrow><mi>n</mi></msup><mo>→</mo><mn>1</mn><mo>−</mo><mfrac><mn>1</mn><mi>e</mi></mfrac></mrow>');draw();return ()=>st.stop();
}
const sample=Array.from({length:10},(_,j)=>[(j+1)/10,j<3||j>=7?1:-1]);
// Exact tree-stump results in original slide 116.
const stumps=[[.35,1,-1],[.7,1,1],[.35,1,-1],[.3,1,-1],[.35,1,-1],[.75,-1,1],[.75,-1,1],[.75,-1,1],[.75,-1,1],[.05,1,1]];
const evalStump=(x,s)=>x<=s[0]+1e-10?s[1]:s[2];
function stumpScene(host,page){
 const s=stageExt(host,page===112?"一维数据与单棵树桩":"原课件十棵树桩与多数投票");let round=page===112?0:page===113?1:page===114?5:page===115?10:page===117?10:1,x=.5,cut=.35,left=1,right=-1;
 rangeExt(s.controls,"测试点 x",.1,1,.1,x,v=>{x=v;draw()});rangeExt(s.controls,"参与投票的树数",0,10,1,round,v=>{round=v;draw()});rangeExt(s.controls,"自定义单树分割点",.05,.95,.05,cut,v=>{cut=v;round=0;draw()});chooseExt(s.controls,"左侧预测",[[1,"+1"],[-1,"−1"]],left,v=>{left=v;round=0;draw()});chooseExt(s.controls,"右侧预测",[[1,"+1"],[-1,"−1"]],right,v=>{right=v;round=0;draw()});
 function draw(){const models=round?stumps.slice(0,round):[[cut,left,right]],pred=v=>Math.sign(models.reduce((a,b)=>a+evalStump(v,b),0)),correct=sample.filter(([x,y])=>pred(x)===y).length,m=plotFrameExt({left:48,top:30,width:530,height:106,xMin:0,xMax:1.05,yMin:-.25,yMax:1.25,xlabel:"x",ylabel:"样本",grid:5});let art=m.s;
 for(let z=0;z<1.05;z+=.01)art+=rectExt(m.px(z),m.py(.75),m.width*.01/1.05,m.py(.25)-m.py(.75),pred(z)>0?"#d6eaf5":pred(z)<0?"#f5e2c9":"#ebedf0");
 sample.forEach(([v,y])=>art+=circleExt(m.px(v),m.py(.5),7,y===1?C.blue:C.orange,'stroke="white" stroke-width="1.7"'));art+=lineExt(m.px(x),m.py(0),m.px(x),m.py(1.1),C.green,'stroke-width="2.5"')+txtExt(m.px(x),20,"x="+fmtExt(x));if(!round)art+=lineExt(m.px(cut),m.py(-.2),m.px(cut),m.py(1.2),C.ink,'stroke-dasharray="4 3"');
 s.graphic.innerHTML=svgExt(art,"0 0 620 185","树桩决策区间");const rows=models.map((v,j)=>[round?j+1:"自定义",fmtExt(v[0]),v[1],v[2],evalStump(x,v)]),scroll=E("div","ext-small-scroll");scroll.append(tableExt(["Round","Split","Left","Right","Vote"],rows));s.graphic.append(scroll);
 const votes=models.map(v=>evalStump(x,v)),sum=votes.reduce((a,b)=>a+b,0);feedbackExt(s,round?"每个树桩独立投票。原第116页的规则精确重算；平票显示0。":"单树只能分割一次；原样本最好的单阈值正确率为70%。",[["投票和",sum],["预测",Math.sign(sum)],["训练准确率",correct+"/10"]])}
 draw();
}
function learnStump(weights){
 let best={error:Infinity,model:null};for(let cut of [.05,.15,.25,.35,.45,.55,.65,.75,.85,.95,1.05])for(let l of [-1,1])for(let r of [-1,1]){const m=[cut,l,r],error=sample.reduce((s,[x,y],j)=>s+(evalStump(x,m)!==y?weights[j]:0),0);if(error<best.error-1e-12)best={error,model:m}}
 return best;
}
function boostScene(host,page){
 const s=stageExt(host,"AdaBoost：让错误样本得到更多关注");let weights=Array(10).fill(.1),models=[],round=0,x=.2,phase=0,timer=null,learning=1,custom=false,selected=3;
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
export function renderEnsemble(host,plan){switch(plan.scene){case "ensemble":return ensembleScene(host,plan.page);case "ensemble-flow":return flowScene(host,plan.page);case "bootstrap":return bootstrap(host,plan.page);case "bagging":return stumpScene(host,plan.page);case "boost":return boostScene(host,plan.page);default:throw Error("Unknown ensemble scene "+plan.scene)}}
