---
title: Zestaw 6 – Funkcje
source: ELiTM 6, Funkcje
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="6.1 Które relacje są funkcjami" topics="funkcje" lectures="4"}
Które z relacji są funkcjami? Podać dziedziny i zbiory wartości. Które są różnowartościowe?
- a) $x,y\in\mathbb R$: $x^3=y^4$; b) $x,y\in\mathbb R$: $\frac{y-1}x=1$; c) $(x,y)Sz\iff x+y+z^2=1$; d) $x,y\in\mathbb N$: $xUy\iff x$ jest największym pierwszym podzielnikiem $y$
- e) $pTx\iff p(x)=0$ ($p$ – wielomian); f) $A,B\subseteq X$: $A\cup B=X$ i $A\cap B=\emptyset$; g) $A\subseteq\mathbb N$, $x\in\mathbb N$: $x$ jest iloczynem wszystkich elementów $A$
- h) dla trójmianu $f$ i $A\subseteq\mathbb R$: $(\forall x)\ x\in A\iff f(x)=1$; i) $xVy\iff(\exists z\in\mathbb R)\ y=\frac{x+z}2$

:::wskazowka
Funkcja: dla każdego poprzednika jest **co najwyżej jeden** następnik. Szukaj poprzednika z dwoma.
:::

:::odpowiedz
Funkcje: b), f), g), h). Różnowartościowe: b), f).
:::

:::rozwiazanie
**a)** Nie: $1R1$ i $1R(-1)$. **b)** Tak: $y=x+1$, $D=\mathbb R\setminus\{0\}$, wartości $\mathbb R\setminus\{1\}$, różnowartościowa. **c)** Nie: $z=\pm\sqrt{1-x-y}$. **d)** Nie: $2U2$ i $2U4$ (funkcją jest dopiero relacja odwrotna). **e)** Nie: $x^2-1$ ma dwa pierwiastki.

**f)** Tak: $B=X\setminus A$, $D=P(X)$, wartości $P(X)$, bijekcja.

**g)** Tak: dziedzina to zbiory, dla których iloczyn istnieje – skończone (niepuste, albo z umową, że pusty iloczyn to $1$) oraz np. zawierające $0$. Wartości: całe $\mathbb N$ (z singletonów). Nie jest 1-1: $\{2,3\}$ i $\{6\}$.

**h)** Tak: $A=f^{-1}[\{1\}]$ jest wyznaczone przez $f$. Dziedzina: wszystkie trójmiany, wartości: podzbiory $\mathbb R$ o co najwyżej $2$ elementach. Nie jest 1-1: $x^2$ i $2x^2-1$ dają $\{-1,1\}$.

**i)** Nie: dla każdych $x,y$ istnieje $z=2y-x$, więc to relacja pełna.
:::
::::

::::zadanie{#z2 title="6.2 a–e Obraz i przeciwobraz obrazu" topics="obrazy" lectures="5"}
Znaleźć $f(A)$ i $f^{-1}(f(A))$: a) $f(x)=x^2$, $A=[-2;3)$; b) $f(x,y)=x+y$, $A=\{(0,0),(0,1)\}$; c) $f(x,y)=\frac x{y+1}$ na $\mathbb N^2$, $A=\{(1,2)\}$; d) $f(p)=p(1)$, $A$ – wielomiany postaci $ax-a$; e) $f(x,y)=(x+y,x-y)$, $A=\{x=y\}$.

:::wskazowka
Zawsze $A\subseteq f^{-1}(f(A))$; równość jest pewna, gdy $f$ jest różnowartościowa.
:::

:::odpowiedz
a) $[0,9)$, $(-3,3)$. b) $\{0,1\}$, dwie proste $x+y=0$, $x+y=1$. c) $\{\frac13\}$, $\{(x,3x-1):x\ge1\}$. d) $\{0\}$, wielomiany z pierwiastkiem $1$. e) $\mathbb R\times\{0\}$, $A$.
:::

:::rozwiazanie
**a)** Na $[-2,3)$ wartości $x^2$ to $[0,9)$ (dla $-2$ mamy $4<9$). $x^2\in[0,9)\iff\lvert x\rvert<3$.

**b)** $f(0,0)=0$, $f(0,1)=1$; przeciwobraz: $\{x+y=0\}\cup\{x+y=1\}$.

**c)** $f(1,2)=\frac13$. $\frac x{y+1}=\frac13\iff y=3x-1$; dla $x=0$ wyszłoby $y=-1\notin\mathbb N$.

**d)** $a\cdot1-a=0$. $f^{-1}(\{0\})=\{p:p(1)=0\}$ – wielomiany podzielne przez $x-1$.

**e)** $f(x,x)=(2x,0)$, więc obraz to $\mathbb R\times\{0\}$. $f$ jest bijekcją, a $x-y=0\iff(x,y)\in A$.
:::
::::

::::zadanie{#z3 title="6.2 f–j Obraz i przeciwobraz obrazu" topics="obrazy" lectures="5"}
f) $f(x,y)=x^2+y^2$, $A=\{1<x<2\land0<y<1\}$; g) $f(x,y)=\max(x,y)$, $A=\{x^2+y^2=1\}$; h) $f(n)=$ suma wszystkich pierwszych podzielników $n$, $A=\{4,6\}$; i) $f(X)=X\times X$ dla $X\subseteq\mathbb R$, $A=\{[-x;x]:x\in\mathbb R\}$; j) $f(X)=\{x:(\exists y)(x,y)\in X\}$ dla $X\subseteq\mathbb R^2$, $A$ – rodzina zbiorów jednoelementowych.

:::wskazowka
g) Najmniejsze maksimum na okręgu jest tam, gdzie $x=y<0$.
:::

:::odpowiedz
f) $(1,5)$, pierścień $1<x^2+y^2<5$. g) $[-\frac{\sqrt2}2,1]$, $(-\infty,1]^2\setminus(-\infty,-\frac{\sqrt2}2)^2$. h) $\{2,5\}$; potęgi $2$, potęgi $5$ i liczby $2^a3^b$ ($a,b\ge1$). i) kwadraty $[-x,x]^2$ i $\emptyset$; $A$. j) singletony w $\mathbb R$; niepuste podzbiory prostych pionowych.
:::

:::rozwiazanie
**f)** $x^2\in(1,4)$, $y^2\in(0,1)$, suma przebiega $(1,5)$. Przeciwobraz to cały pierścień.

**g)** Największa wartość to $1$ (w $(1,0)$ i $(0,1)$), najmniejsza $-\frac{\sqrt2}2$ w $\left(-\frac{\sqrt2}2,-\frac{\sqrt2}2\right)$; pośrednie z ciągłości. $\max(x,y)\le1\iff x,y\le1$; $\max(x,y)\ge-\frac{\sqrt2}2\iff\neg(x,y<-\frac{\sqrt2}2)$.

**h)** $f(4)=2$, $f(6)=2+3=5$ (różne dzielniki pierwsze). $f(n)=2$: $n=2^a$, $a\ge1$. $f(n)=5$: zbiór dzielników pierwszych to $\{5\}$ albo $\{2,3\}$.

**i)** Dla $x<0$ przedział $[-x;x]$ jest pusty, stąd $\emptyset$ w $A$. $f$ jest różnowartościowa ($X$ odzyskujemy z przekątnej), więc $f^{-1}(f(A))=A$.

**j)** $f$ to rzut na oś $Ox$; $f(\{(x,y)\})=\{x\}$. Rzut $X$ jest jednoelementowy $\iff X\neq\emptyset$ i $X\subseteq\{x\}\times\mathbb R$ dla pewnego $x$.
:::
::::

::::zadanie{#z4 title="6.3 Która inkluzja jest prawdziwa" topics="obrazy" lectures="5"}
Prawdziwą udowodnić, dla fałszywej podać kontrprzykład; pokazać obie, gdy $f$ jest bijekcją: a) $A\subseteq f^{-1}(f(A))$ czy $\supseteq$? b) $f(A)\cap f(B)\subseteq f(A\cap B)$ czy $\supseteq$? c) $f(A)-f(B)\subseteq f(A-B)$ czy $\supseteq$?

:::wskazowka
Jeden kontrprzykład wystarczy do wszystkich trzech: funkcja stała na $\{1,2\}$.
:::

:::odpowiedz
Zawsze: a) $A\subseteq f^{-1}(f(A))$; b) $f(A\cap B)\subseteq f(A)\cap f(B)$; c) $f(A)-f(B)\subseteq f(A-B)$.
:::

:::rozwiazanie
**a)** $x\in A\Rightarrow f(x)\in f(A)\Rightarrow x\in f^{-1}(f(A))$. **b)** $x\in A\cap B$ daje $f(x)\in f(A)$ i $f(x)\in f(B)$. **c)** $y=f(x)$, $x\in A$, $y\notin f(B)$; gdyby $x\in B$, to $y\in f(B)$. Zatem $x\in A-B$.

**Kontrprzykłady** dla $f:\{1,2\}\to\{0\}$, $A=\{1\}$: a) $f^{-1}(f(A))=\{1,2\}$; b) $B=\{2\}$: $f(A)\cap f(B)=\{0\}$, $f(\emptyset)=\emptyset$; c) $B=\{2\}$: $f(A-B)=\{0\}$, a $f(A)-f(B)=\emptyset$.

**$f$ różnowartościowa** (to wystarczy): a) $f(x)\in f(A)$, czyli $f(x)=f(a)$, $a\in A$, więc $x=a\in A$. b) $y=f(a)=f(b)$ daje $a=b\in A\cap B$. c) Niech $y=f(x)$, $x\in A-B$. Gdyby $y=f(b)$, $b\in B$, to $x=b\in B$ – sprzeczność.
:::
::::

::::zadanie{#z5 title="6.4 Zbiór niezmienniczy" topics="funkcje,obrazy" lectures="4,5"}
Niech $X$ będzie skończonym zbiorem i $f:X\to X$. Udowodnić, że istnieje $A\subseteq X$ takie, że $f(A)=A$.

:::wskazowka
Dosłownie działa $A=\emptyset$. Poszukaj **niepustego**: rozważ $X\supseteq f(X)\supseteq f(f(X))\supseteq\dots$
:::

:::rozwiazanie
Trywialnie $f(\emptyset)=\emptyset$. Dla $X\neq\emptyset$ znajdziemy $A$ niepusty.

Niech $X_0=X$, $X_{n+1}=f(X_n)$. Indukcyjnie $X_{n+1}\subseteq X_n$: $X_1\subseteq X_0$, a z $X_{n+1}\subseteq X_n$ wynika $f(X_{n+1})\subseteq f(X_n)$. Liczby $\lvert X_n\rvert$ tworzą nierosnący ciąg liczb naturalnych, więc dla pewnego $n$ $\lvert X_{n+1}\rvert=\lvert X_n\rvert$. Zbiory są skończone i $X_{n+1}\subseteq X_n$, zatem $X_{n+1}=X_n$, czyli $f(X_n)=X_n$. Zbiór $A=X_n$ jest niepusty jako obraz niepustego.
:::
::::

::::zadanie{#z6 title="6.5 Formalizacja zdań o funkcjach" topics="kwantyfikatory,funkcje" lectures="2,4"}
Zapisać formułami (symbole $\in,\mathbb R,\mathbb R^{\mathbb R},\le,<,=,\cdot,+,-$): a) $f$ jest rosnąca; b) rosnąca lub malejąca; c) ograniczona; d) osiąga maksimum; e) osiąga dokładnie jedno maksimum; f) maksimum lub minimum; g) jeśli funkcja osiąga maksimum, to jest ograniczona od góry; h) funkcja rosnąca nie posiada ekstremum; i) funkcja rosnąca jest różnowartościowa; j) funkcja ograniczona od góry nie musi mieć maksimum; k) nie istnieje parzysta funkcja rosnąca.

:::wskazowka
Zdania g)–k) dotyczą **wszystkich** funkcji, więc zaczynają się od $(\forall f\in\mathbb R^{\mathbb R})$ lub $(\exists f\in\mathbb R^{\mathbb R})$.
:::

:::rozwiazanie
Zmienne $x,y,a,b,M$ przebiegają $\mathbb R$. Oznaczmy $Ros(f):\forall x\forall y(x<y\Rightarrow f(x)<f(y))$, $\ Max(f):\exists a\forall x\ f(x)\le f(a)$.

- **a)** $Ros(f)$. **b)** $Ros(f)\lor\forall x\forall y(x<y\Rightarrow f(y)<f(x))$.
- **c)** $\exists M\forall x(-M\le f(x)\land f(x)\le M)$. **d)** $Max(f)$.
- **e)** $\exists a\big[\forall x\ f(x)\le f(a)\land\forall b(\forall x\ f(x)\le f(b)\Rightarrow b=a)\big]$.
- **f)** $Max(f)\lor\exists a\forall x\ f(a)\le f(x)$.
- **g)** $(\forall f\in\mathbb R^{\mathbb R})\big(Max(f)\Rightarrow\exists M\forall x\ f(x)\le M\big)$.
- **h)** $(\forall f\in\mathbb R^{\mathbb R})\big(Ros(f)\Rightarrow\neg Max(f)\land\neg\exists a\forall x\ f(a)\le f(x)\big)$ (ekstremum globalne).
- **i)** $(\forall f\in\mathbb R^{\mathbb R})\big(Ros(f)\Rightarrow\forall x\forall y(f(x)=f(y)\Rightarrow x=y)\big)$.
- **j)** $(\exists f\in\mathbb R^{\mathbb R})\big(\exists M\forall x\ f(x)\le M\land\neg Max(f)\big)$.
- **k)** $\neg(\exists f\in\mathbb R^{\mathbb R})\big(Ros(f)\land\forall x\ f(-x)=f(x)\big)$.
:::
::::
