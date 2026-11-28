import {transcript} from "./bayes-source.js";
import {renderBayes} from "../full-lecture/bayes-scenes.js";
import {mountExtended,mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountExtended(root,page,transcript[page],renderBayes)}
export const mountCode=mountExtendedCode;
