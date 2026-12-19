import type { Metadata } from "next";
import { getTasks, getTheory } from "@/lib/content";
import ExamSim from "@/components/ExamSim";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Egzamin próbny" };

export default function Page() {
  return (
    <>
      <PageHead title="Egzamin próbny">
        Losowy zestaw pytań z dawnych egzaminów. Pisz odpowiedzi na kartce, a po zakończeniu porównaj je z odpowiedziami i oceń się.
      </PageHead>
      <ExamSim theory={getTheory().items} tasks={getTasks().items} />
    </>
  );
}
