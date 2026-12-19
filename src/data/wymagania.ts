/** Lista dowodów wymaganych na egzaminie 2026/27 (z pliku wymagania_2026Z). */
export const WYMAGANE_DOWODY: { label: string; ref?: string; lecture?: number; note?: string }[] = [
  { label: "Ciąg zbieżny ma tylko jedną granicę (Tw. 2.1)", ref: "tw-2-1", lecture: 2 },
  { label: "Ciąg zbieżny jest ograniczony (Tw. 2.2)", ref: "tw-2-2", lecture: 2 },
  { label: "Ciąg monotoniczny i ograniczony jest zbieżny (Tw. 3.1)", ref: "tw-3-1", lecture: 3 },
  { label: "Twierdzenie Weierstrassa (Tw. 7.1)", ref: "tw-7-1", lecture: 7 },
  { label: "Wzór na pochodną iloczynu funkcji (część Tw. 8.2)", ref: "tw-8-2", lecture: 8 },
  { label: "Warunek konieczny istnienia ekstremum lokalnego (Tw. 9.1)", ref: "tw-9-1", lecture: 9 },
  { label: "Twierdzenie Rolle'a (Tw. 9.2)", ref: "tw-9-2", lecture: 9 },
  { label: "Twierdzenie Lagrange'a (Tw. 9.3)", ref: "tw-9-3", lecture: 9 },
  { label: "Monotoniczność a znak pierwszej pochodnej (Tw. 9.5)", ref: "tw-9-5", lecture: 9 },
  { label: "Warunek wystarczający istnienia ekstremum lokalnego II (Tw. 11.1)", ref: "tw-11-1", lecture: 11 },
  {
    label: "Główne twierdzenie rachunku całkowego",
    note: "Pojawi się na jednym z wykładów 12–15 – dopiszemy po wykładzie.",
  },
];

export const WYMAGANIA_OPIS =
  "Na egzaminie wymagana jest znajomość wszystkich zagadnień z wykładów (definicje, twierdzenia) oraz umiejętność podawania przykładów. Dodatkowo wymagane są dowody poniższych twierdzeń. Przykładowy zestaw teoretyczny trwa 45 minut.";
