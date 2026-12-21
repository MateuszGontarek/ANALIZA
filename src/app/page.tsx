import Link from "next/link";
import { getCards, getLectures, getRequiredProofs, getTasks, getTheory } from "@/lib/content";
import { WYMAGANIA_OPIS } from "@/data/wymagania";
import Progress from "@/components/Progress";
import { DoneDot } from "@/components/DoneToggle";
import { KEYS } from "@/lib/keys";

const TILES = [
  { href: "/wyklady", t: "Wykłady", d: "Pełne notatki: definicje, twierdzenia, przykłady, dowody." },
  { href: "/dowody", t: "Dowody wymagane", d: "Lista dowodów z wymagań egzaminacyjnych." },
  { href: "/fiszki", t: "Fiszki", d: "Definicje i twierdzenia do powtarzania z pamięci." },
  { href: "/teoria", t: "Pytania teoretyczne", d: "Pytania z dawnych egzaminów z odpowiedziami." },
  { href: "/zadania", t: "Zadania", d: "Egzaminy i zestawy: wskazówki krok po kroku i rozwiązania." },
  { href: "/wzory", t: "Wzory: pochodne i całki", d: "Pochodne funkcji trygonometrycznych, cyklometrycznych, aˣ i odwracanie ich w całkach – z treningiem." },
  { href: "/metody", t: "Ściąga z metod", d: "Jak rozwiązywać typowe zadania egzaminacyjne." },
  { href: "/egzamin", t: "Egzamin próbny", d: "Losowy zestaw z limitem czasu i samooceną." },
];

export default function Home() {
  const lectures = getLectures();
  const ready = lectures.filter((l) => l.status === "gotowy");
  const cards = getCards();
  const proofs = getRequiredProofs();
  const theory = getTheory().items;
  const tasks = getTasks().items;
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Analiza Matematyczna I</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Materiały do nauki na egzamin: część teoretyczna (definicje, twierdzenia, dowody) i część zadaniowa. Postęp zapisuje się w tej przeglądarce.
        </p>
      </section>

      <section className="rounded-xl border border-line bg-panel p-5">
        <h2 className="mb-4 font-semibold">Twój postęp</h2>
        <Progress
          totals={{
            lectures: ready.length,
            cards: cards.length,
            proofs: proofs.length,
            theory: theory.length,
            tasks: tasks.length,
            ids: { cards: cards.map((c) => c.id), proofs: proofs.map((p) => p.id), theory: theory.map((t) => t.id), tasks: tasks.map((t) => t.id) },
          }}
        />
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TILES.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-xl border border-line bg-panel p-4 transition hover:border-accent/50 hover:shadow-sm">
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
              <Link href={`/wyklady/${l.slug}`} className="flex items-baseline gap-3 px-4 py-2.5 hover:bg-accent-soft/50">
                <span className="w-8 shrink-0 font-mono text-sm text-muted">{l.number}.</span>
                <span className={l.status === "planowany" ? "text-muted" : ""}>{l.title}</span>
                {l.status === "planowany" && <span className="rounded-full bg-amber-500/15 px-2 text-xs text-amber-700 dark:text-amber-300">wkrótce</span>}
                <span className="ml-auto">
                  <DoneDot store={KEYS.lectures} id={l.slug} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="text-sm text-muted">
        <h2 className="mb-1 font-semibold text-fg">Wymagania egzaminacyjne</h2>
        <p>{WYMAGANIA_OPIS}</p>
      </section>
    </div>
  );
}
