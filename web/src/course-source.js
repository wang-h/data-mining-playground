// Original lecture source, transcribed page by page from Lecture3.3-其他分类器.pptx, slides 1–30.
// Source statements and original code form the knowledge baseline; interactive elements are composed into the same slide.
// Diagrams are web redraws, not the original embedded image files.
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const h=s=>'<h2>'+s+'</h2>';
const p=s=>'<p>'+s+'</p>';
const list=(a,ordered=false)=>'<'+(ordered?'ol':'ul')+'>'+a.map(s=>'<li>'+s+'</li>').join('')+'</'+(ordered?'ol':'ul')+'>';
const call=(s,kind="")=>'<div class="source-callout '+kind+'">'+s+'</div>';
const cols=(a,b,kind="")=>'<div class="source-columns '+kind+'"><div>'+a+'</div><div>'+b+'</div></div>';
const table=(head,rows)=>'<table class="source-table"><thead><tr>'+head.map(s=>'<th>'+s+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
const math=(s,label="")=>'<div class="source-equation">'+(label?'<span>'+label+'</span>':'')+'<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">'+s+'</math></div>';
const mi=x=>'<mi>'+x+'</mi>',mn=x=>'<mn>'+x+'</mn>',mo=x=>'<mo>'+x+'</mo>',r=(...a)=>'<mrow>'+a.join('')+'</mrow>',sub=(x,y)=>'<msub>'+x+y+'</msub>',sup=(x,y)=>'<msup>'+x+y+'</msup>',frac=(x,y)=>'<mfrac>'+x+y+'</mfrac>',sqrt=x=>'<msqrt>'+x+'</msqrt>',par=x=>r(mo("("),x,mo(")")),sum=(start="1")=>'<munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>'+start+'</mn></mrow><mi>d</mi></munderover>',hat=x=>'<mover accent="true">'+mi(x)+mo("ˆ")+'</mover>';
const X=mi("X"),Y=mi("Y"),w=mi("w"),t=mi("t"),one=mn(1),two=mn(2),zero=mn(0),eq=mo("="),minus=mo("−"),plus=mo("+"),xi=sub(X,mi("i")),wi=sub(w,mi("i"));
const distance=r(mi("d"),par(r(mi("x"),mo(","),mi("y"))),eq,sqrt(r(sum(),sup(par(r(sub(mi("x"),mi("i")),minus,sub(mi("y"),mi("i")))),two))));
const threshold=r(Y,eq,mi("sign"),par(r(sum(),wi,xi,minus,t)));
const augmented=r(Y,eq,mi("sign"),par(r(sum("0"),wi,xi)));
const fixed=r(Y,eq,mi("sign"),par(r(mn("0.3"),sub(X,one),plus,mn("0.3"),sub(X,two),plus,mn("0.3"),sub(X,mn(3)),minus,mn("0.4"))));
const sign=r(mi("sign"),par(mi("x")),eq,mo("{"),'<mtable columnalign="left left"><mtr><mtd><mn>1</mn></mtd><mtd><mrow><mi>x</mi><mo>≥</mo><mn>0</mn></mrow></mtd></mtr><mtr><mtd><mrow><mo>−</mo><mn>1</mn></mrow></mtd><mtd><mrow><mi>x</mi><mo>&lt;</mo><mn>0</mn></mrow></mtd></mtr></mtable>');
const kth=par(mi("k")),nextk=par(r(mi("k"),plus,one)),pred=sup(sub(hat("y"),mi("i")),kth),truth=sub(mi("y"),mi("i")),update=r(sup(w,nextk),eq,sup(w,kth),plus,mi("λ"),par(r(truth,minus,pred)),sub(mi("x"),mi("i")));
const svg=(s,v="0 0 480 280",label="示意图")=>'<svg class="source-figure" xmlns="http://www.w3.org/2000/svg" viewBox="'+v+'" role="img" aria-label="'+label+'">'+s+'</svg>';
const circle=(x,y,c,rad=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+rad+'" fill="'+c+'"/>';
const line=(x,y,u,v,c="#94a3b8",dash="")=>'<line x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" stroke="'+c+'" stroke-width="1.6" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const txt=(x,y,s,c="#334155",size=13,anchor="middle")=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+esc(s)+'</text>';
const fig=(s,label)=>'<figure class="source-figure-block">'+s+'<figcaption>'+label+'</figcaption></figure>';
const A="#1677bd",B="#e6a12a",G="#087f74",R="#c94747";
const truthTable=()=>table(["X₁","X₂","X₃","Y"],[[1,0,0,-1],[1,0,1,1],[1,1,0,1],[1,1,1,1],[0,0,1,-1],[0,1,0,-1],[0,1,1,1],[0,0,0,-1]]);
function scatter(k){
  const pts=[[57,79,0],[135,73,0],[197,68,0],[172,119,0],[106,145,0],[263,120,1],[232,161,1],[335,195,1],[403,150,1],[407,238,1]],q=[218,121];
  let s=line(28,252,460,252,"#526273")+line(28,252,28,15,"#526273");
  if(k){const ds=pts.map(p=>Math.hypot(p[0]-q[0],p[1]-q[1])).sort((a,b)=>a-b);s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(ds[k-1]+6)+'" fill="none" stroke="#475569" stroke-width="1.5"/>'+txt(q[0],q[1]-ds[k-1]-11,"K = "+k)}
  pts.forEach(p=>s+=circle(p[0],p[1],p[2]?B:A,7));
  s+=txt(q[0],q[1]+9,"★","#263746",25)+txt(370,28,"CLASS A",A,13)+txt(370,45,"CLASS B",B,13);
  return svg(s,"0 0 480 280","最近邻分类示意");
}
function neuron(weighted=true,values=["X₁","X₂","X₃"],showBias=true){
  let s='<rect x="166" y="25" width="211" height="218" rx="8" fill="#f8fafc" stroke="#94a3b8"/>'+txt(271,47,"Black box","#263746",17);
  [68,134,200].forEach((y,i)=>{s+=txt(22,y+5,values[i],"#334155",16)+line(47,y,176,y,A)+circle(185,y,"#dbeafe",10)+line(195,y,300,134,R);if(weighted)s+=txt(240,y+(i===2?-10:i===1?-9:16),typeof weighted==="string"?["w₁","w₂","w₃"][i]:"0.3","#334155",15)});
  s+=circle(314,134,"#263746",19)+txt(314,141,"Σ","white",20)+line(333,134,420,134,A)+txt(441,140,"Y","#263746",20);
  if(showBias)s+=line(314,223,314,153,A)+txt(314,235,typeof weighted==="string"?"t":"t = 0.4","#334155",15);
  return svg(s,"0 0 480 260","输入、加权链接、求和与输出");
}
function blackbox(){return svg('<rect x="180" y="35" width="180" height="200" rx="8" fill="#f8fafc" stroke="#94a3b8"/>'+txt(270,62,"Black box","#263746",18)+[83,137,191].map((y,i)=>txt(65,y+5,["X₁","X₂","X₃"][i],"#263746",16)+line(83,y,180,y,A)).join("")+line(360,137,432,137,A)+txt(453,142,"Y","#263746",18),"0 0 480 260","三输入一输出黑箱")}
function signPlot(){let s="";for(let i=0;i<=8;i++)s+=line(45+i*48,25,45+i*48,246,"#e1e7ef");for(let i=0;i<=4;i++)s+=line(45,26+i*55,430,26+i*55,"#e1e7ef");s+=line(45,136,435,136,"#64748b")+line(237,25,237,246,"#64748b")+line(45,221,237,221,A)+line(237,51,430,51,A)+line(237,221,237,51,A)+txt(34,55,"+1")+txt(34,225,"−1")+txt(237,260,"0")+txt(430,151,"x");return svg(s,"0 0 480 280","Sign Function")}
function noisePlot(){let s='<rect x="8" y="8" width="464" height="264" fill="#fff" stroke="#d6dee8"/><circle cx="240" cy="140" r="110" fill="none" stroke="'+R+'" stroke-width="1.5" stroke-dasharray="6 5"/><circle cx="240" cy="140" r="34" fill="none" stroke="'+R+'" stroke-width="1.5" stroke-dasharray="6 5"/>';
 const pts=[[55,35],[110,57],[172,29],[330,31],[420,68],[90,120],[136,102],[154,175],[90,231],[171,244],[230,250],[307,219],[373,230],[425,183],[332,110],[292,145],[229,198],[268,74]];
 pts.forEach((a,i)=>s+=txt(a[0],a[1],i%6===0?"+":"−",i%6===0?R:A,22));
 [[220,129],[245,149],[259,118],[233,163]].forEach(a=>s+=txt(a[0],a[1],"+",R,22));return svg(s,"0 0 480 280","K 过小或过大的邻域示意")}
function boundaryGrid(){const pts=[[19,68,0],[30,80,0],[40,62,0],[49,78,0],[60,61,0],[64,75,0],[72,67,0],[46,90,0],[90,30,0],[74,38,1],[82,25,1],[95,40,1],[110,17,1],[112,34,1],[105,47,1],[121,27,1],[96,15,1],[68,23,1]];
 return '<div class="source-four-plots">'+[1,3,5,9].map(k=>{let s="";for(let yy=0;yy<105;yy+=5)for(let xx=0;xx<140;xx+=5){const near=pts.map(p=>[(p[0]-xx)**2+(p[1]-yy)**2,p[2]]).sort((a,b)=>a[0]-b[0]).slice(0,k),c=near.reduce((v,p)=>v+p[1],0)>k/2;s+='<rect x="'+xx+'" y="'+yy+'" width="5.1" height="5.1" fill="'+(c?"#c3d7f7":"#f8d0c9")+'"/>'}pts.forEach(p=>s+=circle(p[0],p[1],p[2]?A:R,2.3));return '<div><b>k = '+k+'</b>'+svg(s,"0 0 140 105","K="+k+" 决策边界")+'</div>'}).join("")+'</div>'}
function voronoi(){const sites=[[65,43],[190,38],[340,60],[91,160],[247,143],[410,215],[170,235],[390,125],[290,230]];let s="";const colors=["#dcecf9","#f8e2c1","#d8efe7","#e8dff5","#e6efd2","#d8ebef","#efdfeb","#e4e6f8","#f8e8d7"];for(let yy=0;yy<280;yy+=6)for(let xx=0;xx<480;xx+=6){let n=0;sites.forEach((a,i)=>{if((a[0]-xx)**2+(a[1]-yy)**2<(sites[n][0]-xx)**2+(sites[n][1]-yy)**2)n=i});s+='<rect x="'+xx+'" y="'+yy+'" width="6.1" height="6.1" fill="'+colors[n]+'"/>'}sites.forEach(a=>s+=circle(a[0],a[1],A,5));return svg(s,"0 0 480 280","Voronoi 图")}
const diagramNote="原图思想的网页重绘，示意数据不等同于原图精确坐标。";
const overview=table(["章节模块","核心思想","决策边界 / 假设空间","主要防过拟合与工程要点"],[
["3.3.1 最近邻（KNN）","基于实例与距离度量（惰性学习）","局部 Voronoi 非参数边界","增大 k 平滑；特征归一化；高维用 ANN 索引"],
["3.3.2 神经网络（ANN / MLP）","线性感知机 → 多层非线性映射 + 反向传播","高度灵活的复合非线性边界","Dropout、权重衰减、早停、激活函数选择"],
["3.3.3 支持向量机（SVM）","最大几何间隔 + 对偶优化 + 核技巧","最大间隔超平面 / 核空间超平面","Margin 最大化 + 软间隔惩罚系数 C"],
["3.3.4 贝叶斯分类器","生成式概率框架（条件独立 / 图模型）","由后验概率决定的概率边界","拉普拉斯平滑防零概率；天然容忍缺失值"],
["3.3.5 集成方法","组合多个基分类器（Bagging / Boosting）","多模型投票或加权组合边界","Bagging 降方差，Boosting 降偏差"],
["3.3.6 类不平衡与评估","稀有类识别、混淆矩阵与 ROC / AUC","改变决策阈值与代价权重","不唯准确率：看 PR / ROC / 代价敏感 / 采样"]]);
const bits=a=>'<div class="source-bit-row">'+a.map(x=>'<span class="'+(x?"present":"")+'">'+x+'</span>').join("")+'</div>';
const pages={
1:{title:"数据挖掘与知识处理",body:'<div class="source-cover"><strong>Data Mining and Knowledge Processing</strong><p>2026 年秋季学期</p><p>上海大学 · 计算机工程与科学学院</p><p>王昊</p></div>'},
2:{title:"其他分类器",body:'<div class="source-section-cover"><span>Lecture 3.3</span><strong>其他分类器</strong></div>'},
3:{title:"本讲全景：六大模块与统一主线",body:p('承接 Lecture 3.1（决策树）与 Lecture 3.2（过拟合）：从“决策边界 + 泛化控制”视角统一理解分类器')+overview},
4:{title:"最近邻分类器",body:'<div class="source-section-cover"><span>Lecture 3.3.1</span><strong>最近邻分类器</strong></div>'},
5:{title:"最近邻分类器",body:h("工业应用：Amazon 推荐系统")+cols('<div class="source-visual-card"><strong style="font-size:35px">Amazon</strong><p>Recommender System</p><div class="source-phone">iPhone</div></div>',h("Industrial Application of KNN Algorithm")+p("原 PPT 使用 Amazon 商品页面截图，展示 iPhone 及相关商品推荐。")+p("观察商品页面与推荐区域之间的关系。")+call("原始商业截图保留在原PPT图片素材包；此处为页面内容索引，不冒充真实截图。"))},
6:{title:"最近邻分类器",body:h("基本原理")+call('“如果它像鸭子一样走路，像鸭子一样呱呱叫，看起来像只鸭子，那么它很可能是一只鸭子。”')+fig(svg('<rect x="17" y="35" width="265" height="220" rx="12" fill="#f3f8fc" stroke="#a9c5dc"/>'+txt(150,58,"训练集：已知实例")+["鸭子 A","鸭子 B","鸡","鸭子 C"].map((s,i)=>{const x=65+(i%2)*135,y=110+Math.floor(i/2)*97;return circle(x,y,i===2?B:A,20)+txt(x,y+5,i===2?"鸡":"鸭","white",16)+txt(x,y+35,s)+line(x+23,y,360,141,i===2?"#b3bfca":R,"4 3")}).join("")+circle(376,141,G,28)+txt(376,147,"?","white",22)+txt(376,184,"测试集")+txt(344,70,"计算邻近度")+txt(349,223,"选择 k 个最近对象"),"0 0 480 280","基于实例的学习"),"基于实例的学习：按邻近度选择 k 个最近对象。"+diagramNote)},
7:{title:"最近邻分类器",body:cols(h("最近邻分类器基于以下三点进行分类：")+list(["已分类对象","邻近度度量指标","k 值，用来选择与测试实例最接近的 k 个实例"],true)+h("最近邻分类器的算法流程：")+list(["计算测试对象与每个已分类对象之间的邻近度","找到与测试对象最接近的 k 个已分类实例","根据这 k 个已分类实例确定测试对象的类型"],true),'<div class="source-workflow"><div>训练集<br><small>带标签实例</small></div><i>↓</i><div>邻近度计算<br><small>选择距离函数</small></div><i>↓</i><div>选择 k 个最近邻<br><small>排序与检索</small></div><i>↓</i><div>确定类别<br><small>Classify Workflow</small></div></div>')},
8:{title:"最近邻分类器",body:fig(scatter(0),"原 PPT：两类训练样本和未知的黑色五角星。"+diagramNote)},
9:{title:"最近邻分类器",body:fig(scatter(3),"原 PPT：K = 3，选取三个最近邻。"+diagramNote)},
10:{title:"最近邻分类器",body:fig(scatter(6),"原 PPT：K = 6，扩大邻域。网页重绘的圆以测试点为圆心。")},
11:{title:"最近邻分类器",body:cols(h("邻近度度量")+list(["例：欧几里得距离："])+math(distance)+h("确定测试对象的类型：")+list(["根据 k 个最邻近已分类实例，进行多数表决","有时，也根据距离权衡每个最邻近对象的影响，权重为："])+math(r(w,eq,frac(one,sup(mi("d"),two)))),fig(svg([0,1,2,3,4,5].map(i=>line(40+i*58,22,40+i*58,252,"#e1e7ef")+line(40,22+i*46,330,22+i*46,"#e1e7ef")).join("")+line(98,68,330,206,B)+line(98,68,330,68,G)+line(330,68,330,206,G)+circle(98,68,A,7)+circle(330,206,B,7)+txt(98,54,"P₁ (1,1)")+txt(350,225,"P₂ (5,4)")+txt(218,112,"Euclidean = 5")+txt(239,55,"Manhattan = 7"),"0 0 400 270","欧氏距离与曼哈顿距离"),"原图中的网格示例：P₁=(1,1)，P₂=(5,4)。直线距离 5，曼哈顿距离 7。"+diagramNote))},
12:{title:"最近邻分类器",body:h("邻近度的选择")+p("例：对于文档分类，相比于相关性和欧几里得距离，余弦相似度可能是更好的选择。")+cols('<div class="source-vector-box">'+bits([1,1,1,1,1,1,1,1,1,1,1,0])+bits([0,1,1,1,1,1,1,1,1,1,1,1])+'</div>','<div class="source-vector-box">'+bits([0,0,0,0,0,0,0,0,0,0,0,1])+bits([1,0,0,0,0,0,0,0,0,0,0,0])+'</div>',"balanced")+call("上述两种情况，欧几里得距离都为 1.4142。")},
13:{title:"最近邻分类器",body:cols(h("确定 k 值：")+list(["如果 k 太小，则分类易受无关变量（噪声）影响；","如果 k 太大，则易包含多种类型的对象。"]),fig(noisePlot(),diagramNote))},
14:{title:"最近邻分类器",body:fig(boundaryGrid(),"原 PPT 对照 k = 1、3、5、9 四幅决策区域。此图使用统一模拟训练样本重绘。")},
15:{title:"最近邻分类器",body:h("常需要进行数据预处理")+p("否则分类结果将可能由尺度较大的属性所决定，例如考虑以下三个属性：")+list(["人的身高范围 1.5m 到 1.8m","人的体重范围 90 磅到 300 磅","人的年收入范围 10k 到 1M"],true)+h("对时间序列，常需要进行标准化处理：")+math(r(mi("z"),eq,frac(r(mi("x"),minus,mi("μ")),mi("σ"))))},
16:{title:"最近邻分类器",body:cols(h("决策边界")+list(["依赖于局部领域的训练实例的组成","最近邻分类器产生任意形状的决策边界，例如 k=1 (1-NN) 的决策边界为冯洛诺伊图（Voronoi Diagram），也是泰森多边形"])+call("一个泰森多边形内的任一点到构成该多边形的控制点的距离小于到其他多边形控制点的距离。"),fig(voronoi(),diagramNote))},
17:{title:"最近邻分类器",body:h("对缺失值的处理")+list(["邻近度的计算是基于所有属性的","在属性存在缺失值时，可利用两个实例所存在的属性子集计算邻近度。","然而，由于各实例缺失的属性可能不同，所以选择的属性子集也不同，从而使得邻近度的比较失去意义（不具有可比性），影响分类效果。"])+call("最近邻分类器难以处理缺失值","warning")},
18:{title:"最近邻分类器",body:h("对不相关及冗余属性的处理")+list(["不相关属性扭曲邻近度度量，影响分类效果；","若存在冗余属性，邻近度度量结果将偏向于由这些冗余属性所决定，影响分类效果；","处理不相关及冗余属性，需首先执行维归约或特征子集选择。"])},
19:{title:"最近邻分类器",body:h("提高最近邻分类器的分类效率")+p("避免对所有训练集实例计算邻近度，可以利用以下方法：")+list(["K-D 树（每一个节点都是多维 k-dim 的数据点）","快速近似相似度搜索（Fast approximate similarity search）","局部敏感哈希（Locality-Sensitive Hashing, LSH）"],true)+h("训练集压缩")+list(["生成一个实现相近分类效果的小训练集"])+call("<b>CS 工程视角（时间复杂度与高维退化）：</b>KNN 属于惰性学习（Lazy Learner），训练 O(1)、朴素预测 O(N·d)。高维空间中 K-D 树会退化为线性扫描，现代向量检索与大模型 RAG 广泛采用 HNSW、IVF-PQ（如 FAISS / Milvus）等近似最近邻（ANN）索引。")+p('<small>上述为原 PPT 的工程说明；O(1) 指不拟合模型参数的简化表述，不包含读入、存储、预处理或构建索引的成本。</small>')},
20:{title:"人工神经网络",body:'<div class="source-section-cover"><span>Lecture 3.3.2</span><strong>人工神经网络</strong></div>'},
21:{title:"人工神经网络",body:p("人工神经网络（Artificial neural network, ANN），能够从数据中学习高度复杂的非线性的决策边界。")+cols(truthTable(),fig(blackbox(),"Input X₁、X₂、X₃ → Black box → Output Y"),"balanced")+call("仅当有两个以上的输入为 1 时，输出为 1。")},
22:{title:"人工神经网络",body:cols(truthTable(),fig(neuron(),"原 PPT 的 0.3 权重与 0.4 阈值。"),"balanced")+math(fixed)+math(sign)},
23:{title:"人工神经网络",body:h("感知机")+list(["感知机模型仅包含一层神经网络，由输入、输出结点以及加权链接构成；","与每个属性对应的输入结点通过加权链接连接到输出结点；","通过比较输出结点与偏置因子 t 的大小，决定对象的类别。"])+cols(fig(neuron("weights"),"输入、加权链接、求和与阈值"),math(threshold)+math(augmented),"balanced")},
24:{title:"人工神经网络",body:h("公式分解：第一个公式")+cols(math(threshold)+list(["Xᵢ：输入特征向量 X 的第 i 个分量，维度为 d。","wᵢ：权重向量 w 的第 i 个分量，与特征对应。","加权和（点积）：表示输入数据在权重方向上的投影。","t：阈值（threshold），用于调整决策边界。","sign(·)：符号函数，输出 +1 或 −1（有时可能是 0，但在分类问题中通常忽略）。","若加权和减 t &gt; 0，则 Y=+1；若 &lt; 0，则 Y=−1。","Y：分类结果，表示输入 X 属于哪个类别（例如 +1 为正类，−1 为负类）。"]),fig(signPlot(),"Sign Function（按原图重绘）")+p("<small>第22页将 0 明确定义为正类；通用符号函数在 0 处可能返回 0。</small>"))},
25:{title:"人工神经网络",body:h("第二个公式")+math(augmented)+list(["这是第一个公式的简化形式。","注意到这里从 i=0 开始，而不是 i=1，并且没有显式的阈值 t。","这是通过将阈值 t 吸收到权重和特征中实现的："+list(["令 X₀=1（增加一个常数特征），w₀=−t。","这样，加权和减 t 可以改写为从 i=0 开始的求和，其中 w₀X₀=−t·1=−t。"]), "因此，两个公式本质上是等价的，第二个公式通过扩展特征空间（增加一个维度）消除了显式的阈值 t。"])+math(r(sum(),wi,xi,minus,t,eq,sum("0"),wi,xi))},
26:{title:"人工神经网络",body:cols(truthTable(),fig(neuron(),"与第22页相同的参数与结构"),"balanced")+math(fixed)+math(sign)+call("X₁=1, X₂=0, X₃=1 ⇒ y=sign(0.2)=1")},
27:{title:"人工神经网络",body:h("感知机模型定义：三种实现")+p("原 PPT 对照 Pytorch 定义、自定义感知机与 Linear 原版示例。选择实现可查看对应完整代码。")+'<div class="source-code-switch" data-source-code="27"></div>'+call("<b>工程提醒：</b>torch.sign() 梯度几乎处处为 0，不能直接 loss.backward()；本页仅对照前向推理，训练采用下页感知机规则（或换 BCE/CrossEntropy）。","warning")},
28:{title:"人工神经网络",body:h("感知机学习算法")+list(["初始化所有权重 (w₀, w₁, …, w_d)，随机赋值","Repeat："+list(["对每个训练实例，计算预测输出","根据真实标签 yᵢ 与预测输出 ŷᵢ⁽ᵏ⁾ 更新权重："],true)])+math(update)+list(["直到平均误差小于某个阈值，算法停止"])},
29:{title:"人工神经网络",body:h("感知机学习算法：代码与逐步对应")+cols('<div class="source-code-switch" data-source-code="29"></div>',h("与第28页算法的对应关系")+list(["初始化所有权重 (w₀, w₁, …, w_d)，随机赋值。","Repeat：对每个训练实例，计算预测输出。","根据真实标签 yᵢ 与预测输出 ŷᵢ⁽ᵏ⁾ 更新权重。","直到平均误差小于某个阈值，算法停止。"],true)+math(update)+call("注意这里原版是用了 torch.randn；原自定义模型代码使用 torch.zeros。代码训练停止条件为 misclassified == 0。"),"code-heavy")},
30:{title:"人工神经网络",body:h("感知机迭代加权更新：")+math(update)+list(["λ 为学习率（控制单步更新幅度）","误差 e = yᵢ − ŷᵢ⁽ᵏ⁾："+list(["e=0：预测正确，权重不更新","e&gt;0（真值 +1、预测 −1）：沿 +xᵢ 方向更新，使内积 w·xᵢ 增大","e&lt;0（真值 −1、预测 +1）：沿 −xᵢ 方向更新，使内积 w·xᵢ 减小"])])+call("<b>注意符号细节：</b>单个权重分量 wⱼ 是变大还是变小取决于特征 xᵢⱼ 的正负号；无论 xᵢⱼ 正负，更新后新内积 w⁽ᵏ⁺¹⁾·xᵢ = w⁽ᵏ⁾·xᵢ + λe‖xᵢ‖² 必然朝消除误差的方向移动。")}
};
export const sourceCodeVariants={
27:[
{id:"torch-perceptron",file:"perceptron_torch.py",label:"感知机 · PyTorch 定义",runtime:"local",code:"# 2. 定义感知机模型\nclass Perceptron(nn.Module):\n    def __init__(self, input_dim):\n        super(Perceptron, self).__init__()\n        self.linear = nn.Linear(input_dim, 1)  # 单层线性层，输出为 1\n\n    def forward(self, x):\n        return torch.sign(self.linear(x))  # 使用 sign 函数进行分类",challenge:"原 PPT 第27页 PyTorch 模型代码；需在本地环境添加 import torch / from torch import nn。"},
{id:"custom-perceptron",file:"perceptron_custom.py",label:"感知机 · 自定义",runtime:"local",code:"# 2. 定义感知机模型\nclass Perceptron(nn.Module):\n    def __init__(self, input_dim):\n        super(Perceptron, self).__init__()\n        self.weights = nn.Parameter(torch.zeros(input_dim))  # 初始化权重为 0\n        self.bias = nn.Parameter(torch.zeros(1))  # 初始化偏置为 0\n\n    def forward(self, x):\n        # 计算线性组合：w^T x + b\n        linear = torch.matmul(x, self.weights) + self.bias\n        return torch.sign(linear).view(-1, 1)  # 应用 sign 函数，输出 {-1, 1}",challenge:"原 PPT 第27页自定义实现。注意与 Linear 的参数命名及初始化区别。"},
{id:"original-linear",file:"linear_original_excerpt.py",label:"线性层 · PPT 所示原版",runtime:"local",code:"class Linear(nn.Module):\n    def __init__(self, in_features, out_features, bias=True):\n        super(Linear, self).__init__()\n        self.in_features = in_features\n        self.out_features = out_features\n        self.weight = nn.Parameter(torch.randn(out_features, in_features))\n        if bias:\n            self.bias = nn.Parameter(torch.randn(out_features))\n        else:\n            self.register_parameter('bias', None)\n\n    def forward(self, input):\n        if self.bias is not None:\n            return torch.nn.functional.linear(input, self.weight, self.bias)\n        else:\n            return torch.nn.functional.linear(input, self.weight)",challenge:"按原课件截图转录的 Linear 示例，不代表当前版本 PyTorch 的实际源码。"}],
29:[
{id:"train-original",file:"train_perceptron.py",label:"训练函数 · 原 PPT",runtime:"local",code:"# 3. 训练函数（实现图像中的感知机算法）\ndef train_perceptron(model, X, y, learning_rate=0.01, max_epochs=100):\n    losses = []\n    for epoch in range(max_epochs):\n        total_loss = 0\n        misclassified = 0\n        for i in range(X.shape[0]):\n            x_i = X[i]  # 单个样本\n            y_i = y[i]  # 真实标签\n            y_hat = model(x_i)  # 预测标签\n\n            # 如果预测错误，更新权重\n            if y_i != y_hat:\n                misclassified += 1\n                # 权重更新：w = w + λ(y_i - ŷ_i)x_i\n                with torch.no_grad():\n                    update = learning_rate * (y_i - y_hat) * x_i\n                    model.weights += update\n                    model.bias += learning_rate * (y_i - y_hat)\n\n        # 计算误分类率作为损失\n        loss = misclassified / X.shape[0]\n        losses.append(loss)\n        if epoch % 10 == 0:\n            print(f'Epoch [{epoch}/{max_epochs}], Misclassification Rate: {loss:.4f}')\n        # 如果没有误分类，提前停止\n        if misclassified == 0:\n            print(f'Converged at epoch {epoch+1}')\n            break\n    return losses",challenge:"从原 PPT 第29页代码截图转录；此为依赖自定义感知机和 Torch Tensor 数据的教学代码。"}]
};
sourceCodeVariants[29].push({...sourceCodeVariants[27][1],id:"init-original",label:"自定义模型 · 零初始化"},{...sourceCodeVariants[27][2],id:"randn-original",label:"Linear · 随机初始化"});
export function sourceTitle(page){return pages[page]?.title||""}
export function sourcePageHTML(page){return pages[page]?.body||""}
function sourceHighlight(code){
  const keywordSet=new Set("False None True and as assert break class continue def elif else for from if import in is not or pass return try with while".split(" "));
  const builtinSet=new Set("range print sum len abs zip enumerate super".split(" "));
  const token=/(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\b\d[\d_]*(?:\.\d*)?\b)|([A-Za-z_]\w*)|([^\w\s])/g;
  return code.split("\n").map((line,i)=>{
    let result="",last=0,nameNext=false;
    for(const m of line.matchAll(token)){
      result+=esc(line.slice(last,m.index));const t=m[0];
      let kind=m[1]?"comment":m[2]?"string":m[3]?"number":m[4]?(keywordSet.has(t)?"keyword":nameNext?"function":builtinSet.has(t)?"builtin":"identifier"):"operator";
      if(m[4])nameNext=t==="def"||t==="class";
      result+='<span class="syn-'+kind+'">'+esc(t)+'</span>';last=m.index+t.length;
    }
    return '<div class="code-line"><span class="code-num">'+(i+1)+'</span><code>'+result+esc(line.slice(last))+'</code></div>';
  }).join("");
}

// One lesson artboard: select the relevant teaching components and place them next
// to their corresponding original definitions, equations, tables and code.
// Existing DOM nodes are moved, not cloned: events, values and charts stay live.
function composeCoursePage(node,lab,page){
  node.classList.add("integrated-lesson");
  if(!lab)return;
  const original=Array.from(node.children);
  const formula=lab.querySelector(".formula-panel");
  const link=lab.querySelector(".code-lesson-link");
  const labChildren=Array.from(lab.children).filter(el=>el!==formula&&el!==link);
  const originalColumns=node.querySelector(":scope > .source-columns");
  const left=originalColumns?.children[0],right=originalColumns?.children[1];
  const children=el=>Array.from(el?.children||[]);
  const element=(tag,cls,content)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e};
  const add=(target,items)=>items.flat(Infinity).filter(Boolean).forEach(n=>target.append(n));
  const text=(value,cls="inline-note")=>element("p",cls,value);
  const heading=value=>element("h3","inline-lab-heading",value);
  const inline=(items,caption="",narrow=false)=>{
    const box=element("section","inline-lab"+(narrow?" narrow":""));
    if(caption)box.append(heading(caption));
    add(box,items);return box;
  };
  const split=(a,b,cls="")=>{
    const row=element("div","integrated-columns "+cls);
    const l=element("div","integrated-column"),r=element("div","integrated-column");
    add(l,a);add(r,b);row.append(l,r);return row;
  };
  const live=(title="",narrow=false,items=labChildren)=>inline(items,title,narrow);
  const keep=items=>node.replaceChildren(...items.flat(Infinity).filter(Boolean));
  const code=lab.querySelector(".code-preview");
  const sourceMarker=node.querySelector(".source-code-switch");
  const sourceWarning=node.querySelector(".source-callout.warning");
  const foot=label=>text(label,"inline-note");
  switch(page){
    case 1: case 2: case 4: case 20:{
      const cover=original[0];
      keep([cover,live("",false)]);break;
    }
    case 3:
      // The source overview contains all four columns. Do not repeat a shorter table.
      keep(original);break;
    case 5:{
      // The real screenshot is not embedded; the historical context accompanies
      // the functional co-purchase simulation rather than a fabricated screenshot.
      keep([original[0],split([children(right).filter(x=>!x.matches(".source-callout")),foot("原课件为 Amazon 商品推荐页面截图；下方计算使用教学模拟数据。")],[live("商品共购实验",true),link],"source-narrow")]);break;
    }
    case 6:{
      keep([original[0],original[1],foot("基于实例的学习：用已分类实例表示训练集，计算测试对象的邻近度，选取 k 个最近对象。"),live("改变属性，观察相似性如何变化")]);break;
    }
    case 7:{
      // The algorithm is the original three prerequisites and three steps.
      // The code is a supplement directly mapped to those steps, not a second page.
      keep([split([children(left),formula],[heading("算法实现 · Python"),code,foot("计算距离 → 排序取前 k 项 → 多数投票")],"source-code-split")]);break;
    }
    case 8: case 9: case 10:{
      const caption=page===8?"待分类五角星与两类已知样本":page===9?"K = 3：观察最近三个邻居":"K = 6：扩大邻域，观察投票变化";
      keep([foot(caption+"。图中数据为原课件思想的可交互重绘。"),live("",false),formula,link]);break;
    }
    case 11:{
      keep([split([children(left),foot("原图：P₁=(1,1)，P₂=(5,4)，欧氏距离 5，曼哈顿距离 7。")],[live("不同距离函数下的最近邻",true),link])]);break;
    }
    case 12:{
      const vectors=children(originalColumns);
      // The two original sparse-document vectors are preserved in place.
      const leftLab=lab.querySelector(".lab-visual"),rightLab=lab.querySelector(".lab-controls");
      keep([original[0],original[1],split([vectors,original.find(x=>x.matches(".source-callout")),foot("第一组 cos = 10/11；第二组 cos = 0。")],[formula,inline(children(rightLab),"改变向量长度",true),link],"balanced")]);break;
    }
    case 13:{
      keep([split([children(left),formula,foot("调小 k，观察局部异常样本的影响；调大 k，观察不同类邻居被纳入。")],[live("K 的选择与局部性",true),link])]);break;
    }
    case 14:{
      const kInput=lab.querySelector("#k");
      const selector=element("div","boundary-presets");
      selector.append(text("原图对照的四个邻居数","preset-label"));
      const buttons=[1,3,5,9].map(k=>{
        const b=element("button","preset-k","K = "+k);b.type="button";
        b.addEventListener("click",()=>{kInput.value=String(k);kInput.dispatchEvent(new Event("input",{bubbles:true}))});
        selector.append(b);return b;
      });
      const sync=()=>buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(Number(kInput.value)===[1,3,5,9][i])));
      kInput?.addEventListener("input",sync);sync();
      keep([selector,live("点击画布添加样本；选择 K 即时重算原图对应的决策边界"),foot("比较 k=1、3、5、9 的边界；数据为教学模拟。")]);break;
    }
    case 15:{
      if(formula)formula.querySelector(".formula-cell")?.remove();
      keep([split([original,formula],[live("米 / 厘米：同一对象，不同尺度",true),link])]);break;
    }
    case 16:{
      keep([split([children(left),formula],[live("移动到任意位置，点击增加一个控制点",true)])]);break;
    }
    case 17:{
      keep([split([original,formula],[live("共同评分项与邻近度的可比性",true)])]);break;
    }
    case 18:{
      keep([original[0],split([original.slice(1),formula],[live("复制特征与高维距离",true),link])]);break;
    }
    case 19:{
      keep([split([original,formula],[live("向量规模与索引结构",true),link],"source-heavy")]);break;
    }
    case 21:{
      keep([original[0],split([children(left),original.find(x=>x.matches(".source-callout"))],[live("改变输入，观察黑箱输出",true)],"balanced")]);break;
    }
    case 22: case 26:{
      const equations=original.filter(x=>x.matches(".source-equation"));
      keep([split([children(left),equations,original.find(x=>x.matches(".source-callout"))],[live(page===22?"将黑箱拆开：权重、阈值和输出":"改变输入，执行前向推理",true),link],"truth-and-model")]);break;
    }
    case 23:{
      keep([split([original[0],original[1],children(right)],[live("调整权重、阈值与输入",true),link],"balanced")]);break;
    }
    case 24:{
      keep([original[0],split([children(left)],[live("硬阈值的跳变",true),foot("实验以分数 60 为阈值：令 z = score − 60，再用硬阈值函数分类。零点约定为正类；通用 sign(0) 可为 0。"),link],"source-heavy")]);break;
    }
    case 25:{
      const eqs=original.filter(x=>x.matches(".source-equation"));
      const example=lab.querySelector("table");
      keep([split([original.filter(x=>!x.matches(".source-equation")),eqs],[inline([example],"数值验证：两种点积表达完全等价",true),link],"source-heavy")]);break;
    }
    case 27:{
      // Show all three original variants in the same lesson; the bottom editor
      // also offers the simplified runnable/locally executable example.
      keep([original[0],original[1],split([sourceMarker],[formula,sourceWarning,foot("原课件各实现可在 Code 面板切换；PyTorch 需要本地环境。")],"source-code-split")]);break;
    }
    case 28:{
      keep([split([original],[live("预测 → 比较 → 更新 → 再预测",true)],"source-heavy")]);break;
    }
    case 29:{
      const sourceNotes=children(right);
      // The data table, controls, loss curve and original function are visible
      // together; compact notes above the two columns preserve the learning rule.
      const trainCode=sourceMarker;
      keep([original[0],split([trainCode,sourceNotes],[live("用同一学习规则逐样本训练",true),link],"training-split")]);break;
    }
    case 30:{
      if(formula)formula.querySelector(".formula-cell")?.remove();
      keep([split([original,formula],[live("误分类时实际更新参数",true),link],"source-heavy")]);break;
    }
    default:
      keep([original,live("",false),formula,link]);
  }
  lab.remove();
}

export function mountCourseSource(root,page){
  if(!root||!pages[page])return;
  root.querySelector(".course-source")?.remove();
  const lab=root.querySelector(":scope > .lab-body");
  const node=document.createElement("div");node.className="lab-body course-source";node.dataset.sourcePage=String(page);
  node.innerHTML=pages[page].body;
  const marker=node.querySelector(".source-code-switch");
  if(marker){
    const variants=sourceCodeVariants[page]||[];
    const buttons=document.createElement("div");buttons.className="source-code-options";
    const preview=document.createElement("div");preview.className="source-code-container code-preview";
    const code=document.createElement("div");code.className="source-code-raw code-preview-body";code.setAttribute("role","region");code.setAttribute("aria-label","原课件代码");code.tabIndex=0;
    const actions=document.createElement("div");actions.className="source-code-actions";
    const edit=document.createElement("button");edit.type="button";edit.textContent="在 Code 面板中编辑 ↗";
    let selected=0;function show(i){selected=i;code.innerHTML=sourceHighlight(variants[i].code);code.scrollTop=0;code.dataset.originalCode=variants[i].id;code.setAttribute("aria-label",variants[i].label);buttons.querySelectorAll("button").forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)))}
    variants.forEach((v,i)=>{const b=document.createElement("button");b.type="button";b.textContent=v.label;b.addEventListener("click",()=>show(i));buttons.append(b)});
    edit.addEventListener("click",()=>document.querySelector(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:variants[selected].id}})));
    actions.append(edit);preview.append(code);marker.append(buttons,preview,actions);show(0);
  }
  composeCoursePage(node,lab,page);root.append(node);
}
