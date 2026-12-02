import {E,buttonExt,chooseExt,rangeExt,checkboxExt,svgExt,txtExt,lineExt,circleExt,plotFrameExt,formulaExt,fmtExt,paletteExt as C} from "../full-lecture/core.js";
import {lessonScene,tiles,explain,showTable,go} from "./scene.js";
import {tasks,sales,forecasts,baskets,temperatures,wishes,initialCenters,meanAbsoluteError,basketCounts,assignWishes,updateCenters} from "./data.js";

export function classification(host) {
  const s=lessonScene(host,"给新报道贴标签");
  const news=[
    ["球队赢得决赛","体育"],["银行发布季度业绩","财经"],
    ["新电影获得最佳影片奖","娱乐"],["球队母公司发布季度业绩","财经"]
  ];
  const labels=["体育","财经","娱乐"];
  let index=0,selected="";
  const guess=chooseExt(s.controls,"预先规定的类别",labels,"",v=>{selected=v;draw()});
  buttonExt(s.controls,"换一条报道",()=>{
    index=(index+1)%news.length;selected="";guess.set("",false);draw();
  });
  function draw(){
    const [text,truth]=news[index];
    tiles(s.graphic,[["新报道",text]]);
    if(!selected){explain(s,"先选择类别，再查看这条教学样例的标签。");return}
    const model=text.includes("球队")?"体育":text.includes("业绩")?"财经":"娱乐";
    explain(s,model===truth?"这条规则在当前样例上与示例标签一致。":"关键词规则把最后一条分错了。报道主旨是业绩，不能只看到球队就选体育。",
      [["你的判断",selected],["示例标签",truth],["关键词规则",model]]);
  }
  draw();
}

export function clustering(host) {
  const s=lessonScene(host,"对模拟愿望执行两步 K-means");
  let centers=initialCenters.map(p=>[...p]),assignments=null,iterations=0,needsUpdate=false,revealNames=false;
  const colors=[C.blue,C.orange];
  const advance=buttonExt(s.controls,"分配样本",()=>{
    if(needsUpdate){
      centers=updateCenters(assignments,centers);
      iterations++;
    }else{
      assignments=assignWishes(centers);
    }
    needsUpdate=!needsUpdate;revealNames=false;draw();
  });
  const interpret=buttonExt(s.controls,"解释分组",()=>{revealNames=true;draw()});
  buttonExt(s.controls,"重置聚类",()=>{centers=initialCenters.map(p=>[...p]);assignments=null;iterations=0;needsUpdate=false;revealNames=false;draw()});
  function draw(){
    advance.textContent=needsUpdate?"更新中心":"分配样本";
    interpret.disabled=!assignments;
    const plot=plotFrameExt({left:58,top:19,width:515,height:212,xMin:0,xMax:10,yMin:0,yMax:10,xlabel:"语言练习特征",ylabel:"学习整理特征"});
    let art=plot.s;
    wishes.forEach(([text,x,y],i)=>{
      const label=x>5?x-0.13:x+0.13;
      art+=circleExt(plot.px(x),plot.py(y),6,assignments?colors[assignments[i]]:C.gray);
      art+=txtExt(plot.px(label),plot.py(y)-9,text,`font-size="11" text-anchor="${x>5?"end":"start"}"`);
    });
    centers.forEach(([x,y],j)=>{
      const cx=plot.px(x),cy=plot.py(y);
      art+=`<path d="M${cx-8} ${cy}h16m-8 -8v16" stroke="${colors[j]}" stroke-width="3"/>`;
    });
    s.graphic.innerHTML=svgExt(art,"0 0 620 274","模拟愿望二维散点、两个可更新的聚类中心");
    const explanation=revealNames
      ?centers.map(([x,y],i)=>"第 "+(i+1)+" 组可暂称「"+(y>x?"学习整理":"语言练习")+"」").join("，")+"。这只是根据中心特征给出的解释。"
      :needsUpdate?"样本已经分给最近的中心。下一步用组内坐标均值来更新中心。"
        :assignments?"中心已移动到组内均值。再分配一次，检查是否还有样本换组。"
          :"灰点是未分组的模拟愿望，十字表示初始中心。小组名称留到分组之后再解释。";
    explain(s,explanation,[["已更新的轮次",iterations],["中心 1",centers[0].map(x=>fmtExt(x,2)).join(", ")],["中心 2",centers[1].map(x=>fmtExt(x,2)).join(", ")]]);
  }
  draw();
}

export function compareTasks(host) {
  const s=lessonScene(host,"同一批愿望，不同的输入与输出");
  let method="分类";
  chooseExt(s.controls,"选择任务",["分类","聚类"],method,v=>{method=v;draw()});
  function draw(){
    const classify=method==="分类";
    tiles(s.graphic,[
      ["输入","同一批愿望记录"],
      ["任务提供什么",classify?"预先规定：学习、生活、娱乐":"每条愿望的特征及相似性规则"],
      ["最后得到什么",classify?"每条愿望归入已规定的类别":"从数据形成的相似组，再给组命名"]
    ]);
    explain(s,classify?"例如，「练习日语口语」归入事先定义的学习类别。":"例如，按意思把语言练习放在一组。组名来自观察小组里的记录。");
  }
  draw();
}

function lineSeries(values,plot,color,first=1,dash="") {
  const parts=values.map((y,i)=>[plot.px(i+first),plot.py(y)]);
  const opts=dash?`stroke-dasharray="${dash}" stroke-width="2.2"`:'stroke-width="2.5"';
  return parts.map(([x,y],i)=>(i?lineExt(...parts[i-1],x,y,color,opts):"")+circleExt(x,y,4,color)).join("");
}

export function regression(host) {
  const s=lessonScene(host,"原例六天销量与两种预测比较");
  let day=6,baseline=true;
  const yesterday=sales.slice(0,-1);
  const validation=sales.slice(1);
  const modelError=meanAbsoluteError(validation,forecasts.slice(1));
  const baselineError=meanAbsoluteError(validation,yesterday);
  rangeExt(s.controls,"查看哪一天",1,6,1,day,v=>{day=v;draw()});
  checkboxExt(s.controls,"显示昨日销量基线",baseline,v=>{baseline=v;draw()});
  function draw(){
    const plot=plotFrameExt({left:58,top:23,width:515,height:211,xMin:1,xMax:6,yMin:35,yMax:65,xlabel:"日期",ylabel:"销量（件）"});
    const mark=lineExt(plot.px(day),plot.py(35),plot.px(day),plot.py(65),C.focus,'stroke-dasharray="3 3"');
    const art=plot.s+mark+lineSeries(sales,plot,C.blue)+lineSeries(forecasts,plot,C.orange)
      +(baseline?lineSeries(yesterday,plot,C.gray,2,"5 4"):"");
    const legend=E("p","lecture-one-legend","蓝线为实际销量，橙线为原示例预测"+(baseline?"，灰色虚线为昨日销量基线。":"。"));
    s.graphic.innerHTML=svgExt(art,"0 0 620 279","实际销量、原示例预测与昨日销量基线");
    s.graphic.append(legend);
    explain(s,"比较只用第 2–6 天。昨日基线没有第 1 天的预测。当天误差取预测与实际差的绝对值。",
      [["当天实际 / 预测",sales[day-1]+" / "+forecasts[day-1]+" 件"],["预测平均误差",fmtExt(modelError,1)+" 件"],
       ["昨日基线平均误差",fmtExt(baselineError,1)+" 件"]]);
  }
  draw();
}

const groceryShapes={
  "面包":'<path d="M3 27V13C3 5 11 2 17 2s14 3 14 11v14Z" fill="#e9ac5f" stroke="#835126" stroke-width="2"/><path d="M8 11l5-4m1 8 6-6m1 9 5-5" stroke="#fff0d8" stroke-width="2" stroke-linecap="round"/>',
  "牛奶":'<path d="M8 28V9l5-7h11l5 7v19Z" fill="#ebf5ff" stroke="#3571ac" stroke-width="2"/><path d="M8 9h21m-5-7v6" stroke="#3571ac" stroke-width="2"/><path d="M10 15h17v8H10Z" fill="#6c9dcc"/>',
  "鸡蛋":'<path d="M7 19c0-7 4-16 10-16s10 9 10 16a10 10 0 0 1-20 0Z" fill="#f0d8b7" stroke="#a36e41" stroke-width="2"/>',
  "苹果":'<path d="M17 7c-5-4-13-1-13 6 0 7 6 16 11 15l2-1 2 1c5 1 11-8 11-15 0-7-8-10-13-6Z" fill="#da6260" stroke="#983f3f" stroke-width="2"/><path d="M17 8c-1-4 1-7 5-7" fill="none" stroke="#50784a" stroke-width="2"/>'
};

function basketPicture(items,left,right) {
  const width=148;
  const goods=items.map((item,i)=>{
    const x=(width-(items.length-1)*33-34)/2+i*33;
    const ring=item===left?"#27649d":item===right?"#bd761d":"none";
    return `<g transform="translate(${x} 4)">${groceryShapes[item]}
      <path d="M3 32h28" stroke="${ring}" stroke-width="3" stroke-linecap="round"/></g>`;
  }).join("");
  return `<svg class="lecture-one-basket-picture" aria-hidden="true" viewBox="0 0 148 69">${goods}
    <path d="M11 42h126l-10 22H21Z" fill="#e3effa" stroke="#416a90" stroke-width="2"/>
    <path d="M30 49l4 10m16-10 3 10m19-10v10m19-10-3 10m19-10-4 10" fill="none" stroke="#82a3bf" stroke-width="2"/>
  </svg>`;
}

export function association(host) {
  const s=lessonScene(host,"三笔交易，同一个共购算例");
  const items=["面包","牛奶","鸡蛋","苹果"];
  let left="面包",right="牛奶";
  chooseExt(s.controls,"已选商品",items,left,v=>{left=v;draw()});
  chooseExt(s.controls,"观察商品",items,right,v=>{right=v;draw()});
  function draw(){
    const valid=left!==right;
    const rows=E("div","lecture-one-baskets");
    baskets.forEach((row,index)=>{
      const hasLeft=row.includes(left),hasRight=row.includes(right);
      const both=valid&&hasLeft&&hasRight;
      const basket=E("div","lecture-one-basket"+(both?" both":""));
      const head=E("div","lecture-one-basket-head");
      head.append(E("b","","交易 "+(index+1)));
      if(valid)head.append(E("span","lecture-one-basket-state",both?"共同出现":hasLeft?"只有前项":hasRight?"只有后项":"两项都没有"));
      const figure=E("div");
      figure.innerHTML=basketPicture(row,left,right);
      const chips=E("div","lecture-one-chips");
      for(const item of row)chips.append(E("span",item===left?"antecedent":item===right?"consequent":"",item));
      basket.append(head,figure,chips);
      rows.append(basket);
    });
    s.graphic.replaceChildren(rows);
    s.formula.replaceChildren();
    if(!valid){explain(s,"请选两个不同的商品，观察它们怎样共同出现。");return}
    const {x,y,both,confidence,lift}=basketCounts(left,right);
    const conditional=fmtExt(confidence*100,1)+"%";
    const overall=fmtExt(y/baskets.length*100,1)+"%";
    formulaExt(s.formula,left+" → "+right+" 的提升度（置信度 ÷ 后项总体出现率）",
      `<mrow><mtext>${conditional}</mtext><mo>÷</mo><mtext>${overall}</mtext><mo>=</mo><mn>${fmtExt(lift,2)}</mn></mrow>`);
    explain(s,lift===1?"后项在全部篮子中的出现率，与选了前项时相同。看到前项，并没有提高对后项出现的预期。":"对比总体出现率和条件出现率，判断知道前项后，对后项出现的预期怎样改变。",
      [["共同出现",both+"/3"],[left+"出现",x+"/3"],[right+"出现",y+"/3"],["置信度",conditional]]);
  }
  draw();
}

export function anomalies(host) {
  const s=lessonScene(host,"在原课件八个温度读数上试阈值");
  let threshold=30;
  rangeExt(s.controls,"异常阈值（℃）",19,37,1,threshold,v=>{threshold=v;draw()});
  function draw(){
    const plot=plotFrameExt({left:58,top:21,width:515,height:210,xMin:1,xMax:8,yMin:18,yMax:39,xlabel:"观测序号",ylabel:"温度（℃）",grid:7});
    const flagged=temperatures.flatMap((v,i)=>v>threshold?[[i+1,v]]:[]);
    const thresholdY=plot.py(threshold);
    let art=plot.s+lineSeries(temperatures,plot,C.blue)+lineExt(plot.px(1),thresholdY,plot.px(8),thresholdY,C.orange,'stroke-dasharray="6 4"');
    for(const [i,v] of flagged)art+=circleExt(plot.px(i),plot.py(v),7,C.red);
    s.graphic.innerHTML=svgExt(art,"0 0 620 273","温度时间序列和待核查点");
    const legend=E("p","lecture-one-legend","橙色虚线为阈值，红点表示读数超过阈值。");
    s.graphic.append(legend);
    explain(s,"异常值只说明值得调查。设备故障、工况变化和测量错误需要结合额外记录区分。",
      [["待核查数量",flagged.length],["观测序号",flagged.map(([i])=>i).join("、")||"无"]]);
  }
  draw();
}

export function taskTable(host) {
  const s=lessonScene(host,"按想得到的输出选择任务");
  let index=0;
  chooseExt(s.controls,"查看任务",tasks.map(t=>t[1]),tasks[index][1],v=>{index=tasks.findIndex(t=>t[1]===v);draw()});
  buttonExt(s.controls,"打开本讲对应示例 ↗",()=>go(tasks[index][0]));
  function draw(){
    showTable(s,["任务","回答什么问题","例子"],tasks.map(t=>t.slice(1)),index);
    explain(s,"先弄清希望得到的输出。同一应用可以拆成多个子问题，再为每个问题选择方法。");
  }
  draw();
}
