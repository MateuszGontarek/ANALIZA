import Link from "next/link";
import type { Metadata } from "next";
import { getCards, getLectures } from "@/lib/content";
import { REQUIRED } from "@/data/proofs";
import { subjectFrom, type SubjectParams } from "@/lib/subject";
import Html from "@/components/Html";
import DoneToggle from "@/components/DoneToggle";
import { PageHead } from "@/components/ui";
import { KEYS } from "@/lib/keys";

export async function generateMetadata({ params }: SubjectParams): Promise<Metadata> {
  return { title: (await subjectFrom(params)).tiles.dowody[0] };
}

export default async function Proofs({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const cards = new Map(getCards(subject.id).map((c) => [c.id, c]));
  const slugs = new Map(getLectures(subject.id).map((l) => [l.number, l.slug]));
  return (
    <>
      <PageHead title={subject.proofs.title}>
        {subject.proofs.intro}
      </PageHead>
      <div className="space-y-4">
        {REQUIRED[subject.id].map((d, n) => {
          const c = d.ref ? cards.get(d.ref) : undefined;
          return (
            <article key={n} id={d.ref} className="rounded-xl border border-line bg-panel p-5">
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-sm text-muted">{n + 1}.</span>
                <h2 className="font-semibold">{d.label}</h2>
                {d.lecture && (
                  <Link href={`/${subject.id}/wyklady/${slugs.get(d.lecture)}#${d.ref}`} className="text-sm text-accent">
                    Wykład {d.lecture} →
                  </Link>
                )}
                {c && (
                  <span className="ml-auto">
                    <DoneToggle store={KEYS.proofs} id={c.id} label="Umiem" />
                  </span>
                )}
              </div>
              {c ? (
                <>
                  <section className="block block-tw">
                    <div className="block-head">
                      <strong>{c.title}</strong>
                    </div>
                    <Html html={c.back} className="block-body" />
                  </section>
                  {c.proof && (
                    <details className="block block-dowod">
                      <summary className="block-head">
                        <strong>Dowód</strong>
                      </summary>
                      <Html html={c.proof} className="block-body" />
                    </details>
                  )}
                </>
              ) : (
                <p className="mt-2 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/5 px-3 py-2 text-sm text-muted">{d.note}</p>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
