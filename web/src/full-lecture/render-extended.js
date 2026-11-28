import {E,buttonExt,formulaExt,codeLinkExt} from "./core.js";
import {extendedPlan} from "./page-plan.js";
import {sampleFor} from "./code-examples.js";
const plans=new Map(extendedPlan.map(p=>[p.page,p]));
// Image-only / equation-heavy source pages need more than plain text extraction.
const additional={
31:"原课件使用8个三输入样本的真值表。λ=0.1，权重由0开始，比较第一个 Epoch 每一步与连续6个 Epoch 后的参数。使用 w₀=b，X₀=1。",
32:"感知机的预测是输入属性的线性组合，因此决策边界为线性超平面；对不可线性分开的数据，误分类停止条件可能无法满足。",
33:"异或真值表：00→−1，10→+1，01→+1，11→−1。正负类交叉分布，不存在线性分割。",
34:"多层网络由输入层、一个或多个隐藏层、输出层构成。每个神经元执行加权和、偏置与激活；多层网络的输出由前一层表示决定。",
39:"感知机的输出误差可直接更新权重，但隐藏层没有目标标签。多层网络利用输出误差的梯度估计隐藏层各权重对整体损失的影响。",
40:"总损失 E(w,b)=Σₖ Loss(yₖ,ŷₖ)。原课件以平方损失 (yₖ−ŷₖ)² 为例。对每个权重与偏置沿负梯度迭代；这里的单变量地形是机制演示。",
41:"对权重 wᶫᵢⱼ，∂E/∂wᶫᵢⱼ = Σₖ ∂Loss(yₖ,ŷₖ)/∂wᶫᵢⱼ；激活 hᶫᵢ=f(zᶫᵢ)，zᶫᵢ=Σⱼwᶫᵢⱼhᶫ⁻¹ⱼ+bᶫᵢ。按参数索引求偏导。",
42:"原课件链式法则：∂Loss/∂wᶫᵢⱼ = (∂Loss/∂hᶫᵢ)(∂hᶫᵢ/∂zᶫᵢ)(∂zᶫᵢ/∂wᶫᵢⱼ)。三个因子分别是上游误差、激活导数、前一层输入。",
43:"hᶫᵢ 表示第 l 层第 i 个神经元的输出，zᶫᵢ 为激活前的加权输入；wᶫᵢⱼ 连接前层节点 j 到当前节点 i；bᶫᵢ 为偏置，f 是激活函数。",
44:"σ(z)=1/(1+e⁻ᶻ)，σ′(z)=σ(z)(1−σ(z))。∂zᶫᵢ/∂wᶫᵢⱼ=hᶫ⁻¹ⱼ，因此 ∂Loss/∂wᶫᵢⱼ=(∂Loss/∂hᶫᵢ)·hᶫᵢ(1−hᶫᵢ)·hᶫ⁻¹ⱼ。",
45:"推导步骤：写出总损失；明确每个神经元的仿射输入和输出；使用链式法则拆解权重导数；代入 sigmoid 的导数。多个下游路径的梯度需累加；本页用一个路径做可核算示范。",
52:"原图提出如何找到线性超平面。蓝圆、橙方为重绘的教学样本。",
53:"B1 是可行分割线之一；与 B2 的比较要在同一数据集上进行。",
54:"B2 是另一条可行线。仅训练正确率不能决定哪条更好。",
55:"存在多条可行超平面；从可行解集合选择几何间隔最大的解。",
56:"B1、B2 的优劣由两类样本到边界的最小距离决定。支持向量控制间隔。",
57:"标准化 wᵀx+b=±1 的两个支持超平面。硬间隔 SVM 在可分情况下最大化二者间距离；感知机只需要找到一个可行解。",
58:"分类函数 f(x)=sign(wᵀx+b)。点到平面的距离 d=|wᵀx+b|/‖w‖。",
59:"原图利用法向量归一化推导 d。边界整体乘常数不改变几何位置；标准化函数间隔后，d=1/‖w‖。",
60:"两个支持超平面 wᵀx+b=1 与 wᵀx+b=−1，间隔为 2d=2/‖w‖。",
61:"最大化2/‖w‖等价于最小化½‖w‖²；正类需 wᵀx+b≥1，负类需 wᵀx+b≤−1，合并为 yᵢ(wᵀxᵢ+b)≥1。",
62:"KKT 条件：λᵢ≥0；yᵢ(wᵀxᵢ+b)−1≥0；w=Σλᵢyᵢxᵢ；Σλᵢyᵢ=0；λᵢ[yᵢ(wᵀxᵢ+b)−1]=0。求 min(w,b) max(λ≥0) 的鞍点。",
65:"非线性可分或含噪声数据使硬间隔问题不可行；必须允许约束违例。",
66:"引入 ξᵢ≥0，约束 yᵢ(wᵀxᵢ+b)≥1−ξᵢ。目标 ½‖w‖²+CΣξᵢ，固定 w,b 后最优 ξᵢ=max(0,1−yᵢfᵢ)。",
67:"较小 C 更容忍违例；较大 C 更重视训练错误。并非所有数据上 C 增大都使测试表现变好。",
68:"原空间中的非线性可分例子：内外环。二次特征能改变样本的几何关系。",
69:"高维特征空间中的超平面映射回原始空间可成为非线性边界；径向二次特征只是一个具体例子。",
70:"SVM 对偶：最大化 Σαᵢ−½ΣᵢⱼαᵢαⱼyᵢyⱼK(xᵢ,xⱼ)，受 αᵢ≥0（软间隔还需 αᵢ≤C）、Σαᵢyᵢ=0 约束。核函数直接计算映射内积。",
71:"多项式核 (γxᵀz+r)^d；RBF exp(−γ‖x−z‖²)；S形核 tanh(γxᵀz+r)。S形核需要额外正定性条件。",
72:"原课件展示二阶多项式核得到的非线性决策边界。当前用内外环的二次特征阈值演示机制，不声称复现原训练边界。",
77:"P(X|Y)=P(X,Y)/P(Y)；贝叶斯定理 P(Y|X)=P(X|Y)P(Y)/P(X)。",
79:"MAP 分类选择使 P(Y|X) 最大的类别。对固定 X，分母 P(X) 对所有类别相同。",
81:"比较 P(X|No)P(No) 与 P(X|Yes)P(Yes)。属性的联合似然估计是关键难题。",
83:"给定类别 Y 后假设属性条件独立，P(X₁,…,X_d|Y)=ΠP(Xᵢ|Y)。链式法则本身并不要求独立；等式依赖朴素假设。",
86:"连续变量可以离散化为箱；另一种方法是估计类条件概率密度（如正态分布）。离散化将连续属性转成有序类别。",
87:"No 类收入均值110、样本方差2975；Yes 类均值90、样本方差25。代入正态概率密度函数。",
94:"原课件问违反条件独立假设时的分类表现。用 XOR 展示两类具有相同属性边缘分布，但联合分布不同的反例。",
96:"贝叶斯信念网络（BBN）由有向无环图及节点条件概率表构成；联合概率可按局部条件分解。",
97:"朴素贝叶斯的图结构中 Y 为根节点，各 Xᵢ 为子节点；给定 Y 时条件独立。",
99:"无父节点存 P(X)，一个父节点存 P(X|Y)，多个父节点存 P(X|Y₁,…,Y_k)。二值 k 个父节点对应2^k个条件组合。",
100:"原图为模拟危险因素与症状的概率网络。使用第101页给定的局部 CPT 进行演示，并非真实临床数据。",
104:"25个独立、同分布基分类器各自错误率 ε=0.35；多数失败即至少13个模型同时错误。",
110:"Bagging：有放回抽样生成 T 个自助训练集；分别训练 T 个基模型；分类时多数投票。",
111:"并行式集成：各自助样本和对应模型训练互相独立；最终聚合各模型输出。",
120:"εᵢ=ΣⱼDᵢ(j)·𝟙[Cᵢ(xⱼ)≠yⱼ]。标准二分类 AdaBoost αᵢ=½ln[(1−εᵢ)/εᵢ]。",
121:"Dᵢ₊₁(j)=Dᵢ(j)exp[−αᵢyⱼCᵢ(xⱼ)]/Zᵢ。课件提到错误率超过50%重置并重抽；实践也可重训、停止或反转合适的弱分类器。最终为加权分类。",
122:"AdaBoost：初始化均匀样本权重；训练弱分类器，计算加权错误率和重要性；归一化更新样本权重；按加权票输出。",
129:"原第129页的第一/第二类错误命名与第136页不同。按第136页 H₀ 为负类的明确统计约定，第一类错误为 FP，第二类为 FN。",
132:"Precision=TP/(TP+FP)，Recall=TP/(TP+FN)，F1=2PR/(P+R)；高召回可能伴随低精度，二者不必然反向变化。",
137:"真正率 TPR=TP/(TP+FN)，假正率 FPR=FP/(FP+TN)。ROC 描述阈值变化的工作点。",
138:"A(0,0)：全部判负；B(1,1)：全部判正；C(0,1)：完美。左上角理想，右下角最差。",
143:"计算 ROC 需要 TPR 与 FPR；原页出现 TPR/FNR 字样时，以 ROC 横轴 FPR 的定义为准。",
145:"根据分数排序，逐阈值计数；同分样本应在同一阈值同时进入预测正类。加上全负与全正两个端点。",
146:"重绘原表的 TP/FP 状态序列。原表个别同分对象逐个计数产生的中间点不等于严格可实现的阈值工作点，因此明确区分计数演示和标准 ROC。",
149:"原 M1: TP150,FN50,FP50,TN250；M2: TP160,FN70,FP10,TN260。C(TP)=−1,C(FN)=100,C(FP)=1,C(TN)=0；分别得4900和6850。两矩阵真实类数量不同，需注意比较条件。",
150:"原课件比较欠采样、过采样与在现有正实例附近生成合成样本。任何采样只在训练集进行，不能污染测试集。",
151:"保留原工程选型速查表。左侧选择约束后列出启发式候选基线；实际模型优劣必须用数据验证。",
152:"从归纳偏置、决策边界、泛化与评价指标四个方面回顾；下一讲进入无监督聚类。"
};
function appendTranscript(container,text,page){
 const source=String(text||"").split(/\n\s*Speaker notes:/)[0].replaceAll("‹#›","").split("\n");
 let lines=[],table=null;
 function flushText(){
  if(!lines.length)return;
  const p=E("div","ext-source-paragraph");p.textContent=lines.join("\n").trim();if(p.textContent)container.append(p);lines=[];
 }
 function flushTable(){
  if(!table?.length){table=null;return}
  const scroll=E("div","ext-source-table"),t=E("table","ext-table");
  table.forEach((row,j)=>{const tr=E("tr");row.forEach(value=>tr.append(E(j===0?"th":"td","",value)));t.append(tr)});scroll.append(t);container.append(scroll);table=null;
 }
 for(const raw of source){const line=raw.trimEnd();if(line.trim()==="Table:"){flushText();flushTable();table=[];continue}
  if(table!==null){if(line.includes("\t")){table.push(line.split("\t"));continue}if(!line.trim())continue;flushTable()}
  if(!line.trim()||line.trim()===String(page)||["人工神经网络","支持向量机","集成方法","类不平衡问题"].includes(line.trim()))continue;
  lines.push(line)
 }
 flushText();flushTable();
}
export function mountExtended(root,page,transcript,renderScene){
 const plan=plans.get(page);if(!plan)throw Error("No teaching plan for page "+page);
 root.replaceChildren();root.dataset.lab=plan.scene;
 const body=E("div","lab-body course-source integrated-lesson extended-lesson");body.dataset.sourcePage=String(page);body.dataset.scene=plan.scene;
 const grid=E("div","ext-lesson-grid"),visual=E("div","ext-main-column"),knowledge=E("aside","ext-knowledge");
 const heading=E("div","ext-knowledge-title","知识与推导 · "+String(page).padStart(2,"0"));
 const scroll=E("div","ext-knowledge-scroll");scroll.setAttribute("role","region");scroll.setAttribute("aria-label","课件知识与原始数据");scroll.tabIndex=0;
 if(additional[page])scroll.append(E("p","ext-explain",additional[page]));
 const raw=E("div","ext-original-text");appendTranscript(raw,transcript,page);if(raw.childElementCount){scroll.append(E("h3","ext-original-heading","原课件文字 / 表格"),raw)}
 const foot=E("div","ext-knowledge-foot");if(sampleFor(plan))buttonExt(foot,"< > Python 代码 ↗",()=>root.closest(".workbench")?.dispatchEvent(new CustomEvent("lesson:open-code",{detail:{variant:"supplement"}})),"ext-code-link");
 foot.append(E("span","ext-provenance","原页内容 · 网页重绘 / 教学补充"));knowledge.append(heading,scroll,foot);grid.append(visual,knowledge);body.append(grid);root.append(body);
 // The scene shares the artboard and is not a second slide or mode.
 const dispose=renderScene(visual,plan);
 body.dataset.status="interactive";return ()=>{if(typeof dispose==="function")dispose()};
}
export function mountExtendedCode(root,page,variant){
 const plan=page===30?{page:30,scene:"perceptron"}:plans.get(page),sample=plan&&sampleFor(plan);let disposed=false,cleanup=()=>{};
 if(!sample){root.replaceChildren(E("div","code-empty","本页以概念和图解为主，暂无独立 Python 示例。"));return ()=>root.replaceChildren()}
 root.replaceChildren(E("div","code-empty","加载 Python 编辑器…"));
 Promise.all([import("../teaching-materials.js"),import("../lesson-materials.js")]).then(([editor,data])=>{if(disposed)return;data.lessonCode[page]=sample;cleanup=editor.mountCodeEditor(root,page,variant||"supplement")||(()=>{})}).catch(error=>{if(!disposed)root.textContent="代码编辑器加载失败："+String(error?.message||error)});
 return ()=>{disposed=true;cleanup()};
}
