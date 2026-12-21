import type { Metadata } from "next";
import { getTasks } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetIndex } from "@/components/sets/SetPages";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Zadania" };

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const { sets, items } = getTasks(subject.id);
  return <SetIndex subject={subject.id} base="zadania" title="Zadania" intro={subject.tasksIntro} sets={sets} items={items} store={KEYS.tasks} doneLabel="Rozwiązane" />;
}
