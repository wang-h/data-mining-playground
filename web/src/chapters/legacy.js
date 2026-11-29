import {P} from "../content.js";
import {renderExperiment} from "../experiments.js";
import {mountCourseSource} from "../course-source.js";
import {mountCodeEditor} from "../teaching-materials.js";
export function renderPage(root,page){const p=P[page-1];root.replaceChildren();const dispose=renderExperiment(p[5],p[6],page);mountCourseSource(root,page);return dispose}
export function mountCode(root,page,variant){return mountCodeEditor(root,page,variant)}
