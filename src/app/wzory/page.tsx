import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import { renderMd } from "@/lib/markdown";
import { DRILL, DRILL_CATS } from "@/data/wzory";
import Html from "@/components/Html";
import Drill from "@/components/Drill";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Wzory: pochodne i całki" };

export default function Page() {
  const p = getPage("wzory")!;
  const cards = DRILL.map((c) => ({ ...c, q: renderMd(c.q), a: renderMd(c.a) }));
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
        <Drill cards={cards} cats={DRILL_CATS} />
      </section>
    </>
  );
}
