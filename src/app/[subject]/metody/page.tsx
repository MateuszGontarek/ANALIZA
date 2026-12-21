import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import Html from "@/components/Html";
import { PageHead } from "@/components/ui";

import { subjectFrom, type SubjectParams } from "@/lib/subject";

export const metadata: Metadata = { title: "Ściąga z metod" };

export default async function Page({ params }: SubjectParams) {
  const subject = await subjectFrom(params);
  const p = getPage(subject.id, "metody")!;
  return (
    <>
      <PageHead title={p.title} />
      <Html html={p.html} />
    </>
  );
}
