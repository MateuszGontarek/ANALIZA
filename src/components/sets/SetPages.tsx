import { plural } from "@/lib/plural";
import Link from "next/link";
import type { SubjectId } from "@/data/subjects";
import type { Item, ItemSetMeta } from "@/lib/content";
import { TOPICS, unique } from "@/lib/content";
import ItemBrowser from "@/components/ItemBrowser";
import { Disclaimer, PageHead } from "@/components/ui";

const KIND_LABEL: Record<string, string> = { egzamin: "Egzaminy", zestaw: "Zestawy ćwiczeniowe", wzorcowy: "Zestawy wzorcowe", kolokwium: "Kolokwia", przykladowy: "Zestaw przykładowy (wymagania 2026/27)" };

export function SetIndex({
  subject,
  base,
  title,
  intro,
  sets,
  items,
  store,
  doneLabel,
}: {
  subject: SubjectId;
  base: string;
  title: string;
  intro: string;
  sets: ItemSetMeta[];
  items: Item[];
  store: string;
  doneLabel: string;
}) {
  const sorted = [...sets].sort((a, b) => b.slug.localeCompare(a.slug));
  const groups = [...new Set(sorted.map((s) => s.kind))];
  return (
    <>
      <PageHead title={title}>{intro}</PageHead>
      <div className="mb-6">
        <Disclaimer />
      </div>
      {groups.map((g) => (
        <section key={g} className="mb-8">
          <h2 className="mb-3 text-lg font-semibold">{KIND_LABEL[g] ?? g}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {sorted
              .filter((s) => s.kind === g)
              .map((s) => (
                <Link key={s.slug} href={`/${subject}/${base}/${s.slug}`} className="rounded-xl border border-line bg-panel p-4 transition hover:border-accent/50">
                  <div className="font-semibold">{s.title}</div>
                  <div className="mt-1 text-sm text-muted">
                    {base === "teoria" ? plural(s.count, "pytanie", "pytania", "pytań") : plural(s.count, "zadanie", "zadania", "zadań")}
                    {s.source && <> · {s.source}</>}
                  </div>
                </Link>
              ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className="mb-1 text-lg font-semibold">Wszystkie {base === "teoria" ? "pytania" : "zadania"} – filtruj</h2>
        <p className="mb-4 text-sm text-muted">Wybierz temat lub wykład, żeby ćwiczyć konkretny typ.</p>
        <ItemBrowser items={unique(items)} store={store} topics={TOPICS[subject]} showSet doneLabel={doneLabel} />
      </section>
    </>
  );
}

export function SetDetail({
  subject,
  base,
  baseTitle,
  set,
  items,
  store,
  doneLabel,
}: {
  subject: SubjectId;
  base: string;
  baseTitle: string;
  set: ItemSetMeta;
  items: Item[];
  store: string;
  doneLabel: string;
}) {
  return (
    <>
      <PageHead title={set.title} back={{ href: `/${subject}/${base}`, label: baseTitle }}>
        {set.source && <span>{set.source}</span>}
        {set.note && <span className="block text-sm">{set.note}</span>}
      </PageHead>
      <div className="mb-5">
        <Disclaimer />
      </div>
      <ItemBrowser items={items} store={store} topics={TOPICS[subject]} doneLabel={doneLabel} />
    </>
  );
}
