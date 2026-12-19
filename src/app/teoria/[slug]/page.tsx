import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTheory } from "@/lib/content";
import { KEYS } from "@/lib/keys";
import { SetDetail } from "@/components/sets/SetPages";

export function generateStaticParams() {
  return getTheory().sets.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: getTheory().sets.find((s) => s.slug === slug)?.title ?? "Pytania teoretyczne" };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { sets, items } = getTheory();
  const set = sets.find((s) => s.slug === slug);
  if (!set) notFound();
  return <SetDetail base="teoria" baseTitle="Pytania teoretyczne" set={set} items={items.filter((i) => i.set === slug)} store={KEYS.theory} doneLabel="Umiem" />;
}
