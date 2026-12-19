import type { Metadata } from "next";
import { getTheory } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetIndex } from "@/components/sets/SetPages";

export const metadata: Metadata = { title: "Pytania teoretyczne" };

export default function Page() {
  const { sets, items } = getTheory();
  return <SetIndex base="teoria" title="Pytania teoretyczne" intro="Pytania z egzaminów teoretycznych z poprzednich lat (oraz zestaw wzorcowy). Spróbuj odpowiedzieć, zanim odkryjesz odpowiedź." sets={sets} items={items} store={KEYS.theory} doneLabel="Umiem" />;
}
