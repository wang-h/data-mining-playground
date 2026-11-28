import {transcript} from "./svm-source.js";
import {renderSvm} from "../full-lecture/svm-scenes.js";
import {mountExtended,mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountExtended(root,page,transcript[page],renderSvm)}
export const mountCode=mountExtendedCode;
