import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTasks } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { subjectFrom, type SubjectSlugParams } from "@/lib/subject";
import { SUBJECT_IDS } from "@/data/subjects";
import { SetDetail } from "@/components/sets/SetPages";

export function generateStaticParams() {
  return SUBJECT_IDS.flatMap((subject) => getTasks(subject).sets.map((s) => ({ subject, slug: s.slug })));
}

export async function generateMetadata({ params }: SubjectSlugParams): Promise<Metadata> {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  return { title: getTasks(subject.id).sets.find((s) => s.slug === slug)?.title ?? "Zadania" };
}

export default async function Page({ params }: SubjectSlugParams) {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  const { sets, items } = getTasks(subject.id);
  const set = sets.find((s) => s.slug === slug);
  if (!set) notFound();
  return <SetDetail subject={subject.id} base="zadania" baseTitle="Zadania" set={set} items={items.filter((i) => i.set === slug)} store={KEYS.tasks} doneLabel="Rozwiązane" />;
}
