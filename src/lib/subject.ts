import { notFound } from "next/navigation";
import { isSubject, SUBJECT_IDS, SUBJECTS, type Subject } from "@/data/subjects";

export type SubjectParams = { params: Promise<{ subject: string }> };
export type SubjectSlugParams = { params: Promise<{ subject: string; slug: string }> };

export const subjectParams = () => SUBJECT_IDS.map((subject) => ({ subject }));

/** Zwraca przedmiot z adresu albo 404. */
export async function subjectFrom(params: Promise<{ subject: string }>): Promise<Subject> {
  const { subject } = await params;
  if (!isSubject(subject)) notFound();
  return SUBJECTS[subject];
}
