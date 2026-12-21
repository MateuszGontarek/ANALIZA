import type { Metadata } from "next";
import { getTasks, getTheory, unique } from "@/lib/content";
import ExamSim from "@/components/ExamSim";
import { PageHead } from "@/components/ui";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Egzamin próbny" };

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  return (
    <>
      <PageHead title="Egzamin próbny">
        {subject.examIntro}
      </PageHead>
      <ExamSim theory={unique(getTheory(subject.id).items)} tasks={unique(getTasks(subject.id).items)} config={subject.exam} />
    </>
  );
}
