import {renderSvm} from "../full-lecture/svm-scenes.js";
import {mountChapterStudio} from "../full-lecture/chapter-studio-core.js";
import {mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountChapterStudio(root,page,renderSvm)}
export const mountCode=mountExtendedCode;
