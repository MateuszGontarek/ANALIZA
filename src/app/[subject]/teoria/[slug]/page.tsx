import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTheory } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { subjectFrom, type SubjectSlugParams } from "@/lib/subject";
import { SUBJECT_IDS } from "@/data/subjects";
import { SetDetail } from "@/components/sets/SetPages";

export function generateStaticParams() {
  return SUBJECT_IDS.flatMap((subject) => getTheory(subject).sets.map((s) => ({ subject, slug: s.slug })));
}

export async function generateMetadata({ params }: SubjectSlugParams): Promise<Metadata> {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  return { title: getTheory(subject.id).sets.find((s) => s.slug === slug)?.title ?? "Pytania teoretyczne" };
}

export default async function Page({ params }: SubjectSlugParams) {
  const subject = await subjectFrom(params);
  const { slug } = await params;
  const { sets, items } = getTheory(subject.id);
  const set = sets.find((s) => s.slug === slug);
  if (!set) notFound();
  return <SetDetail subject={subject.id} base="teoria" baseTitle="Pytania teoretyczne" set={set} items={items.filter((i) => i.set === slug)} store={KEYS.theory} doneLabel="Umiem" />;
}
