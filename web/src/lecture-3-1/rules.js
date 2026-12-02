import {E,buttonExt,chooseExt,rangeExt,lessonScene,tiles,explain,showTable,go,cover,tableStudy,
  svgExt,txtExt,lineExt,rectExt,C} from "../lecture-2/scene.js";
import {loanRows,newLoans,loanTableHead,loanTableRow,loanTree,traceLoan,states,counts,classes} from "./data.js";

export const opening=host=>cover(host,"Lecture 3.1 · 先学分类，再沿树作出判断",[
  ["分类的输入与输出","用 x 与 y 区分训练集和新记录。",3],
  ["从根到叶","观察房产、婚姻和收入三种条件。",8],
  ["比较划分","基尼、熵、分类误差与增益率。",25]
]);
export function chapterLinks(host,lecture){
  const s=lessonScene(host,"第三章的三节课");
  const topics=[
    ["3.1 · 分类与决策树","规则树、纯度和候选阈值","lecture-3-1/"],
    ["3.2 · 过拟合","对照训练误差和新数据误差","lecture-3-2/"],
    ["3.3 · 其他分类器","最近邻、神经网络、SVM、贝叶斯等",""]
  ];
  const root=new URL("../../../",location.href);
  tiles(s.graphic,topics.map(([name,topic])=>[name,topic]),{select:i=>{
    const selected=topics[i][2];
    if(selected===lecture)go(3);
    else location.href=new URL(selected,root).href;
  }});
}

export function inputs(host){
  const s=lessonScene(host,"给未标注的对象区分特征与类别");
  const choices=[
    ["长颈鹿","斑纹、颈长和体型","长颈鹿"],
    ["狗","面部轮廓、毛色和身体比例","狗"],
    ["猫","耳朵形状、胡须和身体比例","猫"]
  ];
  let at=0;
  chooseExt(s.controls,"选一个示意对象",choices.map(([name],i)=>[i,name]),at,v=>{at=v;draw()});
  function draw(){
    const [,feature,label]=choices[at];
    tiles(s.graphic,[["输入 x",feature],["模型","从已标注的样本学习"],["输出 y",label]]);
    explain(s,"示意对象可观测的特征是输入。名称是分类任务期望给出的标签。");
  }
  draw();
}
export const examples=host=>tableStudy(host,"三个任务保持同一输入—输出框架",
  ["任务","x 的来源","y 的候选类别"],[
    ["邮件","标题与正文特征","垃圾邮件／正常邮件"],
    ["肿瘤影像","影像中提取的特征","良性／恶性"],
    ["星系","望远镜图像中的特征","椭圆形／螺旋形／不规则形"]
  ],["文本分类是一种监督学习任务。","这是课程中的任务类型示例。","用图像表示对象，将天体类别当作标签。"]);
export const methods=host=>tableStudy(host,"按模型如何生成预测来比较方法",["方式","原课件列举的算法"],[
  ["基本分类器","规则、决策树、朴素贝叶斯、贝叶斯网络、最近邻、支持向量机、神经网络"],
  ["集成分类器","装袋、提升、随机森林"]
],["单个模型直接学习从属性到标签的关系。","集成先训练多个候选，再组合它们的预测。"],"查看哪类方法");
export const algorithms=host=>tableStudy(host,"怎样逐步建立决策树",["方法","比较关注点"],[
  ["Hunt","用递归表述测试、划分和终止"],["CART","分类与回归树，通常采用二元划分"],["ID3","按信息增益比较候选"],["C4.5","使用增益率等准则"],["SLIQ / SPRINT","面向较大数据集构建树"]
],["本讲跟踪 Hunt 在十条教学记录上的分裂。","树的实际选择还受停止、剪枝等条件影响。","后面用同一父结点的熵计算下降量。","还要考虑候选分支数的影响。","扩展到较大数据时需要优化训练过程。"],"查看算法");
export const decisionIntro=host=>cover(host,"决策树由测试结点和预测叶组成",[
 ["读决策树","沿路径追踪预测。",8],
 ["跟踪 Hunt","看树从根逐步分裂。",12],
 ["评价候选切法","计算子结点的不纯度。",25]
]);

export function trainingAndUse(host){
  const s=lessonScene(host,"原课件的训练记录和四条新记录");
  let selected=0,step="归纳模型";
  const chooser=chooseExt(s.controls,"查看流程",["归纳模型","应用模型"],step,v=>{step=v;draw()});
  chooseExt(s.controls,"应用阶段选择 ID",newLoans.map((row,i)=>[i,String(row[0])]),selected,v=>{selected=v;step="应用模型";chooser.set(step,false);draw()});
  function draw(){
    if(step==="归纳模型"){
      const group=E("div","lecture-one-chips");
      for(const row of loanRows){
        const mark=E("span",row[4]?"consequent":"antecedent","ID "+row[0]+" · "+classes[row[4]]);
        mark.title=loanTableRow(row).join(" / ");group.append(mark);
      }
      s.graphic.replaceChildren(group);
      explain(s,"这十条已标注记录用于归纳。蓝色为未违约，橙色为违约。");
    }else{
      const record=newLoans[selected],path=traceLoan(loanTree(),record);
      showTable(s,loanTableHead,newLoans.map(loanTableRow),selected);
      explain(s,"应用时模型已经固定，这四条新记录暂不提供真值。",
        [["ID "+record[0]+" 的预测",path.at(-1).label],["经过测试结点",path.length-1]]);
    }
  }
  draw();
}

function diagram(root,path=[]){
  let next=0,max=0;
  const tally=node=>node.children?node.children.reduce((sum,child)=>sum+tally(child),0):1;
  const leafTotal=tally(root),levels=[];
  function place(node,depth){
    max=Math.max(max,depth);
    const children=node.children?.map(child=>place(child,depth+1));
    const x=children?(children[0].x+children.at(-1).x)/2:leafTotal>1?65+(next++)*490/(leafTotal-1):310;
    const placed={node,x,y:24+depth*69,children,depth};levels.push(placed);return placed;
  }
  place(root,0);
  let art="";
  for(const item of levels)if(item.children)item.children.forEach(({node,x,y},i)=>{
    const active=path.includes(node)&&path.includes(item.node);
    art+=lineExt(item.x,item.y+15,x,y-17,active?C.focus:"#91a5bc",active?'stroke-width="3"':"");
    art+=txtExt((item.x+x)/2,(item.y+y)/2-4,item.node.edge[i],'font-size="12" fill="#496681"');
  });
  for(const {node,x,y} of levels){
    const on=path.includes(node),leaf=!node.children;
    const base=leaf?(node.prediction?"#fbe6e1":"#e5f0ff"):"#f5faff";
    art+=rectExt(x-59,y-17,118,34,base,`rx="5" stroke="${on?"#27649d":"#acbfd2"}" stroke-width="${on?2.5:1}"`)
      +txtExt(x,y+4,node.label,'font-size="14" font-weight="700"');
  }
  return svgExt(art,"0 0 620 "+(max*69+50),"教学决策树，沿当前样本的蓝色路径走到叶结点");
}

export function predict(host,page){
  const s=lessonScene(host,"树图与新记录的判断路径");
  let reverse=false,index=1,reveal=page!==10;
  if(page===9)chooseExt(s.controls,"树的入口",[[false,"先问房产"],[true,"先问婚姻"]],reverse,v=>{reverse=v;draw()});
  chooseExt(s.controls,"原课件新记录",newLoans.map(([id],i)=>[i,"ID "+id]),index,v=>{index=v;reveal=page!==10;draw()});
  if(page===10)buttonExt(s.controls,"展开当前路径",()=>{reveal=true;draw()});
  function draw(){
    const root=loanTree(3,reverse),record=newLoans[index],path=traceLoan(root,record);
    s.graphic.innerHTML=diagram(root,reveal?path:[]);
    const [id,house,state,amount]=loanTableRow(record);
    explain(s,reveal?"蓝线表示真正经过的分支。示例使用教学属性，收入以千为单位。":"先指明从根怎样走，再展开路径。",
      [["ID "+id,house+"房产 · "+state+" · "+amount+" 千"],["预测",reveal?path.at(-1).label:"待展开"],["访问的测试结点",reveal?path.length-1:"待展开"]]);
  }
  draw();
}

export function hunt(host,page){
  const s=lessonScene(host,"沿同一批十条记录四步构建原树");
  let step=Math.max(0,page-13),focus=0;
  const names=["根结点多数类","按房产分","再按婚姻分","再按收入分"];
  chooseExt(s.controls,"划分进度",names.map((name,i)=>[i,name]),step,v=>{step=v;focus=0;pick.set(0,false);draw()});
  const pick=chooseExt(s.controls,"聚焦哪些记录",[[0,"全体"],[1,"有房"],[2,"无房且已婚"],[3,"无房且未婚／离异"]],focus,v=>{focus=v;draw()});
  function draw(){
    const tree=loanTree(step);
    const records=loanRows.filter(row=>focus===0||focus===1&&row[1]||focus===2&&!row[1]&&row[2]==="Married"||focus===3&&!row[1]&&row[2]!=="Married");
    s.graphic.innerHTML=diagram(tree);
    const line=E("div","lecture-one-chips lecture-three-records");
    for(const row of records){
      const mark=E("span",row[4]?"consequent":"antecedent","ID "+row[0]+" · "+row[3]);
      mark.title=loanTableRow(row).join(" / ");line.append(mark);
    }
    s.graphic.append(line);
    const c=counts(records);
    explain(s,["还没有测试条件。多数类在根结点提供初始预测。","有房分支只有 1、4、7，全部未违约。","无房且已婚的 2、6、9 也都是未违约。","剩余 3、5、8、10 按收入继续分裂。蓝色是未违约，橙色是违约。"][step],
      [["当前选组",records.length+" 条"],["未违约",c[0]],["违约",c[1]]]);
  }
  draw();
}

export const stopping=host=>tableStudy(host,"构建树之前先明确三种选择",["问题","回答"],[
 ["候选条件","按特征类型提出能执行的测试"],
 ["比较规则","给每个候选切法的子结点按大小加权"],
 ["何时停止","纯结点、没有有效划分或达到规模限制"]
],["例如有房／无房属于二元属性。","后续页会比较基尼和熵。","小样本未知时，沿用当前结点的多数类作为预测。"]);

export const types=host=>tableStudy(host,"同样是一个属性，分支语义不同",["属性","例子","候选条件"],[
 ["二元","房产","有／无"],["名义","婚姻","三路、或一组对剩余取值"],["序数","衣服尺码","一个有序阈值切出两组"],["连续","年收入","阈值两侧或若干连续区间"]
],["二元值可直接分成两组。","分类取值没有顺序，可以任意集合划分。","按顺序切分时，不能交错排列。","边界内外要有一致约定。"]);

export const nominal=host=>tableStudy(host,"原课件婚姻状况的几种候选分法",["划分","各分支"],[
 ["多路","未婚／离异／已婚，每种一组"],["二元：已婚","已婚／未婚或离异"],["二元：未婚","未婚／已婚或离异"],["二元：离异","离异／未婚或已婚"]
],["三个取值各自成一个分支。","某项对剩余值，始终只有两个子结点。","三个无序标签，共有这三种不重复的二元切分。","需要按同一度量比较这些候选。"]);

export function ordinal(host){
  const s=lessonScene(host,"尺码原序列上的三种分组");
  let pick=0;
  chooseExt(s.controls,"选择划分",[[0,"小号单独"],[1,"小号和中号"],[2,"交错分组"]],pick,v=>{pick=v;draw()});
  function draw(){
    const names=["小号","中号","大号","加大号"],choices=[[0],[0,1],[0,2]][pick];
    tiles(s.graphic,names.map((name,i)=>[name,choices.includes(i)?"左组":"右组"]));
    explain(s,pick===2?"左、右组沿顺序交替出现，不能用一个有序阈值描述。":"两组各自占据连续的顺序区间。");
  }
  draw();
}

export function continuous(host){
  const s=lessonScene(host,"检查一条记录落在哪个区间");
  let value=80,multi=true;
  rangeExt(s.controls,"年收入（千）",0,120,1,value,v=>{value=v;draw()});
  chooseExt(s.controls,"分支结构",[[true,"多路区间"],[false,"一个阈值"]],multi,v=>{multi=v;draw()});
  function draw(){
    const idx=multi?[10,25,50,80].filter(bound=>value>=bound).length:(value>80?1:0);
    const row=multi?["<10","[10,25)","[25,50)","[50,80)","≥80"]:["≤80",">80"];
    tiles(s.graphic,row.map((range,i)=>["分支 "+(i+1),range]),{active:idx});
    explain(s,multi?"按原表半开区间，80 进入最后一组。":"按这一页的二元问法「收入 >80？」，80 在「否」侧。",
      [["当前收入",value+" 千"],["范围",row[idx]]]);
  }
  draw();
}
