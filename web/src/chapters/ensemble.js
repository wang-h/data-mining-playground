import {renderEnsemble} from "../full-lecture/ensemble-scenes.js";
import {mountChapterStudio} from "../full-lecture/chapter-studio-core.js";
import {mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountChapterStudio(root,page,renderEnsemble)}
export const mountCode=mountExtendedCode;
