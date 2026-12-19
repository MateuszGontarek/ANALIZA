import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import Html from "@/components/Html";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Ściąga z metod" };

export default function Page() {
  const p = getPage("metody")!;
  return (
    <>
      <PageHead title={p.title} />
      <Html html={p.html} />
    </>
  );
}
