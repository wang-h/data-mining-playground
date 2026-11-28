import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,seededExt,formulaExt,mathExt as M,paletteExt as C,noteExt} from "./core.js";
const {r,i,n,o,frac,sup,sub,par}=M;
const eq=o("="),plus=o("+"),minus=o("−");
const sigmoid=z=>1/(1+Math.exp(-z)),relu=z=>Math.max(0,z);
const xs=[[1,0,0],[1,0,1],[1,1,0],[1,1,1],[0,0,1],[0,1,0],[0,1,1],[0,0,0]],ys=xs.map(x=>x.reduce((s,v)=>s+v,0)>=2?1:-1);
function traceTrain(eta,epochs=6){
 let w=[0,0,0],b=0,trace=[{w:w.slice(),b,epoch:0,errors:0,idx:-1}];
 for(let epoch=1;epoch<=epochs;epoch++){
  let errors=0;
  xs.forEach((x,j)=>{const z=w.reduce((a,v,k)=>a+v*x[k],b),pred=z>=-1e-10?1:-1,e=ys[j]-pred;if(e){errors++;w=w.map((v,k)=>v+eta*e*x[k]);b+=eta*e}trace.push({w:w.slice(),b,epoch,idx:j,errors,e,pred})});
 }
 return trace;
}
function neuralTraining(host,page){
 const s=stageExt(host,page===31?"逐样本追踪权重":"线性分类器的八个样本");let eta=.1,step=0;
 const steps=stepsExt(s.controls,["初始化","第1个样本","第1轮结束","第3轮结束","第6轮结束"],j=>{step=[0,1,8,24,48][j];draw()});
 rangeExt(s.controls,"学习率 λ",.02,.3,.02,.1,v=>{eta=v;draw()});buttonExt(s.controls,"下一样本",()=>{step=Math.min(48,step+1);draw()});buttonExt(s.controls,"重置",()=>steps.go(0));
 function draw(){
  const trace=traceTrain(eta),cur=trace[step],series=trace.slice(0,step+1),co=[C.ink,C.blue,C.orange,C.green],vals=trace.flatMap(v=>[v.b,...v.w]),lo=Math.min(-.5,...vals),hi=Math.max(.5,...vals),map=plotFrameExt({xMin:0,xMax:48,yMin:lo,yMax:hi,xlabel:"处理样本次数",ylabel:"权重",height:150});
  let art=map.s;for(let j=0;j<4;j++){art+='<path d="'+series.map((v,k)=>(k?"L":"M")+map.px(k)+" "+map.py([v.b,...v.w][j])).join(" ")+'" stroke="'+co[j]+'" stroke-width="2.5" fill="none"/>'+txtExt(85+j*140,12,["b","w₁","w₂","w₃"][j],'fill="'+co[j]+'" font-weight="700"')}
  const plot=E("div","ext-training-plot");plot.innerHTML=svgExt(art,"0 0 620 220","参数轨迹");s.graphic.replaceChildren(plot,tableExt(["输入","真实","当前预测"],xs.map((x,j)=>[x.join(" "),ys[j],cur.w.reduce((a,v,k)=>a+v*x[k],cur.b)>=-1e-10?1:-1]),{active:cur.idx}));
  feedbackExt(s,step?"本轮样本 "+(cur.idx+1)+"：e = "+cur.e+"；"+(cur.e?"更新参数。":"参数保持。"):"按原课件第31页的八个样本顺序、从零初始化重算。",[["Epoch",cur.epoch],["b",fmtExt(cur.b)],["w",cur.w.map(v=>fmtExt(v)).join(" / ")]]);
 }
 formulaExt(host,"感知机更新",r(sup(i("w"),o("′")),eq,i("w"),plus,i("λ"),par(r(i("y"),minus,i("ŷ"))),i("x")));draw();return ()=>steps.stop();
}
const xor=[[0,0,-1],[0,1,1],[1,0,1],[1,1,-1]];
function xorScene(host,page){
 const mapped=page===35,s=stageExt(host,mapped?"XOR 的隐藏层映射":"四个 XOR 样本与一条直线");let angle=45,b=-.7,phase=0,show=false;
 const steps=mapped?stepsExt(s.controls,["原始 XOR","隐藏层变换","线性输出"],v=>{phase=v;draw()}):null;
 if(!mapped){rangeExt(s.controls,"法向量方向",0,360,5,angle,v=>{angle=v;show=true;draw()});rangeExt(s.controls,"偏置 b",-1.5,1.5,.05,b,v=>{b=v;show=true;draw()});buttonExt(s.controls,"尝试分类",()=>{show=true;draw()});buttonExt(s.controls,"重新猜",()=>{show=false;draw()})}
 const hidden=(x,y)=>[relu(x+y),relu(x+y-1)];
 function draw(){
  const transformed=mapped&&phase>0,w=[Math.cos(angle*Math.PI/180),Math.sin(angle*Math.PI/180)],test=(x,y)=>transformed?x-2*y>=.5:w[0]*x+w[1]*y+b>=0;
  const map=plotFrameExt({left:62,top:20,width:490,height:190,xMin:-.2,xMax:transformed?2.2:1.2,yMin:-.2,yMax:1.2,xlabel:transformed?"h₁":"x₁",ylabel:transformed?"h₂":"x₂"});let art=map.s;
  if(show||mapped&&phase===2){const max=transformed?2.2:1.2;for(let yy=-.2;yy<1.2;yy+=.08)for(let xx=-.2;xx<max;xx+=.08)art+=rectExt(map.px(xx),map.py(yy+.08),map.width*.08/(max+.2),map.height*.08/1.4,test(xx,yy)?"#d9eaf8":"#f9e5cf",'opacity=".65"')}
  let correct=0;
  xor.forEach(([x,y,label],j)=>{const v=transformed?hidden(x,y):[x,y],pred=test(...v)?1:-1;correct+=pred===label;const px=map.px(v[0])+(transformed&&j===2?8:0),py=map.py(v[1]);art+=circleExt(px,py,8,label===1?C.blue:C.orange,'stroke="white" stroke-width="2"')+txtExt(px,py-12,"("+x+","+y+")",'font-size="11"');if((show||phase===2)&&pred!==label)art+=circleExt(px,py,13,"none",'stroke="#bd5456" stroke-width="2" stroke-dasharray="3 2"')});
  s.graphic.innerHTML=svgExt(art,"0 0 620 255","XOR 输入与隐藏特征");s.graphic.append(tableExt(["x₁","x₂","y",...(transformed?["h₁","h₂"]:[])],xor.map(([x,y,z])=>[x,y,z,...(transformed?hidden(x,y):[])])));
  feedbackExt(s,mapped?["观察交叉分布。","h₁=ReLU(x₁+x₂)，h₂=ReLU(x₁+x₂−1)。","h₁−2h₂≥0.5 判正，全部四点正确。"][phase]:show?"红圈为错误；不存在完全分开 XOR 的直线。":"先尝试构造一条线。",show||phase===2?[["正确分类",correct+"/4"]]:[]);
 }
 formulaExt(host,mapped?"隐藏特征构造":"异或",mapped?r(sub(i("h"),n(1)),eq,i("ReLU"),par(r(sub(i("x"),n(1)),plus,sub(i("x"),n(2))))):r(i("y"),eq,sub(i("x"),n(1)),o("⊕"),sub(i("x"),n(2))));draw();return ()=>steps?.stop();
}
const acts={Linear:[x=>x,()=>1,"f(z)=z"],Sigmoid:[sigmoid,x=>sigmoid(x)*(1-sigmoid(x)),"σ(z)=1/(1+e⁻ᶻ)"],Tanh:[Math.tanh,x=>1-Math.tanh(x)**2,"tanh(z)"],Sign:[x=>x>=0?1:-1,x=>x===0?NaN:0,"sign(z)，此处0归正"],ReLU:[relu,x=>x===0?NaN:x>0?1:0,"max(0,z)"],"Leaky ReLU":[x=>x>=0?x:.1*x,x=>x===0?NaN:x>0?1:.1,"max(0.1z,z)"],ELU:[x=>x>=0?x:Math.expm1(x),x=>x>=0?1:Math.exp(x),"z≥0: z; 否则 eᶻ−1"],SiLU:[x=>x*sigmoid(x),null,"zσ(z)"],GELU:[x=>.5*x*(1+Math.tanh(Math.sqrt(2/Math.PI)*(x+.044715*x**3))),null,"GELU tanh 近似"],Mish:[x=>x*Math.tanh(Math.log1p(Math.exp(x))),null,"z tanh(ln(1+eᶻ))"]};
function activationScene(host,page){
 const s=stageExt(host,page===44?"Sigmoid 曲线与梯度":"激活函数曲线比较");let selected=page===44?"Sigmoid":page===38?"GELU":"ReLU",z=page===44?0:1,derivative=page===44;
 chooseExt(s.controls,"函数",page===44?["Sigmoid","ReLU"]:page===38?["ReLU","SiLU","GELU","Mish","Leaky ReLU","ELU"]:["Linear","Sigmoid","Tanh","Sign","ReLU"],selected,v=>{selected=v;draw()});rangeExt(s.controls,"输入 z",-5,5,.1,z,v=>{z=v;draw()});checkboxExt(s.controls,"叠加导数",derivative,v=>{derivative=v;draw()});
 function draw(){const [f,d,label]=acts[selected],grad=d|| (x=>(f(x+1e-4)-f(x-1e-4))/2e-4),map=plotFrameExt({xMin:-5,xMax:5,yMin:selected==="Linear"?-5:-1.3,yMax:5,xlabel:"z",ylabel:"输出 / 导数",height:225});let art=map.s+curveExt(f,[-5,5],map,C.blue);if(derivative)art+=curveExt(grad,[-5,5],map,C.orange,'stroke-dasharray="5 3"');art+=lineExt(map.px(z),map.py(0),map.px(z),map.py(f(z)),C.green,'stroke-dasharray="4 3"')+circleExt(map.px(z),map.py(f(z)),6,C.blue);s.graphic.innerHTML=svgExt(art,"0 0 620 300","激活函数及导数");feedbackExt(s,label+"。"+(page===44?"导数最大0.25；饱和区梯度接近0。":page===38?"SwiGLU 是门控结构，不是单一标量激活。":""),[["f(z)",fmtExt(f(z))],["f′(z)",fmtExt(grad(z))]])}
 if(page===44){formulaExt(host,"Sigmoid",r(i("σ"),par(i("z")),eq,frac(n(1),r(n(1),plus,sup(i("e"),r(minus,i("z")))))));formulaExt(host,"导数",r(sup(i("σ"),o("′")),eq,i("σ"),par(r(n(1),minus,i("σ")))))}
 draw();
}
function networkScene(host,page){
 const s=stageExt(host,page===34?"多层网络的计算图":"前向与反向传播");let x=.8,w1=.7,w2=1.2,b1=-.2,b2=.1,y=1,phase=0;
 const labels=page===34?["输入层","隐藏层","输出层"]:["前向","损失","局部导数","反向梯度","更新权重"];
 const steps=stepsExt(s.controls,labels,v=>{phase=v;draw()});
 rangeExt(s.controls,"输入 x",0,2,.1,x,v=>{x=v;draw()});const a=rangeExt(s.controls,"隐藏权重 w₁",-2,2,.01,w1,v=>{w1=v;draw()});const b=rangeExt(s.controls,"输出权重 w₂",-2,2,.01,w2,v=>{w2=v;draw()});
 if(page!==34)buttonExt(s.controls,"梯度更新一次",()=>{const h=sigmoid(w1*x+b1),p=sigmoid(w2*h+b2),g=(p-y)*p*(1-p),old=w2;w1-=.5*g*old*h*(1-h)*x;w2-=.5*g*h;a.set(w1,false);b.set(w2,false);steps.go(4)});
 function draw(){const z1=w1*x+b1,h=sigmoid(z1),z2=w2*h+b2,p=sigmoid(z2),loss=.5*(p-y)**2,g2=(p-y)*p*(1-p),g1=g2*w2*h*(1-h),gw1=g1*x,gw2=g2*h;
 let art="";const nodes=[[55,110,"x",fmtExt(x)],[178,110,"z₁",fmtExt(z1)],[300,110,"h₁",fmtExt(h)],[422,110,"z₂",fmtExt(z2)],[545,110,"ŷ",fmtExt(p)]];
 nodes.slice(0,-1).forEach((v,j)=>{const u=nodes[j+1];art+=motionLineExt(v[0]+26,v[1],u[0]-26,u[1],C.blue,j*100);if(page!==34&&phase>=3)art+=motionLineExt(u[0]-26,u[1]+35,v[0]+26,v[1]+35,C.red,(3-j)*100)});
 art+=txtExt(116,72,"×w₁="+fmtExt(w1))+txtExt(240,72,"σ")+txtExt(360,72,"×w₂="+fmtExt(w2))+txtExt(485,72,"σ");
 nodes.forEach(([xx,yy,l,v],j)=>{const visible=page!==34||j<=phase*2;art+=circleExt(xx,yy,26,visible?(j===4?C.green:C.blue):"#c6d4e0")+txtExt(xx,yy-4,l,'fill="white" font-weight="700"')+txtExt(xx,yy+13,visible?v:"?",'fill="white" font-size="11"')});
 if(page!==34&&phase>=3)art+=txtExt(310,190,"← ∂L/∂w₁ = "+fmtExt(gw1,5),'fill="'+C.red+'" font-weight="700"');
 s.graphic.innerHTML=svgExt(art,"0 0 620 220","神经网络计算图");
 feedbackExt(s,page===34?["输入属性对应节点。","隐藏层完成加权与激活。","输出层形成预测。"][phase]:["z₁=w₁x+b₁，h₁=σ(z₁)，z₂=w₂h₁+b₂，ŷ=σ(z₂)。","L=½(ŷ−y)²。","σ′(z)=σ(z)(1−σ(z))。","从右向左连乘局部导数。","更新参数后重新计算损失。"][phase],page===34?[["h₁",fmtExt(h)],["ŷ",fmtExt(p)]]:[["ŷ",fmtExt(p)],["Loss",fmtExt(loss,5)],["∂L/∂w₁",phase>=3?fmtExt(gw1,5):"待揭示"],["∂L/∂w₂",phase>=3?fmtExt(gw2,5):"待揭示"]]);
 }
 if(page!==34){formulaExt(host,"局部链式法则",'<mrow><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><msub><mi>w</mi><mn>1</mn></msub></mrow></mfrac><mo>=</mo><mfrac><mrow><mo>∂</mo><mi>L</mi></mrow><mrow><mo>∂</mo><msub><mi>z</mi><mn>2</mn></msub></mrow></mfrac><msub><mi>w</mi><mn>2</mn></msub><msub><mi>h</mi><mn>1</mn></msub><mo>(</mo><mn>1</mn><mo>−</mo><msub><mi>h</mi><mn>1</mn></msub><mo>)</mo><mi>x</mi></mrow>');if(page===43)formulaExt(host,"隐藏层激活",'<mrow><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup><mo>=</mo><mi>f</mi><mo>(</mo><munder><mo>∑</mo><mi>j</mi></munder><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup><msubsup><mi>h</mi><mi>j</mi><mrow><mi>l</mi><mo>−</mo><mn>1</mn></mrow></msubsup><mo>+</mo><msubsup><mi>b</mi><mi>i</mi><mi>l</mi></msubsup><mo>)</mo></mrow>')}
 draw();return ()=>steps.stop();
}
function gradientScene(host,page){
 const s=stageExt(host,"损失地形、切线与更新轨迹");let start=2.7,x=start,lr=.15,hist=[x],land=page===49?"wavy":"convex",timer=null;
 const f=v=>land==="convex"?(v-.3)**2+.1:.09*v**4-.8*v*v+.35*v+1.8,df=v=>land==="convex"?2*(v-.3):.36*v**3-1.6*v+.35;
 rangeExt(s.controls,"初始权重",-3,3,.1,start,v=>{start=v;reset()});rangeExt(s.controls,"学习率 λ",.01,1.25,.01,lr,v=>{lr=v;draw()});chooseExt(s.controls,"损失地形",[["convex","凸函数"],["wavy","非凸函数"]],land,v=>{land=v;reset()});
 const play=buttonExt(s.controls,"▶ 自动下降",()=>{if(timer){stop();return}play.textContent="Ⅱ 暂停";timer=setInterval(()=>{if(!s.wrap.isConnected||hist.length>=45||Math.abs(x)>8){stop();return}advance()},450)});buttonExt(s.controls,"走一步",()=>{stop();advance()});buttonExt(s.controls,"重置",reset);
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 自动下降"}function reset(){stop();x=start;hist=[x];draw()}function advance(){x=x-lr*df(x);hist.push(x);draw()}
 function draw(){const map=plotFrameExt({xMin:-3.5,xMax:3.5,yMin:-.2,yMax:land==="convex"?15:9,xlabel:"权重 w",ylabel:"损失 E",height:225});let art=map.s+curveExt(f,[-3.5,3.5],map,C.blue);hist.slice(0,-1).forEach((v,j)=>{const u=hist[j+1];if(Math.abs(v)<=3.5&&Math.abs(u)<=3.5)art+=motionLineExt(map.px(v),map.py(f(v)),map.px(u),map.py(f(u)),C.orange)});if(Number.isFinite(x)&&Math.abs(x)<=3.5){const y=f(x);art+=lineExt(map.px(x-.35),map.py(y-.35*df(x)),map.px(x+.35),map.py(y+.35*df(x)),C.gray,'stroke-dasharray="4 3"')+circleExt(map.px(x),map.py(y),8,C.green)}s.graphic.innerHTML=svgExt(art,"0 0 620 300","梯度下降轨迹");feedbackExt(s,Math.abs(x)>3.5?"迭代跑出显示范围，减小学习率并重置。":"沿负梯度移动；非凸地形的局部最优依赖初始点。",[["步数",hist.length-1],["w",fmtExt(x)],["E",fmtExt(f(x))],["梯度",fmtExt(df(x))]])}
 formulaExt(host,"梯度下降",'<mrow><mi>w</mi><mo>←</mo><mi>w</mi><mo>−</mo><mi>λ</mi><mfrac><mrow><mo>∂</mo><mi>E</mi></mrow><mrow><mo>∂</mo><mi>w</mi></mrow></mfrac></mrow>');draw();return stop;
}
function featureScene(host,page){
 const s=stageExt(host,"像素 → 局部边缘 → 部件 → 抽象表示");let phase=0,pattern="face";
 const steps=stepsExt(s.controls,["输入像素","局部边缘","部件组合","抽象表示"],j=>{phase=j;draw()});chooseExt(s.controls,"输入",[["face","面部图案"],["house","房屋图案"]],pattern,v=>{pattern=v;draw()});
 const pixel=(x,y)=>{if(x<0||y<0||x>=12||y>=12)return 0;if(pattern==="face")return (x-5.5)**2+(y-5.5)**2<29&&!(y===4&&(x===3||x===8)||y===8&&x>2&&x<9)?1:0;return y>4&&x>=2&&x<=9&&y<=10||y>=1&&y<=4&&Math.abs(x-5.5)<=y?1:0};
 function draw(){let art="";for(let y=0;y<12;y++)for(let x=0;x<12;x++){const v=pixel(x,y),edge=Math.abs(v-pixel(x-1,y))+Math.abs(v-pixel(x,y-1));art+=rectExt(40+x*15,35+y*15,14,14,v?"#334e63":"#e9eff3",'rx="1"');if(phase>=1)art+=rectExt(280+x*15,35+y*15,14,14,edge?C.blue:"#eef3f7",'class="ext-reveal" rx="1"')}art+=txtExt(130,18,"原始像素")+txtExt(370,18,"边缘响应");if(phase>=1)art+=motionLineExt(222,122,272,122,C.green);if(phase>=2){art+=motionLineExt(465,122,505,122,C.green)+rectExt(510,65,87,110,"#e6f2ee",'rx="7"')+txtExt(554,90,"部件")+txtExt(554,120,"边缘")+txtExt(554,148,"轮廓");if(phase===3)art+=txtExt(310,243,"更抽象的表示："+(pattern==="face"?"面部轮廓 / 五官":"屋顶 / 墙体 / 门窗"),'fill="'+C.green+'" font-weight="700"')}s.graphic.innerHTML=svgExt(art,"0 0 620 260","特征层次示意");feedbackExt(s,["原始输入是像素。","示意用有限差分检测局部边缘，并非训练出的卷积特征。","组合边缘形成部件。","抽象层复用低层表示；真实深度网络从数据学习参数。"][phase])}draw();return ()=>steps.stop();
}
function architectureScene(host){
 const s=stageExt(host,"选择编码方式和网络结构");let numeric=3,category=4,hidden=2,units=5,k=3,embedding=false;
 rangeExt(s.controls,"数值属性",1,8,1,numeric,v=>{numeric=v;draw()});rangeExt(s.controls,"类别取值数",2,10,1,category,v=>{category=v;draw()});checkboxExt(s.controls,"Embedding (2维)",embedding,v=>{embedding=v;draw()});rangeExt(s.controls,"隐藏层数",1,4,1,hidden,v=>{hidden=v;draw()});rangeExt(s.controls,"每层节点",2,10,1,units,v=>{units=v;draw()});rangeExt(s.controls,"类别数",2,8,1,k,v=>{k=v;draw()});
 function draw(){const dims=[numeric+(embedding?2:category),...Array(hidden).fill(units),k===2?1:k],layers=dims.map((d,j)=>Array.from({length:Math.min(8,d)},(_,a)=>[50+j*520/(dims.length-1),40+(a+.5)*180/Math.min(8,d)]));let art="";for(let j=0;j<layers.length-1;j++)for(const a of layers[j])for(const b of layers[j+1])art+=lineExt(...a,...b,"#c6d7e5",'opacity=".55"');layers.forEach((l,j)=>{l.forEach(p=>art+=circleExt(...p,7,j===layers.length-1?C.green:C.blue));art+=txtExt(l[0][0],18,j===0?"Input":j===layers.length-1?"Output":"Hidden "+j,'font-size="11"')+txtExt(l[0][0],250,dims[j]+" nodes",'font-size="11"')});const params=dims.slice(1).reduce((s,d,j)=>s+(dims[j]+1)*d,0)+(embedding?category*2:0);s.graphic.innerHTML=svgExt(art,"0 0 620 270","网络结构");feedbackExt(s,k===2?"二分类：一个 logit + sigmoid / BCE。":"多分类：k 个 logits + softmax / cross entropy。",[["输入维度",dims[0]],["输出维度",dims.at(-1)],["参数总数",params]])}draw();
}
function capacityScene(host,page){
 const s=stageExt(host,page===50?"Dropout 掩码":"容量与过拟合");let degree=1,prob=.3,training=true,seed=1;
 if(page===50){rangeExt(s.controls,"失活概率 p",0,.8,.1,prob,v=>{prob=v;draw()});checkboxExt(s.controls,"训练模式",training,v=>{training=v;draw()});buttonExt(s.controls,"生成新掩码",()=>{seed++;draw()})}else rangeExt(s.controls,"多项式次数",1,9,1,degree,v=>{degree=v;draw()});
 function solve(A,b){let a=A.map((r,j)=>[...r,b[j]]);for(let k=0;k<a.length;k++){let best=k;for(let j=k+1;j<a.length;j++)if(Math.abs(a[j][k])>Math.abs(a[best][k]))best=j;[a[k],a[best]]=[a[best],a[k]];let d=a[k][k]||1e-10;for(let l=k;l<=a.length;l++)a[k][l]/=d;for(let j=0;j<a.length;j++)if(j!==k){let q=a[j][k];for(let l=k;l<=a.length;l++)a[j][l]-=q*a[k][l]}}return a.map(r=>r.at(-1))}
 function draw(){if(page===50){const rng=seededExt(seed),mask=Array.from({length:10},()=>training&&rng()<prob?0:1);let art="";mask.forEach((m,j)=>{let y=27+j*23;art+=circleExt(110,y,9,m?C.blue:"#cad4dd")+lineExt(122,y,450,137,m?C.blue:"#e0e5ea",'opacity="'+(m?.5:.25)+'"')+txtExt(80,y+4,m?"1":"0")});art+=circleExt(460,137,22,C.green)+txtExt(460,141,"Σ",'fill="white" font-weight="700"')+txtExt(306,18,training?"训练：随机失活":"推理：全部保留");s.graphic.innerHTML=svgExt(art,"0 0 620 265","Dropout 掩码");feedbackExt(s,"训练时激活按1/(1−p)缩放；推理关闭 Dropout。预训练提供可迁移初始化。",[["保留单元",mask.reduce((a,b)=>a+b,0)+"/10"],["单元缩放",training?fmtExt(1/(1-prob)):1]])}else{const rng=seededExt(13),train=Array.from({length:11},(_,j)=>{const x=-1+j/5;return [x,Math.sin(3*x)*.6+(rng()-.5)*.45]}),A=Array.from({length:degree+1},(_,i)=>Array.from({length:degree+1},(_,j)=>train.reduce((s,p)=>s+p[0]**(i+j),0)+(i===j?1e-8:0))),B=A.map((_,i)=>train.reduce((s,p)=>s+p[1]*p[0]**i,0)),w=solve(A,B),f=x=>w.reduce((s,v,j)=>s+v*x**j,0),map=plotFrameExt({xMin:-1,xMax:1,yMin:-1.3,yMax:1.3,xlabel:"x",ylabel:"y",height:220});let art=map.s+curveExt(x=>.6*Math.sin(3*x),[-1,1],map,C.gray,'stroke-dasharray="4 3"')+curveExt(f,[-1,1],map,C.green);train.forEach(([x,y])=>art+=circleExt(map.px(x),map.py(y),5,C.blue));s.graphic.innerHTML=svgExt(art,"0 0 620 295","容量与泛化");const mse=train.reduce((s,[x,y])=>s+(f(x)-y)**2,0)/train.length,val=Array.from({length:41},(_,j)=>-1+j/20).reduce((s,x)=>s+(f(x)-.6*Math.sin(3*x))**2,0)/41;feedbackExt(s,"多项式回归模拟容量变化，不是实际训练 MLP。",[["训练 MSE",fmtExt(mse,5)],["参考 MSE",fmtExt(val,5)]])}}draw();
}

function planeScene(host){
 const s=stageExt(host,"三维输入空间中的线性分类平面");let w=[.4,.4,.2],b=-.5;
 for(let j=0;j<3;j++)rangeExt(s.controls,"权重 w"+(j+1),-.8,1,.05,w[j],v=>{w[j]=v;draw()});rangeExt(s.controls,"偏置 b",-1.5,.5,.05,b,v=>{b=v;draw()});
 const project=([x,y,z])=>[100+x*250+y*150,250-x*40-y*55-z*135],edges=[];
 const verts=Array.from({length:8},(_,j)=>[(j>>2)&1,(j>>1)&1,j&1]);
 verts.forEach((p,j)=>verts.forEach((q,k)=>{if(k>j&&p.filter((v,i)=>v!==q[i]).length===1)edges.push([p,q])}));
 const score=p=>p.reduce((v,x,j)=>v+w[j]*x,b);
 function draw(){let art="";edges.forEach(([p,q])=>art+=lineExt(...project(p),...project(q),"#a7bac8",'stroke-dasharray="4 3"'));
 const inter=[];for(const [p,q] of edges){const a=score(p),c=score(q);if(a*c<=0&&Math.abs(a-c)>1e-10){const t=a/(a-c),u=p.map((v,j)=>v+t*(q[j]-v));if(!inter.some(v=>Math.hypot(...u.map((x,j)=>x-v[j]))<1e-5))inter.push(u)}}
 if(inter.length>=3){const projected=inter.map(project),cx=projected.reduce((s,p)=>s+p[0]/projected.length,0),cy=projected.reduce((s,p)=>s+p[1]/projected.length,0);projected.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));art+='<polygon points="'+projected.map(p=>p.join(",")).join(" ")+'" fill="#69ad9b" fill-opacity=".35" stroke="#087f74" stroke-width="2.5" class="ext-reveal"/>'}
 let correct=0;xs.forEach((p,j)=>{const [x,y]=project(p),pred=score(p)>=-1e-10?1:-1;correct+=pred===ys[j];art+=circleExt(x,y,7,ys[j]===1?C.blue:C.orange,'stroke="white" stroke-width="2"')+txtExt(x,y-11,p.join(""),'font-size="10"');if(pred!==ys[j])art+=circleExt(x,y,11,"none",'stroke="#bd5456" stroke-width="2"')});
 art+=txtExt(520,25,"蓝：+1  橙：−1",'font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 260","立方体中的感知机分割平面");feedbackExt(s,"半透明区域是 wᵀx+b=0 与立方体的真实交面，红环表示误分类。",[["正确",correct+"/8"],["w",w.map(v=>fmtExt(v,2)).join(" / ")],["b",fmtExt(b,2)]])}
 formulaExt(host,"线性超平面",'<mrow><msup><mi>w</mi><mi>T</mi></msup><mi>x</mi><mo>+</mo><mi>b</mi><mo>=</mo><mn>0</mn></mrow>');draw();
}

export function renderAnn(host,plan){
 switch(plan.scene){case "perceptron":return plan.page===32?planeScene(host):neuralTraining(host,plan.page);case "xor":case "xor-network":return xorScene(host,plan.page);case "network":case "backprop":return networkScene(host,plan.page);case "features":return featureScene(host,plan.page);case "activation":return activationScene(host,plan.page);case "gradient":return gradientScene(host,plan.page);case "architecture":return architectureScene(host);case "regularization":case "dropout":return capacityScene(host,plan.page);default:throw Error("Unknown ANN scene "+plan.scene)}
}
