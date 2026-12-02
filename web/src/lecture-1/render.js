import {E} from "../full-lecture/core.js";
import {codeButton} from "../full-lecture/ann-studio-core.js";
import {mountLectureCodeEditor} from "../teaching-materials.js";
import {introSample} from "./code.js";
import * as opening from "./opening.js";
import * as tasks from "./tasks.js";
import * as validation from "./validation.js";
import * as extensions from "./extensions.js";

const renderers=[
  opening.cover,opening.objectives,opening.wish,opening.recommendation,opening.learningEvidence,opening.requirements,opening.recommendation,
  opening.clicks,opening.patterns,opening.process,opening.applications,
  tasks.classification,tasks.clustering,tasks.compareTasks,tasks.regression,tasks.association,tasks.anomalies,tasks.taskTable,
  validation.exercise,validation.explainAnswer,validation.sampling,validation.accuracy,validation.pilot,validation.threeQuestions,validation.debate,
  extensions.decisionTree,extensions.astronomy,extensions.foundations
];

export function renderPage(root,page) {
  const body=E("div","lab-body course-source integrated-lesson chapter-studio ann-studio lecture-one");
  body.dataset.sourcePage=String(page);
  root.dataset.lab="lecture-one";
  root.replaceChildren(body);
  renderers[page-1](body,page);
  if(introSample(page)){
    const section=body.querySelector(".ann-scene");
    const heading=section.querySelector(".ann-scene-title");
    const header=E("div","ann-scene-header");
    section.prepend(header);
    const actions=E("div","ann-scene-actions");
    header.append(heading,actions);
    codeButton(actions);
  }
}

export function mountCode(root,page) {
  return mountLectureCodeEditor(root,page,introSample(page),"lecture-1");
}
