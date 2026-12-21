/** Konfiguracja przedmiotów. Plik jest używany także po stronie klienta – trzymaj tu tylko lekkie dane. */
export const SUBJECT_IDS = ["am1", "elitm"] as const;
export type SubjectId = (typeof SUBJECT_IDS)[number];

export type Grade = { v: number; label: string };
export type ExamPart = { label: string; count: number; minutes: number; grades: Grade[] };

export type Subject = {
  id: SubjectId;
  icon: string;
  short: string;
  name: string;
  tagline: string;
  /** Etykiety w nawigacji dla stron, które różnią się między przedmiotami. */
  nav: { dowody: string; wzory: string };
  tiles: { dowody: [string, string]; wzory: [string, string]; teoria: string; zadania: string };
  lecturesIntro: string;
  proofs: { title: string; intro: string; progress: string };
  theoryIntro: string;
  tasksIntro: string;
  examIntro: string;
  drill: { hint: string };
  requirements: string;
  exam: { teoria: ExamPart; zadania: ExamPart };
};

const PARTS: Grade[] = [
  { v: 0, label: "0" },
  { v: 1, label: "1" },
  { v: 2, label: "2" },
];

export const SUBJECTS: Record<SubjectId, Subject> = {
  am1: {
    id: "am1",
    icon: "∫",
    short: "AM1",
    name: "Analiza Matematyczna I",
    tagline: "Ciągi, granice, pochodne, Taylor, całki",
    nav: { dowody: "Dowody", wzory: "Wzory" },
    tiles: {
      dowody: ["Dowody wymagane", "Lista dowodów z wymagań egzaminacyjnych."],
      wzory: ["Wzory: pochodne i całki", "Pochodne funkcji trygonometrycznych, cyklometrycznych, aˣ i odwracanie ich w całkach – z treningiem."],
      teoria: "Pytania z dawnych egzaminów z odpowiedziami.",
      zadania: "Egzaminy i zestawy: wskazówki krok po kroku i rozwiązania.",
    },
    lecturesIntro:
      "Notatki z wykładów z ponumerowanymi definicjami i twierdzeniami. Wykłady oznaczone jako „wkrótce” zostaną uzupełnione po ich odbyciu.",
    proofs: {
      title: "Dowody wymagane na egzaminie",
      intro: "Lista z wymagań egzaminacyjnych. Najpierw spróbuj przeprowadzić dowód samodzielnie, potem rozwiń i porównaj.",
      progress: "Wymagane dowody",
    },
    theoryIntro: "Pytania z egzaminów teoretycznych z poprzednich lat (oraz zestaw wzorcowy). Spróbuj odpowiedzieć, zanim odkryjesz odpowiedź.",
    tasksIntro: "Zadania z egzaminów i zestawów ćwiczeniowych. Odkrywaj wskazówki po kolei, a rozwiązanie zostaw na koniec.",
    examIntro: "Losowy zestaw pytań z dawnych egzaminów. Pisz odpowiedzi na kartce, a po zakończeniu porównaj je z odpowiedziami i oceń się.",
    drill: { hint: "Policz na kartce, potem kliknij, by sprawdzić." },
    requirements:
      "Na egzaminie wymagana jest znajomość wszystkich zagadnień z wykładów (definicje, twierdzenia) oraz umiejętność podawania przykładów. Dodatkowo wymagane są dowody poniższych twierdzeń. Przykładowy zestaw teoretyczny trwa 45 minut.",
    exam: {
      teoria: { label: "Część teoretyczna", count: 5, minutes: 45, grades: PARTS },
      zadania: { label: "Część zadaniowa", count: 4, minutes: 120, grades: PARTS },
    },
  },
  elitm: {
    id: "elitm",
    icon: "∀",
    short: "ELiTM",
    name: "Elementy logiki i teorii mnogości",
    tagline: "Logika, zbiory, relacje, funkcje, porządki, moce",
    nav: { dowody: "Dowody", wzory: "Prawa i trening" },
    tiles: {
      dowody: ["Dowody i zagadnienia", "Twierdzenia z listy pytań teoretycznych – z pełnymi dowodami."],
      wzory: ["Prawa i trening TAK/NIE", "Tabele praw logiki i zbiorów, co w którą stronę zachodzi – plus szybkie pytania w stylu testu."],
      teoria: "Testy z egzaminów 2017–2025, pytanie po pytaniu, z uzasadnieniem.",
      zadania: "Egzaminy 2018–2025 i zestawy ćwiczeniowe 0–8: wskazówki i rozwiązania.",
    },
    lecturesIntro:
      "Notatki z wykładów 1–6. Rozdziały oznaczone jako „uzupełnienie” to własne opracowanie tematów z zestawów i egzaminów, do których nie było slajdów.",
    proofs: {
      title: "Dowody i zagadnienia teoretyczne",
      intro:
        "Na podstawie listy „Pytania z teorii na egzamin pisemny” (2011/12) – to nie są oficjalne wymagania na ten rok. Najpierw spróbuj sam(a), potem rozwiń i porównaj.",
      progress: "Dowody z listy",
    },
    theoryIntro:
      "Pytania z testów z poprzednich lat. Test ma zwykle 15 pytań po 2 pkt; na ocenionych pracach z 2023 i 2025 błędna odpowiedź kosztowała −1, a puste pole 0.",
    tasksIntro: "Zadania z egzaminów i zestawów 0–8. Odkrywaj wskazówki po kolei, a rozwiązanie zostaw na koniec.",
    examIntro:
      "Losowy zestaw z dawnych egzaminów (powtarzające się pytania losują się tylko raz). Czas jest orientacyjny – ustaw taki, jaki poda prowadzący.",
    drill: { hint: "Odpowiedz w myślach (z uzasadnieniem!), potem kliknij, by sprawdzić." },
    requirements:
      "Egzamin składa się z testu (zwykle 15 krótkich pytań po 2 pkt) i części zadaniowej (zwykle 4 zadania). Na ocenionych testach z 2023 i 2025 za błędną odpowiedź odejmowano 1 pkt, więc lepiej zostawić puste pole niż strzelać. Pytania często powtarzają się między latami.",
    exam: {
      teoria: {
        label: "Test",
        count: 15,
        minutes: 45,
        grades: [
          { v: -1, label: "−1 (źle)" },
          { v: 0, label: "0 (puste)" },
          { v: 2, label: "2 (dobrze)" },
        ],
      },
      zadania: {
        label: "Część zadaniowa",
        count: 4,
        minutes: 90,
        grades: [
          { v: 0, label: "0" },
          { v: 2.5, label: "2,5" },
          { v: 5, label: "5" },
          { v: 7.5, label: "7,5" },
        ],
      },
    },
  },
};

export function isSubject(s: string): s is SubjectId {
  return (SUBJECT_IDS as readonly string[]).includes(s);
}
