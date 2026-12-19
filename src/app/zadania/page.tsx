import type { Metadata } from "next";
import { getTasks } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetIndex } from "@/components/sets/SetPages";

export const metadata: Metadata = { title: "Zadania" };

export default function Page() {
  const { sets, items } = getTasks();
  return <SetIndex base="zadania" title="Zadania" intro="Zadania z egzaminów i zestawów ćwiczeniowych. Odkrywaj wskazówki po kolei, a rozwiązanie zostaw na koniec." sets={sets} items={items} store={KEYS.tasks} doneLabel="Rozwiązane" />;
}
