import SubjectCard from "@/components/SubjectCard";
import { SUBJECT_IDS, SUBJECTS } from "@/data/subjects";
import { getTotals } from "@/lib/totals";

export default function ChooseSubject() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Czego się teraz uczymy?</h1>
      <p className="mt-2 text-muted">Wybierz przedmiot. Postęp każdego zapisuje się osobno w tej przeglądarce, a przedmiot możesz zmienić w każdej chwili w górnym pasku.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {SUBJECT_IDS.map((id) => (
          <SubjectCard key={id} subject={SUBJECTS[id]} totals={getTotals(id)} />
        ))}
      </div>
    </main>
  );
}
