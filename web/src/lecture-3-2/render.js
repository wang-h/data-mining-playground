import {teachingModule} from "../lecture-3-mount.js";
import {chapterLinks} from "../lecture-3-1/rules.js";
import {fitPages} from "./plan.js";
import {fitCode} from "./code.js";
import * as F from "./fitting.js";
import * as S from "./selection.js";

const ranges=[
 [1,host=>chapterLinks(host,"lecture-3-2/")],[2,F.opening],[3,F.errors],[4,F.exampleData],[8,F.fitLab],
 [9,F.causes],[10,S.randomTrials],[11,S.remedies],[13,F.fitLab],[15,S.randomTrials],[16,F.fitLab],[17,S.evidence],
 [18,S.modelChoice],[19,S.dataRoles],[20,S.simplicity],[23,S.penalized],[24,S.mdl],[25,S.wilson],[26,F.preprune],
 [28,S.postprune],[29,S.simplifyRule],[30,S.validationMethods],[32,S.crossValidation],[33,S.recap]
];
export const {renderPage,mountCode}=teachingModule("lecture-3-2",fitPages.length,ranges,fitCode);
