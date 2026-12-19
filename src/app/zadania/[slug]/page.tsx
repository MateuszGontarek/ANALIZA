import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTasks } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetDetail } from "@/components/sets/SetPages";

export function generateStaticParams() {
  return getTasks().sets.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getTasks().sets.find((s) => s.slug === slug)?.title ?? "Zadania" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { sets, items } = getTasks();
  const set = sets.find((s) => s.slug === slug);
  if (!set) notFound();
  return <SetDetail base="zadania" baseTitle="Zadania" set={set} items={items.filter((i) => i.set === slug)} store={KEYS.tasks} doneLabel="Rozwiązane" />;
}
