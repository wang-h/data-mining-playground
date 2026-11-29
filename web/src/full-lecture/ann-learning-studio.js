import {E,scene,info,eq,row,card,formulaHTML,plainFormula,W,xx,yh,eta,setGraph,codeButton,stepControl,neuronArt,arrow,signalArrow,movingPoint,track,f,sig,relu,sign,dot,buttonExt,rangeExt,chooseExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,plotFrameExt,curveExt,tableExt,M,C,seededExt,svgPointExt} from "./ann-studio-core.js";
const act={
 Linear:{fn:x=>x,df:()=>1,formula:"f(z) = z"},
 Sigmoid:{fn:sig,df:x=>sig(x)*(1-sig(x)),formula:"σ(z) = 1/(1+e⁻ᶻ)"},
 Tanh:{fn:Math.tanh,df:x=>1-Math.tanh(x)**2,formula:"tanh(z)"},
 Sign:{fn:sign,df:x=>x===0?NaN:0,formula:"sign(z)，演示取 sign(0)=+1"},
 ReLU:{fn:relu,df:x=>x===0?NaN:x>0?1:0,formula:"max(0,z)"},
 "Leaky ReLU":{fn:x=>x>=0?x:.1*x,df:x=>x===0?NaN:x>0?1:.1,formula:"max(z,0.1z)"},
 ELU:{fn:x=>x>=0?x:Math.expm1(x),df:x=>x>=0?1:Math.exp(x),formula:"z≥0: z；z<0: exp(z)−1"},
 SiLU:{fn:x=>x*sig(x),df:x=>sig(x)+x*sig(x)*(1-sig(x)),formula:"z·σ(z)"},
 GELU:{fn:x=>.5*x*(1+Math.tanh(Math.sqrt(2/Math.PI)*(x+.044715*x**3))),formula:"z·Φ(z)，图中用 tanh 近似"},
 Mish:{fn:x=>x*Math.tanh(Math.log1p(Math.exp(x))),formula:"z·tanh(ln(1+eᶻ))"}
};
function derivative(a,z){return a.df?a.df(z):(a.fn(z+.0001)-a.fn(z-.0001))/.0002}
function featureLesson(host){
 const s=scene(host,"从一个局部邻域中，计算出一个新的特征");let pattern="face",cx=3,cy=4;
 chooseExt(s.controls,"输入图像",[["face","面孔"],["house","房屋"]],pattern,v=>{pattern=v;draw()});
 const col=rangeExt(s.controls,"像素列 x",0,11,1,cx,v=>{cx=v;draw()}),r=rangeExt(s.controls,"像素行 y",0,11,1,cy,v=>{cy=v;draw()});
 buttonExt(s.controls,"检查下一个像素",()=>{const j=(cy*12+cx+1)%144;cx=j%12;cy=Math.floor(j/12);col.set(cx,false);r.set(cy,false);draw()});
 const pixel=(x,y)=>{if(x<0||y<0||x>=12||y>=12)return 0;if(pattern==="face")return ((x-5.5)**2+(y-5.5)**2<29&&!(y===4&&(x===3||x===8)||y===8&&x>=3&&x<=8))?1:0;return ((y>=5&&x>=2&&x<=9&&y<=10&&!(y>7&&x===6))||y>=1&&y<=4&&Math.abs(x-5.5)<=y)?1:0};
 plainFormula(s,"局部边缘响应","E(x,y) = |I(x,y)−I(x−1,y)| + |I(x,y)−I(x,y−1)|");
 function draw(){
  const v=pixel(cx,cy),left=pixel(cx-1,cy),top=pixel(cx,cy-1),edge=Math.abs(v-left)+Math.abs(v-top);
  let art=txtExt(109,24,"输入像素",'font-weight="700"')+txtExt(310,24,"计算后的边缘响应",'font-weight="700"')+txtExt(515,24,"局部计算",'font-weight="700"');
  for(let y=0;y<12;y++)for(let x=0;x<12;x++){
   const v=pixel(x,y),edge=Math.abs(v-pixel(x-1,y))+Math.abs(v-pixel(x,y-1));
   art+=rectExt(25+x*14,46+y*14,13,13,v?"#324f67":"#e6edf3",'rx="1"');
   art+=rectExt(226+x*14,46+y*14,13,13,edge===2?"#0d547d":edge===1?C.blue:"#e9eff4",'rx="1"');
  }
  // The highlighted input neighborhood is exactly the one used to compute the output cell.
  for(const [x,y,c] of [[cx-1,cy,C.orange],[cx,cy-1,C.orange],[cx,cy,C.focus]])if(x>=0&&y>=0)art+=rectExt(25+x*14,46+y*14,13,13,"none",'stroke="'+c+'" stroke-width="2.4"');
  art+=rectExt(226+cx*14,46+cy*14,13,13,"none",'stroke="var(--ui-accent)" stroke-width="2.8"')+arrow(199,130,218,130,C.green);
  [[0,0,top,"上"],[-1,1,left,"左"],[0,1,v,"当前"]].forEach(([x,y,z,label])=>{const xx=499+x*41,yy=57+y*41;art+=rectExt(xx,yy,36,36,label==="当前"?C.focusFill:"#f4e8d7",'rx="4" stroke="'+(label==="当前"?C.focus:C.orange)+'"')+txtExt(xx+18,yy+17,z,'font-weight="700"')+txtExt(xx+18,yy+30,label,'font-size="10"')});
  art+=txtExt(515,157,"|"+v+"−"+left+"| + |"+v+"−"+top+"|",'font-weight="700"')+txtExt(515,185,"= "+edge,'fill="'+C.green+'" font-size="23" font-weight="700"')+txtExt(515,214,"选中像素 ("+cx+","+cy+")",'font-size="12"');
  setGraph(s,art,"输入像素邻域与实际计算出的边缘特征","0 0 620 245");
  s.graphic.querySelector("svg").addEventListener("pointerdown",e=>{const p=svgPointExt(e.currentTarget,e);if(!p)return;const offset=p.x>=226&&p.x<394?226:p.x>=25&&p.x<193?25:null;if(offset===null||p.y<46||p.y>=214)return;cx=Math.floor((p.x-offset)/14);cy=Math.floor((p.y-46)/14);col.set(cx,false);r.set(cy,false);draw()});
  info(s,"点击左侧像素或边缘格，立即看到同一个局部邻域的计算。多层网络可进一步复用局部特征，形成部件与复杂表示。这里的边缘由有限差分计算，并非训练所得卷积层。",[["当前像素",v],["边缘响应",edge]]);
  row(s.feedback,"从浅到深","像素 → 局部边缘 → 部件 → 高层表示；层数称为深度。");
 }draw();
}
function activationGallery(host){
 const s=scene(host,"激活函数决定网络是否真的非线性","wide");let z=1,showGrad=false,selected="ReLU";
 const names=["Linear","Sigmoid","Tanh","Sign","ReLU"];
 const pick=chooseExt(s.controls,"聚焦",names,selected,v=>{selected=v;draw()});rangeExt(s.controls,"共同输入 z",-3,3,.1,z,v=>{z=v;draw()});checkboxExt(s.controls,"显示导数",false,v=>{showGrad=v;draw()});
 function draw(){const gallery=E("div","ann-activation-gallery");
 names.forEach(name=>{const a=act[name],item=E("div","ann-act-card"+(name===selected?" selected":""));const title=E("div","ann-act-title",name),m=plotFrameExt({left:34,top:14,width:175,height:105,xMin:-3,xMax:3,yMin:name==="Linear"?-3:-1.2,yMax:name==="Linear"||name==="ReLU"?3:1.2,xlabel:"z",ylabel:"f",grid:2});let art=m.s+curveExt(a.fn,[-3,3],m,C.blue);if(showGrad)art+=curveExt(x=>derivative(a,x),[-3,3],m,C.orange,'stroke-dasharray="4 3"');art+=circleExt(m.px(z),m.py(a.fn(z)),5,C.focus);const pic=E("div","ann-act-plot");pic.innerHTML=svgExt(art,"0 0 230 160",name+" 函数曲线");item.append(title,pic,E("small","",a.formula));item.addEventListener("click",()=>pick.set(name));gallery.append(item)});
 s.graphic.replaceChildren(gallery);const a=act[selected];s.formula.replaceChildren();plainFormula(s,selected,a.formula);
 info(s,selected==="Linear"?"线性层连续复合仍为仿射映射，深度本身无法产生非线性边界。":selected==="ReLU"?"ReLU（线性整流函数）正区间不饱和，负区间输出0；是常用基准激活。":"比较函数的输出与导数；非线性改变网络的表达能力。",[["输入 z",f(z)],["f(z)",f(a.fn(z))],["f′(z)",f(derivative(a,z))]]);
 }draw();
}
function modernActivations(host){
 const s=scene(host,"现代网络如何选择激活函数？");let task="vision",z=-1.5,grad=false;
 const names=["ReLU","SiLU","GELU","Mish","Leaky ReLU","ELU"],colors=[C.blue,C.green,C.orange,"#8869b2","#c95d78","#5b8596"];
 const scenario={
 vision:{title:"计算机视觉",text:"ReLU 是简单高效的基准；ConvNeXt 使用 GELU，EfficientNet 等使用 SiLU/Swish。",preferred:["ReLU","SiLU","GELU"]},
 language:{title:"NLP 与大模型",text:"BERT/GPT 的许多变体采用 GELU；LLaMA、Qwen 等常采用 SwiGLU 门控 FFN。SwiGLU 是双分支结构，不是单标量激活。",preferred:["SiLU","GELU"]},
 general:{title:"通用与浅层任务",text:"ReLU 及 Leaky ReLU、ELU 等变体是常见选择。负区间保留梯度可缓解 Dying ReLU。",preferred:["ReLU","Leaky ReLU","ELU"]},
 smooth:{title:"平滑变体",text:"Mish 是平滑非单调激活；可能改善某些任务，但计算开销及实际性能依赖模型、数据和硬件。",preferred:["Mish","SiLU","GELU"]}
 };
 chooseExt(s.controls,"应用场景",[["vision","CV"],["language","NLP / LLM"],["general","通用"],["smooth","平滑变体"]],task,v=>{task=v;draw()});rangeExt(s.controls,"输入 z",-4,4,.1,z,v=>{z=v;draw()});checkboxExt(s.controls,"改看导数",false,v=>{grad=v;draw()});
 function draw(){const d=scenario[task],m=plotFrameExt({left:54,top:30,width:510,height:225,xMin:-4,xMax:4,yMin:grad?-.35:-1.1,yMax:grad?1.4:4.2,xlabel:"z",ylabel:grad?"f′(z)":"f(z)",grid:4});let art=m.s+lineExt(m.px(z),m.py(grad?-.35:-1.1),m.px(z),m.py(grad?1.4:4.2),C.gray,'stroke-dasharray="4 3"');
 names.forEach((name,j)=>{const a=act[name],fn=grad?x=>derivative(a,x):a.fn,on=d.preferred.includes(name);art+=curveExt(fn,[-4,4],m,colors[j],'opacity="'+(on?1:.25)+'"');if(on&&Number.isFinite(fn(z)))art+=circleExt(m.px(z),m.py(fn(z)),5,colors[j]);art+=txtExt(58+j*99,14,name,'fill="'+colors[j]+'" font-size="10" opacity="'+(on?1:.45)+'"')});
 setGraph(s,art,"现代激活函数的对照曲线","0 0 620 310");s.formula.replaceChildren();plainFormula(s,"SiLU",act.SiLU.formula);plainFormula(s,"Mish",act.Mish.formula);
 const chosen=d.preferred.map(n=>[n,grad?f(derivative(act[n],z)):f(act[n].fn(z))]);info(s,d.text,chosen);
 if(task==="language"){const box=E("div","ann-gate");box.append(E("b","","SwiGLU"),E("span","","SiLU(xW₁) ⊙ (xW₂) → W₃"));s.feedback.append(box)}
 }draw();
}
// Same small network across 39–45, with different questions and levels of the calculation exposed.
const netDefault={x:.8,w1:.7,b1:-.2,w2:1.2,b2:.1,y:1};
function evaluate(p){const z1=p.w1*p.x+p.b1,h=sig(z1),z2=p.w2*h+p.b2,yh=sig(z2),loss=.5*(yh-p.y)**2,d2=(yh-p.y)*yh*(1-yh),up=d2*p.w2,local=h*(1-h),d1=up*local;return {z1,h,z2,yh,loss,d2,up,local,d1,g1:d1*p.x,g2:d2*h}}
function networkDrawing(p,v,{back=false,stage=4,selected=-1,forwardMotion=false,backMotion=false}={}){
 const nodes=[[52,130,"x",f(p.x)],[178,130,"z₁",f(v.z1)],[304,130,"h₁",f(v.h)],[430,130,"z₂",f(v.z2)],[556,130,"ŷ",f(v.yh)]];
 let art=txtExt(310,20,"前向传播：输入 → 加权 → 激活 → 输出",'font-weight="700"')+txtExt(556,64,"目标 y="+p.y);
 const labels=["×w₁ + b₁","Sigmoid","×w₂ + b₂","Sigmoid"];
 nodes.slice(0,-1).forEach((a,j)=>{const b=nodes[j+1];art+=stage>=j+1?signalArrow(a[0]+28,a[1],b[0]-28,b[1],C.blue,{active:forwardMotion,delay:j*100,meaning:"forward-signal"}):lineExt(a[0]+28,a[1],b[0]-28,b[1],"#c9d7e2");art+=txtExt((a[0]+b[0])/2,91,labels[j],'font-size="11"')});
 nodes.forEach(([x,y,l,val],j)=>{const on=stage>=j;art+=neuronArt(x,y,l,on?val:"?",on?(selected===j?C.focus:j===4?C.orange:C.blue):"#a8b8c7",27);if(selected===j)art+=circleExt(x,y,33,"none",'stroke="var(--ui-accent)" stroke-width="2"')});
 if(back){for(let j=nodes.length-2;j>=1;j--){const a=nodes[j+1],b=nodes[j];art+=signalArrow(a[0],a[1]+40,b[0],b[1]+40,C.red,{active:backMotion,delay:(3-j)*130,meaning:"gradient-signal"})}art+=txtExt(310,200,"反向：∂L/∂h₁ = "+f(v.up,6),'fill="'+C.red+'" font-weight="700"')}
 return art;
}
const localChain='<mrow><mfrac><mrow><mo>∂</mo><mi>Loss</mi></mrow><mrow><mo>∂</mo><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup></mrow></mfrac><mo>=</mo><mfrac><mrow><mo>∂</mo><mi>Loss</mi></mrow><mrow><mo>∂</mo><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup></mrow></mfrac><mo>·</mo><mfrac><mrow><mo>∂</mo><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup></mrow><mrow><mo>∂</mo><msubsup><mi>z</mi><mi>i</mi><mi>l</mi></msubsup></mrow></mfrac><mo>·</mo><mfrac><mrow><mo>∂</mo><msubsup><mi>z</mi><mi>i</mi><mi>l</mi></msubsup></mrow><mrow><mo>∂</mo><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup></mrow></mfrac></mrow>';
const hiddenFormula='<mrow><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup><mo>=</mo><mi>f</mi><mo>(</mo><msubsup><mi>z</mi><mi>i</mi><mi>l</mi></msubsup><mo>)</mo><mo>=</mo><mi>f</mi><mo>(</mo><munder><mo>∑</mo><mi>j</mi></munder><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup><msubsup><mi>h</mi><mi>j</mi><mrow><mi>l</mi><mo>−</mo><mn>1</mn></mrow></msubsup><mo>+</mo><msubsup><mi>b</mi><mi>i</mi><mi>l</mi></msubsup><mo>)</mo></mrow>';
function hiddenError(host){
 const s=scene(host,"隐藏层没有真实标签，如何知道它错了？");let p={...netDefault},phase=0;
 const st=stepControl(s,["给定输入","看到输出误差","追踪隐藏节点","反传责任"],v=>{phase=v;draw()});
 chooseExt(s.controls,"目标标签",[[0,"0"],[1,"1"]],p.y,v=>{p.y=v;draw()});rangeExt(s.controls,"隐藏→输出权重",-2,2,.1,p.w2,v=>{p.w2=v;draw()});
 function draw(){const v=evaluate(p);let art=networkDrawing(p,v,{stage:phase?4:0,back:phase===3,selected:phase===2?2:-1,forwardMotion:s.transition?.forward&&phase===1,backMotion:s.transition?.forward&&phase===3});if(phase>=1){art+=rectExt(420,230,177,42,"#fcebe5",'rx="6"')+txtExt(508,248,"输出误差 y−ŷ",'font-weight="700"')+txtExt(508,264,f(p.y-v.yh,5),'fill="'+C.red+'"')}if(phase===2)art+=txtExt(304,238,"h₁ 的真实标签？没有。",'font-weight="700" fill="'+C.red+'"');
 setGraph(s,art,"隐藏层误差的来源");info(s,["感知机有直接标签，多层网络的隐藏层没有。","只知道输出应当接近 y；输出误差无法直接成为所有隐藏节点的标签。","隐藏节点对最终损失的影响取决于后续连接和激活。","估计隐藏节点对总损失的贡献，通过反向传播把梯度传回。"][phase],[["输出 ŷ",phase?f(v.yh):"?"],["隐藏节点",phase>=2?"无直接标签":"?"],["∂L/∂h₁",phase===3?f(v.up,6):"待揭示"]])}
 eq(s,"感知机直接误差",'<mi>e</mi><mo>=</mo><mi>y</mi><mo>−</mo>'+yh);
 draw();return ()=>st.stop();
}
function gradientLesson(host){
 const s=scene(host,"不靠猜权重：沿损失地形下降");let w=-.6,b=1.2,lr=.1,trail=[[w,b]],timer=null,moved=false;const data=[[0,.2],[1,1],[2,1.8]],loss=(w,b)=>data.reduce((a,[x,y])=>a+(w*x+b-y)**2,0),grad=(w,b)=>[2*data.reduce((a,[x,y])=>a+x*(w*x+b-y),0),2*data.reduce((a,[x,y])=>a+w*x+b-y,0)];
 const wc=rangeExt(s.controls,"当前权重 w",-1.5,2,.05,w,v=>{stop();w=v;trail=[[w,b]];draw()}),bc=rangeExt(s.controls,"当前偏置 b",-1,2,.05,b,v=>{stop();b=v;trail=[[w,b]];draw()});
 rangeExt(s.controls,"学习率 λ",.01,.3,.01,lr,v=>{lr=v;draw()});buttonExt(s.controls,"走一步",()=>{stop();advance()});const play=buttonExt(s.controls,"▶ 自动下降",()=>{if(timer){stop();return}play.textContent="Ⅱ 暂停";timer=setInterval(()=>{if(!s.section.isConnected||trail.length>45||Math.abs(w)>8||Math.abs(b)>8){stop();return}advance()},500)});
 buttonExt(s.controls,"重置",()=>{stop();w=-.6;b=1.2;wc.set(w,false);bc.set(b,false);trail=[[w,b]];draw()});
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 自动下降"}
 function advance(){const [a,c]=grad(w,b);w-=lr*a;b-=lr*c;trail.push([w,b]);if(w>=-1.5&&w<=2)wc.set(w,false);if(b>=-1&&b<=2)bc.set(b,false);moved=true;draw();moved=false}
 eq(s,"总损失",'<mi>E</mi><mo>(</mo><mi>w</mi><mo>,</mo><mi>b</mi><mo>)</mo><mo>=</mo><munder><mo>∑</mo><mi>k</mi></munder><msup><mrow><mo>(</mo><msub><mi>y</mi><mi>k</mi></msub><mo>−</mo><msub>'+yh+'<mi>k</mi></msub><mo>)</mo></mrow><mn>2</mn></msup>');
 eq(s,"同时更新权重与偏置",'<mi>w</mi><mo>←</mo><mi>w</mi><mo>−</mo><mi>λ</mi><mfrac><mrow><mo>∂</mo><mi>E</mi></mrow><mrow><mo>∂</mo><mi>w</mi></mrow></mfrac><mo>，</mo><mi>b</mi><mo>←</mo><mi>b</mi><mo>−</mo><mi>λ</mi><mfrac><mrow><mo>∂</mo><mi>E</mi></mrow><mrow><mo>∂</mo><mi>b</mi></mrow></mfrac>');
 function draw(){const m=plotFrameExt({left:58,top:20,width:510,height:225,xMin:-1.5,xMax:2,yMin:-1,yMax:2,xlabel:"w",ylabel:"b",grid:4});let art=m.s;
 for(let yy=-1;yy<2;yy+=.1)for(let xx=-1.5;xx<2;xx+=.1){const l=Math.log1p(loss(xx,yy))/Math.log(60),a=Math.max(.05,Math.min(.8,l*.85));art+=rectExt(m.px(xx),m.py(yy+.1),m.width*.1/3.5,m.height*.1/3,"#377ca7",'opacity="'+a+'"')}
 trail.slice(1).forEach((p,j)=>{const q=trail[j];if(p[0]>=-1.5&&p[0]<=2&&p[1]>=-1&&p[1]<=2&&q[0]>=-1.5&&q[0]<=2&&q[1]>=-1&&q[1]<=2)art+=signalArrow(m.px(q[0]),m.py(q[1]),m.px(p[0]),m.py(p[1]),C.orange,{active:moved&&j===trail.length-2,meaning:"gradient-step"})});
 if(w>=-1.5&&w<=2&&b>=-1&&b<=2){const g=grad(w,b),len=Math.hypot(...g)||1;art+=circleExt(m.px(w),m.py(b),8,C.focus,'stroke="white" stroke-width="2"')+arrow(m.px(w),m.py(b),m.px(w-.25*g[0]/len),m.py(b-.25*g[1]/len),C.red)}
 art+=circleExt(m.px(.8),m.py(.2),6,"#fff",'stroke="var(--ui-accent)" stroke-width="2"');
 setGraph(s,art,"平方损失的权重偏置地形","0 0 620 300");const g=grad(w,b);info(s,"示例数据 (0,0.2)、(1,1)、(2,1.8)。浅色为低损失区，红箭头为负梯度方向；学习率太大可能越过谷底。",[["E",f(loss(w,b),5)],["∂E/∂w",f(g[0],4)],["∂E/∂b",f(g[1],4)],["迭代步数",trail.length-1]])}
 draw();return stop;
}
function aggregateLesson(host){
 const s=scene(host,"一次参数更新之前，先把每个样本的梯度加起来","wide");let p={...netDefault},count=0,lr=.5;
 const examples=[{x:.2,y:0},{x:.8,y:1},{x:1.4,y:1},{x:1.8,y:0}];const st=stepControl(s,["观察总损失","第1个样本","第2个样本","第3个样本","累加全部梯度"],n=>{count=n;draw()});
 const weightControl=rangeExt(s.controls,"w₁",-2,2,.05,p.w1,v=>{p.w1=v;draw()});rangeExt(s.controls,"学习率 λ",.05,1,.05,lr,v=>{lr=v;draw()});
 buttonExt(s.controls,"执行总梯度更新",()=>{const sum=examples.reduce((a,d)=>a+2*evaluate({...p,...d}).g1,0);p.w1-=lr*sum;if(p.w1>=-2&&p.w1<=2)weightControl.set(p.w1,false);st.go(4)});
 eq(s,"总损失对某个权重的梯度",'<mfrac><mrow><mo>∂</mo><mi>E</mi></mrow><mrow><mo>∂</mo><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup></mrow></mfrac><mo>=</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mfrac><mrow><mo>∂</mo><mi>Loss</mi><mo>(</mo><msub><mi>y</mi><mi>k</mi></msub><mo>,</mo><msub>'+yh+'<mi>k</mi></msub><mo>)</mo></mrow><mrow><mo>∂</mo><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup></mrow></mfrac>');
 eq(s,"预测值",yh+'<mo>=</mo><msup><mi>h</mi><mi>L</mi></msup>');
 function draw(){const vals=examples.map(d=>evaluate({...p,...d})),gr=vals.map(v=>2*v.g1),sum=gr.slice(0,count).reduce((a,b)=>a+b,0),loss=vals.reduce((a,v)=>a+2*v.loss,0);let art="";
 vals.forEach((v,j)=>{const x=75+j*156;art+=rectExt(x-65,23,130,97,j<count?C.focusFill:"#e9eff4",'rx="8"')+txtExt(x,46,"样本 "+(j+1),'font-weight="700"')+txtExt(x,67,"y="+examples[j].y+"  ŷ="+f(v.yh,3))+txtExt(x,91,"Loss="+f(v.loss*2,4));if(j<count)art+=signalArrow(x,120,310,200,C.focus,{active:s.transition?.forward&&j===count-1,meaning:"gradient-accumulation"})+txtExt(x,137,f(gr[j],5),'font-size="11"')});
 art+=rectExt(217,200,186,57,C.ink,'rx="7"')+txtExt(310,222,"总梯度 Σ",'fill="white" font-weight="700"')+txtExt(310,245,count?f(sum,6):"等待累加",'fill="white"');
 setGraph(s,art,"各样本的梯度累加");info(s,"E 是所有样本的损失之和。此页使用原课件的平方损失，不带½；后续局部推导演示为方便使用½平方损失。损失也可选 MSE 或交叉熵。",[["总损失 E",f(loss,5)],["累加样本",count+"/4"],["∂E/∂w₁（部分）",f(sum,6)]])
 }draw();return ()=>st.stop();
}
function chainLesson(host){
 const s=scene(host,"链式法则：把一个长导数拆成三个局部因子");let p={...netDefault},phase=0;
 const st=stepControl(s,["看计算路径","上游误差信号","激活函数导数","加权输入导数","三项相乘"],v=>{phase=v;draw()});
 rangeExt(s.controls,"输入 x",0,2,.1,p.x,v=>{p.x=v;draw()});rangeExt(s.controls,"隐藏权重 w₁",-2,2,.1,p.w1,v=>{p.w1=v;draw()});
 eq(s,"原课件链式法则",localChain);
 function draw(){const v=evaluate(p);let art=networkDrawing(p,v,{back:phase>=1,selected:phase===1?2:phase===2?1:-1,backMotion:s.transition?.forward&&phase===1});
 const factors=[[v.up,"∂L/∂h","上游信号"],[v.local,"∂h/∂z","激活导数"],[p.x,"∂z/∂w","输入"]];factors.forEach(([value,label,desc],j)=>{const x=45+j*184;art+=rectExt(x,218,165,61,j<phase?"#dcefe8":"#eef2f6",'rx="6"')+txtExt(x+82,237,label,'font-weight="700"')+txtExt(x+82,254,desc,'font-size="11"')+txtExt(x+82,271,j<phase?f(value,6):"?");if(j<2)art+=txtExt(x+174,253,"×",'font-weight="700"')});
 setGraph(s,art,"三个局部导数乘积","0 0 620 295");info(s,["选择从 Loss 到 w₁ 的一条计算路径。","∂Loss/∂h：后续网络传来的误差信号。","∂h/∂z：当前激活函数的导数。","∂z/∂w：加权输入对权重求导，等于上一层激活。","三个局部导数相乘得到权重梯度；有多条路径时需把贡献相加。"][phase],[["∂L/∂w₁",phase===4?f(v.g1,7):"待相乘"]])}
 draw();return ()=>st.stop();
}
function activationDefinition(host){
 const s=scene(host,"拆开第 l 层的第 i 个神经元");let a=[.2,.8,.6],w=[.6,-.4,.5],bias=.1,phase=0;
 const st=stepControl(s,["前层激活","加权贡献","求和与偏置","Sigmoid 输出"],v=>{phase=v;draw()});
 rangeExt(s.controls,"连接权重 wᶫᵢ₂",-1.5,1.5,.1,w[1],v=>{w[1]=v;draw()});rangeExt(s.controls,"前层激活 h₂",0,1,.1,a[1],v=>{a[1]=v;draw()});rangeExt(s.controls,"偏置 bᶫᵢ",-1,1,.1,bias,v=>{bias=v;draw()});
 eq(s,"激活值定义",hiddenFormula);
 function draw(){const products=w.map((v,j)=>v*a[j]),z=products.reduce((a,b)=>a+b,bias),h=sig(z);let art=txtExt(85,18,"第 l−1 层",'font-weight="700"')+txtExt(310,18,"第 l 层第 i 个神经元",'font-weight="700"');
 a.forEach((v,j)=>{const y=65+j*80;art+=neuronArt(86,y,"h"+(j+1),f(v),C.blue,25)+signalArrow(111,y,267,145,phase>=1?(w[j]>=0?C.blue:C.orange):"#bfcdda",{active:s.transition?.forward&&phase===1,delay:j*100,meaning:"weighted-contribution"})+txtExt(177,y-12,"w="+f(w[j]),'font-size="12"');if(phase>=1)art+=txtExt(191,y+11,f(products[j]),'fill="'+C.green+'" font-weight="700"')});
 art+=neuronArt(293,145,"Σ",phase>=2?f(z):"?",C.ink,27)+arrow(320,145,386,145,phase>=3?C.green:"#c5d1dc")+rectExt(387,121,89,48,"#e3efe9",'rx="8"')+txtExt(431,150,"Sigmoid",'font-weight="700"')+signalArrow(478,145,524,145,phase===3?C.green:"#c5d1dc",{active:s.transition?.forward&&phase===3,meaning:"activation-output"})+neuronArt(553,145,"hᶫᵢ",phase===3?f(h,4):"?",C.green,27)+txtExt(294,236,"bᶫᵢ = "+f(bias))+signalArrow(294,215,294,174,phase>=2?C.orange:"#c5d1dc",{active:s.transition?.forward&&phase===2,meaning:"bias-addition"});
 setGraph(s,art,"从前层激活到当前神经元");info(s,["hⱼ^(l−1) 是前一层第 j 个节点的激活。","wᶫᵢⱼ 连接前层 j 到当前 i，乘积是各输入贡献。","zᶫᵢ 是激活前的加权输入，包含偏置 bᶫᵢ。","hᶫᵢ=f(zᶫᵢ)；此处选择 Sigmoid 是因为导数易于推导。"][phase],[["zᶫᵢ",phase>=2?f(z):"?"],["hᶫᵢ",phase>=3?f(h,5):"?"]])}
 draw();return ()=>st.stop();
}
function sigmoidLesson(host){
 const s=scene(host,"为什么 Sigmoid 的导数能写成 h(1−h)？");let z=0,phase=0,depth=4;
 const st=stepControl(s,["函数曲线","直接求导","改写成激活值","深层梯度"],v=>{phase=v;draw()});
 rangeExt(s.controls,"输入 z",-6,6,.1,z,v=>{z=v;draw()});rangeExt(s.controls,"连续 Sigmoid 层数",1,12,1,depth,v=>{depth=v;draw()});
 eq(s,"Sigmoid",'<mi>σ</mi><mo>(</mo><mi>z</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>z</mi></mrow></msup></mrow></mfrac>');
 function draw(){const h=sig(z),d=h*(1-h),m=plotFrameExt({left:55,top:22,width:510,height:192,xMin:-6,xMax:6,yMin:0,yMax:1,xlabel:"z",ylabel:"输出 / 导数",grid:4});let art=m.s+curveExt(sig,[-6,6],m,C.blue)+circleExt(m.px(z),m.py(h),7,C.blue);if(phase>=1)art+=curveExt(x=>sig(x)*(1-sig(x)),[-6,6],m,C.orange)+circleExt(m.px(z),m.py(d),6,C.orange)+txtExt(438,42,"σ′(z) ≤ 0.25",'fill="'+C.orange+'" font-weight="700"');art+=lineExt(m.px(z),m.py(0),m.px(z),m.py(h),C.gray,'stroke-dasharray="4 3"');
 setGraph(s,art,"Sigmoid 与局部导数","0 0 620 260");s.formula.replaceChildren();eq(s,"激活函数",'<mi>h</mi><mo>=</mo><mi>σ</mi><mo>(</mo><mi>z</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>z</mi></mrow></msup></mrow></mfrac>');
 if(phase>=1)eq(s,"直接求导",'<msup><mi>σ</mi><mo>′</mo></msup><mo>=</mo><mfrac><msup><mi>e</mi><mrow><mo>−</mo><mi>z</mi></mrow></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>z</mi></mrow></msup><mo>)</mo></mrow><mn>2</mn></msup></mfrac>');
 if(phase>=2)eq(s,"化简后的局部导数",'<mfrac><mrow><mo>∂</mo><mi>h</mi></mrow><mrow><mo>∂</mo><mi>z</mi></mrow></mfrac><mo>=</mo><mi>h</mi><mo>(</mo><mn>1</mn><mo>−</mo><mi>h</mi><mo>)</mo>');
 if(phase>=2)plainFormula(s,"代入链式法则","∂Loss/∂wᶫᵢⱼ = δᶫᵢ · hᶫᵢ(1−hᶫᵢ) · hⱼ⁽ˡ⁻¹⁾");
 if(phase===3){const a=E("div","ann-gradient-chain");Array.from({length:depth},(_,j)=>{const cell=E("div","ann-chain-unit");cell.append(E("small","","层 "+(j+1)),E("b","",f(d**(j+1),8)));a.append(cell)});s.graphic.append(a)}
 info(s,["把 z 映射到0与1之间。z 接近0时曲线较陡。","导数曲线最大值为0.25。","σ′=σ(1−σ)；加权输入求导得到前层激活，两个局部因子与上游梯度相乘。","这里只连乘激活导数、假设连接权重为1；真实深层梯度还取决于权重矩阵。"][phase],[["h",f(h,5)],["σ′(z)",phase>=1?f(d,5):"待求导"],...(phase===3?[["局部导数连乘",f(d**depth,10)]]:[])]);
 }draw();return ()=>st.stop();
}
function finalDerivation(host){
 const s=scene(host,"从总损失到实际更新：把梯度算完再检验","wide");let p={...netDefault},phase=0,rate=.5,last=null;
 const st=stepControl(s,["写出损失","确定激活","拆解导数","代入 Sigmoid","数值校验"],v=>{phase=v;draw()});const xControl=rangeExt(s.controls,"输入 x",0,2,.1,p.x,v=>{p.x=v;last=null;draw()});rangeExt(s.controls,"学习率 λ",.05,1,.05,rate,v=>{rate=v;draw()});
 buttonExt(s.controls,"执行一次更新",()=>{const v=evaluate(p);p={...p,w1:p.w1-rate*v.g1,w2:p.w2-rate*v.g2,b1:p.b1-rate*v.d1,b2:p.b2-rate*v.d2};last=[v.loss,evaluate(p).loss];st.go(4)});buttonExt(s.controls,"重置",()=>{p={...netDefault};xControl.set(p.x,false);last=null;st.go(0)});
 function draw(){const v=evaluate(p),eps=1e-5,numeric=(evaluate({...p,w1:p.w1+eps}).loss-evaluate({...p,w1:p.w1-eps}).loss)/(2*eps);
 let art=networkDrawing(p,v,{stage:phase?4:0,back:phase>=2,backMotion:s.transition?.forward&&phase===2});setGraph(s,art,"完整计算图与误差回传","0 0 620 220");
 const cards=E("div","ann-derivation-cards");
 const cells=[["1 · 损失", "L=½(ŷ−y)²",f(v.loss,6)],["2 · 激活","h=σ(w₁x+b₁)",f(v.h,6)],["3 · 上游信号","∂L/∂h₁",f(v.up,7)],["4 · 局部连乘","∂L/∂w₁=(∂L/∂h₁)h₁(1−h₁)x",f(v.g1,7)],["5 · 数值差分","[L(w₁+ε)−L(w₁−ε)]/(2ε)",f(numeric,7)]];
 cells.forEach(([a,b,c],j)=>{const d=E("div","ann-derive-card"+(phase===j?" current":""));d.append(E("b","",a),E("span","",b),E("strong","",j<=phase?c:"待揭示"));cards.append(d)});s.graphic.append(cards);
 s.formula.replaceChildren();eq(s,"代入 Sigmoid 后的权重梯度",'<mfrac><mrow><mo>∂</mo><mi>Loss</mi></mrow><mrow><mo>∂</mo><msubsup><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow><mi>l</mi></msubsup></mrow></mfrac><mo>=</mo><msubsup><mi>δ</mi><mi>i</mi><mi>l</mi></msubsup><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup><mo>(</mo><mn>1</mn><mo>−</mo><msubsup><mi>h</mi><mi>i</mi><mi>l</mi></msubsup><mo>)</mo><msubsup><mi>h</mi><mi>j</mi><mrow><mi>l</mi><mo>−</mo><mn>1</mn></mrow></msubsup>');
 plainFormula(s,"记号","δᶫᵢ = ∂Loss / ∂hᶫᵢ（激活后的上游梯度）");
 info(s,last?"已更新全部权重与偏置。梯度通过中心差分独立验证。":["原课件：总损失是所有样本损失之和；本例取单样本½平方损失。","把预测与每层激活写出来。","按计算图拆解微分链。","代入 sigmoid 导数和前层激活。","解析梯度与有限差分接近，表明局部推导一致。"][phase],last?[["更新前 Loss",f(last[0],6)],["更新后 Loss",f(last[1],6)]]:phase===4?[["解析梯度",f(v.g1,8)],["差分梯度",f(numeric,8)],["绝对差",Math.abs(v.g1-numeric).toExponential(2)]]:[]);
 }draw();return ()=>st.stop();
}
export function renderLearning(host,page){switch(page){case 36:return featureLesson(host);case 37:return activationGallery(host);case 38:return modernActivations(host);case 39:return hiddenError(host);case 40:return gradientLesson(host);case 41:return aggregateLesson(host);case 42:return chainLesson(host);case 43:return activationDefinition(host);case 44:return sigmoidLesson(host);case 45:return finalDerivation(host);default:throw Error("unsupported "+page)}}
