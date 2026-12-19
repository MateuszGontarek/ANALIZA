# Analiza Matematyczna I – strona do nauki na egzamin

Strona w Next.js (App Router, statycznie generowana) z materiałami do egzaminu z AM1:

- **Wykłady** (`content/wyklady/NN.md`): definicje, twierdzenia, przykłady i dowody (KaTeX)
- **Dowody wymagane** (`src/data/wymagania.ts`)
- **Fiszki**: generowane automatycznie z bloków `def`/`tw`/`lemat`/`wniosek`/`fakt`
- **Pytania teoretyczne** (`content/teoria/*.md`) i **zadania** (`content/zadania/*.md`) ze wskazówkami i rozwiązaniami
- **Ściąga z metod** (`content/metody.md`)
- **Egzamin próbny**: losowy zestaw z limitem czasu

Postęp (fiszki, zadania, wykłady) zapisuje się w `localStorage` przeglądarki.

## Uruchomienie

```bash
npm install
npm run dev
```

## Dodawanie nowego wykładu (12–15)

1. Otwórz `content/wyklady/NN.md` i zmień we frontmatterze `status: planowany` na `status: gotowy`, a także `title` i `topics`.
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
3. Dowód wymagany dopisz do listy `WYMAGANE_DOWODY` w `src/data/wymagania.ts`.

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

W pytaniach teoretycznych zamiast `zadanie` jest `pytanie`. Tematy (`topics`) są zdefiniowane w `TOPICS` w `src/lib/content.ts`.

> Rozwiązania i odpowiedzi nie są oficjalnymi rozwiązaniami prowadzącego.
