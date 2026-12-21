import type { Metadata } from "next";
import Nav from "@/components/Nav";
import SubjectProvider from "@/components/SubjectProvider";
import { subjectFrom, subjectParams, type SubjectParams } from "@/lib/subject";

export const generateStaticParams = subjectParams;

export async function generateMetadata({ params }: SubjectParams): Promise<Metadata> {
  const s = await subjectFrom(params);
  return { title: { default: s.name, template: `%s · ${s.short}` }, description: `${s.name}: ${s.tagline}` };
}

export default async function SubjectLayout({ params, children }: SubjectParams & { children: React.ReactNode }) {
  const subject = await subjectFrom(params);
  return (
    <SubjectProvider id={subject.id} remember>
      <div data-subject={subject.id}>
        <Nav subject={subject} />
        <main className="mx-auto max-w-4xl px-4 pb-24 pt-6 sm:px-6">{children}</main>
      </div>
    </SubjectProvider>
  );
}
