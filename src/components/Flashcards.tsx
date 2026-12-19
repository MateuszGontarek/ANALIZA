"use client";
import { useEffect, useMemo, useState } from "react";
import type { Card } from "@/lib/content";
import { KEYS, useStoredSet } from "@/lib/storage";
import Html from "./Html";

const KIND_FILTERS = [
  { v: "", l: "Wszystko" },
  { v: "def", l: "Definicje" },
  { v: "tw", l: "Twierdzenia, lematy, wnioski" },
  { v: "required", l: "Dowody wymagane" },
];

function shuffle<T>(a: T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function Flashcards({ cards }: { cards: Card[] }) {
  const known = useStoredSet(KEYS.known);
  const unknown = useStoredSet(KEYS.unknown);
  const lectures = useMemo(() => [...new Set(cards.map((c) => c.lecture))].sort((a, b) => a - b), [cards]);
  const [selLect, setSelLect] = useState<number[]>([]);
  const [kind, setKind] = useState("");
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [order, setOrder] = useState<string[] | null>(null);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showProof, setShowProof] = useState(false);

  const deck = useMemo(() => {
    const filtered = cards.filter(
      (c) =>
        (selLect.length === 0 || selLect.includes(c.lecture)) &&
        (!kind || (kind === "required" ? c.required : kind === "def" ? c.kind === "def" : c.kind !== "def")) &&
        (!onlyUnknown || !known.has(c.id)),
    );
    if (!order) return filtered;
    const byId = new Map(filtered.map((c) => [c.id, c]));
    return order.map((id) => byId.get(id)).filter(Boolean) as Card[];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards, selLect, kind, onlyUnknown, order]);

  const resetView = () => {
    setPos(0);
    setFlipped(false);
    setShowProof(false);
  };

  const card = deck[Math.min(pos, deck.length - 1)];
  const go = (d: number) => {
    setPos((p) => Math.max(0, Math.min(deck.length - 1, p + d)));
    setFlipped(false);
    setShowProof(false);
  };
  const mark = (ok: boolean) => {
    if (!card) return;
    known.set(card.id, ok);
    unknown.set(card.id, !ok);
    if (onlyUnknown && ok) {
      setFlipped(false);
      setShowProof(false);
    } else go(1);
  };

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === "SELECT") return;
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  const knownCount = cards.filter((c) => known.has(c.id)).length;

  return (
    <div>
      <div className="no-print mb-3 flex flex-wrap gap-1.5">
        {lectures.map((l) => {
          const on = selLect.includes(l);
          return (
            <button
              key={l}
              onClick={() => (setSelLect(on ? selLect.filter((x) => x !== l) : [...selLect, l]), resetView())}
              className={`rounded-md border px-2.5 py-1 text-sm ${on ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
            >
              W{l}
            </button>
          );
        })}
        {selLect.length > 0 && (
          <button onClick={() => (setSelLect([]), resetView())} className="px-2 text-sm text-muted underline">
            wszystkie wykłady
          </button>
        )}
      </div>
      <div className="no-print mb-4 flex flex-wrap items-center gap-2 text-sm">
        <select value={kind} onChange={(e) => (setKind(e.target.value), resetView())} className="rounded-lg border border-line bg-panel px-2 py-1.5">
          {KIND_FILTERS.map((k) => (
            <option key={k.v} value={k.v}>
              {k.l}
            </option>
          ))}
        </select>
        <label className="flex items-center gap-1.5 text-muted">
          <input type="checkbox" checked={onlyUnknown} onChange={(e) => (setOnlyUnknown(e.target.checked), resetView())} /> tylko nieopanowane
        </label>
        <button onClick={() => (setOrder(order ? null : shuffle(cards.map((c) => c.id))), resetView())} className="rounded-lg border border-line px-2.5 py-1.5">
          {order ? "Kolejność z wykładu" : "Przetasuj"}
        </button>
        <span className="ml-auto text-muted">
          Opanowane: {knownCount}/{cards.length}
          {knownCount > 0 && (
            <button onClick={() => (known.reset(), unknown.reset())} className="ml-2 underline">
              reset
            </button>
          )}
        </span>
      </div>

      {!card ? (
        <p className="rounded-xl border border-line bg-panel p-8 text-center text-muted">
          {onlyUnknown ? "🎉 Wszystkie fiszki z tego wyboru opanowane!" : "Brak fiszek dla wybranych filtrów."}
        </p>
      ) : (
        <>
          <div className="mb-2 flex items-center justify-between text-sm text-muted">
            <span>
              {Math.min(pos, deck.length - 1) + 1} / {deck.length} · Wykład {card.lecture} · {card.kindLabel}
              {card.required && <span className="ml-2 font-medium text-[var(--tw)]">dowód wymagany</span>}
            </span>
            {known.has(card.id) ? <span className="text-ok">✓ znam</span> : unknown.has(card.id) ? <span className="text-bad">✗ do powtórki</span> : null}
          </div>
          <div
            onClick={() => !flipped && setFlipped(true)}
            className={`min-h-[16rem] rounded-2xl border-2 bg-panel p-6 ${flipped ? "border-accent/40" : "cursor-pointer border-line hover:border-accent/40"}`}
          >
            <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">{flipped ? "Treść" : "Pytanie"}</div>
            {!flipped ? (
              <>
                <Html html={card.front} className="text-lg font-medium" />
                <p className="mt-6 text-sm text-muted">Spróbuj sformułować z pamięci, potem kliknij kartę (lub spacja).</p>
              </>
            ) : (
              <>
                <div className="mb-2 font-semibold">{card.title}</div>
                <Html html={card.back} />
                {card.proof && (
                  <div className="mt-4">
                    <button onClick={() => setShowProof(!showProof)} className="text-sm text-accent underline">
                      {showProof ? "Ukryj dowód" : "Pokaż dowód"}
                    </button>
                    {showProof && (
                      <section className="block block-dowod">
                        <Html html={card.proof} className="block-body" />
                      </section>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
          <div className="no-print mt-4 flex flex-wrap items-center gap-2">
            <button onClick={() => go(-1)} className="rounded-lg border border-line px-3 py-2" aria-label="Poprzednia">
              ←
            </button>
            {flipped ? (
              <>
                <button onClick={() => mark(false)} className="flex-1 rounded-lg border border-bad/50 bg-bad/10 px-3 py-2 font-medium text-bad">
                  Nie znam
                </button>
                <button onClick={() => mark(true)} className="flex-1 rounded-lg border border-ok/50 bg-ok/10 px-3 py-2 font-medium text-ok">
                  Znam
                </button>
              </>
            ) : (
              <button onClick={() => setFlipped(true)} className="flex-1 rounded-lg bg-accent px-3 py-2 font-medium text-white">
                Odkryj
              </button>
            )}
            <button onClick={() => go(1)} className="rounded-lg border border-line px-3 py-2" aria-label="Następna">
              →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
