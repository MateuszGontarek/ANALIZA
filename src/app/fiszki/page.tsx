import type { Metadata } from "next";
import { getCards } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Fiszki" };

export default function Page() {
  const cards = getCards();
  return (
    <>
      <PageHead title="Fiszki">
        {cards.length} fiszek z definicji i twierdzeń. Skróty: spacja – odkryj, ← → – nawigacja.
      </PageHead>
      <Flashcards cards={cards} />
    </>
  );
}
