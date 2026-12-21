import type { Metadata } from "next";
import { getTheory } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetIndex } from "@/components/sets/SetPages";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Pytania teoretyczne" };

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const { sets, items } = getTheory(subject.id);
  return <SetIndex subject={subject.id} base="teoria" title="Pytania teoretyczne" intro={subject.theoryIntro} sets={sets} items={items} store={KEYS.theory} doneLabel="Umiem" />;
}
