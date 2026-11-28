import {transcript} from "./ensemble-source.js";
import {renderEnsemble} from "../full-lecture/ensemble-scenes.js";
import {mountExtended,mountExtendedCode} from "../full-lecture/render-extended.js";
export function renderPage(root,page){return mountExtended(root,page,transcript[page],renderEnsemble)}
export const mountCode=mountExtendedCode;
