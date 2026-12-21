import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLecture, getLectures } from "@/lib/content";
import Html from "@/components/Html";
import DoneToggle from "@/components/DoneToggle";
import { PageHead } from "@/components/ui";
import { subjectFrom, type SubjectSlugParams } from "@/lib/subject";
import { SUBJECT_IDS } from "@/data/subjects";
import { KEYS } from "@/lib/keys";

export function generateStaticParams() {
  return SUBJECT_IDS.flatMap((subject) => getLectures(subject).map((l) => ({ subject, slug: l.slug })));
}

export async function generateMetadata({ params }: SubjectSlugParams): Promise<Metadata> {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  const l = getLecture(subject.id, slug);
  return { title: l ? `Wykład ${l.number}` : "Wykład" };
}

export default async function LecturePage({ params }: SubjectSlugParams) {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  const lecture = getLecture(subject.id, slug);
  if (!lecture) notFound();
  const all = getLectures(subject.id);
  const i = all.findIndex((l) => l.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const planned = lecture.status === "planowany";

  return (
    <>
      <PageHead title={`${lecture.number}. ${lecture.title}`} back={{ href: `/${subject.id}/wyklady`, label: "Wykłady" }}>
        {lecture.topics.length > 0 && <span>{lecture.topics.join(" · ")}</span>}
      </PageHead>

      {planned ? (
        <div className="rounded-xl border border-dashed border-amber-500/50 bg-amber-500/5 p-5">
          <p className="font-medium">Ten wykład jeszcze się nie odbył.</p>
          <p className="mt-1 text-sm text-muted">
            {lecture.summary ?? "Treść zostanie dodana po wykładzie."} Przewidywane tematy (na podstawie programu i egzaminów z poprzednich lat):
          </p>
          <ul className="mt-2 list-disc pl-6 text-sm">
            {lecture.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {lecture.html.trim() && <Html html={lecture.html} className="mt-4" />}
        </div>
      ) : (
        <>
          <div className="no-print mb-4">
            <DoneToggle store={KEYS.lectures} id={lecture.slug} label="Oznacz jako przerobiony" doneLabel="Przerobiony" />
          </div>
          {lecture.status === "uzupelnienie" && (
            <p className="mb-4 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm">
              Uzupełnienie: do tego tematu nie było slajdów z wykładu, więc to własne opracowanie na podstawie zestawów i dawnych egzaminów. Numeracja i oznaczenia na wykładzie mogą być inne.
            </p>
          )}
          <Html html={lecture.html} />
        </>
      )}

      <nav className="no-print mt-10 flex justify-between gap-4 border-t border-line pt-4 text-sm">
        {prev ? (
          <Link href={`/${subject.id}/wyklady/${prev.slug}`} className="text-muted hover:text-fg">
            ← {prev.number}. {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/${subject.id}/wyklady/${next.slug}`} className="text-right text-muted hover:text-fg">
            {next.number}. {next.title} →
          </Link>
        )}
      </nav>
    </>
  );
}
