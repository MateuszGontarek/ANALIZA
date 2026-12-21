import type { Metadata } from "next";
import { getCards } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import { PageHead } from "@/components/ui";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Fiszki" };

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const cards = getCards(subject.id);
  return (
    <>
      <PageHead title="Fiszki">
        {cards.length} fiszek z definicji i twierdzeń. Skróty: spacja – odkryj, ← → – nawigacja.
      </PageHead>
      <Flashcards cards={cards} />
    </>
  );
}
