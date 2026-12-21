"use client";
import { useMemo, useState } from "react";
import { useStoredSet } from "@/lib/storage";
import { KEYS } from "@/lib/keys";
import Html from "./Html";

export type DrillCard = { id: string; cat: string; q: string; a: string };

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Drill({ cards, cats }: { cards: DrillCard[]; cats: Record<string, string> }) {
  const known = useStoredSet(KEYS.formulas);
  const [sel, setSel] = useState<string[]>([]);
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [order, setOrder] = useState<string[]>(() => cards.map((c) => c.id));
  const [pos, setPos] = useState(0);
  const [shown, setShown] = useState(false);

  const deck = useMemo(() => {
    const byId = new Map(cards.map((c) => [c.id, c]));
    return order
      .map((id) => byId.get(id)!)
      .filter((c) => (sel.length === 0 || sel.includes(c.cat)) && (!onlyUnknown || !known.has(c.id)));
  }, [cards, order, sel, onlyUnknown, known]);

  const reset = () => {
    setPos(0);
    setShown(false);
  };
  const card = deck[Math.min(pos, deck.length - 1)];
  const next = () => {
    setPos((p) => (p + 1 >= deck.length ? 0 : p + 1));
    setShown(false);
  };
  const mark = (ok: boolean) => {
    if (!card) return;
    known.set(card.id, ok);
    if (onlyUnknown && ok) setShown(false);
    else next();
  };
  const knownCount = cards.filter((c) => known.has(c.id)).length;

  return (
    <div className="rounded-xl border border-line bg-panel p-4 sm:p-5">
      <div className="no-print mb-3 flex flex-wrap gap-1.5">
        {Object.entries(cats).map(([k, label]) => {
          const on = sel.includes(k);
          return (
            <button
              key={k}
              onClick={() => (setSel(on ? sel.filter((x) => x !== k) : [...sel, k]), reset())}
              className={`rounded-md border px-2.5 py-1 text-sm ${on ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className="no-print mb-4 flex flex-wrap items-center gap-2 text-sm">
        <label className="flex items-center gap-1.5 text-muted">
          <input type="checkbox" checked={onlyUnknown} onChange={(e) => (setOnlyUnknown(e.target.checked), reset())} /> tylko nieopanowane
        </label>
        <button onClick={() => (setOrder(shuffle(cards.map((c) => c.id))), reset())} className="rounded-lg border border-line px-2.5 py-1.5">
          Przetasuj
        </button>
        <span className="ml-auto text-muted">
          Opanowane: {knownCount}/{cards.length}
          {knownCount > 0 && (
            <button onClick={() => known.reset()} className="ml-2 underline">
              reset
            </button>
          )}
        </span>
      </div>
      {!card ? (
        <p className="py-8 text-center text-muted">{onlyUnknown ? "🎉 Wszystko z tego wyboru opanowane!" : "Brak pytań."}</p>
      ) : (
        <>
          <div className="mb-2 text-sm text-muted">
            {Math.min(pos, deck.length - 1) + 1} / {deck.length} · {cats[card.cat]}
            {known.has(card.id) && <span className="ml-2 text-ok">✓ znam</span>}
          </div>
          <div onClick={() => setShown(true)} className={`min-h-[9rem] rounded-xl border-2 p-5 ${shown ? "border-accent/40" : "cursor-pointer border-line"}`}>
            <Html html={card.q} className="text-xl" />
            {shown ? (
              <div className="mt-4 border-t border-line pt-3">
                <Html html={card.a} className="text-lg" />
              </div>
            ) : (
              <p className="mt-4 text-sm text-muted">Policz na kartce, potem kliknij, by sprawdzić.</p>
            )}
          </div>
          <div className="no-print mt-3 flex gap-2">
            {shown ? (
              <>
                <button onClick={() => mark(false)} className="flex-1 rounded-lg border border-bad/50 bg-bad/10 px-3 py-2 font-medium text-bad">
                  Pomyliłem się
                </button>
                <button onClick={() => mark(true)} className="flex-1 rounded-lg border border-ok/50 bg-ok/10 px-3 py-2 font-medium text-ok">
                  Dobrze
                </button>
              </>
            ) : (
              <button onClick={() => setShown(true)} className="flex-1 rounded-lg bg-accent px-3 py-2 font-medium text-white">
                Pokaż odpowiedź
              </button>
            )}
            <button onClick={next} className="rounded-lg border border-line px-3 py-2" aria-label="Następne">
              →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
