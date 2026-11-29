import {E,scene,info,eq,row,card,formulaHTML,plainFormula,W,xx,yh,eta,setGraph,codeButton,stepControl,neuronArt,arrow,signalArrow,movingPoint,f,sig,relu,sign,dot,X,Y,buttonExt,rangeExt,chooseExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,plotFrameExt,curveExt,tableExt,M,C,seededExt,svgPointExt} from "./ann-studio-core.js";
const op=M.o,mi=M.i,num=M.n,rr=M.r;
function updateLesson(host){
 const s=scene(host,"一次错误，参数怎样移动？","split");
 let target=1,pred=-1,x=[1,-.5],lr=.2,phase=0;
 const st=stepControl(s,["观察误判","求误差 e","更新权重","验证新内积"],v=>{phase=v;draw()});
 chooseExt(s.controls,"真实标签",[[1,"+1"],[-1,"−1"]],target,v=>{target=v;draw()});
 chooseExt(s.controls,"当前预测",[[1,"+1"],[-1,"−1"]],pred,v=>{pred=v;draw()});
 rangeExt(s.controls,"学习率 λ",.05,.5,.05,lr,v=>{lr=v;draw()});
 rangeExt(s.controls,"带符号特征 x₂",-1,1,.25,x[1],v=>{x[1]=v;draw()});
 eq(s,"原课件权重更新",'<msup>'+W+'<mrow><mi>k</mi><mo>+</mo><mn>1</mn></mrow></msup><mo>=</mo><msup>'+W+'<mi>k</mi></msup>'+op("+")+eta+op("(")+mi("y")+op("−")+yh+op(")")+xx);
 eq(s,"内积的变化",'<mo>Δ</mo><mo>(</mo>'+W+op("·")+xx+op(")")+op("=")+eta+mi("e")+'<msup><mrow><mo>‖</mo>'+xx+'<mo>‖</mo></mrow><mn>2</mn></msup>');
 eq(s,"预测误差",mi("e")+op("=")+mi("y")+op("−")+yh);
 function draw(){
  const e=target-pred,old=x.map(v=>pred*.15*v),dw=x.map(v=>lr*e*v),next=old.map((v,j)=>v+dw[j]),z=dot(old,x),z2=dot(next,x);
  let art=rectExt(20,20,580,255,"#f5f9fc",'rx="12"')+txtExt(310,45,"当前输入 x = ("+x.map(v=>f(v,2)).join(", ")+")",'font-weight="700"');
  const m=plotFrameExt({left:67,top:64,width:490,height:160,xMin:-1.1,xMax:1.1,yMin:-1,yMax:1,xlabel:"w₁",ylabel:"w₂",grid:4});
  art+=m.s;
  const orig=[m.px(0),m.py(0)],p=[m.px(old[0]),m.py(old[1])],q=[m.px(next[0]),m.py(next[1])];
  art+=arrow(...orig,...p,C.blue)+circleExt(...p,5,C.blue)+txtExt(p[0]-12,p[1]-12,"旧 w",'fill="'+C.blue+'" font-weight="700"');
  if(phase>=2){art+=signalArrow(...p,...q,C.orange,{active:s.transition?.forward&&phase===2,meaning:"weight-update"})+arrow(...orig,...q,C.green)+circleExt(...q,7,C.green)+txtExt(q[0]+17,q[1]+17,"新 w",'fill="'+C.green+'" font-weight="700"')}
  setGraph(s,art,"权重向量与更新方向","0 0 620 300");
  const table=tableExt(["分量","旧权重","λ e xⱼ","新权重"],old.map((v,j)=>["w"+(j+1),f(v),phase>=2?f(dw[j]):"?",phase>=2?f(next[j]):"?"]));s.graphic.append(table);
  info(s,phase===0?"真实类别与当前判断已给出。预测正确时不应更新。":phase===1?"e>0 沿 +x 更新；e<0 沿 −x 更新；e=0 保持不变。":phase===2?"单个权重增减取决于特征的正负号，注意 x₂ 为负时方向相反。":"只要误差非零且 x 非零，当前样本内积变化方向与 e 一致；一次更新不保证立即正确。",[["e",phase?e:"?"],["旧 w·x",f(z)],["新 w·x",phase===3?f(z2):"?"],["Δ 内积",phase===3?f(z2-z):"?"]]);
 }draw();return ()=>st.stop();
}
function trace(eta){
 let w=[0,0,0],b=0,h=[{epoch:0,idx:-1,w:w.slice(),b,errors:0}];for(let k=1;k<=6;k++){let errors=0;X.forEach((x,j)=>{const p=sign(dot(w,x)+b),e=Y[j]-p;if(e){errors++;w=w.map((v,i)=>v+eta*e*x[i]);b+=eta*e}h.push({epoch:k,idx:j,w:w.slice(),b,errors,p,e})})}return h;
}
function traceLesson(host){
 const s=scene(host,"八个样本 · 两张权重表 · 一段训练轨迹","wide");let rate=.1,step=0,timer=null;
 const presets=E("div","ann-training-presets");
 const milestones=[[0,"初始化"],[8,"第1轮结束"],[24,"第3轮结束"],[48,"第6轮结束"]];
 const buttons=milestones.map(([n,label])=>buttonExt(presets,label,()=>{stop();step=n;draw()}));
 s.steps.append(presets);
 const lr=rangeExt(s.controls,"学习率 λ",.02,.3,.02,rate,v=>{stop();rate=v;step=0;draw()});
 const position=rangeExt(s.controls,"已处理样本",0,48,1,0,v=>{stop();step=v;draw()});
 const prev=buttonExt(s.controls,"上一样本",()=>{stop();step=Math.max(0,step-1);draw()});
 const advance=buttonExt(s.controls,"下一样本",()=>{stop();step=Math.min(48,step+1);draw()});
 const play=buttonExt(s.controls,"▶ 连续训练",()=>{
  if(timer){stop();return}
  if(step===48){step=0;draw()}
  play.textContent="Ⅱ 暂停训练";
  timer=setInterval(()=>{if(!s.section.isConnected||step>=48){stop();return}step++;draw();if(step===48)stop()},650)
 });
 buttonExt(s.controls,"从头训练",()=>{stop();step=0;draw()});
 function stop(){if(timer)clearInterval(timer);timer=null;play.textContent="▶ 连续训练"}
 eq(s,"增广向量（w₀=b，x₀=1）",W+op("←")+W+op("+")+eta+op("(")+mi("y")+op("−")+yh+op(")")+xx);
 function draw(){
  const h=trace(rate),cur=h[step],before=h[Math.max(0,step-1)],rows=h.slice(0,9).map((v,j)=>[j,...(j<=step?[f(v.b),...v.w.map(x=>f(x))]:["·","·","·","·"])]),epochs=[h[0],...Array.from({length:6},(_,j)=>h[(j+1)*8])].map((v,j)=>[j,...(j*8<=step?[f(v.b),...v.w.map(x=>f(x))]:["·","·","·","·"])]);
  const a=E("div","ann-three-tables");
  for(const [label,heads,vals,active] of [["训练数据",["x₁","x₂","x₃","Y"],X.map((x,j)=>[...x,Y[j]]),cur.idx],["第1个 Epoch",["步","w₀","w₁","w₂","w₃"],rows,step<=8?step:-1],["前6个 Epoch",["轮","w₀","w₁","w₂","w₃"],epochs,Math.floor(step/8)]]){
   const b=E("div","ann-table-block");b.append(E("h3","",label),tableExt(heads,vals,{active}));a.append(b)
  }
  s.graphic.replaceChildren(a);
  const all=h.flatMap(v=>[v.b,...v.w]),m=plotFrameExt({left:42,top:10,width:535,height:74,xMin:0,xMax:48,yMin:Math.min(-.5,...all),yMax:Math.max(.5,...all),xlabel:"已处理样本数",ylabel:"参数",grid:3});let art=m.s;
  [C.ink,C.blue,C.orange,C.green].forEach((c,k)=>{art+='<path d="'+h.slice(0,step+1).map((v,j)=>(j?"L":"M")+m.px(j)+" "+m.py([v.b,...v.w][k])).join(" ")+'" fill="none" stroke="'+c+'" stroke-width="2"/>'+circleExt(m.px(step),m.py([cur.b,...cur.w][k]),3.5,c)});
  const graph=E("div","ann-mini-chart");graph.innerHTML=svgExt(art,"0 0 620 125","逐样本权重轨迹");s.graphic.append(graph);
  position.set(step,false);advance.disabled=step===48;prev.disabled=step===0;buttons.forEach((btn,j)=>btn.setAttribute("aria-pressed",String(step===milestones[j][0])));
  const delta=[cur.b-before.b,...cur.w.map((v,j)=>v-before.w[j])].map(v=>f(v)).join(", ");
  info(s,step?("第"+cur.epoch+"轮，第"+(cur.idx+1)+"个样本："+(cur.e?"误差 "+cur.e+"；本步 Δw = ["+delta+"]。":"预测正确，参数保持不变。")):"逐条处理原课件的八个样本。连续训练每次只走一个样本；轮次按钮用于直接查阅快照。",[["已处理",step+"/48"],["当前 w₀",f(cur.b)],["本轮错误",cur.errors]]);
 }draw();return stop;
}
function planeLesson(host){
 const s=scene(host,"在三维空间中，把两类点隔开");let w=[.4,.4,.2],b=-.5;
 w.forEach((v,j)=>rangeExt(s.controls,"w"+(j+1),-.8,1,.05,v,z=>{w[j]=z;draw()}));rangeExt(s.controls,"偏置 b",-1.5,.5,.05,b,v=>{b=v;draw()});
 eq(s,"线性决策边界",'<msup>'+W+'<mi>T</mi></msup>'+xx+op("+")+mi("b")+op("=")+num(0));
 const verts=Array.from({length:8},(_,j)=>[(j>>2)&1,(j>>1)&1,j&1]),edges=[];
 verts.forEach((p,j)=>verts.forEach((q,k)=>{if(k>j&&p.filter((v,i)=>v!==q[i]).length===1)edges.push([p,q])}));
 const project=([x,y,z])=>[92+x*270+y*155,260-x*42-y*83-z*128],score=p=>dot(p,w)+b;
 function draw(){
  let art="";edges.forEach(([p,q])=>art+=lineExt(...project(p),...project(q),"#aec0ce",'stroke-dasharray="5 3"'));
  const inter=[];for(const [p,q] of edges){const a=score(p),d=score(q);if(a*d<=0&&Math.abs(a-d)>1e-10){const t=a/(a-d),u=p.map((v,j)=>v+t*(q[j]-v));if(!inter.some(v=>Math.hypot(...u.map((x,j)=>x-v[j]))<1e-5))inter.push(u)}}
  if(inter.length>=3){const pts=inter.map(project),cx=pts.reduce((s,p)=>s+p[0]/pts.length,0),cy=pts.reduce((s,p)=>s+p[1]/pts.length,0);pts.sort((a,b)=>Math.atan2(a[1]-cy,a[0]-cx)-Math.atan2(b[1]-cy,b[0]-cx));art+='<polygon points="'+pts.map(p=>p.join(",")).join(" ")+'" fill="#79c2ae" fill-opacity=".45" stroke="var(--ui-accent)" stroke-width="2.5"/>'}
  let ok=0;X.forEach((p,j)=>{const [x,y]=project(p),match=sign(score(p))===Y[j];ok+=match;art+=circleExt(x,y,9,Y[j]===1?C.blue:C.orange,'stroke="white" stroke-width="2"')+txtExt(x,y-15,p.join(""),'font-size="12"');if(!match)art+=circleExt(x,y,14,"none",'stroke="#bd5456" stroke-width="2"')});
  art+=txtExt(310,15,"蓝圆 +1   橙圆 −1   绿面：wᵀx+b=0",'font-weight="700"');
  setGraph(s,art,"立方体样本与线性分割平面");info(s,"改变权重会旋转平面，改变偏置会平移平面。若样本不可线性分开，感知机的停止条件可能始终不满足。",[["正确分类",ok+"/8"],["错误样本",8-ok]]);
 }draw();
}
const xorData=[[0,0,-1],[0,1,1],[1,0,1],[1,1,-1]];
function xorLesson(host){
 const s=scene(host,"XOR：四个点，能用一条直线分开吗？");let a=45,b=-.7,reveal=false;
 eq(s,"异或",mi("y")+op("=")+M.sub(mi("x"),num(1))+op("⊕")+M.sub(mi("x"),num(2)));
 rangeExt(s.controls,"旋转直线",0,360,5,a,v=>{a=v;reveal=true;draw()});rangeExt(s.controls,"移动直线",-1.5,1.5,.05,b,v=>{b=v;reveal=true;draw()});buttonExt(s.controls,"尝试分类",()=>{reveal=true;draw()});buttonExt(s.controls,"隐藏答案",()=>{reveal=false;draw()});
 function draw(){
  const w=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)],m=plotFrameExt({left:85,top:35,width:410,height:220,xMin:-.25,xMax:1.25,yMin:-.25,yMax:1.25,xlabel:"x₁",ylabel:"x₂",grid:3});let art=m.s,ok=0;
  if(reveal){const ps=[];for(const x of [-.25,1.25]){const y=-(w[0]*x+b)/(w[1]||1e-12);if(y>=-.25&&y<=1.25)ps.push([x,y])}for(const y of [-.25,1.25]){const x=-(w[1]*y+b)/(w[0]||1e-12);if(x>=-.25&&x<=1.25)ps.push([x,y])}if(ps.length>=2)art+=lineExt(m.px(ps[0][0]),m.py(ps[0][1]),m.px(ps[1][0]),m.py(ps[1][1]),C.ink,'stroke-width="3"')}
  xorData.forEach(([x,y,t])=>{const pred=sign(w[0]*x+w[1]*y+b);ok+=pred===t;art+=circleExt(m.px(x),m.py(y),12,t===1?C.blue:C.orange,'stroke="white" stroke-width="2"')+txtExt(m.px(x),m.py(y)-17,t===1?"+1":"−1",'font-weight="700"');if(reveal&&pred!==t)art+=circleExt(m.px(x),m.py(y),19,"none",'stroke="#bd5456" stroke-width="2"')});
  setGraph(s,art,"XOR 的线性可分性","0 0 620 310");
  s.graphic.append(tableExt(["x₁","x₂","y"],xorData));
  info(s,reveal?"红圈是误分类。无论如何旋转和平移直线，至少有一个点无法正确分类；不可分时感知机不保证收敛。":"先猜哪一条直线可以分开蓝色和橙色样本。",reveal?[["正确分类",ok+"/4"]]:[]);
 }draw();
}
function mlpLesson(host){
 const s=scene(host,"把神经元连接成多层网络");let phase=0,x=[1,.5,0,.8,.2],chosen=1;
 const w=[[.2,.8,-.5,.4,.6],[-.3,.1,.9,.7,-.2],[.8,-.5,.3,.1,.4]],bias=[.1,-.2,.05],v=[.7,-.4,.8];
 const st=stepControl(s,["输入层","隐藏层","选中神经元","输出层"],j=>{phase=j;draw()});
 rangeExt(s.controls,"输入 x₁",0,1,.1,x[0],v=>{x[0]=v;draw()});chooseExt(s.controls,"观察隐藏节点",[[0,"h₁"],[1,"h₂"],[2,"h₃"]],chosen,v=>{chosen=v;draw()});
 eq(s,"神经元局部计算",mi("h")+op("=")+mi("f")+op("(")+M.sum(mi("j"),mi("d"))+M.sub(mi("w"),mi("j"))+M.sub(mi("x"),mi("j"))+op("+")+mi("b")+op(")"));
 function draw(){
  const z=w.map((a,j)=>dot(a,x)+bias[j]),h=z.map(sig),y=sig(dot(h,v)+.1);
  const p=x.map((_,j)=>[65,38+j*54]),q=h.map((_,j)=>[310,60+j*85]),r=[545,145];let art=txtExt(65,14,"Input Layer",'font-weight="700"')+txtExt(310,14,"Hidden Layer",'font-weight="700"')+txtExt(545,14,"Output",'font-weight="700"');
  p.forEach((a,j)=>q.forEach((b,k)=>{art+=phase>=1&&k===chosen?signalArrow(a[0]+23,a[1],b[0]-24,b[1],C.blue,{active:s.transition?.forward&&phase===1,delay:j*60,meaning:"input-to-hidden"}):lineExt(a[0]+23,a[1],b[0]-24,b[1],"#cad6e0")}));
  q.forEach((a,j)=>{art+=phase===3?signalArrow(a[0]+24,a[1],r[0]-24,r[1],C.green,{active:s.transition?.forward&&phase===3,delay:j*100,meaning:"hidden-to-output"}):lineExt(a[0]+24,a[1],r[0]-24,r[1],"#cad6e0")});
  p.forEach((a,j)=>art+=neuronArt(...a,"x"+(j+1),f(x[j],2),C.ink,23));q.forEach((a,j)=>art+=neuronArt(...a,"h"+(j+1),phase?f(h[j]):"?",phase&&j===chosen?C.focus:C.blue,25));art+=neuronArt(...r,"ŷ",phase===3?f(y):"?",C.orange,28);
  setGraph(s,art,"5个输入、3个隐藏节点与输出节点的完整连接");
  info(s,["输入结点对应属性。","隐藏节点对全部输入执行加权和与非线性激活。","选中的隐藏节点可视为一个可复用特征。","输出节点组合隐藏表示，而不是直接读取原始输入。"][phase],[["z"+(chosen+1),phase>=2?f(z[chosen]):"?"],["h"+(chosen+1),phase?f(h[chosen]):"?"],["ŷ",phase===3?f(y):"?"]]);
  if(phase>=2){const table=tableExt(["连接","w","x","w×x"],x.map((a,j)=>["x"+(j+1)+"→h"+(chosen+1),f(w[chosen][j]),f(a),f(a*w[chosen][j])]));s.graphic.append(table)}
 }draw();return ()=>st.stop();
}
function xorNetwork(host){
 const s=scene(host,"隐藏层构造新特征，输出层只需线性分类","wide");let phase=0,pick=1;
 const st=stepControl(s,["原始空间","构造隐藏特征","线性输出"],v=>{phase=v;draw()});chooseExt(s.controls,"跟踪样本",xorData.map(([a,b],j)=>[j,"("+a+","+b+")"]),pick,v=>{pick=v;draw()});
 eq(s,"隐藏层",M.sub(mi("h"),num(1))+op("=")+mi("ReLU")+op("(")+M.sub(mi("x"),num(1))+op("+")+M.sub(mi("x"),num(2))+op(")"));
 eq(s,"第二个特征",M.sub(mi("h"),num(2))+op("=")+mi("ReLU")+op("(")+M.sub(mi("x"),num(1))+op("+")+M.sub(mi("x"),num(2))+op("−")+num(1)+op(")"));
 eq(s,"输出判定",mi("ŷ")+op("=")+mi("sign")+op("(")+M.sub(mi("h"),num(1))+op("−")+num(2)+M.sub(mi("h"),num(2))+op("−")+num(".5")+op(")"));
 function draw(){
 const h=(x,y)=>[relu(x+y),relu(x+y-1)],a=plotFrameExt({left:45,top:32,width:225,height:185,xMin:-.15,xMax:1.15,yMin:-.15,yMax:1.15,xlabel:"x₁",ylabel:"x₂",grid:2}),b=plotFrameExt({left:345,top:32,width:225,height:185,xMin:-.2,xMax:2.2,yMin:-.2,yMax:1.2,xlabel:"h₁",ylabel:"h₂",grid:2});let art=a.s+txtExt(160,16,"输入空间",'font-weight="700"'),ok=0;
 if(phase>0){art+=b.s+txtExt(455,16,"隐藏特征空间",'font-weight="700"')+arrow(280,125,327,125,C.green)}
 xorData.forEach(([x,y,t],j)=>{const [h1,h2]=h(x,y),pred=sign(h1-2*h2-.5);ok+=pred===t;const c=t===1?C.blue:C.orange;art+=circleExt(a.px(x),a.py(y),j===pick?12:8,c,'stroke="white" stroke-width="2"');if(phase){const px=b.px(h1)+(j===2?6:0);art+=circleExt(px,b.py(h2),j===pick?12:8,c,'stroke="white" stroke-width="2"');if(j===pick){art+=circleExt(px,b.py(h2),16,"none",'stroke="var(--ui-accent)" stroke-width="2"');art+=movingPoint(a.px(x),a.py(y),px,b.py(h2),c,{active:s.transition?.forward&&phase===1,duration:700,radius:8,meaning:"feature-mapping"})}}});
 if(phase===2)art+=lineExt(b.px(.1),b.py(-.2),b.px(2.2),b.py(.85),C.ink,'stroke-width="3"');
 setGraph(s,art,"XOR 特征映射前后","0 0 620 260");
 const [x,y,t]=xorData[pick],hv=h(x,y);s.graphic.append(tableExt(["输入","真实类别","h₁","h₂","输出"],xorData.map(([x,y,t])=>{const q=h(x,y);return ["("+x+","+y+")",t,...(phase?q:["?","?"]),phase===2?sign(q[0]-2*q[1]-.5):"?"]}),{active:pick}));
 info(s,["四个样本在原空间不可线性分离。","两种 ReLU 特征把两个正类映射到同一位置，新的表示已改变几何关系。","隐藏单元提供非线性表示；足够宽的网络可逼近连续函数，但不保证训练与泛化成功。"][phase],[["当前隐藏表示",phase?hv.join(", "):"待计算"],["正确分类",phase===2?ok+"/4":"待验证"]]);
 }draw();return ()=>st.stop();
}
export function renderPerceptron(host,page){switch(page){case 30:return updateLesson(host);case 31:return traceLesson(host);case 32:return planeLesson(host);case 33:return xorLesson(host);case 34:return mlpLesson(host);case 35:return xorNetwork(host);default:throw Error("unsupported "+page)}}
