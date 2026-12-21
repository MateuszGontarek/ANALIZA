"use client";
import { useEffect, useMemo, useState } from "react";
import type { Item } from "@/lib/content";
import type { Subject } from "@/data/subjects";
import Html from "./Html";

type Mode = "teoria" | "zadania";

function pick<T>(arr: T[], n: number): T[] {
  const r = [...arr];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r.slice(0, n);
}

export default function ExamSim({ theory, tasks, config }: { theory: Item[]; tasks: Item[]; config: Subject["exam"] }) {
  const [mode, setMode] = useState<Mode>("teoria");
  const pool = mode === "teoria" ? theory : tasks;
  const lectures = useMemo(() => [...new Set(pool.flatMap((i) => i.lectures))].sort((a, b) => a - b), [pool]);
  const [sel, setSel] = useState<number[]>([]);
  const [count, setCount] = useState(config.teoria.count);
  const [minutes, setMinutes] = useState(config.teoria.minutes);
  const [exam, setExam] = useState<Item[] | null>(null);
  const [end, setEnd] = useState(0);
  const [now, setNow] = useState(0);
  const [finished, setFinished] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [score, setScore] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!exam || finished) return;
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= end) setFinished(true);
    }, 1000);
    return () => clearInterval(t);
  }, [exam, finished, end]);

  const left = Math.max(0, end - now);

  const eligible = pool.filter((i) => sel.length === 0 || (i.lectures.length > 0 && i.lectures.every((l) => sel.includes(l))));

  const start = () => {
    setExam(pick(eligible, count));
    setEnd(Date.now() + minutes * 60_000);
    setNow(Date.now());
    setFinished(false);
    setNotes({});
    setScore({});
    window.scrollTo(0, 0);
  };

  if (!exam) {
    return (
      <div className="space-y-5 rounded-xl border border-line bg-panel p-5">
        <div className="flex gap-2">
          {(["teoria", "zadania"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setSel([]);
                setCount(config[m].count);
                setMinutes(config[m].minutes);
              }}
              className={`rounded-lg border px-4 py-2 font-medium ${mode === m ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
            >
              {config[m].label}
            </button>
          ))}
        </div>
        <div>
          <div className="mb-1.5 text-sm font-medium">Zakres wykładów (puste = wszystkie)</div>
          <div className="flex flex-wrap gap-1.5">
            {lectures.map((l) => {
              const on = sel.includes(l);
              return (
                <button
                  key={l}
                  onClick={() => setSel(on ? sel.filter((x) => x !== l) : [...sel, l])}
                  className={`rounded-md border px-2.5 py-1 text-sm ${on ? "border-accent bg-accent-soft text-accent" : "border-line text-muted"}`}
                >
                  W{l}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-xs text-muted">Losowane są tylko pytania, których cały materiał mieści się w zaznaczonych wykładach.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2">
            Liczba pytań
            <input type="number" min={1} max={20} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-16 rounded border border-line bg-bg px-2 py-1" />
          </label>
          <label className="flex items-center gap-2">
            Czas (min)
            <input type="number" min={5} max={240} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-20 rounded border border-line bg-bg px-2 py-1" />
          </label>
          <span className="text-muted">Dostępne pytania: {eligible.length}</span>
        </div>
        <button disabled={eligible.length === 0} onClick={start} className="rounded-lg bg-accent px-5 py-2.5 font-semibold text-white disabled:opacity-40">
          Rozpocznij egzamin
        </button>
      </div>
    );
  }

  const mm = Math.floor(left / 60000);
  const ss = Math.floor((left % 60000) / 1000);
  const { grades } = config[mode];
  const max = Math.max(...grades.map((g) => g.v));
  const total = Object.values(score).reduce((a, b) => a + b, 0);

  return (
    <div>
      <div className="sticky top-14 z-10 mb-4 flex items-center gap-3 rounded-xl border border-line bg-panel/95 px-4 py-2 backdrop-blur">
        {finished ? (
          <span className="font-semibold">Koniec – sprawdź odpowiedzi i oceń się</span>
        ) : (
          <span className={`font-mono text-lg font-semibold ${left < 5 * 60000 ? "text-bad" : ""}`}>
            ⏱ {mm}:{String(ss).padStart(2, "0")}
          </span>
        )}
        <span className="ml-auto flex gap-2">
          {!finished && (
            <button onClick={() => setFinished(true)} className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white">
              Zakończ i pokaż odpowiedzi
            </button>
          )}
          <button onClick={() => setExam(null)} className="rounded-lg border border-line px-3 py-1.5 text-sm">
            Nowy egzamin
          </button>
        </span>
      </div>
      {finished && (
        <p className="mb-4 rounded-lg bg-accent-soft px-4 py-2 text-sm">
          Samoocena: <b>{total.toLocaleString("pl")}</b> / {(exam.length * max).toLocaleString("pl")} pkt. Oceń każdą odpowiedź przyciskami pod zadaniem.
        </p>
      )}
      <div className="space-y-5">
        {exam.map((it, n) => (
          <article key={it.id} className="rounded-xl border border-line bg-panel p-5">
            <div className="mb-2 text-sm text-muted">
              {mode === "teoria" ? "Pytanie" : "Zadanie"} {n + 1}
              {finished && <> · źródło: {it.setTitle}</>}
            </div>
            <Html html={it.statement} className="item-statement" />
            <textarea
              disabled={finished}
              value={notes[it.id] ?? ""}
              onChange={(e) => setNotes({ ...notes, [it.id]: e.target.value })}
              placeholder="Szkic odpowiedzi (opcjonalnie – najlepiej pisz na kartce)"
              className="mt-3 w-full rounded-lg border border-line bg-bg p-2 text-sm"
              rows={3}
            />
            {finished && (
              <>
                {it.parts
                  .filter((p) => p.kind !== "wskazowka")
                  .map((p, i) => (
                    <details key={i} className={`block block-${p.kind}`} open={p.kind === "odpowiedz"}>
                      <summary className="block-head">
                        <strong>{p.label}</strong>
                      </summary>
                      <Html html={p.html} className="block-body" />
                    </details>
                  ))}
                <div className="mt-3 flex items-center gap-2 text-sm">
                  Ocena:
                  {grades.map(({ v, label }) => (
                    <button
                      key={v}
                      onClick={() => setScore({ ...score, [it.id]: v })}
                      className={`rounded-md border px-3 py-1 ${score[it.id] === v ? "border-accent bg-accent-soft text-accent" : "border-line"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
