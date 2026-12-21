# Nauka na egzamin – AM1 i ELiTM

Strona w Next.js (App Router, statycznie generowana) z materiałami do egzaminów. Na starcie wybiera się przedmiot:

- **AM1** – Analiza Matematyczna I (`/am1`)
- **ELiTM** – Elementy logiki i teorii mnogości (`/elitm`)

Każdy przedmiot ma te same działy, a treść leży w `content/<przedmiot>/`:

- **Wykłady** (`wyklady/NN.md`): definicje, twierdzenia, przykłady i dowody (KaTeX)
- **Dowody** (`src/data/<przedmiot>/wymagania.ts`)
- **Fiszki**: generowane automatycznie z bloków `def`/`tw`/`lemat`/`wniosek`/`fakt`
- **Pytania teoretyczne** (`teoria/*.md`) i **zadania** (`zadania/*.md`) ze wskazówkami i rozwiązaniami
- **Wzory / prawa** (`wzory.md`) z treningiem (`src/data/am1/wzory.ts`, `src/data/elitm/trening.ts`)
- **Ściąga z metod** (`metody.md`)
- **Egzamin próbny**: losowy zestaw z limitem czasu

Postęp zapisuje się w `localStorage` przeglądarki, osobno dla każdego przedmiotu. Stare adresy (np. `/wyklady/01`) przekierowują do `/am1/…`.

## Dodawanie przedmiotu

Dopisz go w `src/data/subjects.ts` (nazwa, opisy, ustawienia egzaminu), w `src/data/proofs.ts`, `src/data/drill.ts` i w `TOPICS` w `src/lib/content.ts`, a treść umieść w `content/<id>/`.

## Uruchomienie

```bash
npm install
npm run dev
```

## Dodawanie nowego wykładu

1. Otwórz `content/<przedmiot>/wyklady/NN.md` i zmień we frontmatterze `status: planowany` na `status: gotowy` (albo `uzupelnienie` dla własnych rozdziałów spoza wykładu), a także `title` i `topics`.
2. Wpisz treść w Markdown z LaTeX-em (`$...$`, bloki `$$` w osobnych liniach) i blokami:

```md
:::def{#funkcja-pierwotna title="Funkcja pierwotna" q="Co to jest funkcja pierwotna?"}
...
:::

:::tw{#tw-12-1 title="Twierdzenie 12.1" name="o całkowaniu przez części"}
...
:::

:::dowod{required}
...
:::
```

   - `#id` daje kotwicę (`/wyklady/12#tw-12-1`) i identyfikator fiszki
   - `q` to opcjonalne pytanie na przodzie fiszki
   - `dowod` bezpośrednio po twierdzeniu jest do niego dołączany, a `{required}` oznacza dowód wymagany
   - pozostałe bloki: `lemat`, `wniosek`, `fakt`, `uwaga`, `przyklad`
3. Dowód wymagany dopisz do listy `WYMAGANE_DOWODY` w `src/data/am1/wymagania.ts` (w ELiTM: `ZAGADNIENIA` w `src/data/elitm/wymagania.ts`).

Linki w treści pisz bez przedmiotu (`/wyklady/05#tw-5-1`) – prefiks dodaje się sam.

## Format zadań / pytań

```md
::::zadanie{#z1 title="Zadanie 1" topics="calki,taylor" lectures="10,12"}
Treść...

:::wskazowka
...
:::

:::odpowiedz
...
:::

:::rozwiazanie
...
:::
::::
```

Pytanie lub zadanie, które powtarza się w innym zestawie, wstaw przez `ref="zestaw--id"` (np. `::::zadanie{ref="egz-2025-1--z2"}`) – w egzaminie próbnym losuje się tylko raz.

W pytaniach teoretycznych zamiast `zadanie` jest `pytanie`. Tematy (`topics`) są zdefiniowane w `TOPICS` w `src/lib/content.ts`.

> Rozwiązania i odpowiedzi nie są oficjalnymi rozwiązaniami prowadzącego.
