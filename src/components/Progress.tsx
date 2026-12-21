"use client";
import type { Totals } from "@/lib/totals";
import { KEYS, useStoredSet } from "@/lib/storage";

function Bar({ label, value, total }: { label: string; value: number; total: number }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted">
          {value}/{total}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function Progress({ totals, proofsLabel }: { totals: Totals; proofsLabel: string }) {
  const l = useStoredSet(KEYS.lectures);
  const k = useStoredSet(KEYS.known);
  const p = useStoredSet(KEYS.proofs);
  const th = useStoredSet(KEYS.theory);
  const ta = useStoredSet(KEYS.tasks);
  const count = (s: { has: (id: string) => boolean }, ids: string[]) => ids.filter((i) => s.has(i)).length;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Bar label="Przerobione wykłady" value={count(l, totals.lectures)} total={totals.lectures.length} />
      <Bar label="Opanowane fiszki" value={count(k, totals.cards)} total={totals.cards.length} />
      <Bar label={proofsLabel} value={count(p, totals.proofs)} total={totals.proofs.length} />
      <Bar label="Pytania teoretyczne" value={count(th, totals.theory)} total={totals.theory.length} />
      <Bar label="Zadania" value={count(ta, totals.tasks)} total={totals.tasks.length} />
    </div>
  );
}
