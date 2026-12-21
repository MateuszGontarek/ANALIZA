"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import type { Item } from "@/lib/content";
import { useStoredSet } from "@/lib/storage";
import { useSubject } from "./SubjectProvider";
import Html from "./Html";

const PART_STYLE: Record<string, string> = {
  wskazowka: "block-wskazowka",
  odpowiedz: "block-odpowiedz",
  rozwiazanie: "block-rozwiazanie",
};

function ItemView({ item, store, showSet, doneLabel }: { item: Item; store: string; showSet: boolean; doneLabel: string }) {
  const [shown, setShown] = useState(0);
  const subject = useSubject();
  const done = useStoredSet(store);
  const isDone = done.has(item.id);
  const next = item.parts[shown];
  return (
    <article id={item.id} className={`rounded-xl border bg-panel p-4 sm:p-5 ${isDone ? "border-ok/50" : "border-line"}`}>
      <header className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-semibold">{item.title}</h3>
        {showSet && (
          <Link href={`/${subject}/${store === "theory-done" ? "teoria" : "zadania"}/${item.set}`} className="text-xs text-muted hover:text-fg">
            {item.setTitle}
          </Link>
        )}
        {item.repeat && <span className="rounded-full bg-accent-soft px-2 text-xs text-accent">powtarza się</span>}
        {item.lectures.length > 0 && <span className="text-xs text-muted">wykł. {item.lectures.join(", ")}</span>}
      </header>
      <Html html={item.statement} className="item-statement" />
      {item.parts.slice(0, shown).map((p, i) => (
        <section key={i} className={`block ${PART_STYLE[p.kind] ?? ""}`}>
          <div className="block-head">
            <strong>{p.label}</strong>
          </div>
          <Html html={p.html} className="block-body" />
        </section>
      ))}
      <div className="no-print mt-3 flex flex-wrap items-center gap-2">
        {next && (
          <button onClick={() => setShown(shown + 1)} className="rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white hover:opacity-90">
            Pokaż: {next.label.toLowerCase()}
          </button>
        )}
        {shown < item.parts.length - 1 && (
          <button onClick={() => setShown(item.parts.length)} className="rounded-lg border border-line px-3 py-1.5 text-sm text-muted hover:text-fg">
            Pokaż wszystko
          </button>
        )}
        {shown > 0 && (
          <button onClick={() => setShown(0)} className="rounded-lg px-2 py-1.5 text-sm text-muted hover:text-fg">
            Ukryj
          </button>
        )}
        <button
          onClick={() => done.set(item.id, !isDone)}
          className={`ml-auto rounded-full border px-3 py-1 text-sm ${isDone ? "border-ok bg-ok/10 text-ok" : "border-line text-muted hover:text-fg"}`}
        >
          {isDone ? `✓ ${doneLabel}` : `○ ${doneLabel}`}
        </button>
      </div>
    </article>
  );
}

export default function ItemBrowser({
  items,
  store,
  topics,
  showSet = false,
  doneLabel = "Zrobione",
}: {
  items: Item[];
  store: string;
  topics?: Record<string, string>;
  showSet?: boolean;
  doneLabel?: string;
}) {
  const [topic, setTopic] = useState("");
  const [lecture, setLecture] = useState(0);
  const [hideDone, setHideDone] = useState(false);
  const done = useStoredSet(store);

  const availTopics = useMemo(() => [...new Set(items.flatMap((i) => i.topics))], [items]);
  const availLectures = useMemo(() => [...new Set(items.flatMap((i) => i.lectures))].sort((a, b) => a - b), [items]);

  const list = items.filter(
    (i) =>
      (!topic || i.topics.includes(topic)) &&
      (!lecture || i.lectures.includes(lecture)) &&
      (!hideDone || !done.has(i.id)),
  );
  const doneCount = items.filter((i) => done.has(i.id)).length;

  return (
    <div>
      <div className="no-print mb-4 flex flex-wrap items-center gap-2 text-sm">
        {topics && availTopics.length > 1 && (
          <select value={topic} onChange={(e) => setTopic(e.target.value)} className="rounded-lg border border-line bg-panel px-2 py-1.5">
            <option value="">Wszystkie tematy</option>
            {availTopics.map((t) => (
              <option key={t} value={t}>
                {topics[t] ?? t}
              </option>
            ))}
          </select>
        )}
        {availLectures.length > 1 && (
          <select value={lecture} onChange={(e) => setLecture(Number(e.target.value))} className="rounded-lg border border-line bg-panel px-2 py-1.5">
            <option value={0}>Wszystkie wykłady</option>
            {availLectures.map((l) => (
              <option key={l} value={l}>
                Wykład {l}
              </option>
            ))}
          </select>
        )}
        <label className="flex items-center gap-1.5 text-muted">
          <input type="checkbox" checked={hideDone} onChange={(e) => setHideDone(e.target.checked)} /> ukryj zrobione
        </label>
        <span className="ml-auto text-muted">
          {doneCount}/{items.length} zrobione · pokazano {list.length}
        </span>
      </div>
      <div className="space-y-4">
        {list.map((i) => (
          <ItemView key={i.id} item={i} store={store} showSet={showSet} doneLabel={doneLabel} />
        ))}
        {list.length === 0 && <p className="text-muted">Brak pozycji dla wybranych filtrów.</p>}
      </div>
    </div>
  );
}
