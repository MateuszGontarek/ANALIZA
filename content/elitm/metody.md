---
title: Ściąga – metody do testu i zadań
---

Przepisy na typowe zadania z egzaminów i zestawów 0–8. Przy każdej metodzie odnośnik do miejsca, gdzie ją przećwiczysz.

## 1. Logika

:::metoda{title="Czy to tautologia? (metoda skrócona)"}
Załóż, że formuła jest **fałszywa**, i wyciągaj wnioski. Implikacja jest fałszywa tylko w jednym przypadku: $1\Rightarrow0$. Dochodzisz do sprzeczności → tautologia. Dochodzisz do wartościowania → masz gotowy kontrprzykład.

Ćwiczenia: [Zestaw 1](/zadania/zestaw-1).
:::

:::metoda{title="Formuły z kwantyfikatorami"}
1. Podejrzewasz fałsz? Weź dziedzinę $\{1,2\}$ i dobierz wartości $\varphi(1),\varphi(2),\psi(1),\psi(2)$.
2. Podejrzewasz prawdę? Zamień $\Rightarrow$ na $\neg\dots\lor\dots$ i użyj praw: $\neg\forall=\exists\neg$, $\exists$ rozdziela się względem $\lor$, $\forall$ względem $\land$.
3. Pamiętaj: $\exists x(\varphi\Rightarrow\psi)\equiv(\forall x\varphi)\Rightarrow(\exists x\psi)$.

Ćwiczenia: [Zestaw 2](/zadania/zestaw-2).
:::

:::metoda{title="Zapisywanie zdań formułami"}
„Każdy A jest B”: $\forall x(A(x)\Rightarrow B(x))$. „Pewien A jest B”: $\exists x(A(x)\land B(x))$. „Dokładnie jeden”: $\exists x(\varphi(x)\land\forall y(\varphi(y)\Rightarrow y=x))$. Zdefiniuj symbole pomocnicze (np. „$x$ dzieli $y$”) i używaj ich dalej.
:::

## 2. Zbiory i rodziny

:::metoda{title="Dowód równości lub inkluzji zbiorów"}
„Niech $x\in L$. Wtedy … więc $x\in P$” – i w drugą stronę. Szybciej: ciąg równoważności $x\in L\iff\dots\iff x\in P$ z powołaniem na prawa logiki. Kontrprzykład: tabela 0/1 wskaże wiersz, w którym strony się różnią – z niego robisz zbiory jednoelementowe lub puste.

Ćwiczenia: [Zestaw 3](/zadania/zestaw-3).
:::

:::metoda{title="Suma i przecięcie rodziny (także dwuindeksowej)"}
1. $x\in\bigcup A_i$: „istnieje $i$”; $x\in\bigcap A_i$: „dla każdego $i$”.
2. Dwa indeksy: ustal **zewnętrzny**, policz wewnętrzną operację, potem zewnętrzną.
3. Rób rysunek dla skrajnych wartości parametru ($\to0$, $\to\infty$).
4. Osobno sprawdź **brzeg**: czy punkt graniczny należy do wszystkich / do któregoś zbioru?
5. Kontrola: $\bigcup_a\bigcap_b\subseteq\bigcap_b\bigcup_a$.

Ćwiczenia: [Zestaw 4](/zadania/zestaw-4), [egzamin 2025 t1](/zadania/egz-2025-1), [2025 t2](/zadania/egz-2025-2).
:::

## 3. Relacje i funkcje

:::metoda{title="Własności relacji"}
Każda własność to zdanie z $\forall$, więc do obalenia wystarczy jeden kontrprzykład. Uważaj na przypadki „w próżni”: relacja pusta jest symetryczna, przechodnia i antysymetryczna, a zwrotna tylko na $\emptyset$. Antysymetryczna **nie** znaczy „niesymetryczna”.

Ćwiczenia: [Zestaw 5](/zadania/zestaw-5).
:::

:::metoda{title="Relacja równoważności i jej klasy"}
1. Sprawdź trzy własności, każdą osobnym zdaniem. Zacznij od zwrotności – najszybciej obala.
2. Skrót: jeśli $x\sim y\iff f(x)=f(y)$ dla pewnej funkcji $f$, to jest to równoważność, a klasy to niepuste zbiory $f^{-1}[\{c\}]$.
3. Klasa: $[a]=\{x:x\sim a\}$ – rozwiąż warunek przy ustalonym $a$. Liczba klas = liczba wartości $f$.
:::

:::metoda{title="Iniekcja, surjekcja, funkcja odwrotna"}
- *1-1:* załóż $f(x)=f(y)$ i wyprowadź $x=y$. *Nie 1-1:* podaj dwa konkretne argumenty.
- *Na:* dla dowolnego $y$ wskaż $x$. *Nie na:* podaj wartość, której funkcja nie przyjmuje.
- Funkcje na parach: rozwiąż układ równań na $(x,y)$; w $\mathbb Z$ i $\mathbb N$ sprawdź podzielność i znaki.
:::

:::metoda{title="Obraz i przeciwobraz"}
$y\in f[A]\iff\exists_{x\in A}\,f(x)=y$; $\ x\in f^{-1}[B]\iff f(x)\in B$. Przeciwobraz zachowuje **wszystkie** działania, obraz – tylko sumę. Kontrprzykłady do obrazu: funkcja stała.

Ćwiczenia: [Zestaw 6](/zadania/zestaw-6).
:::

## 4. Porządki

:::metoda{title="Czy to częściowy porządek?"}
Zwrotność, antysymetria, przechodniość. Najczęściej problemem jest antysymetria: z $x\le y$ i $y\le x$ trzeba dostać **równość elementów**, a nie tylko jakiejś ich cechy.
:::

:::metoda{title="Diagram Hassego i elementy wyróżnione"}
1. Wypisz elementy, potem dla każdego bezpośrednie następniki (nic pomiędzy).
2. Minimalny: nic pod nim. Najmniejszy: jest pod **wszystkimi**. Jeśli minimalnych jest więcej niż jeden, najmniejszego nie ma.
3. $\sup A$: wypisz **wszystkie** ograniczenia górne i znajdź wśród nich najmniejsze. Dwa nieporównywalne minimalne ograniczenia → $\sup$ nie istnieje.

Ćwiczenia: [Zestaw 7](/zadania/zestaw-7).
:::

:::metoda{title="Porządek liniowy, dobry, izomorfizm"}
- Liniowy: każde dwa elementy porównywalne. Dobry: każdy niepusty podzbiór ma element **najmniejszy**.
- Nie jest dobry? Wskaż nieskończony ciąg malejący.
- Brak izomorfizmu: znajdź różniącą własność (element najmniejszy, gęstość, liczba poprzedników, moc).
:::

## 5. Moce

:::metoda{title="Wyznaczanie mocy"}
- **$\aleph_0$:** przeliczalna suma zbiorów przeliczalnych; iniekcja w $\mathbb N$, $\mathbb Z$, $\mathbb Q^n$; skończone ciągi lub podzbiory zbioru przeliczalnego; rozłączne przedziały (wybór liczby wymiernej).
- **$\mathfrak c$:** z dołu – włóż $\mathbb R$, odcinek lub $\{0,1\}^{\mathbb N}$; z góry – zmieść w $\mathbb R^n$ lub $\mathbb R^{\mathbb N}$; zakończ twierdzeniem Cantora–Bernsteina.
- **Więcej niż $\mathfrak c$:** $P(\mathbb R)$, $\mathbb R^{\mathbb R}$, $\{0,1\}^{\mathbb R}$.
- Arytmetyka: $\mathfrak c^{\aleph_0}=\aleph_0^{\aleph_0}=2^{\aleph_0}=\mathfrak c$.

Ćwiczenia: [Zestaw 8](/zadania/zestaw-8).
:::

## 6. Indukcja

:::metoda{title="Schemat dowodu indukcyjnego"}
1. Napisz tezę $T(n)$ i od jakiego $n_0$ ma zachodzić.
2. Baza: sprawdź $T(n_0)$ (przy rekurencji cofającej się o dwa wyrazy – dwie bazy).
3. Krok: „Załóżmy $T(n)$ dla pewnego $n\ge n_0$. Wtedy …”. Zaznacz miejsce użycia założenia.
4. Upewnij się, że krok działa też dla **najmniejszego** $n$ (błąd z kotami!).

Ćwiczenia: [Zestaw 0](/zadania/zestaw-0).
:::

## 7. Taktyka na teście

:::uwaga{title="Punkty ujemne"}
Na ocenionych testach z 2023 i 2025 roku: dobrze $+2$, źle $-1$, puste $0$. Przy pytaniu TAK/NIE zgadywanie „w ciemno” daje średnio $+0{,}5$, ale najpierw zrób pytania pewne. Upewnij się u prowadzącego, jakie zasady obowiązują w tym roku.
:::

:::uwaga{title="Czytaj oznaczenia"}
Najczęstsze pułapki: $\in$ kontra $\subseteq$; $\{\emptyset\}\ne\emptyset$; minimalny kontra najmniejszy; $R\circ S$ – która relacja działa pierwsza; czy $0\in\mathbb N$; „wynika” kontra „jest równoważne”.
:::
