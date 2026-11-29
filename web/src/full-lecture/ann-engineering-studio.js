import {E,scene,info,eq,row,card,formulaHTML,plainFormula,setGraph,codeButton,stepControl,neuronArt,arrow,signalArrow,movingPoint,track,f,sig,relu,sign,dot,buttonExt,rangeExt,chooseExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,plotFrameExt,curveExt,tableExt,M,C,seededExt} from "./ann-studio-core.js";
function architecture(host){
 const s=scene(host,"从一个数据记录开始，设计可训练的网络");let nums=3,k=4,enc="onehot",depth=2,width=5,classes=3,lr=.1,epochs=100,init="random";
 chooseExt(s.controls,"类别属性编码",[["onehot","One-hot"],["embed","Embedding"]],enc,v=>{enc=v;draw()});rangeExt(s.controls,"连续 / 二元属性数",1,8,1,nums,v=>{nums=v;draw()});rangeExt(s.controls,"类别属性取值数 k",2,10,1,k,v=>{k=v;draw()});rangeExt(s.controls,"隐藏层数",1,4,1,depth,v=>{depth=v;draw()});rangeExt(s.controls,"每层节点数",2,10,1,width,v=>{width=v;draw()});rangeExt(s.controls,"输出类别数",2,8,1,classes,v=>{classes=v;draw()});
 chooseExt(s.controls,"参数初始化",[["random","随机"],["zero","全零"]],init,v=>{init=v;draw()});rangeExt(s.controls,"学习率",.01,.5,.01,lr,v=>{lr=v;draw()});rangeExt(s.controls,"最大 Epoch",10,200,10,epochs,v=>{epochs=v;draw()});
 function draw(){
 const dims=[nums+(enc==="onehot"?k:2),...Array(depth).fill(width),classes===2?1:classes],counts=dims.slice(1).map((d,j)=>(dims[j]+1)*d),params=counts.reduce((a,b)=>a+b,0)+(enc==="embed"?2*k:0);
 let art=txtExt(310,15,"模型设计预览",'font-weight="700"');const p=dims.map((d,j)=>Array.from({length:Math.min(8,d)},(_,i)=>[54+j*510/(dims.length-1),45+(i+.5)*190/Math.min(8,d)]));
 for(let j=0;j<p.length-1;j++)for(const a of p[j])for(const b of p[j+1])art+=lineExt(...a,...b,"#becfdd",'opacity=".6"');
 p.forEach((l,j)=>{l.forEach(a=>art+=circleExt(...a,9,j===p.length-1?C.green:C.blue));art+=txtExt(l[0][0],32,j===0?"输入":j===p.length-1?"输出":"隐藏 "+j,'font-size="12"')+txtExt(l[0][0],250,dims[j]+" nodes",'font-weight="700"')});
 setGraph(s,art,"可调节输入编码、隐藏层和输出层的网络","0 0 620 265");
 const a=E("div","ann-record-encoding"),record=E("div","ann-encoding-part");record.append(E("b","","原始记录"),E("span","",nums+" 个数值属性 + 类别 #2（"+k+" 种取值）"));const coded=E("div","ann-encoding-part");coded.append(E("b","","输入表示"),E("span","",enc==="onehot"?"[数值…] + ["+Array.from({length:k},(_,j)=>j===1?1:0).join(",")+"]":"[数值…] + Embedding[2]（2维、需学习）"));a.append(record,coded);s.graphic.append(a);
 s.formula.replaceChildren();plainFormula(s,"输出与损失",classes===2?"1 logit → Sigmoid → BCE":"k logits → Softmax → Cross-Entropy");
 info(s,init==="zero"?"全零初始化可能使同层隐藏单元保持对称，妨碍学到不同特征。":"输入编码和输出类别决定网络两端，隐藏层、初始化、学习率与最大轮次属于设计选择。此处仅配置网络，尚未训练。",[["输入维度",dims[0]],["输出节点",dims.at(-1)],["可训练参数",params],["训练设置","λ "+f(lr)+" / "+epochs+" 轮"]]);
 }draw();
}
function solve(A,B){let a=A.map((r,j)=>[...r,B[j]]);for(let k=0;k<a.length;k++){let best=k;for(let j=k+1;j<a.length;j++)if(Math.abs(a[j][k])>Math.abs(a[best][k]))best=j;[a[k],a[best]]=[a[best],a[k]];const d=a[k][k]||1e-10;for(let j=k;j<=a.length;j++)a[k][j]/=d;for(let j=0;j<a.length;j++)if(j!==k){const d=a[j][k];for(let z=k;z<=a.length;z++)a[j][z]-=d*a[k][z]}}return a.map(r=>r.at(-1))}
function properties(host){
 const s=scene(host,"五个特点不是五条口号：逐个检验");let mode="capacity",degree=1,n=1000,dim=12,weight=.2,missing=false,local=-1.8;
 const tabs=[["capacity","表达 / 过拟合"],["local","非凸优化"],["cost","训练 / 推理"],["redundant","属性权重"],["missing","缺失值"]];
 const controls=E("div","ann-local-controls");chooseExt(s.controls,"考察",tabs,mode,v=>{mode=v;setup();draw()});s.controls.append(controls);
 function setup(){controls.replaceChildren();
 if(mode==="capacity")rangeExt(controls,"拟合容量（多项式次数）",1,9,1,degree,v=>{degree=v;draw()});
 if(mode==="local")rangeExt(controls,"初始点",-2.5,2.5,.1,local,v=>{local=v;draw()});
 if(mode==="cost"){rangeExt(controls,"训练样本数",100,10000,100,n,v=>{n=v;draw()});rangeExt(controls,"输入维数",2,128,2,dim,v=>{dim=v;draw()})}
 if(mode==="redundant")rangeExt(controls,"冗余属性的权重",0,1,.05,weight,v=>{weight=v;draw()});
 if(mode==="missing")checkboxExt(controls,"删除第二个属性",missing,v=>{missing=v;draw()});
 }
 function draw(){
 s.formula.replaceChildren();
 if(mode==="capacity"){
  const rng=seededExt(13),train=Array.from({length:11},(_,j)=>{const x=-1+j/5;return [x,.6*Math.sin(3*x)+(rng()-.5)*.45]}),A=Array.from({length:degree+1},(_,i)=>Array.from({length:degree+1},(_,j)=>train.reduce((a,p)=>a+p[0]**(i+j),0)+(i===j?1e-8:0))),b=A.map((_,i)=>train.reduce((a,p)=>a+p[1]*p[0]**i,0)),w=solve(A,b),fn=x=>w.reduce((a,v,j)=>a+v*x**j,0),m=plotFrameExt({xMin:-1,xMax:1,yMin:-1.3,yMax:1.3,xlabel:"x",ylabel:"y",height:225}),loss=train.reduce((a,[x,y])=>a+(fn(x)-y)**2,0)/train.length,val=Array.from({length:41},(_,i)=>-1+i/20).reduce((a,x)=>a+(fn(x)-.6*Math.sin(3*x))**2,0)/41;
  let art=m.s+curveExt(x=>.6*Math.sin(3*x),[-1,1],m,C.gray,'stroke-dasharray="4 3"')+curveExt(fn,[-1,1],m,C.green);train.forEach(([x,y])=>art+=circleExt(m.px(x),m.py(y),5,C.blue));setGraph(s,art,"容量、训练误差和参考函数误差","0 0 620 300");
  info(s,"多层网络具有通用逼近能力，但高容量会过拟合。这里用可真实拟合的多项式模拟容量变化，而不是声称训练了 MLP。",[["训练 MSE",f(loss,5)],["参考 MSE",f(val,5)]]);
 }else if(mode==="local"){
  const fun=x=>.12*x**4-.8*x*x+.25*x+1.6,d=x=>.48*x**3-1.6*x+.25,m=plotFrameExt({xMin:-3,xMax:3,yMin:0,yMax:5,xlabel:"参数",ylabel:"损失",height:225});let x=local,art=m.s+curveExt(fun,[-3,3],m,C.blue);for(let j=0;j<24;j++){const next=x-.1*d(x);art+=arrow(m.px(x),m.py(fun(x)),m.px(next),m.py(fun(next)),C.orange,j*10);x=next}art+=circleExt(m.px(x),m.py(fun(x)),8,C.focus);setGraph(s,art,"不同起点的局部最小值","0 0 620 300");info(s,"非凸目标的梯度下降不能保证全局最优。改变初始点，观察最终走向的谷底。",[["初始点",f(local)],["迭代后",f(x)],["损失",f(fun(x))]]);
 }else if(mode==="cost"){
  const forward=dim*32+32*32+32,epochs=100,train=n*epochs*forward*3;
  let art=txtExt(310,22,"同一网络：d → 32 → 32 → 1",'font-weight="700"');[[80,140,"训练数据"],[310,140,"前向＋反向"],[540,140,"参数"]].forEach(([x,y,t])=>art+=rectExt(x-62,y-30,124,60,"#e3eef4",'rx="8"')+txtExt(x,y+4,t,'font-weight="700"'));art+=arrow(142,140,246,140,C.orange)+arrow(372,140,476,140,C.orange)+txtExt(310,75,"100个 Epoch，重复处理 N 个样本")+txtExt(310,225,"推理：一次前向计算，无需反向传播",'fill="'+C.green+'" font-weight="700"');setGraph(s,art,"训练与推理计算流程");info(s,"训练通常比单样本预测昂贵。这里以连接乘加次数粗略估算，反向成本采用3倍前向的示意系数，不是设备实测。",[["一次前向乘加",forward.toLocaleString()],["训练粗估",train.toLocaleString()]]);
 }else if(mode==="redundant"){
  const x=[.9,.2,.9],w=[.8,.4,weight],v=w.map((a,j)=>a*x[j]),z=v.reduce((a,b)=>a+b,-.3);let art="";x.forEach((a,j)=>{const y=54+j*86;art+=neuronArt(80,y,j===2?"副本":"x"+(j+1),f(a),C.blue)+arrow(106,y,275,140,j===2?C.orange:C.blue)+txtExt(185,y-9,"w="+f(w[j]))});art+=neuronArt(300,140,"Σ",f(z),C.ink)+arrow(326,140,487,140,C.green)+neuronArt(520,140,"ŷ",f(sig(z)),C.green,30);setGraph(s,art,"冗余属性与连接权重的贡献");info(s,"原课件指出权重学习有助于处理不相关与冗余属性。但不能保证自动消除冗余；本例改变副本权重，观察其贡献。",[["副本贡献",f(v[2])],["输出",f(sig(z))]]);
 }else{
  const v=[.9,missing?null:.2,.7];let art="";v.forEach((x,j)=>{const y=54+j*86;art+=neuronArt(75,y,"x"+(j+1),x===null?"?":f(x),x===null?C.red:C.blue)+arrow(101,y,277,140,x===null?C.red:C.blue)});art+=neuronArt(303,140,"Σ",missing?"?":f(.5*v[0]+.3*v[1]+.2*v[2]),missing?C.red:C.ink)+arrow(328,140,486,140,missing?C.red:C.green)+neuronArt(520,140,"ŷ",missing?"未定义":f(sig(.5*v[0]+.3*v[1]+.2*v[2])),missing?C.red:C.green,30);setGraph(s,art,"缺失输入导致加权和无法计算");info(s,missing?"标准数值网络不能直接处理未定义的输入；应在训练和测试中采用一致的填补或显式掩码策略。":"输入完整时可以直接执行前向计算。")
 }
 }
 setup();draw();
}
function deep(host){
 const s=scene(host,"深度的意义：不同抽象层次如何复用表示");let depth=3,focus=1,task="image";
 chooseExt(s.controls,"任务",[[ "image","图像"],["language","语言"]],task,v=>{task=v;draw()});
 rangeExt(s.controls,"隐藏层数",1,5,1,depth,v=>{depth=v;draw()});
 chooseExt(s.controls,"观察哪种表示",[[0,"输入"],[1,"低层"],[2,"高层"],[3,"输出"]],focus,v=>{focus=v;draw()});
 const examples={
  image:[["像素","局部像素亮度与颜色"],["边缘","线条方向、纹理等局部变化"],["部件","眼睛、轮廓等组合特征"],["物体类别","由多个高层特征共同支持判断"]],
  language:[["Token","离散符号的向量编码"],["局部组合","词形和短语的局部关系"],["语义关系","跨位置组合的上下文信息"],["任务输出","分类、预测等任务相关表示"]]
 };
 function draw(){
  const labels=examples[task],dims=[8,...Array(depth).fill(5),2],positions=dims.map((d,j)=>Array.from({length:d},(_,i)=>[45+j*530/(dims.length-1),50+(i+.5)*176/d]));let art="";
  positions.forEach((l,j)=>{const level=j===0?0:j===positions.length-1?3:j===1?1:2,on=focus===level||depth===1&&j===1&&focus===2;if(on)art+=rectExt(l[0][0]-24,39,48,207,C.focusFill,'rx="7"');art+=txtExt(l[0][0],22,j===0?"输入":j===positions.length-1?"输出":"隐藏 "+j,'font-size="11" font-weight="700"');if(j)positions[j-1].forEach(a=>l.forEach(b=>art+=lineExt(...a,...b,"#b8cad7",'opacity=".45"')));l.forEach(a=>art+=circleExt(...a,7,on?C.focus:C.blue))});
  setGraph(s,art,"深度网络结构与被选中的抽象层","0 0 620 245");const boxes=E("div","ann-flow-cards");
  labels.forEach(([name,desc],j)=>{const d=E("div","ann-flow-card"+(focus===j?" active":""));d.append(E("b","",name),E("small","",desc));boxes.append(d)});s.graphic.append(boxes);
  info(s,labels[focus][1]+"。图示为抽象层次的机制示意，不是训练结果，也不假定每一层必然学习指定语义。深而窄的网络对某些函数可能更高效，泛化仍取决于数据与训练。",[["隐藏层数",depth],["当前表示",labels[focus][0]],["图示参数量",dims.slice(1).reduce((a,v,j)=>a+(dims[j]+1)*v,0)]]);
 }draw();
}
function challenge(host){
 const s=scene(host,"挑战和进展：从现象追到解决办法");let mode="opt",start=-2.1,lr=.1,phase=0,batch=32,examples=1000,device="gpu",reg=.3;
 chooseExt(s.controls,"当前挑战",[["opt","慢收敛 / 初始化"],["scale","算力与数据"],["reg","复杂度与泛化"]],mode,v=>{mode=v;setup();draw()});const holder=E("div","ann-local-controls");s.controls.append(holder);
 function setup(){holder.replaceChildren();
 if(mode==="opt"){rangeExt(holder,"初始权重",-2.5,2.5,.1,start,v=>{start=v;draw()});rangeExt(holder,"学习率",.01,.6,.01,lr,v=>{lr=v;draw()});buttonExt(holder,"执行10步优化",()=>{phase++;draw()});buttonExt(holder,"重置",()=>{phase=0;draw()})}
 if(mode==="scale"){rangeExt(holder,"标注样本数",100,10000,100,examples,v=>{examples=v;draw()});rangeExt(holder,"批大小",1,128,1,batch,v=>{batch=v;draw()});chooseExt(holder,"执行模式",[["cpu","串行示意"],["gpu","并行批处理"]],device,v=>{device=v;draw()})}
 if(mode==="reg"){rangeExt(holder,"正则化强度 λ",0,2,.05,reg,v=>{reg=v;draw()})}
 }
 function draw(){
 s.formula.replaceChildren();
 if(mode==="opt"){const fun=x=>.12*x**4-.8*x*x+.25*x+1.6,df=x=>.48*x**3-1.6*x+.25,m=plotFrameExt({xMin:-3,xMax:3,yMin:0,yMax:5,xlabel:"权重",ylabel:"损失",height:225});let art=m.s+curveExt(fun,[-3,3],m,C.blue),x=start;for(let j=0;j<Math.min(phase*10,100);j++){const next=x-lr*df(x);if(Math.abs(next)>3)break;art+=arrow(m.px(x),m.py(fun(x)),m.px(next),m.py(fun(next)),C.orange,j*12);x=next}art+=circleExt(m.px(x),m.py(fun(x)),8,C.focus);setGraph(s,art,"初始点与学习率控制收敛路径","0 0 620 300");info(s,"挑战：慢收敛、对初始参数敏感。改进：新架构与激活、初始化及学习率等超参数优化。",[["损失",f(fun(x))],["参数",f(x)],["请求步数",Math.min(phase*10,100)]])}
 else if(mode==="scale"){const shown=Math.min(batch,16);let art=txtExt(310,20,"训练数据 → 批处理 → 参数更新",'font-weight="700"');for(let j=0;j<shown;j++){const x=30+(j%8)*32,y=58+Math.floor(j/8)*36;art+=rectExt(x,y,25,25,C.blue,'rx="4"')+txtExt(x+12,y+17,j+1,'fill="white" font-size="10"')+arrow(x+12,y+28,310,145,"#91b1c4",j*30)}art+=rectExt(250,145,120,60,C.ink,'rx="8"')+txtExt(310,179,device==="gpu"?"并行矩阵乘":"串行处理",'fill="white" font-weight="700"')+arrow(370,175,507,175,C.green)+neuronArt(540,175,"W","更新",C.green,31);setGraph(s,art,"批处理训练流程");info(s,"较大标注数据集有助于控制过拟合，GPU 等高性能硬件支持批量矩阵计算。这里展示处理批次及并行机制，不预测实际加速倍率。",[["每轮批数",Math.ceil(examples/batch)],["每批样本",batch],["数据数",examples]])}
 else {const a=1/(1+reg),b=.8/(1+reg),c=-.6/(1+reg),m=plotFrameExt({xMin:-1,xMax:1,yMin:-2,yMax:2,xlabel:"x",ylabel:"输出",height:225});let art=m.s+curveExt(x=>x+.8*x*x-.6*x*x*x,[-1,1],m,C.gray,'stroke-dasharray="4 3"')+curveExt(x=>a*x+b*x*x+c*x*x*x,[-1,1],m,C.green);setGraph(s,art,"L2 惩罚收缩模型系数的示意","0 0 620 300");plainFormula(s,"L2 正则化","E′ = E + λ‖w‖²");info(s,"挑战：高容量易过拟合。改进：更多有效数据、正则化与更合适的架构。本例在正交二次目标下演示 L2 系数收缩，不代表任何任务一定改善。",[["原系数范数",f(Math.hypot(1,.8,-.6))],["收缩后范数",f(Math.hypot(a,b,c))]])}
 }
 setup();draw();
}
function reuse(host){
 const s=scene(host,"预训练迁移与 Dropout：两个独立的泛化工具","wide");let p=.3,training=true,seed=1,steps=0,rate=.2;
 const counter=rangeExt(s.controls,"微调步数",0,12,1,steps,v=>{steps=v;draw()});
 buttonExt(s.controls,"微调一步",()=>{steps=Math.min(12,steps+1);counter.set(steps,false);draw()});
 buttonExt(s.controls,"重新初始化",()=>{steps=0;counter.set(0,false);draw()});
 rangeExt(s.controls,"Dropout 概率 p",0,.8,.1,p,v=>{p=v;draw()});checkboxExt(s.controls,"训练模式",training,v=>{training=v;draw()});const resample=buttonExt(s.controls,"重新采样掩码",()=>{if(training){seed++;draw()}});
 const target=1.1,source=1,random=-.6,update=(w,n)=>{for(let j=0;j<n;j++)w-=rate*2*(w-target);return w};
 plainFormula(s,"迁移初始化","w₀ ← w_source，再用目标数据优化");plainFormula(s,"训练时 Inverted Dropout","h′ = m·h / (1−p)，m ~ Bernoulli(1−p)");
 function draw(){
  resample.disabled=!training;
  const a=update(source,steps),b=update(random,steps),rng=seededExt(seed),mask=Array.from({length:10},()=>training&&rng()<p?0:1),factor=training?1/(1-p):1;
  // Both states are always visible. The controls affect independent real calculations.
  let art=txtExt(158,19,"迁移学习：同一目标，不同初值",'font-weight="700"')+txtExt(465,19,"Dropout：一个随机掩码",'font-weight="700"');
  const m=plotFrameExt({left:45,top:43,width:238,height:171,xMin:0,xMax:12,yMin:-5,yMax:1,xlabel:"微调步数",ylabel:"log₁₀ Loss",grid:3});
  const logloss=w=>Math.max(-5,Math.log10(Math.max(1e-12,(w-target)**2)));
  art+=m.s;
  [[source,C.green],[random,C.orange]].forEach(([w,c])=>{const pts=Array.from({length:steps+1},(_,j)=>[j,logloss(update(w,j))]);art+='<path d="'+pts.map(([x,y],j)=>(j?"L":"M")+m.px(x)+" "+m.py(y)).join(" ")+'" stroke="'+c+'" stroke-width="2.5" fill="none"/>'+circleExt(m.px(steps),m.py(logloss(update(w,steps))),6,c)});
  art+=txtExt(111,257,"迁移初值",'fill="'+C.green+'" font-size="12"')+txtExt(218,257,"随机初值",'fill="'+C.orange+'" font-size="12"');
  mask.forEach((v,j)=>{const xx=350+j%5*49,yy=61+Math.floor(j/5)*73;art+=circleExt(xx,yy,14,v?C.blue:"#cbd6de")+txtExt(xx,yy+5,v?"1":"0",'fill="white" font-weight="700"');if(v)art+=lineExt(xx,yy+15,464,220,C.green,'opacity=".55"')});
  art+=neuronArt(464,237,"Σ",f(mask.reduce((a,v)=>a+v,0)*factor,2),C.green,25)+txtExt(464,280,training?"训练：保留激活乘 "+f(factor,3):"推理：全部节点保留",'font-size="12"');
  setGraph(s,art,"实际微调损失与 Dropout 掩码","0 0 620 294");
  info(s,"相近源任务的参数可以作为少样本目标任务的初值；这里用一维二次损失比较。Dropout 是独立的正则化方法，训练时按掩码和保留率缩放，推理时关闭。两者并不是一个前后相接的算法流程。",[["迁移初值 Loss",f((a-target)**2,6)],["随机初值 Loss",f((b-target)**2,6)],["保留节点",mask.reduce((a,v)=>a+v,0)+"/10"],["激活缩放",f(factor,3)]]);
 }draw();
}
export function renderEngineering(host,page){switch(page){case 46:return architecture(host);case 47:return properties(host);case 48:return deep(host);case 49:return challenge(host);case 50:return reuse(host);default:throw Error("unsupported "+page)}}
