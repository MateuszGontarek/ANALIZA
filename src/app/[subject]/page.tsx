import Link from "next/link";
import type { Metadata } from "next";
import { getLectures } from "@/lib/content";
import { getTotals } from "@/lib/totals";
import type { Subject } from "@/data/subjects";
import { subjectFrom, type SubjectParams } from "@/lib/subject";
import { LectureBadge } from "@/components/ui";
import Progress from "@/components/Progress";
import { DoneDot } from "@/components/DoneToggle";
import { KEYS } from "@/lib/keys";

const tiles = (s: Subject) => [
  { href: "/wyklady", t: "Wykłady", d: "Pełne notatki: definicje, twierdzenia, przykłady, dowody." },
  { href: "/dowody", t: s.tiles.dowody[0], d: s.tiles.dowody[1] },
  { href: "/fiszki", t: "Fiszki", d: "Definicje i twierdzenia do powtarzania z pamięci." },
  { href: "/teoria", t: "Pytania teoretyczne", d: s.tiles.teoria },
  { href: "/zadania", t: "Zadania", d: s.tiles.zadania },
  { href: "/wzory", t: s.tiles.wzory[0], d: s.tiles.wzory[1] },
  { href: "/metody", t: "Ściąga z metod", d: "Jak rozwiązywać typowe zadania egzaminacyjne." },
  { href: "/egzamin", t: "Egzamin próbny", d: "Losowy zestaw z limitem czasu i samooceną." },
];

export async function generateMetadata({ params }: SubjectParams): Promise<Metadata> {
  const s = await subjectFrom(params);
  return { title: { absolute: `${s.name} – nauka do egzaminu` } };
}

export default async function Home({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const lectures = getLectures(subject.id);
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{subject.name}</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Materiały do nauki na egzamin: część teoretyczna (definicje, twierdzenia, dowody) i część zadaniowa. Postęp zapisuje się w tej przeglądarce.
        </p>
      </section>

      <section className="rounded-xl border border-line bg-panel p-5">
        <h2 className="mb-4 font-semibold">Twój postęp</h2>
        <Progress totals={getTotals(subject.id)} proofsLabel={subject.proofs.progress} />
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles(subject).map((t) => (
          <Link key={t.href} href={`/${subject.id}${t.href}`} className="rounded-xl border border-line bg-panel p-4 transition hover:border-accent/50 hover:shadow-sm">
            <div className="font-semibold">{t.t}</div>
            <div className="mt-1 text-sm text-muted">{t.d}</div>
          </Link>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Wykłady</h2>
        <ol className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-panel">
          {lectures.map((l) => (
            <li key={l.slug}>
              <Link href={`/${subject.id}/wyklady/${l.slug}`} className="flex items-baseline gap-3 px-4 py-2.5 hover:bg-accent-soft/50">
                <span className="w-8 shrink-0 font-mono text-sm text-muted">{l.number}.</span>
                <span className={l.status === "planowany" ? "text-muted" : ""}>{l.title}</span>
                <LectureBadge status={l.status} />
                <span className="ml-auto">
                  <DoneDot store={KEYS.lectures} id={l.slug} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="text-sm text-muted">
        <h2 className="mb-1 font-semibold text-fg">O egzaminie</h2>
        <p>{subject.requirements}</p>
      </section>
    </div>
  );
}
