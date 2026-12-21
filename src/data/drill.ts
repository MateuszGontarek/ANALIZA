import type { SubjectId } from "./subjects";
import * as am1 from "./am1/wzory";
import * as elitm from "./elitm/trening";

/** Pytania do treningu na stronie /[subject]/wzory (q, a – markdown + LaTeX). */
export type DrillQuestion = { id: string; cat: string; q: string; a: string };

export const DRILLS: Record<SubjectId, { cards: DrillQuestion[]; cats: Record<string, string> }> = {
  am1: { cards: am1.DRILL, cats: am1.DRILL_CATS },
  elitm: { cards: elitm.DRILL, cats: elitm.DRILL_CATS },
};
