import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { renderMd } from "@/lib/markdown";
import { DRILLS } from "@/data/drill";
import Html from "@/components/Html";
import Drill from "@/components/Drill";
import { PageHead } from "@/components/ui";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export async function generateMetadata({ params }: SubjectParams): Promise<Metadata> {
  return { title: (await subjectFrom(params)).tiles.wzory[0] };
}

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const p = getPage(subject.id, "wzory")!;
  const drill = DRILLS[subject.id];
  const cards = drill.cards.map((c) => ({ ...c, q: renderMd(c.q), a: renderMd(c.a) }));
  return (
    <>
      <PageHead title={p.title} />
      <nav className="no-print mb-6 flex flex-wrap gap-2 text-sm">
        <a href="#trening" className="rounded-lg bg-accent px-3 py-1.5 font-medium text-white">
          Przejdź do treningu ↓
        </a>
      </nav>
      <Html html={p.html} />
      <section id="trening" className="mt-12">
        <h2 className="mb-1 text-xl font-bold">Trening</h2>
        <p className="mb-4 text-sm text-muted">{cards.length} pytań. Wybierz kategorie (brak wyboru = wszystkie).</p>
        <Drill cards={cards} cats={drill.cats} hint={subject.drill.hint} />
      </section>
    </>
  );
}
