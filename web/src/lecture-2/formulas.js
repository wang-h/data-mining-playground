import {cover,chooseExt,rangeExt,lessonScene,explain,showTable,plot,formulaExt,fmtExt,lineExt,C} from "./scene.js";
import {distance} from "./data.js";

export const formulaOpening=host=>cover(host,"选学 · 按需要阅读",[
  ["相似度公式","交并集、欧氏距离、余弦与马氏距离。",84],
  ["信息量与分散度","熵、互信息、有效权重和方差。",92],
  ["PCA 与 SVD","同一组测验分数的矩阵推导与重建。",98]
]);
export const formulaGuide=host=>cover(host,"从主课件的动作进入公式",[
  ["数共同项","SMC 与 Jaccard 怎样处理共同 0？",84],
  ["量相差多少","欧氏、余弦与马氏距离保留什么？",85],
  ["看不确定性","从概率、方差和联合分布计算。",92],
  ["从二维点投影","中心化、协方差、方向和截断。",98]
]);

export function standardizedDistance(host,page){
  const s=lessonScene(host,"为每个坐标差选自己的标尺");
  let d=10;
  rangeExt(s.controls,"第二属性的绝对差",0,20,1,d,v=>{d=v;draw()});
  function draw(){
    const z=[1,d/10];
    showTable(s,["属性","绝对差","标准差","相差几个标准差"],[[1,2,2,1],[2,d,10,fmtExt(z[1],2)]]);
    s.formula.replaceChildren();
    formulaExt(s.formula,page===90?"dₘ = √((x−y)ᵀ S⁻¹(x−y))，本例 S = diag(4,100)":"属性互不相关时，先把各坐标差除以标准差",
      `<mtext>√[(2/2)² + (${d}/10)²] ≈ ${fmtExt(Math.hypot(...z),3)}</mtext>`);
    explain(s,"协方差矩阵为单位阵时得到欧氏距离。协方差矩阵不可逆时不能直接使用逆矩阵公式。");
  }
  draw();
}

export function correlatedDistance(host){
  const s=lessonScene(host,"两个候选点，同一参考协方差");
  const a=[.5,.5],b=[0,1],c=[1.5,1.5];
  let pick=0,rho=2/3;
  chooseExt(s.controls,"从 A 比较",[[0,"B"],[1,"C"]],pick,v=>{pick=v;draw()});
  chooseExt(s.controls,"比较参考环境",[[2/3,"原例协方差"],[0,"不相关"]],rho,v=>{rho=v;draw()});
  function draw(){
    const sigma=.3,other=sigma*rho,det=sigma*sigma-other*other;
    const inverse=[[sigma/det,-other/det],[-other/det,sigma/det]];
    const mahal=point=>{
      const dx=point[0]-a[0],dy=point[1]-a[1];
      return Math.sqrt(dx*dx*inverse[0][0]+2*dx*dy*inverse[0][1]+dy*dy*inverse[1][1]);
    };
    const target=pick?c:b;
    const cloud=Array.from({length:20},(_,i)=>{
      const offset=(i%4-1.5)*.16,x=-.5+(i/19)*2.6;
      return [x,rho*x+offset+.25,2,C.gray];
    });
    plot(s.graphic,"A、B、C 在同一参考环境中的位置，蓝色连线表示当前距离",[
      ...cloud,[...a,7,C.blue],[...b,7,pick?C.gray:C.orange],[...c,7,pick?C.orange:C.gray]
    ],{xMin:-.6,xMax:2.4,yMin:-.6,yMax:2.4,xlabel:"属性一",ylabel:"属性二",width:182,left:200,grid:3},m=>
      lineExt(m.px(a[0]),m.py(a[1]),m.px(target[0]),m.py(target[1]),C.blue,'stroke-width="2.5"'));
    explain(s,`灰小点是辅助示意，不用于拟合。S = [[0.3, ${fmtExt(other,1)}], [${fmtExt(other,1)}, 0.3]]，逆矩阵由该 S 重算。`,
      [["当前对照",pick?"A → C":"A → B"],["欧氏距离",fmtExt(distance(a,target),3)],["马氏距离",fmtExt(mahal(target),3)],
       ["马氏距离（A→B / A→C）",fmtExt(mahal(b),3)+" / "+fmtExt(mahal(c),3)]]);
  }
  draw();
}
