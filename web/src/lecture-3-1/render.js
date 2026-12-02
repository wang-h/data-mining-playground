import {teachingModule} from "../lecture-3-mount.js";
import {treePages} from "./plan.js";
import {treeCode} from "./code.js";
import * as R from "./rules.js";
import * as S from "./scores.js";
import {tableStudy,buttonExt,go} from "../lecture-2/scene.js";

function discretization(host){
 tableStudy(host,"先分区间，或给树比较多个阈值",["方法","原例中的操作"],[
   ["无监督离散化","等宽、等频或按聚类形成连续区间"],
   ["监督离散化","参考标签差异合并或拆分相邻区间"],
   ["二元化","对相邻不同值取中点，重算阈值两侧的类别"]
 ],["可以先在第二章复习分箱。","带标签的准则要在训练数据上拟合。","收入例从同一组已知记录获得候选阈值。"],"比较思路");
 buttonExt(host.querySelector(".ann-controls"),"进入原例阈值计算 ↗",()=>go(35));
}
const ranges=[
 [1,host=>R.chapterLinks(host,"lecture-3-1/")],[2,R.opening],[3,R.inputs],[4,R.examples],[5,R.trainingAndUse],[6,R.methods],
 [7,R.decisionIntro],[10,R.predict],[11,R.algorithms],[16,R.hunt],[17,R.stopping],
 [18,R.types],[19,R.nominal],[20,R.ordinal],[21,R.continuous],[22,discretization],[23,S.byAttribute],[24,S.nodeExamples],
 [25,S.curves],[27,S.twoSplits],[28,S.giniMeaning],[30,S.curves],[31,S.nodeExamples],[33,S.twoSplits],[34,S.byAttribute],
 [41,S.thresholdLab],[42,S.curves],[43,S.nodeExamples],[44,S.twoSplits],[47,S.byAttribute],[48,S.curves],[49,S.nodeExamples],
 [50,S.curves],[52,S.twoSplits],[53,S.limitations],[55,S.interaction],[56,S.tiltedBoundary],[57,S.recap]
];
export const {renderPage,mountCode}=teachingModule("lecture-3-1",treePages.length,ranges,treeCode);
