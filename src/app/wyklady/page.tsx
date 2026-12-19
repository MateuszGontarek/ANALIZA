import Link from "next/link";
import type { Metadata } from "next";
import { getLectures } from "@/lib/content";
import { PageHead } from "@/components/ui";
import { DoneDot } from "@/components/DoneToggle";
import { KEYS } from "@/lib/keys";

export const metadata: Metadata = { title: "Wykłady" };

export default function Lectures() {
  const lectures = getLectures();
  return (
    <>
      <PageHead title="Wykłady">
        Notatki z wykładów z ponumerowanymi definicjami i twierdzeniami. Wykłady oznaczone jako „wkrótce” zostaną uzupełnione po ich odbyciu.
      </PageHead>
      <div className="space-y-3">
        {lectures.map((l) => (
          <Link
            key={l.slug}
            href={`/wyklady/${l.slug}`}
            className={`block rounded-xl border bg-panel p-4 transition hover:border-accent/50 ${l.status === "planowany" ? "border-dashed border-line opacity-80" : "border-line"}`}
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-muted">{String(l.number).padStart(2, "0")}</span>
              <span className="font-semibold">{l.title}</span>
              {l.status === "planowany" && <span className="rounded-full bg-amber-500/15 px-2 text-xs text-amber-700 dark:text-amber-300">wkrótce</span>}
              <span className="ml-auto">
                <DoneDot store={KEYS.lectures} id={l.slug} />
              </span>
            </div>
            {l.topics.length > 0 && <div className="mt-1.5 pl-8 text-sm text-muted">{l.topics.join(" · ")}</div>}
          </Link>
        ))}
      </div>
    </>
  );
}
