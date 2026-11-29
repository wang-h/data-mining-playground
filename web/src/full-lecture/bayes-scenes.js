import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,seededExt,mathExt as M,paletteExt as C,note,visualTable,sectionIntro} from "./chapter-studio-core.js";
export const loanData=[[1,"Yes","Single",125,"No"],[2,"No","Married",100,"No"],[3,"No","Single",70,"No"],[4,"Yes","Married",120,"No"],[5,"No","Divorced",95,"Yes"],[6,"No","Married",60,"No"],[7,"Yes","Divorced",220,"No"],[8,"No","Single",85,"Yes"],[9,"No","Married",75,"No"],[10,"No","Single",90,"Yes"]];
function gauss(x,mean,varn){return Math.exp(-((x-mean)**2)/(2*varn))/Math.sqrt(2*Math.PI*varn)}
function stats(rows){const a=rows.map(v=>v[3]),mu=a.reduce((s,v)=>s+v,0)/a.length;return [mu,Math.max(1e-6,a.reduce((s,v)=>s+(v-mu)**2,0)/Math.max(1,a.length-1))]}
function bayesFormula(host,page){
 const base='<mrow><mi>P</mi><mo>(</mo><mi>Y</mi><mo>|</mo><mi>X</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>X</mi><mo>|</mo><mi>Y</mi><mo>)</mo><mi>P</mi><mo>(</mo><mi>Y</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>X</mi><mo>)</mo></mrow></mfrac></mrow>';
 if(page===92){formulaExt(host,"频数估计与 Laplace",'<mrow><mfrac><msub><mi>n</mi><mi>c</mi></msub><mi>n</mi></mfrac><mo>→</mo><mfrac><mrow><msub><mi>n</mi><mi>c</mi></msub><mo>+</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>+</mo><mi>v</mi></mrow></mfrac><mo>，</mo><mfrac><mrow><msub><mi>n</mi><mi>c</mi></msub><mo>+</mo><mi>m</mi><mi>p</mi></mrow><mrow><mi>n</mi><mo>+</mo><mi>m</mi></mrow></mfrac></mrow>');return}
 if([77,78,79,80,81].includes(page))formulaExt(host,"贝叶斯定理",base);
 else formulaExt(host,"朴素贝叶斯 MAP",'<mrow><mover><mi>y</mi><mo>ˆ</mo></mover><mo>=</mo><munder><mi>argmax</mi><mi>y</mi></munder><mi>P</mi><mo>(</mo><mi>y</mi><mo>)</mo><munderover><mo>∏</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>d</mi></munderover><mi>P</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>|</mo><mi>y</mi><mo>)</mo></mrow>');
}
function priorScene(host,page){
 const s=stageExt(host,"证据如何改变类别信念");let prior=.1,tpr=.8,fpr=.1,phase=0;
 const steps=stepsExt(s.controls,["先验人群","观察证据","更新后验"],v=>{phase=v;draw()});rangeExt(s.controls,"正类先验",.01,.99,.01,prior,v=>{prior=v;draw()});rangeExt(s.controls,"P(证据 | 正类)",.01,.99,.01,tpr,v=>{tpr=v;draw()});rangeExt(s.controls,"P(证据 | 负类)",.01,.99,.01,fpr,v=>{fpr=v;draw()});
 function draw(){const pos=Math.round(200*prior),tp=Math.round(pos*tpr),fp=Math.round((200-pos)*fpr),post=prior*tpr/(prior*tpr+(1-prior)*fpr);let art="";
 for(let j=0;j<200;j++){const x=35+(j%25)*22,y=32+Math.floor(j/25)*22,positive=j<pos,on=positive?j<tp:j-pos<fp;art+=circleExt(x,y,7,positive?C.blue:C.orange,'opacity="'+(phase&&!on?.14:1)+'" '+(phase&&on?'stroke="#087f74" stroke-width="1.7"':'')+' class="ext-reveal"')}
 art+=txtExt(310,221,phase===0?"200个示意对象，颜色表示真实类别":phase===1?"只保留出现证据的对象":"在出现证据的人群内重新计算类别比例",'font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 240","贝叶斯条件概率人群");
 feedbackExt(s,phase===0?"先验描述没有看到证据时的信念。":phase===1?"似然描述两类出现证据的概率；图中点数为四舍五入的示意。":"后验通过概率公式精确计算，并非用四舍五入的图点计算。",[["P(Y)",fmtExt(prior)],["P(X)",fmtExt(prior*tpr+(1-prior)*fpr)],["P(Y|X)",phase===2?fmtExt(post):"待揭示"]])}
 const probability=(a,b)=>M.r(M.i("P"),M.par(b?M.r(M.i(a),M.o("|"),M.i(b)):M.i(a)));
 const joint=M.r(M.i("P"),M.par(M.r(M.i("X"),M.o(","),M.i("Y"))));
 formulaExt(host,"条件概率",M.r(probability("Y","X"),M.o("="),M.frac(joint,probability("X")),M.o("，"),probability("X","Y"),M.o("="),M.frac(joint,probability("Y"))));
 bayesFormula(host,77);draw();return ()=>steps.stop();
}
function loanScene(host,page){
 const s=stageExt(host,({78:"把贷款记录写成随机变量",79:"MAP：为何分母不影响类别排序？",80:"先预测一位申请人的类别",81:"把两个后验拆成可估计的部分",83:"联合似然的条件独立分解",84:"从十条记录估计证据项",85:"频数估计：先分组再计数",88:"完整朴素贝叶斯数值计算",89:"只使用已观察属性",90:"一个零概率消灭整类",91:"删去第7条记录，两类归零"})[page]||"贷款记录 · 原课件训练集","wide");let home=page===91?"Yes":"No",marriage=page===90?"Married":"Divorced",income=120,alpha=page===92?1:0,drop=page===91,include=[page!==90,true,page!==89&&page!==90],phase=[78,80].includes(page)?0:2,repeat=false;
 const showComplete=[88,90,91].includes(page);
 const complete=showComplete?E("details","loan-frequency-details"):null;
 const summary=showComplete?E("summary","","查看完整条件概率表"):null;
 const steps=stepsExt(s.steps,["观察记录","计算条件概率","后验比较"],n=>{phase=n;draw()});
 chooseExt(s.controls,"有房",["Yes","No"],home,v=>{home=v;draw()});chooseExt(s.controls,"婚姻",["Single","Married","Divorced"],marriage,v=>{marriage=v;draw()});rangeExt(s.controls,"收入 (K)",60,220,5,income,v=>{income=v;draw()});
 ["使用有房","使用婚姻","使用收入"].forEach((l,j)=>checkboxExt(s.controls,l,include[j],v=>{include[j]=v;draw()}));
 if(page===91||page===92)checkboxExt(s.controls,"删除 Tid 7",drop,v=>{drop=v;draw()});if(page>=90)rangeExt(s.controls,"加性平滑 α",0,3,.25,alpha,v=>{alpha=v;draw()});if(page===95)checkboxExt(s.controls,"重复婚姻证据",false,v=>{repeat=v;draw()});
 function draw(){
  const data=loanData.filter(row=>!drop||row[0]!==7),probs=["No","Yes"].map(y=>{const rows=data.filter(r=>r[4]===y),h=(rows.filter(r=>r[1]===home).length+alpha)/(rows.length+2*alpha),m=(rows.filter(r=>r[2]===marriage).length+alpha)/(rows.length+3*alpha),[mu,v]=stats(rows),d=gauss(income,mu,v),p=rows.length/data.length,terms=[h,m,d],score=terms.reduce((a,b,j)=>a*(include[j]?b:1),p)*(repeat&&include[1]?m:1);return {y,p,h,m,d,mu,v,score}});
  const table=tableExt(["ID","有房","婚姻","收入","拖欠"],data.map(r=>[r[0],r[1],r[2],r[3]+"K",r[4]]));Array.from(table.tBodies[0].rows).forEach((tr,j)=>{const r=data[j];tr.cells[4].classList.add(r[4]==="Yes"?"ext-positive":"ext-negative");if(phase>=1){if(include[0]&&r[1]===home)tr.cells[1].classList.add("ext-match");if(include[1]&&r[2]===marriage)tr.cells[2].classList.add("ext-match")}});
  const scores=E("div","ext-loan-factors");scores.append(E("strong","","测试记录："+home+" · "+marriage+" · "+income+"K"));
  if(phase>0)scores.append(tableExt(["类","先验","有房","婚姻","收入密度"],probs.map(v=>[v.y,fmtExt(v.p),include[0]?fmtExt(v.h):"略",include[1]?fmtExt(v.m):"略",include[2]?fmtExt(v.d,5):"略"])));
  else scores.append(E("p","ext-note","先在底部课堂问题中猜测，再点击下一步。"));
  const sum=probs.reduce((s,v)=>s+v.score,0);
  if(phase===2){const bar=E("div","ext-prob-bars");probs.forEach((p,j)=>{const row=E("div","ext-prob-row"),label=E("span","",p.y),track=E("div","ext-prob-track"),fill=E("i");fill.style.width=(sum?p.score/sum*100:0)+"%";fill.style.background=j?C.orange:C.blue;track.append(fill);row.append(label,track,E("b","",sum?fmtExt(p.score/sum*100,2)+"%":"未定义"));bar.append(row)});scores.append(bar)}
  const grid=E("div","ext-loan-grid");grid.append(table,scores);s.graphic.replaceChildren(grid);
  if(showComplete){
   const rows=[];
   for(const [col,label,values] of [[1,"有房",["Yes","No"]],[2,"婚姻",["Single","Divorced","Married"]]])for(const value of values)rows.push([label+"="+value,...["No","Yes"].map(y=>{const d=data.filter(r=>r[4]===y),n=d.filter(r=>r[col]===value).length;return alpha?fmtExt((n+alpha)/(d.length+values.length*alpha),5):n+"/"+d.length})]);
   complete.replaceChildren(summary,tableExt(["属性取值","No 类","Yes 类"],rows));
   scores.append(complete);
  }
  if([81,84,88,89,90,91].includes(page)&&phase===2){
   visualTable(scores,"似然 × 先验",tableExt(["类","似然","联合得分"],probs.map(p=>[p.y,fmtExt(p.score/p.p,8),fmtExt(p.score,9)])));
  }
  feedbackExt(s,phase===0?"X 是属性向量，Y 是类别。先猜类别，再估计 P(Y|X)。":phase===1?"按类别计数估计离散概率；收入使用高斯密度。":sum===0?"两个联合得分均为0，无法归一化。尝试恢复记录或增加 α。":(({"79":"固定 X 时分母 P(X) 对各类相同，比较 P(X|Y)P(Y) 即可做 MAP。","81":"每类先验乘联合似然，再以共同分母归一化。","83":"条件独立是假设；链式法则本身并不要求独立。","84":"高亮为匹配属性的记录，按类别分组估计似然。","85":"分母是该类记录总数，分子是同时满足属性取值的记录数。","88":"原例 No 类 4/7×1/7×0.0072≈0.0006，Yes 类 1×1/3×1.2×10⁻⁹≈4×10⁻¹⁰；再乘先验。","89":"这里按原页算式取“有房=No”，收入未知。对未观测的收入边缘化，只乘已有属性的似然。","90":"原例中 P(Married|Yes)=0。加入平滑后，可观察未出现取值的概率如何改变。","91":"删除 Tid=7 后，No 类无 Divorced，Yes 类无有房=Yes。恢复记录或平滑可修复。"})[page]||"比较后验；收入使用密度。")+(repeat?"重复证据违反独立假设。":""),phase===2?[["联合 No",fmtExt(probs[0].score,8)],["联合 Yes",fmtExt(probs[1].score,8)],["预测",sum===0?"未定义":probs[0].score===probs[1].score?"平票":probs[0].score>probs[1].score?"No":"Yes"]]:[]);
 }
 bayesFormula(host,page);draw();if(phase===2)steps.go(2);return ()=>steps.stop();
}
function densityScene(host,page){
 const s=stageExt(host,page===86?"分箱与概率密度的两种估计":"原课件收入样本：均值、方差及密度");let x=120,bins=5,mode=page===86?"bin":"gauss";chooseExt(s.controls,"估计方法",[["bin","离散分箱"],["gauss","高斯密度"]],mode,v=>{mode=v;draw()});rangeExt(s.controls,"测试收入 K",60,220,5,x,v=>{x=v;draw()});rangeExt(s.controls,"分箱数",2,12,1,bins,v=>{bins=v;draw()});
 function draw(){const classes=["No","Yes"].map(y=>loanData.filter(r=>r[4]===y)),mus=classes.map(stats),map=plotFrameExt({left:60,top:20,width:510,height:224,xMin:50,xMax:230,yMin:0,yMax:mode==="gauss"?.09:1,xlabel:"年收入 (K)",ylabel:mode==="gauss"?"密度":"箱内比例"});let art=map.s;const color=[C.blue,C.orange];const width=180/bins,bin=Math.min(bins-1,Math.floor((x-50)/width));
 classes.forEach((rows,j)=>{if(mode==="gauss")art+=curveExt(v=>gauss(v,...mus[j]),[50,230],map,color[j]);else for(let b=0;b<bins;b++){const p=rows.filter(r=>Math.min(bins-1,Math.floor((r[3]-50)/width))===b).length/rows.length;art+=rectExt(map.px(50+b*width)+j*map.width/bins*.46,map.py(p),map.width/bins*.45,map.py(0)-map.py(p),color[j],'opacity=".7" class="ext-reveal"')}rows.forEach(r=>art+=circleExt(map.px(r[3]),map.py(0)-4-j*6,3,color[j]))});art+=lineExt(map.px(x),map.py(0),map.px(x),map.py(mode==="gauss"?.09:1),C.focus,'stroke-dasharray="5 3"');s.graphic.innerHTML=svgExt(art,"0 0 620 300","两类收入分布");const val=classes.map((rows,j)=>mode==="gauss"?gauss(x,...mus[j]):rows.filter(r=>Math.min(bins-1,Math.floor((r[3]-50)/width))===bin).length/rows.length);if(page===87)visualTable(s.graphic,"原始收入与样本参数",tableExt(["类","收入(K)","μ","样本方差"],classes.map((rows,j)=>[j?"Yes":"No",rows.map(r=>r[3]).join(", "),fmtExt(mus[j][0]),fmtExt(mus[j][1])])));feedbackExt(s,"原样本均值 No=110、Yes=90；无偏样本方差 No=2975、Yes=25。",[["No",fmtExt(val[0],6)],["Yes",fmtExt(val[1],6)],["均值",mus.map(a=>fmtExt(a[0])).join(" / ")]])}
 formulaExt(host,"高斯条件密度",'<mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><msqrt><mrow><mn>2</mn><mi>π</mi><msup><mi>σ</mi><mn>2</mn></msup></mrow></msqrt></mfrac><msup><mi>e</mi><mrow><mo>−</mo><mfrac><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>μ</mi><mo>)</mo></mrow><mn>2</mn></msup><mrow><mn>2</mn><msup><mi>σ</mi><mn>2</mn></msup></mrow></mfrac></mrow></msup></mrow>');draw();
}
function confound(host){
 const s=stageExt(host,"手臂长度与阅读能力：年龄是共同变量");let group="all";chooseExt(s.controls,"观察范围",[["all","全部"],["0","幼儿"],["1","少年"],["2","成人"]],group,v=>{group=v;draw()});
 const rng=seededExt(82),pts=[];for(let g=0;g<3;g++)for(let j=0;j<16;j++)pts.push([20+g*18+(rng()-.5)*13,25+g*27+(rng()-.5)*19,g]);const colors=[C.orange,C.green,C.blue];
 function corr(a){const m=a.reduce((s,p)=>[s[0]+p[0]/a.length,s[1]+p[1]/a.length],[0,0]),d=a.reduce((s,p)=>[s[0]+(p[0]-m[0])*(p[1]-m[1]),s[1]+(p[0]-m[0])**2,s[2]+(p[1]-m[1])**2],[0,0,0]);return d[0]/Math.sqrt(d[1]*d[2])}
 function draw(){const map=plotFrameExt({xMin:5,xMax:75,yMin:0,yMax:100,xlabel:"手臂长度（模拟）",ylabel:"阅读得分",height:225}),a=pts.filter(p=>group==="all"||p[2]===+group);let art=map.s;pts.forEach(p=>art+=circleExt(map.px(p[0]),map.py(p[1]),5,colors[p[2]],'opacity="'+(group==="all"||p[2]===+group?1:.12)+'"'));s.graphic.innerHTML=svgExt(art,"0 0 620 300","按年龄分层的模拟散点");feedbackExt(s,"数据由独立组内噪声与年龄组均值生成。整体相关不意味着直接因果，组内样本相关可能不严格为零。",[["当前相关系数",fmtExt(corr(a))],["样本数",a.length]])}formulaExt(host,"条件独立",'<mrow><mi>P</mi><mo>(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><msub><mi>X</mi><mn>2</mn></msub><mo>|</mo><mi>Y</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>|</mo><mi>Y</mi><mo>)</mo><mi>P</mi><mo>(</mo><msub><mi>X</mi><mn>2</mn></msub><mo>|</mo><mi>Y</mi><mo>)</mo></mrow>');draw();
}
const animalRows=[["human",1,0,"no",1,1],["python",0,0,"no",0,0],["salmon",0,0,"yes",0,0],["whale",1,0,"yes",0,1],["frog",0,0,"sometimes",1,0],["komodo",0,0,"no",1,0],["bat",1,1,"no",1,1],["pigeon",0,1,"no",1,0],["cat",1,0,"no",1,1],["leopard shark",1,0,"yes",0,0],["turtle",0,0,"sometimes",1,0],["penguin",0,0,"sometimes",1,0],["porcupine",1,0,"no",1,1],["eel",0,0,"yes",0,0],["salamander",0,0,"sometimes",1,0],["gila monster",0,0,"no",1,0],["platypus",0,0,"no",1,1],["owl",0,1,"no",1,0],["dolphin",1,0,"yes",0,1],["eagle",0,1,"no",1,0]];
function animalScene(host){
 const s=stageExt(host,"从20条动物属性记录中判断未知动物","wide");let x=[1,0,"yes",0],smooth=0;
 chooseExt(s.controls,"胎生",[[1,"Yes"],[0,"No"]],x[0],v=>{x[0]=v;draw()});chooseExt(s.controls,"飞行",[[1,"Yes"],[0,"No"]],x[1],v=>{x[1]=v;draw()});chooseExt(s.controls,"水生",["yes","no","sometimes"],x[2],v=>{x[2]=v;draw()});chooseExt(s.controls,"腿",[[1,"Yes"],[0,"No"]],x[3],v=>{x[3]=v;draw()});checkboxExt(s.controls,"Laplace 平滑",false,v=>{smooth=v?1:0;draw()});
 function draw(){const sc=[1,0].map(y=>{const rows=animalRows.filter(r=>r[5]===y),p=x.map((v,j)=>(rows.filter(r=>r[j+1]===v).length+smooth)/(rows.length+smooth*(j===2?3:2)));return [y,rows.length/animalRows.length,p,p.reduce((a,b)=>a*b,rows.length/animalRows.length)]}),sum=sc[0][3]+sc[1][3];const a=E("div","ext-animal-grid"),table=tableExt(["动物","胎生","飞","水生","腿","类"],animalRows.map(r=>[r[0],r[1],r[2],r[3],r[4],r[5]?"M":"N"]));const scroll=E("div","ext-small-scroll");scroll.append(table);const right=E("div","ext-animal-result");right.innerHTML=svgExt(rectExt(35,50,270,110,"#e3eef6",'rx="12"')+txtExt(170,80,"未知对象",'font-weight="700"')+txtExt(170,112,"胎生 "+x[0]+" · 飞行 "+x[1])+txtExt(170,140,"水生 "+x[2]+" · 腿 "+x[3]),"0 0 340 190","未知动物属性");right.append(tableExt(["类","胎生","飞行","水生","腿","先验","联合得分"],sc.map(a=>[a[0]?"M":"N",...a[2].map(v=>fmtExt(v,4)),fmtExt(a[1]),fmtExt(a[3],7)])));a.append(scroll,right);s.graphic.replaceChildren(a);feedbackExt(s,"原课件使用的简化属性表（部分属性编码不宜作为严格生物学事实）。",[["P(M|A)",sum?fmtExt(sc[0][3]/sum):"未定义"],["预测",!sum?"未定义":sc[0][3]>sc[1][3]?"M":sc[0][3]<sc[1][3]?"N":"平票"]])}
 bayesFormula(host,93);draw();
}
function xorBayes(host){
 const s=stageExt(host,"XOR：单个属性与类别独立，但组合决定类别");let a=0,b=0;chooseExt(s.controls,"X₁",[[0,"0"],[1,"1"]],a,v=>{a=v;draw()});chooseExt(s.controls,"X₂",[[0,"0"],[1,"1"]],b,v=>{b=v;draw()});
 function draw(){const pts=[[0,0,-1],[0,1,1],[1,0,1],[1,1,-1]],m=plotFrameExt({xMin:-.2,xMax:1.2,yMin:-.2,yMax:1.2,xlabel:"X₁",ylabel:"X₂",height:220});let art=m.s;pts.forEach(([x,y,z])=>{art+=circleExt(m.px(x),m.py(y),9,z===1?C.blue:C.orange);if(x===a&&y===b)art+=circleExt(m.px(x),m.py(y),16,"none",'stroke="var(--ui-accent)" stroke-width="2.5"')});s.graphic.innerHTML=svgExt(art,"0 0 620 295","异或分布");feedbackExt(s,"每类的 P(X₁=a|Y)=P(X₂=b|Y)=0.5，两类朴素贝叶斯得分同为0.125；实际 XOR 规则则完全可分。",[["朴素后验","0.5 / 0.5"],["真实 XOR",a!==b?"+1":"−1"]])}draw();
}
function bbn(host,page){
 const s=stageExt(host,page===97?"朴素贝叶斯是一种特殊 DAG":"概率图中的条件独立与 CPT");let phase=0;
 const labels=page===97?["类别先验","属性条件概率","联合分解"]:["有向依赖","观察父节点","条件独立"];
 const st=stepsExt(s.controls,labels,v=>{phase=v;draw()});
 function draw(){const nb=page===97,nd=nb?[[310,46,"Y"],[95,180,"X₁"],[240,180,"X₂"],[380,180,"X₃"],[525,180,"X₄"]]:[[310,35,"D"],[310,117,"C"],[155,215,"A"],[465,215,"B"]],edges=nb?[[0,1],[0,2],[0,3],[0,4]]:[[0,1],[1,2],[1,3]];let art="";
 edges.forEach(([a,b],j)=>{const p=nd[a],q=nd[b];art+=motionLineExt(p[0],p[1]+21,q[0],q[1]-21,phase===2?"#a5b8c5":C.blue,j*120)+txtExt((p[0]+q[0])/2,(p[1]+q[1])/2+5,"↓")});
 nd.forEach(([x,y,name],j)=>{const obs=phase>0&&(nb?j===0:j===1);art+=circleExt(x,y,24,obs?C.green:C.blue)+txtExt(x,y+5,name,'fill="white" font-weight="700"');if(obs)art+=txtExt(x+50,y+4,"已知",'fill="'+C.green+'"')});
 s.graphic.innerHTML=svgExt(art,"0 0 620 260","贝叶斯网络结构");
 feedbackExt(s,nb?["Y 是根节点。","给定 Y 后，各属性的条件概率独立估计。","P(Y,X₁,…,X_d)=P(Y)∏P(Xᵢ|Y)。"][phase]:["D 是 C 的父节点；A、B 是 C 的子节点。","已知 C 后，A 与 D、B 条件独立。","局部马尔可夫性质依赖对父节点的条件化。"][phase])}
 formulaExt(host,"DAG 的联合概率分解",'<mrow><mi>P</mi><mo>(</mo><msub><mi>X</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>X</mi><mi>d</mi></msub><mo>)</mo><mo>=</mo><munder><mo>∏</mo><mi>i</mi></munder><mi>P</mi><mo>(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>|</mo><mi>Pa</mi><mo>(</mo><msub><mi>X</mi><mi>i</mi></msub><mo>)</mo><mo>)</mo></mrow>');draw();return ()=>st.stop();
}
function cpt(host){
 const s=stageExt(host,"父节点决定条件概率表的行数","wide");
 let parents=1,combination=0;
 rangeExt(s.controls,"二值父节点数",0,5,1,parents,value=>{
  parents=value;
  combination=0;
  rowControl.input.max=2**parents-1;
  rowControl.set(0,false);
  draw();
 });
 const rowControl=rangeExt(s.controls,"父节点状态编号",0,1,1,combination,value=>{combination=value;draw()});
 function draw(){
  const n=2**parents;
  const state=value=>value.toString(2).padStart(parents,"0").split("");
  const names=Array.from({length:parents},(_,j)=>"Y"+(j+1));
  const bits=state(combination);
  let art="";
  names.forEach((name,j)=>{
   const x=310+(j-(parents-1)/2)*108;
   art+=motionLineExt(x,65,310,132,C.blue)+circleExt(x,42,24,C.blue)
    +txtExt(x,47,name,'fill="white" font-weight="700"')+txtExt(x,82,"取值 "+bits[j]);
  });
  art+=circleExt(310,parents?160:82,26,C.focus)+txtExt(310,parents?166:88,"X",'fill="white" font-weight="700"');
  s.graphic.innerHTML=svgExt(art,"0 0 620 "+(parents?198:118),"条件概率表对应的父节点关系");
  const probability=j=>n===1?.4:.1+.8*j/(n-1);
  const rows=Array.from({length:n},(_,j)=>[...(parents?state(j):[]),fmtExt(probability(j)),fmtExt(1-probability(j))]);
  const header=parents?["P(X=1 | 父节点)","P(X=0 | 父节点)"]:["P(X=1)","P(X=0)"];
  const scroll=E("div","ext-small-scroll");
  scroll.tabIndex=0;
  scroll.setAttribute("role","region");
  scroll.setAttribute("aria-label","完整条件概率表");
  const table=tableExt([...names,...header],rows,{active:combination});
  scroll.append(table);
  visualTable(s.graphic,parents?"条件概率表（模拟概率）":"先验概率表（模拟概率）",scroll);
  rowControl.input.disabled=n===1;
  const row=table.tBodies[0].rows[combination];
  scroll.scrollTop=Math.max(0,row.offsetTop-table.tBodies[0].rows[0].offsetTop-scroll.clientHeight/2);
  s.formula.replaceChildren();
  formulaExt(host,"每行概率归一化",M.r(M.i("P"),M.par(M.r(M.i("X"),M.o("="),M.n(1),...(parents?[M.o("|"),M.i("Pa")]:[]))),M.o("+"),M.i("P"),M.par(M.r(M.i("X"),M.o("="),M.n(0),...(parents?[M.o("|"),M.i("Pa")]:[]))),M.o("="),M.n(1)));
  feedbackExt(s,parents?"每种父节点取值组合对应一行。改变父节点个数，同时观察图、表和本行的概率。":"X 没有父节点，表中只需存一行先验概率。",
   [["父节点数",parents],["表的行数",n],["当前组合",parents?bits.join(" "):"无"]]);
 }
 draw();
}
function healthScene(host,page){
 const s=stageExt(host,"课件 CPT 示例：危险因素与症状");let cp=true,bp=true,phase=0;const st=stepsExt(s.controls,["先验条件","症状似然","归一化"],v=>{phase=v;draw()});checkboxExt(s.controls,"观察 CP=Yes",cp,v=>{cp=v;draw()});checkboxExt(s.controls,"观察 BP=High",bp,v=>{bp=v;draw()});
 function draw(){const p=.45*(cp?.8:1)*(bp?.85:1),q=.55*(cp?.01:1)*(bp?.2:1);let art="";const nodes=[[100,35,"E=No"],[520,35,"D=health"],[310,120,"HD"],[150,210,"CP"],[470,210,"BP"]];[[0,2],[1,2],[2,3],[2,4]].forEach(([a,b],j)=>art+=motionLineExt(nodes[a][0],nodes[a][1]+20,nodes[b][0],nodes[b][1]-20,phase?C.green:C.gray,j*100));nodes.forEach(([x,y,n],j)=>{art+=rectExt(x-55,y-20,110,40,j===2?"#dceee9":"#e7eef5",'rx="8" stroke="#b5cad8"')+txtExt(x,y+5,n,'font-weight="700"')});s.graphic.innerHTML=svgExt(art,"0 0 620 252","课件概率网络");s.graphic.append(tableExt(["HD","P(HD|E,D)","P(CP=Yes|HD)","P(BP=High|HD)"],[["Yes",.45,.8,.85],["No",.55,.01,.2]]));feedbackExt(s,"按第101页单独给出的简化条件概率计算。第100页网络含 Hb 节点及不同 CP 条件表，两页不可混用。仅为教学，并非医学诊断。",[["Yes 得分",phase?fmtExt(p,6):"待计算"],["No 得分",phase?fmtExt(q,6):"待计算"],["后验 Yes",phase===2?fmtExt(p/(p+q),5):"待揭示"]])}draw();return ()=>st.stop();
}

function smoothing(host){
 const s=stageExt(host,"同一条件频数的三种概率估计","wide");let n=7,nc=0,v=3,m=3,p=.333;
 rangeExt(s.controls,"类别样本 n",1,30,1,n,x=>{n=x;nc=Math.min(nc,n);count.input.max=n;count.set(nc,false);draw()});const count=rangeExt(s.controls,"匹配样本 n_c",0,n,1,nc,x=>{nc=x;draw()});
 rangeExt(s.controls,"可能取值数 v",2,8,1,v,x=>{v=x;draw()});rangeExt(s.controls,"先验 p",0,1,.01,p,x=>{p=x;draw()});rangeExt(s.controls,"先验置信度 m",0,20,1,m,x=>{m=x;draw()});
 const q='<msub><mi>n</mi><mi>c</mi></msub>';
 formulaExt(host,"原频数",'<mfrac>'+q+'<mi>n</mi></mfrac>');
 formulaExt(host,"Laplace",'<mfrac><mrow>'+q+'<mo>+</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>+</mo><mi>v</mi></mrow></mfrac>');
 formulaExt(host,"m-estimate",'<mfrac><mrow>'+q+'<mo>+</mo><mi>m</mi><mi>p</mi></mrow><mrow><mi>n</mi><mo>+</mo><mi>m</mi></mrow></mfrac>');
 function draw(){const vals=[nc/n,(nc+1)/(n+v),(nc+m*p)/(n+m)];let art=txtExt(310,20,"匹配样本（绿色）与类别总数",'font-weight="700"');for(let j=0;j<n;j++){const x=35+j%15*37,y=40+Math.floor(j/15)*26;art+=rectExt(x,y,27,18,j<nc?C.green:"#dce6ed",'rx="3"')}vals.forEach((val,j)=>{const y=118+j*45;art+=txtExt(115,y+15,["频数","Laplace","m-estimate"][j],'font-size="13"')+rectExt(190,y,350,24,"#e8eef3",'rx="4"')+rectExt(190,y,350*val,24,[C.gray,C.blue,C.green][j],'rx="4"')+txtExt(575,y+16,fmtExt(val,4),'font-weight="700"')});s.graphic.innerHTML=svgExt(art,"0 0 620 270","三种概率估计");feedbackExt(s,"n 是类内样本数，n_c 是匹配数，v 是取值数；m 控制先验 p 的置信强度。",[["原频数",fmtExt(vals[0],4)],["Laplace",fmtExt(vals[1],4)],["m-estimate",fmtExt(vals[2],4)]])}draw();
}
function fullHealthGraph(host){
 const s=stageExt(host,"原第100页六节点概率图","wide");let node="HD";
 const nodes=[["E",100,40,"测试"],["D",480,40,"饮食"],["HD",245,126,"心脏病"],["Hb",480,126,"心脏痛"],["BP",100,235,"血压"],["CP",390,235,"胸痛"]];
 const cpts={E:[["P(E=是)"],[[.7]]],D:[["P(D=健康)"],[[.25]]],HD:[["E","D","P(HD=否)"],[["是","健康",.25],["是","不健康",.45],["否","健康",.55],["否","不健康",.75]]],Hb:[["D","P(Hb=是)"],[["健康",.2],["不健康",.85]]],BP:[["HD","P(BP=高)"],[["是",.85],["否",.2]]],CP:[["HD","Hb","P(CP=是)"],[["是","是",.8],["是","否",.6],["否","是",.4],["否","否",.1]]]};
 chooseExt(s.controls,"查看节点 CPT",nodes.map(n=>[n[0],n[0]]),node,v=>{node=v;draw()});
 function draw(){let art="",edges=[[0,2],[1,2],[1,3],[2,4],[2,5],[3,5]],by=nodes.findIndex(n=>n[0]===node);edges.forEach(([a,b])=>art+=motionLineExt(nodes[a][1],nodes[a][2]+22,nodes[b][1],nodes[b][2]-22,b===by?C.focus:C.gray));nodes.forEach(([id,x,y,t])=>{art+=rectExt(x-49,y-22,98,44,id===node?C.focusFill:"#e7eef4",'rx="10" stroke="'+(id===node?C.focus:"#bbccd9")+'"')+txtExt(x,y-2,id,'font-weight="700"')+txtExt(x,y+15,t,'font-size="12"')});s.graphic.innerHTML=svgExt(art,"0 0 620 275","原始六节点贝叶斯网络");visualTable(s.graphic,node+" 的原课件 CPT",tableExt(...cpts[node]));feedbackExt(s,"选择节点查看原始条件表。HD、Hb 都影响 CP；下一页课件单独给出简化的 CP 条件概率，不能混用。仅为教学概率示例。")}draw();
}
function independenceSummary(host){
 const s=stageExt(host,"独立性假设：优势与局限","wide");let active="redundant",lr=3;
 const cases=[["noise","孤立噪声","频数估计通常不会因单个噪声点完全改变，小样本和零概率仍敏感。"],["missing","缺失值","在假设适当时忽略未观测项。"],["irrelevant","无关属性","若两类条件分布相同，似然比为1。"],["redundant","冗余 / 相关","重复计算同一证据夸大后验；可采用 BBN。"]];
 chooseExt(s.controls,"证据类型",cases.map(c=>[c[0],c[1]]),active,v=>{active=v;draw()});rangeExt(s.controls,"证据似然比",1,8,.5,lr,v=>{lr=v;draw()});
 function draw(){const r=active==="noise"?Math.max(1,lr-.5):active==="missing"||active==="irrelevant"?1:lr,a=r/(1+r),b=active==="redundant"?r*r/(1+r*r):a;
 let art=txtExt(310,22,"先验 0.5 / 0.5",'font-weight="700"');
 [[a,"一次证据",C.blue],[b,active==="redundant"?"重复同一证据":"当前处理规则",C.green]].forEach(([v,l,c],j)=>{const y=65+j*87;art+=txtExt(310,y-12,l,'font-weight="700"')+rectExt(60,y,500*v,36,c,'rx="4"')+rectExt(60+500*v,y,500*(1-v),36,C.orange,'rx="4"')+txtExt(310,y+24,fmtExt(v*100,1)+"% / "+fmtExt((1-v)*100,1)+"%",'fill="white" font-weight="700"')});s.graphic.innerHTML=svgExt(art,"0 0 620 245","证据处理的后验变化");feedbackExt(s,cases.find(c=>c[0]===active)[2],[["一次更新",fmtExt(a)],["当前后验",fmtExt(b)]])}draw();
}
export function renderBayes(host,plan){const p=plan.page;if(p===76)return sectionIntro(host,{title:"贝叶斯分类器",subtitle:"用证据更新概率",topics:[[77,"条件概率","先验与后验"],[78,"贷款案例","原十条记录"],[92,"概率平滑","零频数"],[96,"贝叶斯网络","表达依赖"]]});if(p===96)return sectionIntro(host,{title:"贝叶斯信念网络",subtitle:"概率图与条件独立",topics:[[97,"图结构","类别与属性"],[98,"条件独立","父节点"],[99,"CPT","局部分解"],[100,"网络推断","原条件概率表"]]});if(p===92)return smoothing(host);if(p===95)return independenceSummary(host);if(p===99)return cpt(host);if(p===100)return fullHealthGraph(host);switch(plan.scene){case "bayes":return priorScene(host,p);case "loan":return loanScene(host,p);case "density":return densityScene(host,p);case "confound":return confound(host);case "animal-bayes":return animalScene(host);case "xor-bayes":return xorBayes(host);case "bbn":return bbn(host,p);case "bbn-health":return healthScene(host,p);default:throw Error("Unknown Bayes scene "+plan.scene)}}
