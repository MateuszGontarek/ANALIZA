---
title: Zestaw 5 – Relacje
source: ELiTM 5, Relacje
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="5.1 Relacja na zbiorze 5-elementowym" topics="relacje" lectures="4"}
$A=\{a,b,c,d,e\}$, $R=\{(a,a),(a,b),(b,c),(b,d),(a,d),(c,d),(e,e),(a,c),(e,d)\}$. Czy $R$ jest zwrotna, symetryczna, przechodnia, antysymetryczna, przeciwzwrotna? Jak uzupełnić lub zmniejszyć relację, by miała te własności?

:::wskazowka
Przechodniość: sprawdź każdą „ścieżkę długości 2”, np. $a\to b\to c$.
:::

:::odpowiedz
Jest przechodnia i antysymetryczna; nie jest zwrotna, symetryczna ani przeciwzwrotna.
:::

:::rozwiazanie
Strzałki: $a\to b,c,d$ (i pętla), $b\to c,d$, $c\to d$, $e\to d$ (i pętla).

- **Zwrotna:** nie – brak $(b,b),(c,c),(d,d)$. Trzeba je dodać.
- **Symetryczna:** nie – jest $(a,b)$, brak $(b,a)$. Trzeba dodać odwrotności: $(b,a),(c,a),(d,a),(c,b),(d,b),(d,c),(d,e)$, albo usunąć wszystko poza pętlami.
- **Przechodnia:** tak – ścieżki $a\to b\to c$, $a\to b\to d$, $a\to c\to d$, $b\to c\to d$ mają swoje skróty.
- **Antysymetryczna:** tak – żadna para różnych elementów nie jest połączona w obie strony.
- **Przeciwzwrotna:** nie – pętle $(a,a),(e,e)$. Trzeba je usunąć.
:::
::::

::::zadanie{#z2 title="5.2 Tabela własności" topics="relacje" lectures="4"}
Które z relacji są zwrotne (Z), symetryczne (S), przechodnie (P), antysymetryczne (A), przeciwzwrotne (I)? $=,\ne,<,\le$ na $\mathbb N$; $\subseteq$ na $P(\mathbb N)$; $\mid$ na $\mathbb N\setminus\{0\}$; $\parallel,\perp$ dla prostych na płaszczyźnie; $xSy$: $x$ jest synem $y$; $xPy$: $x$ jest potomkiem $y$; $xKy$: mają wspólną babkę; $\emptyset$; $F$ – relacja pełna; na $\mathbb Z$: $xAy\iff2\mid x+y$, $xBy\iff3\mid x+y$, $xCy\iff3\mid x-y$, $xMy\iff n\mid x-y$; na $\mathbb R$: $xDy\iff xy=4$, $xEy\iff\lfloor x\rfloor=\lfloor y\rfloor$.

:::wskazowka
Do obalenia własności wystarczy jeden kontrprzykład. Dla $B$ sprawdź $1,2,1$; dla $D$ sprawdź $x=2$.
:::

:::rozwiazanie
| relacja | Z | S | P | A | I |
|---|---|---|---|---|---|
| $=$ | ✓ | ✓ | ✓ | ✓ | |
| $\ne$ | | ✓ | | | ✓ |
| $<$ | | | ✓ | ✓ | ✓ |
| $\le$, $\subseteq$, $\mid$ | ✓ | | ✓ | ✓ | |
| $\parallel$ | ✓ | ✓ | ✓ | | |
| $\perp$ | | ✓ | | | ✓ |
| $S$ | | | | ✓ | ✓ |
| $P$ | | | ✓ | ✓ | ✓ |
| $K$ | ✓ | ✓ | | | |
| $\emptyset$ | | ✓ | ✓ | ✓ | ✓ |
| $F$ | ✓ | ✓ | ✓ | | |
| $A$, $C$, $M$, $E$ | ✓ | ✓ | ✓ | | |
| $B$ | | ✓ | | | |
| $D$ | | ✓ | | | |

Uzasadnienia mniej oczywistych:
- $<$, $S$, $P$, $\emptyset$ są antysymetryczne „w próżni”: nigdy nie zachodzi $xRy\land yRx$.
- $K$ nie jest przechodnia: $x,y$ mogą mieć wspólną babkę ze strony matki $y$, a $y,z$ – ze strony ojca $y$.
- $A$: $2\mid x+y$ znaczy „ta sama parzystość”.
- $B$: $1+1=2$, więc nie Z; $1B2$ i $2B1$, ale nie $1B1$.
- $D$: $2D2$, więc nie jest przeciwzwrotna, a $1D1$ nie zachodzi, więc nie jest zwrotna; $1D4$, $4D1$, a nie $1D1$, więc nie jest przechodnia.
- $M$ dla $n=0$ to równość (wtedy dodatkowo A). $F$ jest antysymetryczna tylko na zbiorze co najwyżej jednoelementowym.
:::
::::

::::zadanie{#z3 title="5.3 Przykłady relacji" topics="relacje" lectures="4"}
Podać relację: a) przeciwzwrotną i symetryczną, ale nie przechodnią; b), d) przechodnią i symetryczną, ale nie zwrotną; c) przechodnią i zwrotną, ale nie antysymetryczną.

:::odpowiedz
a) $\ne$ na $\{1,2\}$; b), d) $\{(1,1)\}$ na $\{1,2\}$ (albo relacja pusta); c) relacja pełna na $\{1,2\}$ albo podzielność na $\mathbb Z$.
:::

:::rozwiazanie
a) $1\ne2$, $2\ne1$, ale nie $1\ne1$. b) Fałszywy „dowód”, że S i P dają Z: „$xRy\Rightarrow yRx\Rightarrow xRx$” – działa tylko, gdy $x$ jest z czymkolwiek w relacji. W przykładzie $2$ nie jest. c) $1\mid-1$ i $-1\mid1$, a $1\ne-1$.
:::
::::

::::zadanie{#z4 title="5.4 a–f Równoważności i klasy" topics="rownowaznosc" lectures="5"}
Które z relacji są równoważnościami? Podać klasy abstrakcji.
- a) na $\mathbb Z$: $xy$ parzysta; b) na $\mathbb Z$: $xy$ nieparzysta; c) na $\mathbb R$: $(\exists q\in\mathbb Q)\ xq=y$
- d) na $\mathbb R$: $x-y=a+b\sqrt2$ dla pewnych $a,b\in\mathbb Q$
- e) dla $A,B\subseteq\mathbb Z$: $A\div B$ skończony; f) dla $A,B\subseteq\{1,\dots,100\}$: $\lvert A\div B\rvert$ parzysta

:::wskazowka
Zacznij od zwrotności – odsiewa a) i b). W c) sprawdź symetrię z $y=0$.
:::

:::wskazowka
e) Przyda się $A\div C\subseteq(A\div B)\cup(B\div C)$. f) $\lvert A\div B\rvert=\lvert A\rvert+\lvert B\rvert-2\lvert A\cap B\rvert$.
:::

:::odpowiedz
Równoważności: d), e), f). Nie: a), b), c).
:::

:::rozwiazanie
**a)** $1\cdot1$ nieparzyste – brak zwrotności. **b)** $0\cdot0$ parzyste – brak zwrotności. **c)** $1\cdot0=0$, więc $1\sim0$, ale $0\cdot q\neq1$ – brak symetrii. (Na $\mathbb R\setminus\{0\}$ byłaby równoważnością.)

**d)** Zwrotność: $a=b=0$. Symetria: $-a,-b\in\mathbb Q$. Przechodniość: suma liczb tej postaci jest tej postaci. $[x]=\{x+a+b\sqrt2:a,b\in\mathbb Q\}$ – każda klasa jest przeliczalna.

**e)** $A\div A=\emptyset$; $\div$ jest symetryczne; $A\div C\subseteq(A\div B)\cup(B\div C)$ – suma dwóch zbiorów skończonych. $[A]$ to zbiory, które powstają z $A$ przez zmianę skończenie wielu elementów. $[\emptyset]$ – zbiory skończone.

**f)** $\lvert A\div B\rvert=\lvert A\rvert+\lvert B\rvert-2\lvert A\cap B\rvert$ jest parzysta $\iff\lvert A\rvert$ i $\lvert B\rvert$ mają tę samą parzystość. Dwie klasy: zbiory o parzystej i o nieparzystej liczbie elementów.
:::
::::

::::zadanie{#z5 title="5.4 g–l Równoważności i klasy" topics="rownowaznosc" lectures="5"}
- g) dla $A,B\subseteq\mathbb Z$: $A\cap B=\emptyset$; h) na $\mathbb R$: $\lvert x-y\rvert<1$; i) na $\mathbb R^2$: $(x,y)\sim(u,v)\iff x^2+y^2=u^2+v^2$
- j) dla $A,B\subseteq X$: $A\cup-B=X$; k) dla $A,B\subseteq X$ i ustalonego $C$: $A\cap B\supset C$; l) dla $p,q\in\mathbb R[x]$: $p\cdot q$ jest wielomianem parzystego stopnia

:::wskazowka
j) $A\cup-B=X\iff B\subseteq A$. l) $\deg(pq)=\deg p+\deg q$.
:::

:::odpowiedz
Równoważności: i) oraz l) (dla wielomianów niezerowych). Pozostałe nie.
:::

:::rozwiazanie
**g)** $\{1\}\cap\{1\}\ne\emptyset$ – brak zwrotności.

**h)** Zwrotna i symetryczna, ale $0\sim0{,}7\sim1{,}4$, a $\lvert0-1{,}4\rvert\ge1$ – brak przechodniości.

**i)** Jądro funkcji $x^2+y^2$. Klasy: okręgi o środku $(0,0)$ oraz $\{(0,0)\}$.

**j)** To relacja $B\subseteq A$: zwrotna i przechodnia, ale nie symetryczna (dla $X\neq\emptyset$).

**k)** Dla $C\ne\emptyset$: $\emptyset\cap\emptyset\not\supseteq C$ – brak zwrotności. (Dla $C=\emptyset$ i $\supseteq$ to relacja pełna – trywialna równoważność.)

**l)** Dla niezerowych: stopień iloczynu to suma stopni, więc warunek znaczy „stopnie tej samej parzystości” – równoważność z dwiema klasami. Wielomian zerowy wymaga osobnej umowy (nie ma stopnia), więc trzeba go wykluczyć.
:::
::::

::::zadanie{#z6 title="5.5–5.6 Działania na równoważnościach" topics="rownowaznosc" lectures="5"}
(5.5) Niech $R,S$ będą relacjami równoważności w $X$. Czy $R\cup S$ i $R\cap S$ są relacjami równoważności? Jeśli tak, jakie inkluzje zachodzą między klasami? (5.6) Niech $X=\{[n;n+1):n\in\mathbb Z\}$. Zdefiniować relację równoważności $\sim$ taką, że $\mathbb R/{\sim}=X$.

:::wskazowka
Dla $R\cup S$ psuje się przechodniość – użyj zbioru trzyelementowego.
:::

:::odpowiedz
$R\cap S$ tak, $[x]_{R\cap S}=[x]_R\cap[x]_S$; $R\cup S$ na ogół nie. (5.6) $x\sim y\iff\lfloor x\rfloor=\lfloor y\rfloor$.
:::

:::rozwiazanie
**$R\cap S$:** każda z trzech własności jest postaci „dla wszystkich…”, więc zachodzi dla obu naraz. $y\in[x]_{R\cap S}\iff xRy\land xSy$, więc $[x]_{R\cap S}=[x]_R\cap[x]_S\subseteq[x]_R,[x]_S$.

**$R\cup S$:** na $\{1,2,3\}$ niech $R$ skleja $1,2$, a $S$ skleja $2,3$. Wtedy $1(R\cup S)2$, $2(R\cup S)3$, ale nie $1(R\cup S)3$.

**5.6** $\lfloor x\rfloor=n\iff x\in[n;n+1)$; to jądro funkcji $\lfloor\cdot\rfloor$.
:::
::::

::::zadanie{#z7 title="5.7–5.8 Składanie relacji" topics="relacje" lectures="4"}
Złożenie: $x(S\circ T)z\iff\exists y\ (xTy\land ySz)$. (5.7) Znaleźć $R\circ R$ dla $=$, $<$ (na $\mathbb N$), $\perp$, $S$ ($x$ jest synem $y$). (5.8) Znaleźć $\perp\circ\parallel$, $S\circ B$ i $B\circ S$, gdzie $xBy\iff x$ jest bratem $y$.

:::wskazowka
Najpierw działa relacja z **prawej** strony.
:::

:::odpowiedz
(5.7) $=$; $\ x+2\le z$; $\ \parallel$; $\ x$ jest synem syna $z$. (5.8) $\perp$; $S\circ B$: $x$ jest synem $z$ i ma brata; $B\circ S$: $x$ jest bratankiem $z$.
:::

:::rozwiazanie
**5.7** $=\circ=$ to $=$. $<\circ<$: istnieje $y$ z $x<y<z$ w $\mathbb N$ $\iff z\ge x+2$ (na $\mathbb R$ byłoby to po prostu $<$). $\perp\circ\perp$: proste prostopadłe do tej samej prostej na płaszczyźnie są równoległe (i odwrotnie), więc $\parallel$. $S\circ S$: $x$ jest synem $y$, $y$ jest synem $z$ – wnuk po synu.

**5.8** $\perp\circ\parallel$: $x\parallel y$ i $y\perp z$ $\iff x\perp z$. $S\circ B$: $x$ jest bratem $y$, a $y$ synem $z$, więc (dla rodzonych braci) $x$ jest synem $z$, który ma brata. $B\circ S$: $x$ jest synem $y$, a $y$ bratem $z$: $z$ jest stryjem lub ciotką $x$.
:::
::::

::::zadanie{#z8 title="5.9 Przechodniość a złożenie (uwaga na treść)" topics="relacje" lectures="4"}
Udowodnić, że $R$ jest relacją przechodnią wtedy i tylko wtedy, gdy $R\circ R=R$.

:::wskazowka
Sprawdź $R={<}$ na $\mathbb N$, korzystając z 5.7.
:::

:::odpowiedz
W tej postaci teza jest fałszywa; prawdziwe jest: $R$ przechodnia $\iff R\circ R\subseteq R$.
:::

:::rozwiazanie
**Kontrprzykład:** $<$ na $\mathbb N$ jest przechodnia, ale $0<1$, a $(0,1)\notin{<}\circ{<}$, bo nie ma liczby naturalnej między $0$ i $1$.

**Poprawna wersja:** $R\circ R\subseteq R\iff\forall x,z\,[(\exists y)(xRy\land yRz)\Rightarrow xRz]\iff\forall x,y,z\,[xRy\land yRz\Rightarrow xRz]$ – to definicja przechodniości.

**Kiedy jest równość?** Implikacja $R\circ R=R\Rightarrow R$ przechodnia jest prawdziwa. Odwrotna zachodzi np. przy zwrotności $R$: jeśli $xRy$, to z $xRx$ i $xRy$ mamy $x(R\circ R)y$, więc $R\subseteq R\circ R$.
:::
::::

::::zadanie{#z9 title="5.10–5.11 Relacja odwrotna" topics="relacje,rownowaznosc" lectures="4,5"}
(5.10) Udowodnić, że $R$ jest symetryczna $\iff R^{-1}=R$. (5.11) Niech $R$ będzie relacją równoważności. Czy $R^{-1}$ i $R\circ R$ są relacjami równoważności?

:::rozwiazanie
**5.10** $\Rightarrow$: $(x,y)\in R^{-1}\iff(y,x)\in R\iff(x,y)\in R$ (symetria w obie strony). $\Leftarrow$: $xRy\Rightarrow yR^{-1}x\Rightarrow yRx$.

**5.11** Tak: z symetrii $R^{-1}=R$, a z przechodniości i zwrotności $R\circ R=R$ (zad. 5.9).
:::
::::

::::zadanie{#z10 title="5.12–5.13 Symetria z antysymetrią, obcięcia" topics="relacje" lectures="4"}
(5.12) Opisać wszystkie relacje, które jednocześnie są symetryczne i antysymetryczne. (5.13) Które z własności relacji $R$ na $X$ są dziedziczne na $R|_Y=R\cap(Y\times Y)$, $Y\subseteq X$?

:::wskazowka
(5.12) Niech $xRy$. Co wynika z obu własności naraz?
:::

:::odpowiedz
(5.12) Podzbiory $Id_X=\{(x,x):x\in X\}$. (5.13) Wszystkie: Z, S, P, A, I (a także spójność).
:::

:::rozwiazanie
**5.12** Jeśli $xRy$, to z symetrii $yRx$, a z antysymetrii $x=y$. Zatem $R\subseteq Id_X$. Odwrotnie, każdy podzbiór $Id_X$ ma obie własności.

**5.13** Wszystkie te własności mają postać $\forall x,y,(z)\in X\dots$, więc zachodzą też dla elementów $Y$, a dla nich $xR|_Yy\iff xRy$. W szczególności obcięcie relacji równoważności jest równoważnością, a porządku – porządkiem. Nie dziedziczą się własności z „istnieje”, np. istnienie elementu najmniejszego.
:::
::::

::::zadanie{#z11 title="5.14* Domknięcie przechodnie" topics="relacje" lectures="4"}
Dla relacji $R$ w $X$ niech $xSy$ wtedy i tylko wtedy, gdy istnieje skończony ciąg $x_1,\dots,x_n$ ($n\ge2$) taki, że $x_1=x$, $x_n=y$ i $x_iRx_{i+1}$ dla każdego $i<n$. Udowodnić, że $S$ jest najmniejszą relacją przechodnią zawierającą $R$.

:::wskazowka
Trzy rzeczy: $R\subseteq S$; $S$ przechodnia; jeśli $T\supseteq R$ jest przechodnia, to $S\subseteq T$ (indukcja po długości ciągu).
:::

:::rozwiazanie
*$R\subseteq S$:* dla $xRy$ bierzemy ciąg $x,y$.

*$S$ przechodnia:* jeśli $x=x_1,\dots,x_n=y$ i $y=y_1,\dots,y_m=z$ są takimi ciągami, to ciąg $x_1,\dots,x_n,y_2,\dots,y_m$ świadczy, że $xSz$.

*Najmniejsza:* niech $T\supseteq R$ będzie przechodnia. Pokażemy indukcyjnie po $n$, że $x_1Tx_n$. Dla $n=2$: $x_1Rx_2$, więc $x_1Tx_2$. Krok: z założenia $x_1Tx_n$, a $x_nRx_{n+1}$ daje $x_nTx_{n+1}$; z przechodniości $x_1Tx_{n+1}$. Zatem $S\subseteq T$. $\blacksquare$
:::
::::
