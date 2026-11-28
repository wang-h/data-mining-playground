import {renderBayes} from "../full-lecture/bayes-scenes.js";
import {mountChapterStudio} from "../full-lecture/chapter-studio-core.js";
import {mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountChapterStudio(root,page,renderBayes)}
export const mountCode=mountExtendedCode;
