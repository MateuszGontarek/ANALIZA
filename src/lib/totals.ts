import type { SubjectId } from "@/data/subjects";
import { REQUIRED } from "@/data/proofs";
import { getCards, getLectures, getTasks, getTheory, unique } from "./content";

/** Identyfikatory wszystkiego, co da się odhaczyć – do pasków postępu. */
export type Totals = { lectures: string[]; cards: string[]; proofs: string[]; theory: string[]; tasks: string[] };

export function getTotals(subject: SubjectId): Totals {
  const cards = getCards(subject).map((c) => c.id);
  return {
    lectures: getLectures(subject).filter((l) => l.status !== "planowany").map((l) => l.slug),
    cards,
    proofs: REQUIRED[subject].flatMap((p) => (p.ref && cards.includes(p.ref) ? [p.ref] : [])),
    theory: unique(getTheory(subject).items).map((i) => i.id),
    tasks: unique(getTasks(subject).items).map((i) => i.id),
  };
}
