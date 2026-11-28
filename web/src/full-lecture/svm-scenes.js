import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,mathExt as M,paletteExt as C,svgPointExt} from "./core.js";
// All geometry is computed from the same labeled samples and displayed boundary.
const base=[[-2.5,-1.7,-1],[-2.1,-.4,-1],[-1.6,-2.2,-1],[-1.5,-.3,-1],[-.8,-1.5,-1],[-.8,-2.2,-1],[-2.6,.3,-1],[.9,1.2,1],[1.1,.5,1],[1.8,.3,1],[1.5,2.2,1],[2.4,1.3,1],[.4,2.3,1],[2.3,-.1,1]];
const norm=(x,y)=>Math.hypot(x,y),dot=(p,w)=>p[0]*w[0]+p[1]*w[1];
function fitHard(pts){
 let best={gap:-Infinity,angle:0,offset:0};
 for(let j=0;j<1440;j++){const a=j*Math.PI/720,w=[Math.cos(a),Math.sin(a)],lo=Math.min(...pts.filter(p=>p[2]===1).map(p=>dot(p,w))),hi=Math.max(...pts.filter(p=>p[2]===-1).map(p=>dot(p,w))),gap=lo-hi;if(gap>best.gap)best={gap,angle:a*180/Math.PI,offset:(hi+lo)/2}}
 return best;
}
function fitSoft(pts,c){
 // Minimize 0.5||w||²+C sum max(0,1-y(w.x+b)) by deterministic subgradient descent.
 let w=[0,0],b=0,best={loss:Infinity,w:[0,0],b:0};
 for(let k=0;k<2200;k++){let g=w.slice(),gb=0,loss=.5*dot(w,w);for(const p of pts){const margin=p[2]*(dot(p,w)+b),v=Math.max(0,1-margin);loss+=c*v;if(v>0){g[0]-=c*p[2]*p[0];g[1]-=c*p[2]*p[1];gb-=c*p[2]}}
  if(loss<best.loss)best={loss,w:w.slice(),b};
  const step=.075/((1+c*pts.length)*Math.sqrt(1+k/20));w=w.map((v,j)=>v-step*g[j]);b-=step*gb
 }
 return best;
}
const score=(p,w,b)=>dot(p,w)+b;
function perceptronFit(pts){let w=[0,0],b=0;for(let ep=0;ep<40;ep++){let mistakes=0;for(const p of pts)if(p[2]*(dot(p,w)+b)<=0){mistakes++;w[0]+=.15*p[2]*p[0];w[1]+=.15*p[2]*p[1];b+=.15*p[2]}if(!mistakes)break}return {w,b}}
function clippedLine(map,w,b,level,c,style=""){
 const points=[];for(const x of [-3,3]){const y=(level-b-w[0]*x)/(w[1]||1e-12);if(y>=-3-1e-8&&y<=3+1e-8)points.push([x,y])}
 for(const y of [-3,3]){const x=(level-b-w[1]*y)/(w[0]||1e-12);if(x>=-3-1e-8&&x<=3+1e-8)points.push([x,y])}
 const p=points[0],q=points.find(v=>p&&Math.hypot(v[0]-p[0],v[1]-p[1])>.001);
 return p&&q?lineExt(map.px(p[0]),map.py(p[1]),map.px(q[0]),map.py(q[1]),c,style):"";
}
const formula=(host,label,markup)=>formulaExt(host,label,markup);
function marginFormula(host,page){
 const eq='<mo>=</mo>',w='<mi>w</mi>',b='<mi>b</mi>',x='<mi>x</mi>',norm='<mrow><mo>‖</mo><mi>w</mi><mo>‖</mo></mrow>',wx='<mrow><msup><mi>w</mi><mi>T</mi></msup><mi>x</mi><mo>+</mo><mi>b</mi></mrow>';
 if([58,59,60].includes(page))formula(host,page===58?"点到超平面距离":"标准化函数间隔后",page===58?'<mrow><mi>d</mi>'+eq+'<mfrac><mrow><mo>|</mo>'+wx+'<mo>|</mo></mrow>'+norm+'</mfrac></mrow>':'<mrow><mi>'+(page===60?"Margin":"d")+'</mi>'+eq+'<mfrac><mn>'+(page===60?2:1)+'</mn>'+norm+'</mfrac></mrow>');
 else if(page===62)formula(host,"拉格朗日原始问题",'<mrow><mi>L</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>−</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>λ</mi><mi>i</mi></msub><mo>[</mo><msub><mi>y</mi><mi>i</mi></msub><mo>(</mo><msup><mi>w</mi><mi>T</mi></msup><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>b</mi><mo>)</mo><mo>−</mo><mn>1</mn><mo>]</mo></mrow>');
 else if(page>=65&&page<=67)formula(host,"软间隔优化",'<mrow><munder><mi>min</mi><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>+</mo><mi>C</mi><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>ξ</mi><mi>i</mi></msub></mrow>');
 else if([57,61,63,64,75].includes(page))formula(host,"硬间隔优化",'<mrow><mi>min</mi><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>,</mo><msub><mi>y</mi><mi>i</mi></msub><mo>(</mo><msup><mi>w</mi><mi>T</mi></msup><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>b</mi><mo>)</mo><mo>≥</mo><mn>1</mn></mrow>');
 else formula(host,"线性分类",'<mrow><mi>f</mi><mo>(</mo>'+x+'<mo>)</mo>'+eq+'<mi>sign</mi><mo>(</mo>'+wx+'<mo>)</mo></mrow>');
}
function geometry(host,page){
 const soft=page>=65&&page<=67,compare=page===75,sc=stageExt(host,soft?"噪声、松弛量与 C 的折中":"在平面中寻找最优分类边界");let pts=base.map(p=>p.slice()),a=page===54?83:45,off=page===54?.48:page===53?-.2:0,c=.3,scale=1,show=page!==52,selected=5,fitted=null;
 if(soft){pts.push([1.05,1.05,-1],[-1.1,-1.15,1]);fitted=fitSoft(pts,c)}
 const optimal=()=>{if(soft){fitted=fitSoft(pts,c);show=true;draw();return}const v=fitHard(pts);a=v.angle;off=v.offset;angle.set(a,false);bias.set(off,false);show=true;draw()};
 const angle=rangeExt(sc.controls,"法向量方向",0,360,1,a,v=>{a=v;fitted=null;show=true;draw()});
 const bias=rangeExt(sc.controls,"平移边界",-2.5,2.5,.05,off,v=>{off=v;fitted=null;show=true;draw()});
 if([58,59,60,61,62].includes(page))rangeExt(sc.controls,"函数尺度",.25,4,.25,scale,v=>{scale=v;draw()});
 if(soft)rangeExt(sc.controls,"惩罚系数 C",.05,3,.05,c,v=>{c=v;fitted=fitSoft(pts,c);draw()});
 buttonExt(sc.controls,soft?"重新优化软间隔":"寻找最大间隔",optimal);
 if([53,54,55,56,63,75].includes(page)){buttonExt(sc.controls,"边界 B1",()=>{a=45;off=-.2;angle.set(a,false);bias.set(off,false);fitted=null;show=true;draw()});buttonExt(sc.controls,"边界 B2",()=>{a=83;off=.48;angle.set(a,false);bias.set(off,false);fitted=null;show=true;draw()})}
 if(page===64)buttonExt(sc.controls,"添加远处样本",()=>{pts.push([-2.85,-2.8,-1]);optimal()});
 if(soft)buttonExt(sc.controls,"添加错侧点",()=>{pts.push([1.8,-.3,-1]);optimal()});
 buttonExt(sc.controls,"重置",()=>{pts=base.map(p=>p.slice());if(soft)pts.push([1.05,1.05,-1],[-1.1,-1.15,1]);a=45;off=0;angle.set(a,false);bias.set(off,false);fitted=soft?fitSoft(pts,c):null;show=page!==52;draw()});
 function draw(){
  const map=plotFrameExt({left:65,top:20,width:470,height:238,xMin:-3,xMax:3,yMin:-3,yMax:3,xlabel:"x₁",ylabel:"x₂"}),unit=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
  let w=fitted?.w||unit.map(v=>v*scale),b=fitted?.b??(-off*scale),len=norm(...w)||1e-12,scores=pts.map(p=>p[2]*score(p,w,b)),min=Math.min(...scores),margin=min/len,support=scores.map((v,i)=>[v,i]).filter(([v])=>v<=min+.13*len).map(v=>v[1]),wrong=scores.filter(v=>v<=0).length,art=map.s;
  if(show){
   for(let y=-3;y<3;y+=.15)for(let x=-3;x<3;x+=.15)art+=rectExt(map.px(x),map.py(y+.15),map.width*.15/6,map.height*.15/6,score([x,y],w,b)>0?"#dcecf9":"#fae8cf",'opacity=".55"');
   art+=clippedLine(map,w,b,0,C.ink,'stroke-width="3"');
   if(soft||page>=56){const level=soft?1:Math.max(0,min);art+=clippedLine(map,w,b,level,C.blue,'stroke-dasharray="5 4"')+clippedLine(map,w,b,-level,C.orange,'stroke-dasharray="5 4"')}
   if(compare){const p=perceptronFit(pts);art+=clippedLine(map,p.w,p.b,0,C.red,'stroke-dasharray="6 4"')}
  }
  pts.forEach((p,j)=>{const x=map.px(p[0]),y=map.py(p[1]),color=p[2]===1?C.blue:C.orange;art+=(p[2]===1?circleExt(x,y,6,color):rectExt(x-5,y-5,10,10,color,'rx="1"'));if(show&&page>=56&&(soft?scores[j]<=1.08:support.includes(j)))art+=circleExt(x,y,12,"none",'stroke="'+C.green+'" stroke-width="2"');if(show&&scores[j]<=0)art+=circleExt(x,y,15,"none",'stroke="'+C.red+'" stroke-width="2" stroke-dasharray="3 2"')});
  if(show&&[58,59,60,62].includes(page)){const p=pts[selected%pts.length],z=score(p,w,b),q=[p[0]-z*w[0]/len**2,p[1]-z*w[1]/len**2];art+=motionLineExt(map.px(p[0]),map.py(p[1]),map.px(q[0]),map.py(q[1]),C.red)+txtExt(map.px(p[0])+12,map.py(p[1])-15,"d="+fmtExt(Math.abs(z)/len),'fill="'+C.red+'"')}
  art+=txtExt(310,13,compare?"黑：当前边界；红虚线：实际感知机训练结果":"蓝圆：+1；橙方：−1；绿环：近边界样本",'font-size="12"');
  sc.graphic.innerHTML=svgExt(art,"0 0 620 310","SVM 决策边界及间隔");
  sc.graphic.querySelector("svg").addEventListener("pointerdown",e=>{const p=svgPointExt(e.currentTarget,e);if(!p)return;const xx=(p.x-map.left)/map.width*6-3,yy=3-(p.y-map.top)/map.height*6;if(Math.abs(xx)>3||Math.abs(yy)>3)return;if([58,59,60,62].includes(page)){selected=pts.map((p,j)=>[Math.hypot(p[0]-xx,p[1]-yy),j]).sort((a,b)=>a[0]-b[0])[0][1];draw()}else{off=unit[0]*xx+unit[1]*yy;bias.set(off,false);fitted=null;show=true;draw()}});
  if(!show){feedbackExt(sc,"先观察两类样本，尝试把边界移动到空隙中。");return}
  const slack=scores.reduce((v,z)=>v+Math.max(0,1-z),0),loss=.5*len*len+c*slack;
  feedbackExt(sc,soft?"软间隔用确定性的次梯度法近似最小化真实 hinge 目标。C 变化会重新训练。红环为错分；绿环为函数间隔≤1附近的样本。":page===62?"KKT：λᵢ≥0、原始可行、驻点、λᵢ(yᵢ(wᵀxᵢ+b)−1)=0。图中展示紧约束，不把几何示意冒充求出的乘子。":page===59?"整体缩放 w 和 b 不改变几何边界或距离。":"最大间隔通过角度网格搜索近似求得；分类正确不代表间隔最大。点击图中位置平移边界。",soft?[["错分",wrong],["Σξ",fmtExt(slack)],["目标值",fmtExt(loss)]]:[["正确",pts.length-wrong+"/"+pts.length],["单侧最小间隔",fmtExt(margin)],["‖w‖",fmtExt(len)]]);
 }
 marginFormula(host,page);
 if([57,60,61,62,64,75].includes(page)&&!soft)optimal();else draw();
}
function kernelMap(host,page){
 const s=stageExt(host,"同一组样本的非线性映射");let phase=0,threshold=2,angle=0,b=0;
 const pts=[];for(let j=0;j<12;j++){const a=j*Math.PI/6;pts.push([.9*Math.cos(a),.9*Math.sin(a),-1],[2.1*Math.cos(a),2.1*Math.sin(a),1])}
 const steps=stepsExt(s.controls,["原空间","二次特征","新空间线性分类"],v=>{phase=v;draw()});rangeExt(s.controls,"二次阈值 r²",.5,5,.1,threshold,v=>{threshold=v;draw()});rangeExt(s.controls,"原空间线性方向",0,180,5,0,v=>{angle=v;draw()});if(page===68)rangeExt(s.controls,"线性偏置",-2,2,.1,0,v=>{b=v;draw()});
 function draw(){
 const map=plotFrameExt({xMin:-3,xMax:3,yMin:-3,yMax:3,xlabel:"x₁",ylabel:"x₂",height:238}),a=angle*Math.PI/180;let art=map.s,correct=0;
 if(phase===0){art+=clippedLine(map,[Math.cos(a),Math.sin(a)],b,0,C.ink,'stroke-width="3"');pts.forEach(p=>{const pred=dot(p,[Math.cos(a),Math.sin(a)])+b>=0?1:-1;correct+=pred===p[2];art+=circleExt(map.px(p[0]),map.py(p[1]),6,p[2]===1?C.blue:C.orange)})}
 else if(phase===1){const p=plotFrameExt({left:70,top:25,width:480,height:230,xMin:0,xMax:5,yMin:-.1,yMax:1.1,xlabel:"φ(x) = x₁² + x₂²",ylabel:"类别"});art=p.s;pts.forEach((v,j)=>{const z=v[0]**2+v[1]**2;art+=circleExt(p.px(z)+(j%3-1)*4,p.py(v[2]===1?.85:.15)+(j%5-2)*3,6,v[2]===1?C.blue:C.orange)});art+=lineExt(p.px(threshold),p.py(-.1),p.px(threshold),p.py(1.1),C.green,'stroke-width="3"');correct=pts.filter(v=>(v[0]**2+v[1]**2>=threshold?1:-1)===v[2]).length}
 else {for(let y=-3;y<3;y+=.15)for(let x=-3;x<3;x+=.15)art+=rectExt(map.px(x),map.py(y+.15),map.width*.15/6,map.height*.15/6,x*x+y*y>=threshold?"#dcecf9":"#fae8cf",'opacity=".6"');art+='<ellipse cx="'+map.px(0)+'" cy="'+map.py(0)+'" rx="'+map.width*Math.sqrt(threshold)/6+'" ry="'+map.height*Math.sqrt(threshold)/6+'" stroke="'+C.green+'" stroke-width="3" fill="none" class="ext-reveal"/>';pts.forEach(v=>{correct+=(v[0]**2+v[1]**2>=threshold?1:-1)===v[2];art+=circleExt(map.px(v[0]),map.py(v[1]),6,v[2]===1?C.blue:C.orange)})}
 s.graphic.innerHTML=svgExt(art,"0 0 620 310","环形数据与二次映射");feedbackExt(s,["直线不能完全分开内外环。","显示标量二次特征，内外环具有不同半径平方。","高维线性分界在原空间对应圆形边界；是机制示意而非训练出的特定 SVM。"][phase],[["正确分类",correct+"/"+pts.length],["r² 阈值",fmtExt(threshold)]]);
 }
 formula(host,"二次特征映射",'<mrow><mi>φ</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo>+</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup></mrow>');
 if(page===70)formula(host,"核函数与对偶",'<mrow><mi>K</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><msub><mi>x</mi><mi>j</mi></msub><mo>)</mo><mo>=</mo><mi>Φ</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>)</mo><mo>·</mo><mi>Φ</mi><mo>(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>)</mo></mrow>');
 draw();return ()=>steps.stop();
}
function kernelScene(host,page){
 const s=stageExt(host,"核函数改变相似性的空间形状");let kind="rbf",gamma=.7,degree=2,N=500,x=0;
 chooseExt(s.controls,"核",[["rbf","RBF"],["poly","多项式"],["sigmoid","Sigmoid"]],kind,v=>{kind=v;draw()});rangeExt(s.controls,"γ",.1,3,.1,gamma,v=>{gamma=v;draw()});rangeExt(s.controls,"多项式次数 d",1,4,1,degree,v=>{degree=v;draw()});rangeExt(s.controls,"查询位置",-2,2,.1,x,v=>{x=v;draw()});if(page===73)rangeExt(s.controls,"样本数量 N",100,5000,100,N,v=>{N=v;draw()});
 function draw(){const f=z=>kind==="rbf"?Math.exp(-gamma*(z-x)**2):kind==="poly"?(gamma*x*z+1)**degree:Math.tanh(gamma*x*z+1),vals=Array.from({length:81},(_,j)=>f(-2+j/20)),map=plotFrameExt({xMin:-2,xMax:2,yMin:Math.min(-.15,...vals),yMax:Math.max(1.1,...vals),xlabel:"另一个样本 z",ylabel:"K(x,z)",height:225});let art=map.s+curveExt(f,[-2,2],map,C.blue)+circleExt(map.px(x),map.py(f(x)),7,C.green);s.graphic.innerHTML=svgExt(art,"0 0 620 300","核相似性");feedbackExt(s,kind==="rbf"?"高斯核：γ 越大，局部相似范围越窄。":kind==="poly"?"多项式核显示隐式高次特征的内积。":"Sigmoid 核只在某些参数和数据条件下满足正定要求。",[["K(x,0)",fmtExt(f(0))],["核矩阵 Float64",fmtExt(8*N*N/1e6,1)+" MB"]])}formula(host,"常用核函数",'<mrow><msub><mi>K</mi><mtext>RBF</mtext></msub><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>γ</mi><msup><mrow><mo>‖</mo><mi>x</mi><mo>−</mo><mi>z</mi><mo>‖</mo></mrow><mn>2</mn></msup></mrow></msup></mrow>');draw();
}
export function renderSvm(host,plan){switch(plan.scene){case "svm":case "soft-svm":case "svm-compare":return geometry(host,plan.page);case "kernel-map":return kernelMap(host,plan.page);case "kernel":return kernelScene(host,plan.page);case "architecture":return kernelScene(host,73);default:throw Error("Unknown SVM scene "+plan.scene)}}
