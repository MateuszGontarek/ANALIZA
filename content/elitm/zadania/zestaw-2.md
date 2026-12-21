---
title: Zestaw 2 – Rachunek predykatów
source: ELiTM 2, Rachunek predykatów
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="2.1 Prawda czy fałsz w R" topics="kwantyfikatory" lectures="2"}
Czy podane zdania są prawdziwe? Zmienne oznaczają liczby rzeczywiste (uwaga, pytanie może być podchwytliwe).
- a) $(\exists y)\ y^2<0$, b) $\forall x\exists y\ xy=x$, c) $\forall x\exists y\ xy=y$, d) $\exists y\forall x\ xy=x$, e) $\exists y\forall x\ xy=y$,
- f) $\forall x\exists y\ xy=1$, g) $\exists y\forall x\ xy=0$, h) $\exists y\forall x\ xy=1$, i) $(\forall x)\ xy=7$, j) $(\forall x)\ x\in\emptyset\Rightarrow x>0$.

:::wskazowka
Przy $\exists y\forall x$ jeden $y$ musi pasować do wszystkich $x$. W i) sprawdź, czy to w ogóle zdanie.
:::

:::odpowiedz
Prawdziwe: b, c, d, e, g, j. Fałszywe: a, f, h. i) nie jest zdaniem.
:::

:::rozwiazanie
a) F. b) P: $y=1$. c) P: $y=0$. d) P: $y=1$. e) P: $y=0$. f) F: dla $x=0$. g) P: $y=0$. h) F: gdyby $xy=1$ dla każdego $x$, to także dla $x=0$. i) $y$ jest zmienną **wolną**, więc to funkcja zdaniowa zmiennej $y$, a nie zdanie (dla żadnego $y$ nie jest spełniona). j) P: poprzednik $x\in\emptyset$ jest zawsze fałszywy.
:::
::::

::::zadanie{#z2 title="2.2 Czy formuły są prawdziwe" topics="kwantyfikatory" lectures="2"}
- a) $(\forall x)(p(x)\Rightarrow q(x))\Rightarrow((\forall x)p(x)\Rightarrow(\forall x)q(x))$
- b) $(\forall x)(p(x)\Leftrightarrow q(x))\Rightarrow((\forall x)p(x)\Leftrightarrow(\forall x)q(x))$
- c) $((\forall x)\varphi(x)\Rightarrow\psi)\Rightarrow(\exists x)(\varphi(x)\Rightarrow\psi)$, gdzie $\psi$ nie zawiera $x$ jako zmiennej wolnej
- d) $(\forall y)(\exists x)\varphi(x,y)\Rightarrow(\exists x)(\forall y)\varphi(x,y)$
- e) $(\exists x)(\varphi(x)\Rightarrow\psi(x))\Rightarrow((\exists x)\varphi(x)\Rightarrow(\exists x)\psi(x))$

:::wskazowka
Dla podejrzanych formuł szukaj kontrprzykładu w dziedzinie dwuelementowej.
:::

:::odpowiedz
Prawdziwe: a, b, c. Fałszywe: d, e.
:::

:::rozwiazanie
**a)** Niech $\forall x(p\Rightarrow q)$ i $\forall x\,p$. Dla każdego $x$ mamy $p(x)$ i $p(x)\Rightarrow q(x)$, więc $q(x)$.

**b)** Zastosuj a) w obie strony.

**c)** Jeśli $\psi$ jest prawdziwe, dowolny $x$ jest dobry. Jeśli $\psi$ jest fałszywe, to z poprzednika $\forall x\varphi(x)$ jest fałszywe, więc istnieje $x_0$ z $\neg\varphi(x_0)$ i wtedy $\varphi(x_0)\Rightarrow\psi$ jest prawdziwe.

**d)** Kontrprzykład: $\varphi(x,y)=(x=y)$ w dziedzinie dwuelementowej (albo $x>y$ w $\mathbb Z$).

**e)** Dziedzina $\{1,2\}$: $\varphi(1)=0,\varphi(2)=1$, $\psi\equiv0$. Poprzednik prawdziwy ($x=1$), następnik $1\Rightarrow0$. To zadanie z egzaminu 2023.
:::
::::

::::zadanie{#z3 title="2.3–2.4 Tautologie i równoważność" topics="kwantyfikatory" lectures="2"}
(2.3) Czy są tautologiami: a) $((\forall x)\varphi\Leftrightarrow(\forall x)\psi)\Rightarrow(\forall x)(\varphi\Leftrightarrow\psi)$, b) $((\forall x)\varphi\Rightarrow(\forall x)\psi)\Rightarrow(\forall x)(\varphi\Rightarrow\psi)$, c) $(\exists x)(\varphi\Leftrightarrow\psi)\Rightarrow((\exists x)\varphi\Leftrightarrow(\exists x)\psi)$?

(2.4) Czy formuły $(\forall x)\varphi(x)\Rightarrow(\exists x)\psi(x)$ i $(\exists x)(\varphi(x)\Rightarrow\psi(x))$ są równoważne?

:::wskazowka
(2.4) Zamień implikację na alternatywę i skorzystaj z $\neg\forall=\exists\neg$ oraz rozdzielności $\exists$ względem $\lor$.
:::

:::odpowiedz
(2.3) Żadna nie jest tautologią. (2.4) Tak.
:::

:::rozwiazanie
**2.3.** Dziedzina $\{1,2\}$.
- a) $\varphi\equiv0$; $\psi(1)=0,\psi(2)=1$. Oba $\forall$ są fałszywe, więc poprzednik prawdziwy, ale dla $x=2$ $\varphi\not\Leftrightarrow\psi$.
- b) $\varphi(1)=0,\varphi(2)=1$, $\psi\equiv0$. $\forall x\varphi$ fałszywe, więc poprzednik prawdziwy; dla $x=2$: $1\Rightarrow0$.
- c) $\varphi\equiv0$; $\psi(1)=0,\psi(2)=1$. Dla $x=1$ równoważność zachodzi, ale $\exists x\varphi=0$, $\exists x\psi=1$.

**2.4.**
$$
(\forall x)\varphi\Rightarrow(\exists x)\psi\ \equiv\ (\exists x)\neg\varphi\lor(\exists x)\psi\ \equiv\ (\exists x)(\neg\varphi\lor\psi)\ \equiv\ (\exists x)(\varphi\Rightarrow\psi).
$$
:::
::::

::::zadanie{#z4 title="2.5 Kwantyfikatory na początek" topics="kwantyfikatory" lectures="2"}
Przekształcić tak, aby wszystkie kwantyfikatory znalazły się na początku:
- a) $(\forall x)(\exists y)\varphi(x,y)\Rightarrow(\exists y)(\forall x)\varphi(x,y)$
- b) $(\exists x)(\varphi(x)\Rightarrow\psi(x))\Rightarrow((\exists x)\varphi(x)\Rightarrow(\exists x)\psi(x))$
- c) $(\exists x)\varphi(x)\Leftrightarrow(\forall x)\psi(x,y)$

:::wskazowka
Najpierw nadaj zmiennym związanym różne nazwy. Kwantyfikator z **poprzednika** implikacji zmienia się przy wyciąganiu na przeciwny.
:::

:::odpowiedz
Np. a) $(\exists x)(\forall y)(\exists v)(\forall u)(\varphi(x,y)\Rightarrow\varphi(u,v))$.
:::

:::rozwiazanie
**a)** Zmieniamy nazwy w następniku: $(\exists v)(\forall u)\varphi(u,v)$. Wtedy $\neg(\forall x)(\exists y)\varphi(x,y)\equiv(\exists x)(\forall y)\neg\varphi(x,y)$, więc całość to
$$
(\exists x)(\forall y)(\exists v)(\forall u)\ (\varphi(x,y)\Rightarrow\varphi(u,v)).
$$

**b)** $(\forall x)(\forall y)(\exists z)\big[(\varphi(x)\Rightarrow\psi(x))\Rightarrow(\varphi(y)\Rightarrow\psi(z))\big]$.

**c)** Równoważność to koniunkcja dwóch implikacji; $y$ jest wolna, więc jej nie zmieniamy:
$$
(\forall x)(\forall z)(\exists u)(\exists v)\big[(\varphi(x)\Rightarrow\psi(z,y))\land(\psi(u,y)\Rightarrow\varphi(v))\big].
$$
Pierwsza implikacja: $\exists x\varphi\Rightarrow\forall z\psi$ daje $\forall x\forall z$; druga: $\forall u\psi\Rightarrow\exists v\varphi$ daje $\exists u\exists v$.
:::
::::

::::zadanie{#z5 title="2.6 Tylko negacja i koniunkcja" topics="kwantyfikatory,zdania" lectures="2"}
Przekształcić równoważnie $\neg(\forall x)(\exists y)(\forall z)((\varphi(x,y,z)\Rightarrow\psi(x,y,z))\lor\psi(x,y,z))$ tak, by ze spójników występowały jedynie negacja i koniunkcja.

:::wskazowka
Uprość najpierw $(\varphi\Rightarrow\psi)\lor\psi$.
:::

:::odpowiedz
$(\exists x)(\forall y)(\exists z)(\varphi(x,y,z)\land\neg\psi(x,y,z))$.
:::

:::rozwiazanie
$(\varphi\Rightarrow\psi)\lor\psi\equiv\neg\varphi\lor\psi\lor\psi\equiv\neg\varphi\lor\psi\equiv\neg(\varphi\land\neg\psi)$. Wciągamy negację: $\neg\forall x\exists y\forall z\neg(\varphi\land\neg\psi)\equiv\exists x\forall y\exists z(\varphi\land\neg\psi)$.
:::
::::

::::zadanie{#z6 title="2.7 Kwantyfikatory ograniczone" topics="kwantyfikatory" lectures="2"}
Udowodnić, korzystając z tautologii dla kwantyfikatorów nieograniczonych:
- a) $[(\forall x)_{\alpha(x)}\varphi(x)\land(\forall x)_{\alpha(x)}\psi(x)]\Leftrightarrow(\forall x)_{\alpha(x)}(\varphi(x)\land\psi(x))$
- b) $\neg(\exists x)_{\alpha(x)}\varphi(x)\Leftrightarrow(\forall x)_{\alpha(x)}\neg\varphi(x)$

:::wskazowka
$(\forall x)_\alpha\varphi$ to $\forall x(\alpha\Rightarrow\varphi)$, a $(\exists x)_\alpha\varphi$ to $\exists x(\alpha\land\varphi)$.
:::

:::rozwiazanie
**a)** $\forall x(\alpha\Rightarrow\varphi)\land\forall x(\alpha\Rightarrow\psi)\iff\forall x[(\alpha\Rightarrow\varphi)\land(\alpha\Rightarrow\psi)]\iff\forall x[\alpha\Rightarrow(\varphi\land\psi)]$.

**b)** $\neg\exists x(\alpha\land\varphi)\iff\forall x\neg(\alpha\land\varphi)\iff\forall x(\neg\alpha\lor\neg\varphi)\iff\forall x(\alpha\Rightarrow\neg\varphi)$.
:::
::::

::::zadanie{#z7 title="2.8 Interpretacje" topics="kwantyfikatory,relacje" lectures="2"}
Podać interpretację $\alpha$, przy której zdanie jest (1) prawdziwe, (2) nieprawdziwe: a) $(\exists x)(\forall y)\alpha(x,y)$, b) $(\forall x,y,z)[\alpha(x,y)\land\alpha(y,z)\Rightarrow\alpha(x,z)]$, c) $(\forall x,y)\alpha(x,y)\Leftrightarrow(\forall x)\alpha(x,x)$, d) $(\exists x)(\forall y)\ \alpha(x,y)=y$.

:::wskazowka
b) to przechodniość. W d) $\alpha$ jest symbolem **funkcyjnym**.
:::

:::rozwiazanie
| | prawdziwe | nieprawdziwe |
|---|---|---|
| a | $x\le y$ w $\mathbb N$ ($x$ najmniejszy) | $x<y$ w $\mathbb N$ |
| b | $x\le y$ w $\mathbb N$ | $x\neq y$ w $\mathbb N$ ($1\ne2$, $2\ne1$, a $1=1$) |
| c | $\alpha$ zawsze prawdziwa | $x=y$ w $\mathbb N$ |
| d | $\alpha(x,y)=x+y$ w $\mathbb R$ ($x=0$) | $\alpha(x,y)=y+1$ w $\mathbb R$ |
:::
::::

::::zadanie{#z8 title="2.9 Formalizacja – liczby naturalne" topics="kwantyfikatory" lectures="2"}
Zapisać formułami (zmienne – liczby naturalne; można definiować symbole pomocnicze): a) $x$ jest podzielnikiem $y$; b) $x$ jest liczbą pierwszą; c) dowolne dwie liczby mają najmniejszą wspólną wielokrotność; d) dowolne trzy liczby mają największy wspólny podzielnik; e) nie istnieje największa liczba; f) nie istnieje największa liczba pierwsza; g) istnieje największa liczba parzysta; h) między dwiema liczbami parzystymi istnieje nieparzysta; i) każda suma dwóch kwadratów dzieli się przez 3; j) każda parzysta jest sumą dwóch kwadratów; k) istnieje liczba o trzech podzielnikach; l) między 10 a 20 istnieje dokładnie jedna liczba pierwsza; m) istnieje liczba, która nie jest kwadratem liczby nieparzystej; n) dla każdej nieparzystej istnieje większa parzysta; o) iloczyn liczb pierwszych jest sumą trzech liczb pierwszych.

:::wskazowka
Zdefiniuj raz: $D(x,y)$ – „$x$ dzieli $y$”, $P(x)$ – pierwsza, $E(x)$ – parzysta. „Istnieje dokładnie jeden” to $\exists x(\varphi(x)\land\forall y(\varphi(y)\Rightarrow y=x))$.
:::

:::rozwiazanie
Symbole pomocnicze: $D(x,y):\exists z\ x\cdot z=y$; $\ P(x):1<x\land\forall y\forall z(x=y\cdot z\Rightarrow y=1\lor z=1)$; $\ E(x):\exists y\ x=y+y$.

- **a)** $D(x,y)$. **b)** $P(x)$.
- **c)** $\forall x\forall y\exists w\big[D(x,w)\land D(y,w)\land\forall v(D(x,v)\land D(y,v)\Rightarrow w<v\lor w=v)\big]$ (liczby dodatnie).
- **d)** $\forall x\forall y\forall z\exists d\big[D(d,x)\land D(d,y)\land D(d,z)\land\forall e(D(e,x)\land D(e,y)\land D(e,z)\Rightarrow e<d\lor e=d)\big]$.
- **e)** $\neg\exists x\forall y\ y\le x$.
- **f)** $\neg\exists x\big(P(x)\land\forall y(P(y)\Rightarrow y<x\lor y=x)\big)$.
- **g)** $\exists x\big(E(x)\land\forall y(E(y)\Rightarrow y\le x)\big)$ – fałsz.
- **h)** $\forall x\forall y\big(E(x)\land E(y)\land x\le y\land\neg x=y\Rightarrow\exists z(\neg E(z)\land x\le z\land z\le y)\big)$.
- **i)** $\forall x\big(\exists y\exists z\ x=y\cdot y+z\cdot z\Rightarrow\exists u\ x=u+u+u\big)$ – fałsz ($1+1=2$).
- **j)** $\forall x\big(E(x)\Rightarrow\exists y\exists z\ x=y\cdot y+z\cdot z\big)$ – fałsz ($6$).
- **k)** $\exists x\exists a\exists b\exists c\big[\neg a=b\land\neg b=c\land\neg a=c\land D(a,x)\land D(b,x)\land D(c,x)\land\forall d(D(d,x)\Rightarrow d=a\lor d=b\lor d=c)\big]$ (np. $4$).
- **l)** $\exists x\big[10<x\land x<20\land P(x)\land\forall y(10<y\land y<20\land P(y)\Rightarrow y=x)\big]$ – fałsz ($11,13,17,19$).
- **m)** $\exists x\neg\exists y(\neg E(y)\land x=y\cdot y)$.
- **n)** $\forall x\big(\neg E(x)\Rightarrow\exists y(E(y)\land x<y)\big)$.
- **o)** $\forall x\forall y\big(P(x)\land P(y)\Rightarrow\exists a\exists b\exists c(P(a)\land P(b)\land P(c)\land x\cdot y=a+b+c)\big)$ – fałsz: $2\cdot2=4$, a najmniejsza suma to $6$.
:::
::::

::::zadanie{#z9 title="2.10 Formalizacja – liczby rzeczywiste" topics="kwantyfikatory" lectures="2"}
Zapisać formułami (zmienne – liczby rzeczywiste): a) nie istnieją ujemne kwadraty; b) iloczyn liczb o różnych znakach jest dodatni; c) każda dodatnia ma pierwiastek kwadratowy; d) każde równanie liniowe ma rozwiązanie; e) …jednoznaczne rozwiązanie; f) istnieje wielomian stopnia 2 o dokładnie dwóch rozwiązaniach; g) każdy układ dwóch równań liniowych z dwiema niewiadomymi ma jednoznaczne rozwiązanie; h) $\mathbb R$ jest zamknięty ze względu na dzielenie; i) jeśli liczba ma pierwiastek kwadratowy, to jest dodatnia.

:::wskazowka
„Każde równanie” to kwantyfikator $\forall$ po współczynnikach.
:::

:::rozwiazanie
- **a)** $\neg\exists x\ x\cdot x<0$ (P).
- **b)** $\forall x\forall y\big((x<0\land0<y)\lor(y<0\land0<x)\Rightarrow0<x\cdot y\big)$ (F).
- **c)** $\forall x\big(0<x\Rightarrow\exists y\ y\cdot y=x\big)$ (P).
- **d)** $\forall a\forall b\big(\neg a=0\Rightarrow\exists x\ a\cdot x+b=0\big)$ (P).
- **e)** $\forall a\forall b\big(\neg a=0\Rightarrow\exists x(a\cdot x+b=0\land\forall y(a\cdot y+b=0\Rightarrow y=x))\big)$ (P).
- **f)** Z oznaczeniem $W(x):a\cdot x\cdot x+b\cdot x+c=0$: $\ \exists a\exists b\exists c\big[\neg a=0\land\exists x\exists y(\neg x=y\land W(x)\land W(y)\land\forall z(W(z)\Rightarrow z=x\lor z=y))\big]$ (P).
- **g)** Z oznaczeniem $U(x,y):a\cdot x+b\cdot y=e\land c\cdot x+d\cdot y=f$: $\ \forall a,b,c,d,e,f\ \exists x\exists y\big[U(x,y)\land\forall u\forall v(U(u,v)\Rightarrow u=x\land v=y)\big]$ (F).
- **h)** $\forall x\forall y\exists z\ z\cdot y=x$ (F: $y=0$, $x\ne0$).
- **i)** $\forall x\big(\exists y\ y\cdot y=x\Rightarrow x>0\big)$ (F: $x=0$).
:::
::::
