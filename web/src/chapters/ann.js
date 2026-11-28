import {transcript} from "./ann-source.js";
import {renderAnn} from "../full-lecture/ann-scenes.js";
import {mountExtended,mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountExtended(root,page,transcript[page],renderAnn)}
export const mountCode=mountExtendedCode;
