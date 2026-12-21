---
title: Zestaw 7 – Zbiory uporządkowane
source: ELiTM 7, Zbiory uporządkowane
kind: zestaw
note: Rozwiązania własne, nie z kursu. Diagramy Hassego opisane listą krawędzi (kto leży bezpośrednio nad kim).
---

::::zadanie{#z1 title="7.1a Podzielność" topics="porzadki" lectures="6"}
Narysować diagram Hassego i wskazać elementy minimalne, maksymalne, najmniejszy, największy dla podzielności w zbiorze (i) $\{2,3,\dots,16\}$, (ii) $\{p\in\mathbb N_+:p\mid96\}$.

:::wskazowka
$y$ leży bezpośrednio nad $x$, gdy $\frac yx$ jest liczbą pierwszą (jeśli wszystkie potrzebne liczby są w zbiorze).
:::

:::odpowiedz
(i) Minimalne: $2,3,5,7,11,13$; maksymalne: $9,10,\dots,16$; brak najmniejszego i największego. (ii) Najmniejszy $1$, największy $96$.
:::

:::rozwiazanie
**(i)** Krawędzie: $2-4,6,10,14$; $\ 3-6,9,15$; $\ 4-8,12$; $\ 5-10,15$; $\ 6-12$; $\ 7-14$; $\ 8-16$. Liczby $11$ i $13$ są izolowane, więc jednocześnie minimalne i maksymalne. Minimalne to liczby pierwsze, maksymalne to te, których podwojenie przekracza $16$.

**(ii)** $96=2^5\cdot3$. Diagram to „drabina”: łańcuch $1-2-4-8-16-32$, nad nim łańcuch $3-6-12-24-48-96$ i szczeble $2^k-3\cdot2^k$. Jedyny minimalny (najmniejszy): $1$, jedyny maksymalny (największy): $96$.
:::
::::

::::zadanie{#z2 title="7.1b Inkluzja" topics="porzadki" lectures="6"}
To samo dla $\subseteq$ w: (i) zbiorze podzbiorów $\{1,2,3,4\}$ o parzystej liczbie elementów; (ii) $\{K((i,i),r_i):i=0,\dots,n\}$ – koła otwarte, $r_i=2\sqrt2$ dla $i$ parzystych, $r_i=\sqrt2$ dla nieparzystych; (iii) $\{[n,n+i]:n\in\{0,..,3\},i\in\{1,..,4\}\}$.

:::wskazowka
(ii) Koło $K(p,r)$ zawiera się w $K(q,R)$ $\iff\lvert p-q\rvert\le R-r$.
:::

:::rozwiazanie
**(i)** Trzy poziomy: $\emptyset$; sześć zbiorów dwuelementowych; $\{1,2,3,4\}$. $\emptyset$ leży pod każdą parą, a cały zbiór nad każdą. Najmniejszy $\emptyset$, największy $\{1,2,3,4\}$.

**(ii)** Środki sąsiednich kół są odległe o $\sqrt2$, a $R-r=\sqrt2$, więc koło nieparzyste zawiera się dokładnie w sąsiednich parzystych (dalsze: odległość $\ge3\sqrt2$). Koła o tym samym promieniu są nieporównywalne. Diagram to zygzak: nieparzyste na dole, parzyste na górze. Dla $n\ge1$ minimalne: nieparzyste, maksymalne: parzyste. Najmniejszy istnieje tylko dla $n\le2$ (dla $n=1,2$ jest to koło nr $1$), największy tylko dla $n\le1$ (koło nr $0$).

**(iii)** Bezpośrednio nad $[a,b]$ leżą $[a-1,b]$ i $[a,b+1]$ (o ile są w zbiorze). Minimalne: $[0,1],[1,2],[2,3],[3,4]$; maksymalne: $[0,4],[1,5],[2,6],[3,7]$. Najmniejszego i największego brak.
:::
::::

::::zadanie{#z3 title="7.2a Porządek przedziałowy" topics="porzadki" lectures="6"}
W zbiorze $\{[n;n+i]:n=0,1,2,3;\ i=1,2,3\}$ niech $[a;b]\preceq[c;d]\iff b<c\lor[a;b]=[c;d]$. Udowodnić, że to porządek, narysować diagram Hassego i podać $\sup$, $\inf$ par, o ile istnieją.

:::wskazowka
„$b<c$” znaczy: pierwszy przedział leży w całości na lewo od drugiego.
:::

:::rozwiazanie
*Zwrotność:* z członu „$=$”. *Antysymetria:* gdyby $b<c$ i $d<a$, to $b<c\le d<a\le b$ – sprzeczność. *Przechodniość:* $b<c\le d<e$ daje $b<e$ (przypadki z równością są oczywiste).

*Diagram:* nietrywialne porównania to tylko
- $[0;1]$ pod wszystkimi przedziałami zaczynającymi się w $2$ i w $3$ (6 krawędzi),
- $[0;2]$ i $[1;2]$ pod wszystkimi zaczynającymi się w $3$ (po 3 krawędzie).

Izolowane: $[0;3],[1;3],[1;4]$. Dwa poziomy, więc każde porównanie jest krawędzią.

*Kresy.* Dla par porównywalnych $\sup$ i $\inf$ to większy i mniejszy. Dla nieporównywalnych: $\sup$ nie istnieje nigdy (ograniczenia górne to zawsze zbiór trzech nieporównywalnych elementów albo zbiór pusty). $\inf$ istnieje tylko wtedy, gdy oba przedziały zaczynają się w $2$ lub $3$, nie oba w $3$ – i jest równy $[0;1]$. (Dla dwóch zaczynających się w $3$ ograniczeniami dolnymi są nieporównywalne $[0;1],[0;2],[1;2]$.)
:::
::::

::::zadanie{#z4 title="7.2b–c Dwa nietypowe porządki" topics="porzadki" lectures="6"}
Udowodnić, że to zbiory uporządkowane, opisać diagramy Hassego i kresy par: b) $P(\{1,..,4\})$, $A\preceq B\iff(A\subset B\land\max B\notin A)$ (przyjmujemy też $A\preceq A$); c) $\{k\in\mathbb N_+:k\mid144\}$, $x\preceq y\iff(\exists i\in\mathbb N_+)\ 2ix=y\lor x=y$.

:::wskazowka
c) Zapisz $k=2^s3^t$. Kiedy $\frac yx$ jest liczbą całkowitą parzystą?
:::

:::rozwiazanie
**b)** *Antysymetria:* $A\subset B$ i $B\subset A$ wykluczają się. *Przechodniość:* niech $A\prec B\prec C$. Wtedy $A\subset C$, a $\max C\notin B\supset A$, więc $\max C\notin A$.

Najmniejszy: $\emptyset$. Maksymalne: wszystkie zbiory zawierające $4$ (nic większego nie może mieć maksimum spoza nich). Krawędzie diagramu (nad zbiorem z lewej, bez klamer i przecinków, np. $123=\{1,2,3\}$): $\emptyset$ – $1,2,3,4$; $\ 1$ – $12,13,14$; $\ 2$ – $23,24,123,124$; $\ 3$ – $34,134,234,1234$; $\ 12$ – $123,124$; $\ 13$ – $134,1234$; $\ 23$ – $234,1234$; $\ 123$ – $1234$. Minimalny (i najmniejszy) jest $\emptyset$, a maksymalne są wszystkie zbiory zawierające $4$.

*Kresy:* ograniczenia dolne pary $A,B$ to zbiory $C\subseteq D=(A\setminus\{\max A\})\cap(B\setminus\{\max B\})$ (dla nieporównywalnych). $\inf$ istnieje, gdy wśród podzbiorów $D$ jest największy względem $\preceq$, czyli gdy $\lvert D\rvert\le1$ (wtedy $\inf=D$). Nie istnieje, gdy $\lvert D\rvert\ge2$: np. dla $\{1,2,3\}$ i $\{1,2,4\}$ mamy $D=\{1,2\}$, a $\{2\}\not\preceq\{1,2\}$. $\sup$ pary nieporównywalnej istnieje tylko dla $\{1\},\{2,3\}$; $\{2\},\{1,3\}$; $\{3\},\{1,2\}$; $\{3\},\{1,2,3\}$; $\{1,2\},\{1,3\}$; $\{1,2\},\{2,3\}$; $\{1,3\},\{2,3\}$; $\{1,3\},\{1,2,3\}$; $\{2,3\},\{1,2,3\}$ i zawsze jest równy $\{1,2,3,4\}$.

**c)** *Przechodniość:* $y=2ix$, $z=2jy$ daje $z=2(2ij)x$. *Antysymetria:* $x\prec y$ wymusza $x<y$.

$144=2^43^2$; $x\prec y\iff x\mid y$ i $\frac yx$ jest parzyste, czyli dla $x=2^s3^t$, $y=2^{s'}3^{t'}$: $s<s'$ i $t\le t'$. Bezpośrednio nad $2^s3^t$ leżą $2^{s+1}3^{t'}$ dla $t\le t'\le2$. Minimalne: $1,3,9$; maksymalne: $16,48,144$; najmniejszego i największego brak.

*Kresy pary nieporównywalnej* $2^s3^t$, $2^{s'}3^{t'}$. Ograniczenia górne to $2^u3^v$ z $u>\max(s,s')$, $v\ge\max(t,t')$. Wśród tych z $u=\max(s,s')+1$ różne $v$ dają elementy nieporównywalne, więc najmniejsze istnieje tylko wtedy, gdy $v$ jest wymuszone. Stąd:
- $\sup=2^{\max(s,s')+1}\cdot9$, gdy $\max(t,t')=2$ i $\max(s,s')\le3$; w przeciwnym razie nie istnieje;
- $\inf=2^{\min(s,s')-1}$, gdy $\min(t,t')=0$ i $\min(s,s')\ge1$; w przeciwnym razie nie istnieje.

Np. dla $2$ i $18$: $\sup=36$, $\inf=1$; dla $2$ i $6$: $\inf=1$, a $\sup$ nie istnieje (minimalne ograniczenia górne to $12$ i $36$).
:::
::::

::::zadanie{#z5 title="7.3 Porządek produktowy" topics="porzadki" lectures="6"}
Udowodnić, że $(a,b)\preceq(c,d)\iff a\le_Pc\land b\le_Qd$ jest porządkiem w $P\times Q$. Opisać diagram dla a) $P=Q=\{0,1,2,3\}$, b) $a<_Pb>_Pc$, $x>_Qy<_Qz$. Jaka zależność zachodzi między elementami minimalnymi (maksymalnymi) w $P\times Q$ i w $P$, $Q$?

:::wskazowka
Bezpośrednio wyżej idzie się, zmieniając tylko **jedną** współrzędną o jeden krok.
:::

:::odpowiedz
$(p,q)$ jest minimalny (maksymalny) $\iff p$ i $q$ są minimalne (maksymalne).
:::

:::rozwiazanie
Dowód porządku: [Twierdzenie 6.7](/wyklady/06#tw-6-7) – każdą własność sprawdzamy na obu współrzędnych.

**a)** Siatka $4\times4$ obrócona o $45°$: nad $(i,j)$ leżą $(i+1,j)$ i $(i,j+1)$. Najmniejszy $(0,0)$, największy $(3,3)$.

**b)** Minimalne: $(a,y),(c,y)$; maksymalne: $(b,x),(b,z)$; pośrednie: $(b,y),(a,x),(a,z),(c,x),(c,z)$. Krawędzie: $(a,y)$ – $(b,y),(a,x),(a,z)$; $(c,y)$ – $(b,y),(c,x),(c,z)$; $(b,y)$ – $(b,x),(b,z)$; $(a,x),(c,x)$ – $(b,x)$; $(a,z),(c,z)$ – $(b,z)$.

**Zależność.** Jeśli $p$ nie jest minimalny, $p'<p$, to $(p',q)\prec(p,q)$, więc $(p,q)$ nie jest minimalny; tak samo dla $q$. Odwrotnie, gdy $p,q$ są minimalne i $(p',q')\preceq(p,q)$, to $p'\le p$, $q'\le q$, więc $p'=p$, $q'=q$. Dla maksymalnych analogicznie.
:::
::::

::::zadanie{#z6 title="7.4 Elementy minimalne i maksymalne w zbiorze skończonym" topics="porzadki,indukcja" lectures="6"}
Niech $P$ będzie skończonym zbiorem uporządkowanym. Udowodnić, że dla każdego $p\in P$ istnieją $x$ minimalny i $y$ maksymalny takie, że $x\le p\le y$.

:::wskazowka
Schodź w dół, dopóki się da. Dlaczego musisz się zatrzymać?
:::

:::rozwiazanie
Zbiór $D=\{q\in P:q\le p\}$ jest skończony i niepusty ($p\in D$). Gdyby żaden element $D$ nie był minimalny w $P$, to zaczynając od $q_0=p$, dla każdego $q_n\in D$ znaleźlibyśmy $q_{n+1}<q_n$, i z przechodniości $q_{n+1}\in D$. Ciąg $q_0>q_1>q_2>\dots$ ma parami różne wyrazy (z przechodniości i antysymetrii), co jest niemożliwe w zbiorze skończonym. Zatem pewien $x\in D$ jest minimalny w $P$ i $x\le p$. Dla $y$ – to samo w porządku odwrotnym.
:::
::::

::::zadanie{#z7 title="7.5–7.6 Przykłady" topics="porzadki" lectures="6"}
(7.5) Wskazać zbiór uporządkowany o dokładnie jednym elemencie minimalnym i niezawierający elementu najmniejszego. (7.6) Wskazać zbiór uporządkowany, który zawiera antyłańcuch dowolnej (skończonej) wielkości, ale nie zawiera antyłańcucha nieskończonego.

:::wskazowka
(7.5) Z zadania 7.4 taki zbiór musi być nieskończony. (7.6) Ustaw skończone antyłańcuchy jeden nad drugim.
:::

:::rozwiazanie
**7.5** $\mathbb Z\cup\{a\}$, gdzie $\mathbb Z$ ma zwykły porządek, a $a$ jest nieporównywalny z niczym (poza sobą). $a$ jest minimalny; żadna liczba całkowita nie jest; $a$ nie jest najmniejszy, bo $a\not\le0$.

**7.6** $P=\{(n,k)\in\mathbb N^2:1\le k\le n\}$, $(n,k)\preceq(m,l)\iff n<m\lor(n,k)=(m,l)$. Warstwa $n$ to antyłańcuch o $n$ elementach. Elementy z różnych warstw są porównywalne, więc każdy antyłańcuch leży w jednej, skończonej warstwie.
:::
::::

::::zadanie{#z8 title="7.7 Ograniczenia górne i dolne zbioru" topics="porzadki" lectures="6"}
$X^*=\{p:(\forall x\in X)\,x\le p\}$, $X_*=\{p:(\forall x\in X)\,p\le x\}$. Znaleźć $X^*,X_*,(X^*)_*,(X_*)^*$ dla a) $\mathbb N$ z podzielnością, $X=\{12,16,24\}$; b) $P(A)$ z $\subseteq$, $X=\{B,C,D\}$; c) $X=\{[2;3],[3;4]\}$ w porządku z zadania 7.2a.

:::wskazowka
a) $X^*$ to wspólne wielokrotności, $X_*$ to wspólne dzielniki.
:::

:::odpowiedz
a) wielokrotności $48$; $\{1,2,4\}$; dzielniki $48$; wielokrotności $4$.
:::

:::rozwiazanie
**a)** $NWW(12,16,24)=48$, $NWD=4$. $X^*=\{48k:k\in\mathbb N\}$ (razem z $0$), $X_*=\{1,2,4\}$, $(X^*)_*=\{1,2,3,4,6,8,12,16,24,48\}$, $(X_*)^*=\{4k:k\in\mathbb N\}$.

**b)** $X^*=\{Z\subseteq A:B\cup C\cup D\subseteq Z\}$, $X_*=P(B\cap C\cap D)$, $(X^*)_*=P(B\cup C\cup D)$, $(X_*)^*=\{Z\subseteq A:B\cap C\cap D\subseteq Z\}$.

**c)** Nad $[2;3]$ nic nie ma (nie istnieje przedział zaczynający się za $3$), a $[2;3]\not\preceq[3;4]$, więc $X^*=\emptyset$. Pod $[2;3]$ leży tylko $[0;1]$ i pod $[3;4]$ też, więc $X_*=\{[0;1]\}$. $(X^*)_*=\emptyset_*=P$ (cały zbiór). $(X_*)^*$ to $[0;1]$ i sześć przedziałów zaczynających się w $2$ lub $3$.
:::
::::

::::zadanie{#z9 title="7.8–7.10 Własności operacji * " topics="porzadki" lectures="6"}
(7.8) Znaleźć $\emptyset^*$ i $\emptyset_*$. (7.9) Niech $X\subseteq Y\subseteq P$. Jakie inkluzje zachodzą między $X^*,X_*$ i $Y^*,Y_*$? (7.10) Jakie inkluzje zachodzą między $X$ i $(X^*)_*$, $(X_*)^*$?

:::odpowiedz
$\emptyset^*=\emptyset_*=P$; $\ Y^*\subseteq X^*$, $Y_*\subseteq X_*$; $\ X\subseteq(X^*)_*$, $X\subseteq(X_*)^*$.
:::

:::rozwiazanie
**7.8** Warunek $(\forall x\in\emptyset)\dots$ jest zawsze prawdziwy.

**7.9** Im więcej warunków, tym mniej elementów: jeśli $p$ ogranicza z góry cały $Y$, to ogranicza też $X\subseteq Y$.

**7.10** Niech $x\in X$. Każdy $p\in X^*$ spełnia $x\le p$, więc $x$ jest ograniczeniem dolnym zbioru $X^*$, czyli $x\in(X^*)_*$. Drugie symetrycznie. Równości na ogół nie ma – patrz 7.7a.
:::
::::

::::zadanie{#z10 title="7.11 Kresy par z diagramu" topics="porzadki" lectures="6"}
Znaleźć $\sup(x,y)$ i $\inf(x,y)$ (o ile istnieją) dla każdej pary w zbiorach o diagramach:
- **I:** $4$ nad $1,2$; $5$ nad $1,2,3$; $6$ nad $2,3$; $7$ nad $4,5$; $8$ nad $4,6$; $9$ nad $5,6$.
- **II:** $4$ nad $1,2$; $5$ nad $1,2$; $6$ nad $1,3$; $7$ nad $2,3$; $8$ nad $4,5$; $9$ nad $4,6,7$; $10$ nad $5,6,7$.

:::wskazowka
Dla porównywalnych nic nie trzeba liczyć. Dla nieporównywalnych wypisz **wszystkie** wspólne ograniczenia i sprawdź, czy jest wśród nich najmniejsze (największe).
:::

:::rozwiazanie
Dla $x\le y$: $\sup=y$, $\inf=x$. Pary nieporównywalne, dla których istnieje choć jeden kres:

| I: para | $\sup$ | $\inf$ |
|---|---|---|
| $4,5$ | $7$ | – |
| $4,6$ | $8$ | $2$ |
| $5,6$ | $9$ | – |
| $7,9$ | – | $5$ |

| II: para | $\sup$ | $\inf$ |
|---|---|---|
| $1,3$ | $6$ | – |
| $2,3$ | $7$ | – |
| $3,4$ | $9$ | – |
| $3,5$ | $10$ | – |
| $4,5$ | $8$ | – |
| $4,6$ | $9$ | $1$ |
| $4,7$ | $9$ | $2$ |
| $5,6$ | $10$ | $1$ |
| $5,7$ | $10$ | $2$ |
| $6,7$ | – | $3$ |
| $6,8$ | – | $1$ |
| $7,8$ | – | $2$ |
| $8,9$ | – | $4$ |
| $8,10$ | – | $5$ |

Dla pozostałych par nieporównywalnych nie istnieje żaden z kresów. Przykłady, dlaczego: w I dla $4,5$ ograniczenia dolne to $1,2$ (nieporównywalne), więc $\inf$ brak; w II dla $6,7$ ograniczenia górne to $9$ i $10$, więc $\sup$ brak.
:::
::::

::::zadanie{#z11 title="7.12 Kresy zbioru pustego" topics="porzadki" lectures="6"}
Kiedy istnieje $\sup\emptyset$ (odpowiednio $\inf\emptyset$) w danym zbiorze uporządkowanym?

:::odpowiedz
$\sup\emptyset$ istnieje $\iff$ istnieje element najmniejszy (i jest mu równy); $\inf\emptyset$ $\iff$ istnieje największy.
:::

:::rozwiazanie
Każdy element $P$ jest ograniczeniem górnym $\emptyset$ (7.8), więc najmniejsze ograniczenie górne to najmniejszy element $P$. Analogicznie $\inf\emptyset$ to największe z ograniczeń dolnych, czyli największy element $P$. Np. w $(P(A),\subseteq)$: $\sup\emptyset=\emptyset$, $\inf\emptyset=A$.
:::
::::

::::zadanie{#z12 title="7.13 Kresy zbiorów skończonych" topics="porzadki,indukcja" lectures="6,8"}
Udowodnić, że jeśli dla każdej pary $x,y\in P$ istnieją $\sup(x,y)$ i $\inf(x,y)$, to istnieją $\sup A$ i $\inf A$ dla dowolnego skończonego (niepustego) $A\subset P$.

:::wskazowka
Indukcja po liczbie elementów: $\sup(A\cup\{a\})=\sup(\sup A,a)$.
:::

:::rozwiazanie
Indukcja po $n=\lvert A\rvert\ge1$. Dla $n=1$: $\sup\{a\}=a$. Krok: niech $A=B\cup\{a\}$, $\lvert B\rvert=n$, $s=\sup B$ (istnieje z założenia) i $t=\sup(s,a)$.

- $t$ ogranicza $A$: dla $b\in B$ $b\le s\le t$, i $a\le t$.
- Jest najmniejsze: jeśli $u$ ogranicza $A$, to $u$ ogranicza $B$, więc $s\le u$; także $a\le u$. Zatem $t=\sup(s,a)\le u$.

Dla $\inf$ symetrycznie. Założenie $A\ne\emptyset$ jest potrzebne: w $\mathbb Z$ kresy par istnieją, a $\sup\emptyset$ nie (7.12).
:::
::::

::::zadanie{#z13 title="7.14 Porządek na antyłańcuchach" ref="egz-2025-1--z2"}
W zestawie to zadanie **7.14** (z $P$ skończonym) – to samo pojawiło się na egzaminie w 2025 roku.
::::
