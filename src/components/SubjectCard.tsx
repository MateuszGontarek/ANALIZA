"use client";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import type { Subject } from "@/data/subjects";
import type { Totals } from "@/lib/totals";
import { KEYS, LAST_SUBJECT } from "@/lib/keys";
import { plural } from "@/lib/plural";
import { useStoredSet } from "@/lib/storage";
import SubjectProvider from "./SubjectProvider";

const subscribe = () => () => {};
const readLast = () => {
  try {
    return localStorage.getItem(LAST_SUBJECT);
  } catch {
    return null;
  }
};

function CardBody({ subject, totals }: { subject: Subject; totals: Totals }) {
  const last = useSyncExternalStore(subscribe, readLast, () => null) === subject.id;
  const sets = [
    [useStoredSet(KEYS.lectures), totals.lectures],
    [useStoredSet(KEYS.known), totals.cards],
    [useStoredSet(KEYS.proofs), totals.proofs],
    [useStoredSet(KEYS.theory), totals.theory],
    [useStoredSet(KEYS.tasks), totals.tasks],
  ] as const;
  const all = sets.reduce((n, [, ids]) => n + ids.length, 0);
  const done = sets.reduce((n, [s, ids]) => n + ids.filter((i) => s.has(i)).length, 0);
  const pct = all ? Math.round((done / all) * 100) : 0;
  return (
    <Link
      href={`/${subject.id}`}
      data-subject={subject.id}
      className="group flex flex-col rounded-2xl border-2 border-line bg-panel p-6 transition hover:border-accent hover:shadow-md focus-visible:border-accent focus-visible:outline-none"
    >
      <div className="flex items-start justify-between">
        <span aria-hidden className="flex h-14 w-14 items-center justify-center rounded-xl bg-accent-soft text-3xl font-semibold text-accent">
          {subject.icon}
        </span>
        {last && <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">ostatnio</span>}
      </div>
      <h2 className="mt-4 text-xl font-bold leading-snug">{subject.name}</h2>
      <p className="mt-1 text-sm text-muted">{subject.tagline}</p>
      <p className="mt-3 text-sm text-muted">
        {[
          plural(totals.lectures.length, "wykład", "wykłady", "wykładów"),
          plural(totals.cards.length, "fiszka", "fiszki", "fiszek"),
          plural(totals.theory.length, "pytanie", "pytania", "pytań"),
          plural(totals.tasks.length, "zadanie", "zadania", "zadań"),
        ].join(" · ")}
      </p>
      <div className="mt-auto pt-5">
        <div className="mb-1 flex justify-between text-sm">
          <span>Postęp</span>
          <span className="text-muted">{pct}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-accent" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-4 font-semibold text-accent">{done > 0 ? "Kontynuuj" : "Zacznij"} →</div>
      </div>
    </Link>
  );
}

export default function SubjectCard(props: { subject: Subject; totals: Totals }) {
  return (
    <SubjectProvider id={props.subject.id}>
      <CardBody {...props} />
    </SubjectProvider>
  );
}
