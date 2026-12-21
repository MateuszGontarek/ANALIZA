import Link from "next/link";
import type { Metadata } from "next";
import { getLectures } from "@/lib/content";
import { LectureBadge, PageHead } from "@/components/ui";
import { DoneDot } from "@/components/DoneToggle";
import { KEYS } from "@/lib/keys";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Wykłady" };

export default async function Lectures({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const lectures = getLectures(subject.id);
  return (
    <>
      <PageHead title="Wykłady">
        {subject.lecturesIntro}
      </PageHead>
      <div className="space-y-3">
        {lectures.map((l) => (
          <Link
            key={l.slug}
            href={`/${subject.id}/wyklady/${l.slug}`}
            className={`block rounded-xl border bg-panel p-4 transition hover:border-accent/50 ${l.status === "planowany" ? "border-dashed border-line opacity-80" : "border-line"}`}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-muted">{String(l.number).padStart(2, "0")}</span>
              <span className="font-semibold">{l.title}</span>
              <LectureBadge status={l.status} />
              <span className="ml-auto">
                <DoneDot store={KEYS.lectures} id={l.slug} />
              </span>
            </div>
            {l.topics.length > 0 && <div className="mt-1.5 pl-8 text-sm text-muted">{l.topics.join(" · ")}</div>}
          </Link>
        ))}
      </div>
    </>
  );
}
