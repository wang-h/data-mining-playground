import {E} from "../full-lecture/core.js";
import {codeButton} from "../full-lecture/ann-studio-core.js";
import {mountLectureCodeEditor} from "../teaching-materials.js";
import {secondPages} from "./plan.js";
import {secondSample} from "./code.js";
import * as R from "./representation.js";
import * as S from "./similarity.js";
import * as I from "./information.js";
import * as Q from "./quality.js";
import * as N from "./scaling.js";
import * as P from "./pca.js";
import * as F from "./formulas.js";

const ranges=[
  [1,1,R.opening],[2,2,R.recommendation],[3,3,R.attributes],[4,4,R.scales],[5,5,R.ranking],[6,6,R.identifiers],[7,7,R.structures],
  [8,9,Q.cleanTime],[10,10,R.metricGuide],[11,15,S.sets],[16,16,S.unionSize],[17,17,S.sets],[18,18,S.numberLine],[19,20,S.euclidean],
  [21,21,N.scaleDistance],[22,22,S.termVectors],[23,26,S.direction],[27,28,S.correlation],[29,29,S.shift],[30,30,S.semantics],
  [31,31,I.uncertainty],[32,32,I.contributions],[33,34,I.grades],[35,35,R.metricGuide],[36,36,I.weighted],[37,37,I.reviewResources],
  [38,38,Q.lowerOpening],[39,40,Q.cleanTime],[41,41,Q.zeros],[42,42,Q.missingStrategies],[43,43,Q.duplicates],[44,44,Q.outlierReview],
  [45,45,Q.aggregation],[46,46,Q.selectionBias],[47,47,Q.stratified],[48,48,Q.sampleShape],[49,49,N.scaleDistance],[50,51,N.minmax],
  [52,54,N.moments],[55,55,N.sameShape],[56,57,N.encode],[58,58,N.durationBins],[59,59,N.irisBins],[60,61,N.compareBins],[62,62,S.semantics],
  [63,74,P.pca],[75,75,P.imageCompression],[76,76,P.selectFeatures],[77,77,P.spectrum],[78,78,P.pipeline],[79,79,P.leakage],[80,80,P.practice],
  [81,81,F.formulaOpening],[82,82,F.formulaGuide],[83,83,R.scales],[84,84,S.sets],[85,85,S.euclidean],[86,86,S.direction],[87,87,S.shift],
  [88,88,F.standardizedDistance],[89,89,F.correlatedDistance],[90,90,F.standardizedDistance],[91,91,F.correlatedDistance],
  [92,92,I.uncertainty],[93,93,I.coins],[94,95,I.weighted],[96,97,N.moments],[98,106,P.pca],[107,107,P.svd]
];
const renderers=ranges.flatMap(([start,end,render],i)=>{
  const prior=ranges[i-1];
  if(start!==(prior?prior[1]+1:1))throw new Error("Lecture 2 render sequence is discontinuous");
  return Array(end-start+1).fill(render);
});
if(renderers.length!==secondPages.length)throw new Error("Lecture 2 page and renderer counts differ");

export function renderPage(root,page){
  const body=E("div","lab-body course-source integrated-lesson chapter-studio ann-studio lecture-two");
  body.dataset.sourcePage=String(page);
  root.dataset.lab="lecture-two";
  root.replaceChildren(body);
  renderers[page-1](body,page);
  if(secondSample(page)){
    const section=body.querySelector(".ann-scene");
    const heading=section.querySelector(".ann-scene-title");
    const header=E("div","ann-scene-header");
    const actions=E("div","ann-scene-actions");
    section.prepend(header);
    header.append(heading,actions);
    codeButton(actions);
  }
}
export function mountCode(root,page){
  return mountLectureCodeEditor(root,page,secondSample(page),"lecture-2");
}
