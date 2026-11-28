import {transcript} from "./evaluation-source.js";
import {renderEvaluation} from "../full-lecture/evaluation-scenes.js";
import {mountExtended,mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountExtended(root,page,transcript[page],renderEvaluation)}
export const mountCode=mountExtendedCode;
