import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLecture, getLectures } from "@/lib/content";
import Html from "@/components/Html";
import DoneToggle from "@/components/DoneToggle";
import { PageHead } from "@/components/ui";
import { KEYS } from "@/lib/keys";

export function generateStaticParams() {
  return getLectures().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const l = getLecture(slug);
  return { title: l ? `Wykład ${l.number}` : "Wykład" };
}

export default async function LecturePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const lecture = getLecture(slug);
  if (!lecture) notFound();
  const all = getLectures();
  const i = all.findIndex((l) => l.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const planned = lecture.status === "planowany";

  return (
    <>
      <PageHead title={`${lecture.number}. ${lecture.title}`} back={{ href: "/wyklady", label: "Wykłady" }}>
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
          <Html html={lecture.html} />
        </>
      )}

      <nav className="no-print mt-10 flex justify-between gap-4 border-t border-line pt-4 text-sm">
        {prev ? (
          <Link href={`/wyklady/${prev.slug}`} className="text-muted hover:text-fg">
            ← {prev.number}. {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/wyklady/${next.slug}`} className="text-right text-muted hover:text-fg">
            {next.number}. {next.title} →
          </Link>
        )}
      </nav>
    </>
  );
}
