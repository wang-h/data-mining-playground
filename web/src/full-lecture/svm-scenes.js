import {E,stageExt,rangeExt,chooseExt,buttonExt,checkboxExt,stepsExt,svgExt,txtExt,lineExt,circleExt,rectExt,motionLineExt,plotFrameExt,curveExt,tableExt,feedbackExt,fmtExt,formulaExt,mathExt as M,paletteExt as C,svgPointExt,note,visualTable,sectionIntro} from "./chapter-studio-core.js";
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
 else if(page===62){
  formula(host,"拉格朗日原始问题",'<mrow><mi>L</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>−</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>λ</mi><mi>i</mi></msub><mo>[</mo><msub><mi>y</mi><mi>i</mi></msub><mo>(</mo><msup><mi>w</mi><mi>T</mi></msup><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>b</mi><mo>)</mo><mo>−</mo><mn>1</mn><mo>]</mo></mrow>');
  formula(host,"驻点条件",'<mrow><mi>w</mi><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>λ</mi><mi>i</mi></msub><msub><mi>y</mi><mi>i</mi></msub><msub><mi>x</mi><mi>i</mi></msub><mo>，</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>λ</mi><mi>i</mi></msub><msub><mi>y</mi><mi>i</mi></msub><mo>=</mo><mn>0</mn></mrow>');
  formula(host,"可行性与互补松弛",'<mrow><msub><mi>λ</mi><mi>i</mi></msub><mo>≥</mo><mn>0</mn><mo>，</mo><msub><mi>m</mi><mi>i</mi></msub><mo>≥</mo><mn>1</mn><mo>，</mo><msub><mi>λ</mi><mi>i</mi></msub><mo>(</mo><msub><mi>m</mi><mi>i</mi></msub><mo>−</mo><mn>1</mn><mo>)</mo><mo>=</mo><mn>0</mn></mrow>');
 }
 else if(page>=65&&page<=67)formula(host,"软间隔优化",'<mrow><munder><mi>min</mi><mrow><mi>w</mi><mo>,</mo><mi>b</mi></mrow></munder><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>+</mo><mi>C</mi><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>ξ</mi><mi>i</mi></msub></mrow>');
 else if([57,61,63,64,75].includes(page))formula(host,"硬间隔优化",'<mrow><mi>min</mi><mfrac><mn>1</mn><mn>2</mn></mfrac><msup>'+norm+'<mn>2</mn></msup><mo>,</mo><msub><mi>y</mi><mi>i</mi></msub><mo>(</mo><msup><mi>w</mi><mi>T</mi></msup><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>b</mi><mo>)</mo><mo>≥</mo><mn>1</mn></mrow>');
 else formula(host,"线性分类",'<mrow><mi>f</mi><mo>(</mo>'+x+'<mo>)</mo>'+eq+'<mi>sign</mi><mo>(</mo>'+wx+'<mo>)</mo></mrow>');
}
function geometry(host,page){
 const soft=page>=65&&page<=67,compare=page===75,sc=stageExt(host,({52:"尝试分开两类样本",53:"B1：一条可行直线",54:"B2：另一条可行直线",55:"多条可行超平面",56:"B1 与 B2：比较间隔",57:"最大间隔与支持向量",58:"点到超平面的几何距离",59:"标准化函数间隔",60:"两条支持面的总间隔",61:"检查优化约束",62:"紧约束与 KKT",64:"增加远处样本，检验边界",65:"异常点与不可分",66:"松弛变量",67:"C 的取舍",75:"同数据的感知机与最大间隔"})[page]||"分类边界");let pts=base.map(p=>p.slice()),a=page===54?65:45,off=page===54?.48:page===53?-.2:0,c=.3,scale=1,show=page!==52,selected=5,fitted=null;
 if(soft){pts.push([1.05,1.05,-1],[-1.1,-1.15,1]);fitted=fitSoft(pts,c)}
 const optimal=()=>{if(soft){fitted=fitSoft(pts,c);show=true;draw();return}const v=fitHard(pts);a=v.angle;off=v.offset;angle.set(a,false);bias.set(off,false);show=true;draw()};
 const angle=rangeExt(sc.controls,"法向量方向",0,360,1,a,v=>{a=v;fitted=null;show=true;draw()});
 const bias=rangeExt(sc.controls,"平移边界",-2.5,2.5,.05,off,v=>{off=v;fitted=null;show=true;draw()});
 if([58,59,60,61,62].includes(page))rangeExt(sc.controls,"函数尺度",.25,4,.25,scale,v=>{scale=v;draw()});
 if(soft)rangeExt(sc.controls,"惩罚系数 C",.05,3,.05,c,v=>{c=v;fitted=fitSoft(pts,c);draw()});
 buttonExt(sc.controls,soft?"重新优化软间隔":"寻找最大间隔",optimal);
 if([53,54,55,56,63,75].includes(page)){buttonExt(sc.controls,"边界 B1",()=>{a=45;off=-.2;angle.set(a,false);bias.set(off,false);fitted=null;show=true;draw()});buttonExt(sc.controls,"边界 B2",()=>{a=65;off=.48;angle.set(a,false);bias.set(off,false);fitted=null;show=true;draw()})}
 if(page===64)buttonExt(sc.controls,"添加远处样本",()=>{pts.push([-2.85,-2.8,-1]);optimal()});
 if(soft)buttonExt(sc.controls,"添加错侧点",()=>{pts.push([1.8,-.3,-1]);optimal()});
 buttonExt(sc.controls,"重置",()=>{pts=base.map(p=>p.slice());if(soft)pts.push([1.05,1.05,-1],[-1.1,-1.15,1]);a=45;off=0;angle.set(a,false);bias.set(off,false);fitted=soft?fitSoft(pts,c):null;show=page!==52;draw()});
 function draw(){
  const map=plotFrameExt({left:65,top:20,width:470,height:238,xMin:-3,xMax:3,yMin:-3,yMax:3,xlabel:"x₁",ylabel:"x₂"}),unit=[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
  let w=fitted?.w||unit.map(v=>v*scale),b=fitted?.b??(-off*scale);
  const rawMin=Math.min(...pts.map(p=>p[2]*score(p,w,b)));
  if(!soft&&page>=59&&page<=62&&rawMin>1e-9){const factor=scale/rawMin;w=w.map(v=>v*factor);b*=factor}
  const len=norm(...w)||1e-12,scores=pts.map(p=>p[2]*score(p,w,b)),min=Math.min(...scores),margin=min/len,support=scores.map((v,i)=>[v,i]).filter(([v])=>v<=min+.03*len).map(v=>v[1]),wrong=scores.filter(v=>v<=0).length;let art=map.s;
  if(show){
   for(let y=-3;y<3;y+=.15)for(let x=-3;x<3;x+=.15)art+=rectExt(map.px(x),map.py(y+.15),map.width*.15/6,map.height*.15/6,score([x,y],w,b)>0?"#dcecf9":"#fae8cf",'opacity=".55"');
   art+=clippedLine(map,w,b,0,C.ink,'stroke-width="3"');
   if(page===55){for(const theta of [20,30,40,50,60,70,80]){const u=[Math.cos(theta*Math.PI/180),Math.sin(theta*Math.PI/180)],lo=Math.min(...pts.filter(p=>p[2]>0).map(p=>dot(p,u))),hi=Math.max(...pts.filter(p=>p[2]<0).map(p=>dot(p,u)));if(lo>hi)art+=clippedLine(map,u,-(lo+hi)/2,0,"#809fb2",'stroke-dasharray="4 3" opacity=".8"')}}
   if(soft||page>=56){const level=soft?1:Math.max(0,min);art+=clippedLine(map,w,b,level,C.blue,'stroke-dasharray="5 4"')+clippedLine(map,w,b,-level,C.orange,'stroke-dasharray="5 4"')}
   if(compare){const p=perceptronFit(pts);art+=clippedLine(map,p.w,p.b,0,C.red,'stroke-dasharray="6 4"')}
  }
  pts.forEach((p,j)=>{const x=map.px(p[0]),y=map.py(p[1]),color=p[2]===1?C.blue:C.orange;art+=(p[2]===1?circleExt(x,y,6,color):rectExt(x-5,y-5,10,10,color,'rx="1"'));if(show&&page>=56&&(soft?scores[j]<=1.08:support.includes(j)))art+=circleExt(x,y,12,"none",'stroke="'+C.green+'" stroke-width="2"');if(show&&scores[j]<=0)art+=circleExt(x,y,15,"none",'stroke="'+C.red+'" stroke-width="2" stroke-dasharray="3 2"')});
  if(show&&[58,59,60,61,62,66].includes(page)){const p=pts[selected%pts.length],z=score(p,w,b),q=[p[0]-z*w[0]/len**2,p[1]-z*w[1]/len**2];art+=motionLineExt(map.px(p[0]),map.py(p[1]),map.px(q[0]),map.py(q[1]),C.red)+txtExt(map.px(p[0])+12,map.py(p[1])-15,"d="+fmtExt(Math.abs(z)/len),'fill="'+C.red+'"')}
  art+=txtExt(310,13,compare?"黑：当前边界；红虚线：实际感知机训练结果":"蓝圆：+1；橙方：−1；绿环：近边界样本",'font-size="12"');
  sc.graphic.innerHTML=svgExt(art,"0 0 620 310","SVM 决策边界及间隔");
  sc.graphic.querySelector("svg").addEventListener("pointerdown",e=>{const p=svgPointExt(e.currentTarget,e);if(!p)return;const xx=(p.x-map.left)/map.width*6-3,yy=3-(p.y-map.top)/map.height*6;if(Math.abs(xx)>3||Math.abs(yy)>3)return;if([58,59,60,61,62,66].includes(page)){selected=pts.map((p,j)=>[Math.hypot(p[0]-xx,p[1]-yy),j]).sort((a,b)=>a[0]-b[0])[0][1];draw()}else{off=unit[0]*xx+unit[1]*yy;bias.set(off,false);fitted=null;show=true;draw()}});
  if(!show){feedbackExt(sc,"先观察两类样本，尝试把边界移动到空隙中。");return}
  const slack=scores.reduce((v,z)=>v+Math.max(0,1-z),0),loss=.5*len*len+c*slack;
  if([58,59].includes(page)){const p=pts[selected%pts.length],z=score(p,w,b);visualTable(sc.graphic,"选中样本的距离分解",tableExt(["x","wᵀx+b","‖w‖","|score|/‖w‖"],[[p.slice(0,2).join(", "),fmtExt(z),fmtExt(len),fmtExt(Math.abs(z)/len)]]));}
  if(page===60)visualTable(sc.graphic,"函数间隔与几何距离",tableExt(["支持面","函数值","到中心线距离"],[["B₁",fmtExt(min),fmtExt(margin)],["B₂",fmtExt(-min),fmtExt(margin)],["总宽度","—",fmtExt(2*margin)]]));
  if([61,62,66].includes(page)){const subset=[selected%pts.length,...support,...scores.map((v,j)=>v<1?j:-1).filter(j=>j>=0)].filter((v,j,a)=>a.indexOf(v)===j).slice(0,5);visualTable(sc.graphic,page===66?"逐点松弛量":"约束检查（部分样本）",tableExt(["样本","y","wᵀx+b","y·score","ξ"],subset.map(j=>[j+1,pts[j][2],fmtExt(score(pts[j],w,b)),fmtExt(scores[j]),fmtExt(Math.max(0,1-scores[j]))]),{active:0}));}
  feedbackExt(sc,soft?"软间隔用确定性的次梯度法近似最小化真实 hinge 目标。C 变化会重新训练。红环为错分；绿环为函数间隔≤1附近的样本。":page===62?"mᵢ = yᵢ(wᵀxᵢ+b) 是函数间隔。若 mᵢ > 1，互补松弛迫使 λᵢ = 0。图中可检查哪些约束取等号，λᵢ 需另解对偶问题。":page===59?"仅当最小函数间隔为1时，d=1/‖w‖；当前整体尺度 "+fmtExt(scale)+"，几何距离保持不变。":page===60?"标准化后两支持面间距为2/‖w‖；当前显示实际函数间隔对应的几何宽度。":page===61?"全部约束 yᵢfᵢ≥1 满足后，才能比较½‖w‖²。":page===64?"远处新增点若不改变有效约束，最优线保持不变。":"最大间隔通过角度网格搜索近似求得；分类正确不代表间隔最大。点击图中位置平移边界。",soft?[["错分",wrong],["Σξ",fmtExt(slack)],["目标值",fmtExt(loss)]]:[["正确",pts.length-wrong+"/"+pts.length],["单侧最小间隔",fmtExt(margin)],["‖w‖",fmtExt(len)]]);
 }
 marginFormula(host,page);
 if([57,59,60,61,62,64,75].includes(page)&&!soft)optimal();else draw();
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
 const s=stageExt(host,"核函数改变相似性的空间形状");let kind="rbf",gamma=.7,degree=2,N=500,x=1;
 chooseExt(s.controls,"核",[["rbf","RBF"],["poly","多项式"],["sigmoid","Sigmoid"]],kind,v=>{kind=v;draw()});rangeExt(s.controls,"γ",.1,3,.1,gamma,v=>{gamma=v;draw()});rangeExt(s.controls,"多项式次数 d",1,4,1,degree,v=>{degree=v;draw()});rangeExt(s.controls,"查询位置",-2,2,.1,x,v=>{x=v;draw()});if(page===73)rangeExt(s.controls,"样本数量 N",100,5000,100,N,v=>{N=v;draw()});
 function draw(){const f=z=>kind==="rbf"?Math.exp(-gamma*(z-x)**2):kind==="poly"?(gamma*x*z+1)**degree:Math.tanh(gamma*x*z+1),vals=Array.from({length:81},(_,j)=>f(-2+j/20)),map=plotFrameExt({xMin:-2,xMax:2,yMin:Math.min(-.15,...vals),yMax:Math.max(1.1,...vals),xlabel:"另一个样本 z",ylabel:"K(x,z)",height:225});let art=map.s+curveExt(f,[-2,2],map,C.blue)+circleExt(map.px(x),map.py(f(x)),7,C.green);s.graphic.innerHTML=svgExt(art,"0 0 620 300","核相似性");feedbackExt(s,kind==="rbf"?"高斯核：γ 越大，局部相似范围越窄。":kind==="poly"?"多项式核显示隐式高次特征的内积。":"Sigmoid 核只在某些参数和数据条件下满足正定要求。",[["K(x,0)",fmtExt(f(0))],["核矩阵 Float64",fmtExt(8*N*N/1e6,1)+" MB"]])}formula(host,"常用核函数",'<mrow><msub><mi>K</mi><mtext>RBF</mtext></msub><mo>=</mo><msup><mi>e</mi><mrow><mo>−</mo><mi>γ</mi><msup><mrow><mo>‖</mo><mi>x</mi><mo>−</mo><mi>z</mi><mo>‖</mo></mrow><mn>2</mn></msup></mrow></msup></mrow>');draw();
}

function boundaryCompare(host,page){
 const s=stageExt(host,page===56?"B1 与 B2 放在同一组数据上比较":"感知机与 SVM：同一数据的不同训练目标","wide");let reversed=false;
 buttonExt(s.controls,page===56?"交换两条边界":"反转训练样本顺序",()=>{reversed=!reversed;draw()});
 function draw(){const best=fitHard(base),a=best.angle*Math.PI/180,b1={w:[Math.SQRT1_2,Math.SQRT1_2],b:.2},b2={w:[Math.cos(65*Math.PI/180),Math.sin(65*Math.PI/180)],b:-.48},models=page===56?(reversed?[b2,b1]:[b1,b2]):[perceptronFit(reversed?base.slice().reverse():base),{w:[Math.cos(a),Math.sin(a)],b:-best.offset}],labels=page===56?(reversed?["B2","B1"]:["B1","B2"]):["感知机","SVM"];let art="",rows=[];
 models.forEach(({w,b},j)=>{const m=plotFrameExt({left:45+j*300,top:28,width:230,height:180,xMin:-3,xMax:3,yMin:-3,yMax:3,xlabel:"x₁",ylabel:"x₂",grid:3}),v=base.map(p=>p[2]*score(p,w,b)),d=Math.min(...v)/(Math.hypot(...w)||1);art+=m.s+txtExt(160+j*300,15,labels[j],'font-weight="700"')+clippedLine(m,w,b,0,C.ink,'stroke-width="3"');if(d>0)art+=clippedLine(m,w,b,d*Math.hypot(...w),C.green,'stroke-dasharray="4 3"')+clippedLine(m,w,b,-d*Math.hypot(...w),C.green,'stroke-dasharray="4 3"');base.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),5,p[2]>0?C.blue:C.orange));rows.push([labels[j],v.filter(x=>x>0).length+"/"+base.length,fmtExt(d)])});
 s.graphic.innerHTML=svgExt(art,"0 0 620 255","两条边界的几何对照");s.graphic.append(tableExt(["模型","正确分类","最小有符号距离"],rows));
 if(page===75)visualTable(s.graphic,"工程选型",tableExt(["维度","感知机","SVM"],[["目标","任意可行超平面","最大几何间隔"],["训练","在线误分类更新","凸目标、KKT"],["非线性","MLP 扩展","软间隔与核"],["开销","每轮 O(Nd)","核 SVM 较高"],["场景","神经网络基础","中小、高维稀疏数据"]]));
 feedbackExt(s,page===56?"正确率相同也可能有不同间隔。两种边界必须用同一组样本比较。":"感知机的可行解依赖训练顺序；SVM优化间隔。在可分时最优 w 唯一，但数值求解仍有误差。",rows.map(x=>[x[0]+" 最小距离",x[2]]));}draw();
}
function optimizerCompare(host){
 const s=stageExt(host,"凸性与在线优化不是同一个维度","wide");let kind="convex",start=2,steps=0,rate=.1;
 chooseExt(s.controls,"目标",[["convex","凸目标"],["nonconvex","非凸目标"]],kind,v=>{kind=v;steps=0;draw()});rangeExt(s.controls,"初始点",-2.5,2.5,.1,start,v=>{start=v;steps=0;draw()});rangeExt(s.controls,"学习率",.02,.2,.02,rate,v=>{rate=v;steps=0;draw()});buttonExt(s.controls,"迭代10步",()=>{steps=Math.min(100,steps+10);draw()});
 function draw(){const fun=x=>kind==="convex"?(x-.35)**2:.12*x**4-.8*x*x+.25*x+1.6,df=x=>kind==="convex"?2*(x-.35):.48*x**3-1.6*x+.25,m=plotFrameExt({xMin:-3,xMax:3,yMin:0,yMax:kind==="convex"?12:6,xlabel:"参数",ylabel:"损失",height:155}),pts=[start];for(let i=0;i<steps;i++)pts.push(pts.at(-1)-rate*df(pts.at(-1)));let art=m.s+curveExt(fun,[-3,3],m,C.blue);pts.slice(1).forEach((x,j)=>art+=lineExt(m.px(pts[j]),m.py(fun(pts[j])),m.px(x),m.py(fun(x)),C.orange));const x=pts.at(-1);art+=circleExt(m.px(x),m.py(fun(x)),7,C.green);s.graphic.innerHTML=svgExt(art,"0 0 620 230","优化轨迹");s.graphic.append(tableExt(["维度","凸优化","在线梯度"],[["目标","凸目标的全局最优","增量更新"],["最优性","局部即全局","取决于目标及条件"],["数据","可批量也可在线","逐样本或小批量"],["开销","依算法而定","每轮常为 O(Nd)"],["应用","SVM、线性回归","感知机、深度网络"]]));feedbackExt(s,"保留原课件优化方式的比较；注意在线梯度也可以优化凸目标，鲁棒性和复杂度不能仅由算法名称决定。",[["迭代",steps],["目标值",fmtExt(fun(x))]])}draw();
}
function kernelIdentity(host){
 const s=stageExt(host,"显式六维特征与核内积的等价","wide");let x=[.5,1],z=[1.5,-.5];
 for(let j=0;j<2;j++){rangeExt(s.controls,"x"+(j+1),-2,2,.1,x[j],v=>{x[j]=v;draw()});rangeExt(s.controls,"z"+(j+1),-2,2,.1,z[j],v=>{z[j]=v;draw()})}
 const phi=([a,b])=>[a*a,b*b,Math.SQRT2*a*b,Math.SQRT2*a,Math.SQRT2*b,1];
 formula(host,"SVM 对偶",'<mrow><munder><mi>max</mi><mi>α</mi></munder><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>α</mi><mi>i</mi></msub><mo>−</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><munder><mo>∑</mo><mrow><mi>i</mi><mi>j</mi></mrow></munder><msub><mi>α</mi><mi>i</mi></msub><msub><mi>α</mi><mi>j</mi></msub><msub><mi>y</mi><mi>i</mi></msub><msub><mi>y</mi><mi>j</mi></msub><mi>K</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>,</mo><msub><mi>x</mi><mi>j</mi></msub><mo>)</mo></mrow>');
 function draw(){const a=phi(x),b=phi(z),p=a.map((v,j)=>v*b[j]),sum=p.reduce((a,b)=>a+b,0),k=(dot(x,z)+1)**2;
 s.graphic.replaceChildren(tableExt(["Φ 分量","Φ(x)","Φ(z)","乘积"],["x₁²","x₂²","√2 x₁x₂","√2 x₁","√2 x₂","1"].map((t,j)=>[t,fmtExt(a[j]),fmtExt(b[j]),fmtExt(p[j])])));note(s.graphic,"显式内积 = "+fmtExt(sum,6)+"  =  (xᵀz+1)² = "+fmtExt(k,6));feedbackExt(s,"对偶只依赖 Φ(xᵢ)·Φ(xⱼ)，无需显式展开。约束 αᵢ≥0、Σαᵢyᵢ=0；软间隔还需 αᵢ≤C。",[["核内积",fmtExt(k,5)],["数值差",Math.abs(sum-k).toExponential(2)]]);}draw();
}
function polyFit(host){
 const s=stageExt(host,"在二次映射空间拟合软间隔边界");let c=5,query=[.5,.5],pts=[];for(let j=0;j<12;j++){const a=j*Math.PI/6;pts.push([.5+.13*Math.cos(a),.5+.13*Math.sin(a),-1],[.5+.39*Math.cos(a+.12),.5+.32*Math.sin(a+.12),1])}
 const phi=([x,y])=>[x*x,y*y,Math.SQRT2*x*y,Math.SQRT2*x,Math.SQRT2*y,1],ip=(a,b)=>a.reduce((v,x,j)=>v+x*b[j],0);
 function fit(){let w=Array(6).fill(0),b=0;const data=pts.map(p=>[phi(p),p[2]]);for(let k=0;k<2800;k++){let g=w.slice(),gb=0;data.forEach(([x,y])=>{if(y*(ip(w,x)+b)<1){g=g.map((v,j)=>v-c*y*x[j]);gb-=c*y}});const rate=.12/((1+c*data.length)*Math.sqrt(1+k/50));w=w.map((v,j)=>v-rate*g[j]);b-=rate*gb}return {w,b}}
 rangeExt(s.controls,"惩罚 C",.1,10,.1,c,v=>{c=v;draw()});rangeExt(s.controls,"测试 x₁",0,1,.02,query[0],v=>{query[0]=v;draw()});rangeExt(s.controls,"测试 x₂",0,1,.02,query[1],v=>{query[1]=v;draw()});
 function draw(){const {w,b}=fit(),pred=p=>ip(w,phi(p))+b,m=plotFrameExt({xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"x₁",ylabel:"x₂",height:225});let art=m.s;for(let x=0;x<.999;x+=.025)for(let y=0;y<.999;y+=.025)art+=rectExt(m.px(x),m.py(y+.025),m.width*.025,m.height*.025,pred([x+.0125,y+.0125])>=0?"#dcecf9":"#fae8cf");pts.forEach(p=>art+=circleExt(m.px(p[0]),m.py(p[1]),6,p[2]>0?C.blue:C.orange,'stroke="white" stroke-width="1.5"'));art+=circleExt(m.px(query[0]),m.py(query[1]),9,C.green);s.graphic.innerHTML=svgExt(art,"0 0 620 300","二次分类边界");feedbackExt(s,"原课件二阶多项式核机制。以模拟环形样本、等价六维特征和确定性次梯度近似训练，非原图精确数据。",[["训练正确",pts.filter(p=>p[2]*pred(p)>0).length+"/"+pts.length],["测试 score",fmtExt(pred(query))],["预测",pred(query)>=0?"+1":"−1"]])}formula(host,"多项式核",'<mrow><mi>K</mi><mo>=</mo><msup><mrow><mo>(</mo><msup><mi>x</mi><mi>T</mi></msup><mi>z</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></msup></mrow>');draw();
}
function kernelValidity(host){
 const s=stageExt(host,"Gram 矩阵：不是每个相似度都能作为核");let kind="rbf",gamma=.7,N=1000;
 chooseExt(s.controls,"核",[["rbf","RBF"],["poly","多项式"],["invalid","反内积（反例）"]],kind,v=>{kind=v;draw()});rangeExt(s.controls,"γ",.1,3,.1,gamma,v=>{gamma=v;draw()});rangeExt(s.controls,"N",100,10000,100,N,v=>{N=v;draw()});
 function draw(){const a=[-1,0,1],K=(x,y)=>kind==="rbf"?Math.exp(-gamma*(x-y)**2):kind==="poly"?(x*y+1)**2:-x*y,G=a.map(x=>a.map(y=>K(x,y))),q=[1,0,-1],quad=q.reduce((v,x,i)=>v+x*q.reduce((s,y,j)=>s+y*G[i][j],0),0);
 s.graphic.replaceChildren(tableExt(["K","−1","0","+1"],G.map((r,j)=>["x="+a[j],...r.map(v=>fmtExt(v))])));note(s.graphic,"q=(1,0,−1)：qᵀKq = "+fmtExt(quad,5));feedbackExt(s,"核技巧避免显式高维映射，但核矩阵仍有计算和存储成本。核须满足相应的正半定条件；一个负二次型足以否证，单个正二次型不足以证明。",[["qᵀKq",fmtExt(quad,4)],["Float64 核矩阵",fmtExt(8*N*N/1e6,1)+" MB"]])}
 formula(host,"正半定",'<mrow><msup><mi>q</mi><mi>T</mi></msup><mi>K</mi><mi>q</mi><mo>≥</mo><mn>0</mn></mrow>');draw();
}
function svmProperties(host){
 const s=stageExt(host,"SVM 的六项工程特性","wide");let chosen=0,k=4;const cards=[["凸优化","目标为凸问题，可有效求全局最优；训练仍有成本。"],["无关与冗余","正则可能增强鲁棒性，但不能保证去除冗余。"],["最大间隔","间隔与 C 控制复杂度，仍需验证泛化。"],["核与损失","选择核函数、C、γ与合适损失。"],["缺失属性","标准 SVM 通常需要填补缺失值。"],["多分类","OvR 或 OvO 组合二分类器。"]];
 chooseExt(s.controls,"特性",cards.map(([t],j)=>[j,t]),chosen,v=>{chosen=v;draw()});rangeExt(s.controls,"类别数",2,10,1,k,v=>{k=v;draw()});
 function draw(){const grid=E("div","chapter-property-grid");cards.forEach(([t,d],j)=>{const b=E("div","chapter-property"+(j===chosen?" active":""));b.append(E("b","",String(j+1)+" · "+t),E("p","",d));grid.append(b)});s.graphic.replaceChildren(grid);feedbackExt(s,cards[chosen][1],[["OvR 模型数",k],["OvO 模型数",k*(k-1)/2]])}draw();
}

const sourceSupport=[[.3858,.4687,1,65.5261],[.4871,.611,-1,65.5261],[.9218,.4103,-1,0],[.7382,.8936,-1,0],[.1763,.0579,1,0],[.4057,.3529,1,0],[.9355,.8132,-1,0],[.2146,.0099,1,0]];
function originalSupport(host){
 const s=stageExt(host,"原课件的8组坐标：只有两个 λ 非零","wide");let filtered=false,selected=0;
 checkboxExt(s.controls,"只看支持向量",false,v=>{filtered=v;draw()});rangeExt(s.controls,"选中原表样本",1,8,1,1,v=>{selected=v-1;draw()});
 formula(host,"由对偶变量恢复法向量",'<mrow><mi>w</mi><mo>=</mo><munder><mo>∑</mo><mi>i</mi></munder><msub><mi>λ</mi><mi>i</mi></msub><msub><mi>y</mi><mi>i</mi></msub><msub><mi>x</mi><mi>i</mi></msub></mrow>');
 function draw(){const m=plotFrameExt({left:52,top:20,width:300,height:200,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"x₁",ylabel:"x₂",grid:5}),w=[-6.6431,-9.3232],b=7.9327,sol=sourceSupport.filter(v=>!filtered||v[3]>0),sum=[0,1].map(j=>sol.reduce((a,v)=>a+v[j]*v[2]*v[3],0));let art=m.s+lineExt(m.px(0),m.py(b/-w[1]),m.px(1),m.py(-(w[0]+b)/w[1]),C.ink,'stroke-width="2.6"');
 sol.forEach(v=>{const x=m.px(v[0]),y=m.py(v[1]),on=sourceSupport.indexOf(v)===selected,c=v[2]===1?C.blue:C.orange;art+=v[2]===1?circleExt(x,y,6,c):rectExt(x-5,y-5,10,10,c);if(v[3]||on)art+=circleExt(x,y,10,"none",'stroke="'+(on?C.green:C.red)+'" stroke-width="2"')});art+=txtExt(480,50,"原图分隔线",'font-weight="700"')+txtExt(480,76,"−6.6431x₁",'font-size="14"')+txtExt(480,98,"−9.3232x₂",'font-size="14"')+txtExt(480,120,"+7.9327 = 0",'font-size="14"')+txtExt(480,165,"两个 λ = 65.5261",'fill="'+C.red+'" font-weight="700"');s.graphic.innerHTML=svgExt(art,"0 0 620 258","原始支持向量与分隔线");const t=tableExt(["x₁","x₂","y","λ","λ·y·x₁","λ·y·x₂"],sourceSupport.map(v=>[v[0],v[1],v[2],v[3],fmtExt(v[3]*v[2]*v[0],4),fmtExt(v[3]*v[2]*v[1],4)]),{active:selected});Array.from(t.tBodies[0].rows).forEach((r,j)=>{if(sourceSupport[j][3])r.cells[3].classList.add("chapter-selected-col")});s.graphic.append(t);feedbackExt(s,"原图分隔线及 λ 按原值保留。用表中四位小数坐标重算 w 存在舍入差异；删除 λ=0 的样本不改变和。非零乘子决定这组解。",[["Σλyx₁",fmtExt(sum[0],4)],["Σλyx₂",fmtExt(sum[1],4)],["支持向量",2]])}draw();
}
function radialSource(host,page){
 const mapped=page===69,s=stageExt(host,mapped?"原图的二次映射：圆形边界变成直线":"原空间的圆形分类规则","wide");let radius=.2,angle=45,offset=0,selected=0;
 const pts=[];for(let j=0;j<12;j++){const a=j*Math.PI/6;pts.push([.5+.13*Math.cos(a),.5+.13*Math.sin(a),-1],[.5+.36*Math.cos(a+.1),.5+.36*Math.sin(a+.1),1])}
 const mapPhi=([x,y])=>[x*x-x,y*y-y];
 rangeExt(s.controls,"圆形半径 r",.08,.35,.01,radius,v=>{radius=v;draw()});if(!mapped){rangeExt(s.controls,"尝试直线方向",0,180,5,angle,v=>{angle=v;draw()});rangeExt(s.controls,"直线偏移",-0.5,.5,.05,offset,v=>{offset=v;draw()})}else rangeExt(s.controls,"跟踪原空间样本",1,pts.length,1,1,v=>{selected=v-1;draw()});
 formula(host,"原空间规则",'<mrow><msqrt><mrow><msup><mrow><mo>(</mo><msub><mi>x</mi><mn>1</mn></msub><mo>−</mo><mn>0.5</mn><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><mn>0.5</mn><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt><mo>&gt;</mo><mi>r</mi></mrow>');
 if(mapped)formula(host,"映射后的线性条件",'<mrow><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo>−</mo><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mo>−</mo><mn>0.5</mn></mrow>');
 function draw(){const a=plotFrameExt({left:45,top:25,width:mapped?230:500,height:205,xMin:0,xMax:1,yMin:0,yMax:1,xlabel:"x₁",ylabel:"x₂",grid:4}),b=plotFrameExt({left:350,top:25,width:225,height:205,xMin:-.28,xMax:0,yMin:-.28,yMax:0,xlabel:"x₁²−x₁",ylabel:"x₂²−x₂",grid:4}),t=radius*radius-.5;let art=a.s+'<ellipse cx="'+a.px(.5)+'" cy="'+a.py(.5)+'" rx="'+radius*a.width+'" ry="'+radius*a.height+'" stroke="'+C.green+'" fill="none" stroke-width="2.5"/>';
 const theta=angle*Math.PI/180,w=[Math.cos(theta),Math.sin(theta)],score=p=>w[0]*(p[0]-.5)+w[1]*(p[1]-.5)-offset;const endpoints=[];for(const x of [0,1]){const y=.5+(offset-w[0]*(x-.5))/(w[1]||1e-12);if(y>=0&&y<=1)endpoints.push([x,y])}for(const y of [0,1]){const x=.5+(offset-w[1]*(y-.5))/(w[0]||1e-12);if(x>=0&&x<=1)endpoints.push([x,y])}
 if(!mapped&&endpoints.length>=2)art+=lineExt(a.px(endpoints[0][0]),a.py(endpoints[0][1]),a.px(endpoints[1][0]),a.py(endpoints[1][1]),C.ink,'stroke-width="2"');
 if(mapped){art+=b.s+motionLineExt(285,125,335,125,C.gray);const vals=[];for(const x of [-.28,0])if(t-x>=-.28&&t-x<=0)vals.push([x,t-x]);for(const y of [-.28,0])if(t-y>=-.28&&t-y<=0)vals.push([t-y,y]);if(vals.length>=2)art+=lineExt(b.px(vals[0][0]),b.py(vals[0][1]),b.px(vals[1][0]),b.py(vals[1][1]),C.green,'stroke-width="2.5"')}
 pts.forEach((p,j)=>{const c=p[2]===1?C.blue:C.orange,r=mapped&&j===selected?9:5;art+=circleExt(a.px(p[0]),a.py(p[1]),r,c,'stroke="white" stroke-width="1.3"');if(mapped){const q=mapPhi(p);art+=circleExt(b.px(q[0]),b.py(q[1]),r,c,'stroke="white" stroke-width="1.3"')}});
 s.graphic.innerHTML=svgExt(art,"0 0 620 280","圆形区域及原课件的二次坐标变换");
 if(mapped){const p=pts[selected],q=mapPhi(p);s.graphic.append(tableExt(["原始 x₁","原始 x₂","x₁²−x₁","x₂²−x₂","和"],[[fmtExt(p[0]),fmtExt(p[1]),fmtExt(q[0]),fmtExt(q[1]),fmtExt(q[0]+q[1])]]))}
 const ok=pts.filter(p=>(mapped?(mapPhi(p).reduce((a,b)=>a+b)>t):(Math.hypot(p[0]-.5,p[1]-.5)>radius))===(p[2]>0)).length;feedbackExt(s,mapped?"原课件半径0.2对应 r²−0.5=−0.46。使用同一组模拟样本，在二次特征坐标中验证圆形边界的线性化；并非原图精确散点坐标。":"原课件以 (0.5,0.5) 为中心、0.2为半径，圆外判+1。试调黑色直线与绿色圆，比较分类结果。散点为教学模拟。",[["二次阈值",fmtExt(t,4)],["圆形 / 映射正确",ok+"/"+pts.length],...(!mapped?[["直线正确",pts.filter(p=>(score(p)>=0)===(p[2]>0)).length+"/"+pts.length]]:[])])}draw();
}

export function renderSvm(host,plan){const p=plan.page;if(p===51)return sectionIntro(host,{title:"支持向量机",subtitle:"从可行边界走向最大间隔",topics:[[52,"线性分隔","找到可行超平面"],[57,"最大间隔","最近的样本决定边界"],[65,"软间隔","噪声与惩罚"],[68,"核技巧","非线性特征空间"]]});if([56,75].includes(p))return boundaryCompare(host,p);if(p===63)return optimizerCompare(host);if(p===70)return kernelIdentity(host);if(p===72)return polyFit(host);if(p===73)return kernelValidity(host);if(p===74)return svmProperties(host);if(p===64)return originalSupport(host);if([68,69].includes(p))return radialSource(host,p);if(p===71)return kernelScene(host,p);return geometry(host,p)}
