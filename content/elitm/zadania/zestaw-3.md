---
title: Zestaw 3 – Zbiory
source: ELiTM 3, Zbiory
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="3.1 Ile różnych zbiorów" topics="zbiory" lectures="3"}
Ile jest różnych zbiorów pośród: $\{1,2,3,1,3,2,4\}$, $\{1,3,4,\sqrt4,2\cdot3\}$, $\{\frac93,2,3,4,(-1)^2,3+1\}$, $\{1,2,3,4\}$?

:::odpowiedz
Dwa: $\{1,2,3,4\}$ i $\{1,2,3,4,6\}$.
:::

:::rozwiazanie
Kolejność i powtórzenia nie mają znaczenia. Pierwszy, trzeci i czwarty to $\{1,2,3,4\}$, a drugi to $\{1,3,4,2,6\}$.
:::
::::

::::zadanie{#z2 title="3.2 Zbiory pierwiastków" topics="zbiory" lectures="3"}
Niech $p,q$ będą wielomianami rzeczywistymi i $r(x)=p^2(x)+q^2(x)$. Jakie inkluzje zachodzą między zbiorami pierwiastków tych wielomianów?

:::wskazowka
Kiedy suma dwóch kwadratów liczb rzeczywistych jest zerem?
:::

:::odpowiedz
$Z(r)=Z(p)\cap Z(q)$, więc $Z(r)\subseteq Z(p)$ i $Z(r)\subseteq Z(q)$.
:::

:::rozwiazanie
$p^2(x)+q^2(x)=0\iff p(x)=0\land q(x)=0$. Między $Z(p)$ i $Z(q)$ na ogół nie ma żadnej inkluzji.
:::
::::

::::zadanie{#z3 title="3.3 Należenie i zawieranie" topics="zbiory" lectures="3"}
Czy prawdziwe jest zdanie:
- a) $\{\emptyset,\{\emptyset\}\}\subseteq\{\emptyset,\{\{\emptyset\}\},\{\{\emptyset,\{\emptyset\}\}\}\}$
- b) $\{\emptyset,\{\emptyset\}\}\in\{\emptyset,\{\{\emptyset\}\},\{\emptyset,\{\emptyset\}\}\}$
- c) $\{\emptyset,\{\emptyset\}\}\subseteq\{\emptyset,\{\{\emptyset\}\},\{\emptyset,\{\emptyset\}\}\}$
- d) $\{\emptyset,\{\emptyset\}\}\in\{\emptyset,\{\{\emptyset\}\},\{\{\emptyset,\{\emptyset\}\}\}\}$
- e) $\{\emptyset,\{\{\emptyset\}\}\}\in\{\emptyset,\{\{\emptyset\}\},\{\{\emptyset,\{\emptyset\}\}\}\}$

:::wskazowka
Wypisz elementy prawej strony. Dla $\subseteq$ każdy element lewej musi być na tej liście; dla $\in$ – cała lewa strona.
:::

:::odpowiedz
Tylko b).
:::

:::rozwiazanie
a), c) $\{\emptyset\}$ jest elementem lewej strony, a nie ma go wśród elementów prawej (jest $\{\{\emptyset\}\}$ – inny zbiór). Fałsz.

b) Trzeci element prawej strony to dokładnie $\{\emptyset,\{\emptyset\}\}$. Prawda.

d) Trzeci element to $\{\{\emptyset,\{\emptyset\}\}\}$ – zbiór **zawierający** szukany zbiór, a nie on sam. Fałsz.

e) Żaden z trzech elementów prawej strony nie jest równy $\{\emptyset,\{\{\emptyset\}\}\}$. Fałsz.
:::
::::

::::zadanie{#z4 title="3.4 Znajdź X" topics="zbiory" lectures="3"}
Jakiemu zbiorowi musi być równy $X$, by $A\in B$? A jakiemu, by $A\subseteq B$?
- a) $A=\{\{X\},\emptyset\}$, $B=\{\emptyset,\{\{\emptyset\},\{\{\emptyset\}\}\},\{\emptyset,\{\{\emptyset\}\}\},\{\emptyset\}\}$
- b) $A=\{X,\{\emptyset\}\}$, $B=\{\{\emptyset,\{\{\emptyset\}\}\},\{\emptyset\},\{\{\{\emptyset\}\},\{\emptyset\}\}\}$

:::wskazowka
Dla $A\in B$ porównaj $A$ po kolei z każdym elementem $B$. Dla $A\subseteq B$ każdy element $A$ musi być elementem $B$.
:::

:::odpowiedz
a) $A\in B$: $X=\{\emptyset\}$; $A\subseteq B$: $X=\emptyset$. b) $A\in B$: $X=\{\{\emptyset\}\}$; $A\subseteq B$: $X$ jest dowolnym elementem $B$.
:::

:::rozwiazanie
**a)** $A$ zawiera $\emptyset$ i zbiór jednoelementowy $\{X\}$. Wśród elementów $B$ pasuje tylko $\{\emptyset,\{\{\emptyset\}\}\}$, więc $\{X\}=\{\{\emptyset\}\}$ i $X=\{\emptyset\}$. Dla $A\subseteq B$: $\emptyset\in B$ ✓, a $\{X\}\in B$ musi być zbiorem jednoelementowym – jedyny taki to $\{\emptyset\}$, więc $X=\emptyset$.

**b)** $A$ zawiera $\{\emptyset\}$ jako element. Z elementów $B$ zawiera go tylko $\{\{\{\emptyset\}\},\{\emptyset\}\}$, więc $X=\{\{\emptyset\}\}$. Dla $A\subseteq B$: $\{\emptyset\}\in B$ ✓ i wystarczy $X\in B$, czyli $X\in\{\ \{\emptyset,\{\{\emptyset\}\}\},\ \{\emptyset\},\ \{\{\{\emptyset\}\},\{\emptyset\}\}\ \}$.
:::
::::

::::zadanie{#z5 title="3.5 Elementy będące podzbiorami" topics="zbiory" lectures="3"}
Podać przykład zbioru dwuelementowego takiego, że każdy jego element jest również jego podzbiorem.

:::wskazowka
Liczby naturalne von Neumanna.
:::

:::odpowiedz
$\{\emptyset,\{\emptyset\}\}$.
:::

:::rozwiazanie
$\emptyset\subseteq A$ zawsze, a $\{\emptyset\}\subseteq A$, bo $\emptyset\in A$. To liczba $2$ w konstrukcji von Neumanna.
:::
::::

::::zadanie{#z6 title="3.6 Prawda dla wszystkich?" topics="zbiory" lectures="3"}
Czy jest prawdą dla wszystkich $a,A,B,\mathcal A$: a) $a\in A\land A\in\mathcal A\Rightarrow a\in\mathcal A$; b) $a\in A\land A=B\Rightarrow a\in B$; c) $a\in A\land A\ne B\Rightarrow a\notin B$; d) $a\notin A\land A\neq B\Rightarrow a\in B$; e) $a\in A\land A\subseteq\mathcal A\Rightarrow a\in\mathcal A$; f) $a\subseteq A\land A\in\mathcal A\Rightarrow a\in\mathcal A$?

:::odpowiedz
Prawda: b), e). Fałsz: a), c), d), f).
:::

:::rozwiazanie
a) $a=1$, $A=\{1\}$, $\mathcal A=\{\{1\}\}$. b) Ekstensjonalność. c) $a=1$, $A=\{1\}$, $B=\{1,2\}$. d) $a=3$, $A=\{1\}$, $B=\{2\}$. e) Definicja inkluzji. f) $a=\emptyset$, $A=\{1\}$, $\mathcal A=\{\{1\}\}$.
:::
::::

::::zadanie{#z7 title="3.7 Dowody z definicji" topics="zbiory" lectures="3"}
Udowodnić: a) $A\subseteq B\iff A\cup B=B$; c) $A\subseteq X\land B\subseteq X\Rightarrow A\cup B\subseteq X$; d) $Y\subseteq A\land Y\subseteq B\Rightarrow Y\subseteq A\cap B$; e) $Y\subseteq A\land Y\cap B=\emptyset\Rightarrow Y\subseteq A-B$; f) $A\cap B\subseteq C\iff A\subseteq(-B)\cup C$; g) $A\subseteq B\cup C\iff A\cap(-B)\subseteq C$.

:::wskazowka
Zaczynaj od „niech $x\in\dots$”. W f) i g) wystarczy tautologia $(a\land b\Rightarrow c)\Leftrightarrow(a\Rightarrow\neg b\lor c)$.
:::

:::rozwiazanie
**a)** $\Rightarrow$: $B\subseteq A\cup B$ zawsze. Jeśli $x\in A\cup B$, to $x\in B$ lub $x\in A\subseteq B$. $\Leftarrow$: $x\in A\Rightarrow x\in A\cup B=B$.

**c)** $x\in A\cup B$: w obu przypadkach $x\in X$.

**d)** $x\in Y$ daje $x\in A$ i $x\in B$.

**e)** $x\in Y$ daje $x\in A$; gdyby $x\in B$, to $x\in Y\cap B=\emptyset$. Zatem $x\in A-B$.

**f)** Dla każdego $x$: $(a\land b)\Rightarrow c\ \equiv\ \neg a\lor\neg b\lor c\ \equiv\ a\Rightarrow(\neg b\lor c)$.

**g)** $a\Rightarrow(b\lor c)\ \equiv\ \neg a\lor b\lor c\ \equiv\ (a\land\neg b)\Rightarrow c$.
:::
::::

::::zadanie{#z8 title="3.8 Relacje między A i B" topics="zbiory" lectures="3"}
Jakie relacje zachodzą między $A$ i $B$, jeśli a) $A\cup B=\emptyset$, b) $A-B=\emptyset$, c) $A-B=B-A$?

:::odpowiedz
a) $A=B=\emptyset$; b) $A\subseteq B$; c) $A=B$.
:::

:::rozwiazanie
c) Gdyby $x\in A-B=B-A$, to $x\in A$ i $x\notin A$ – sprzeczność. Zatem obie różnice są puste, czyli $A\subseteq B$ i $B\subseteq A$.
:::
::::

::::zadanie{#z9 title="3.9 a–g Równości zbiorów" topics="zbiory" lectures="3"}
Które równości są prawdziwe? Dla fałszywych podać kontrprzykład i warunek, przy którym zachodzą.
- a) $A\setminus[(B\setminus C)\cup(C\setminus B)]=A\cap(B\cup-C)\cap(C\cup-B)$
- b) $(A\setminus C)\cup(B\cap C)=(A\cup C)\cap(B\cup A)$
- c) $A\cup(B-C)=[(A\cup B)-C]\cup(A\cap C)$
- d) $[(A\cap B)\setminus C]\cup[(A\cap C)\setminus B]=[A\cap(B\cup C)]\setminus(B\cap C)$
- e) $\{[(A\cup D)\cap C]\cup B\}\setminus D=[(A\setminus D)\cap C]\cup(B\setminus D)$
- f) $\{[(A\cap D)\cup C]\cap B\}\setminus D=[(A\setminus D)\cup C]\cap(B\setminus D)$
- g) $[(A\cap B)\cup(C\setminus D)]\cap(D\setminus A)=(C\cap D)\setminus(A\cup B)$

:::wskazowka
Przetłumacz na zdania $a,b,c,d$ i sprawdź, dla jakich wartości strony się różnią. Ten wiersz tabeli to od razu kontrprzykład.
:::

:::odpowiedz
Prawdziwe: a, c, d, e. Fałszywe: b (równość $\iff A\cap C\subseteq B$), f ($\iff A\cap B\subseteq C\cup D$), g ($\iff C\cap D\subseteq A\cup B$).
:::

:::rozwiazanie
**a)** $a\land\neg((b\land\neg c)\lor(c\land\neg b))\equiv a\land(\neg b\lor c)\land(\neg c\lor b)$ – de Morgan ✓.

**c)** Po prawej: $(a\land\neg c)\lor(b\land\neg c)\lor(a\land c)\equiv a\lor(b\land\neg c)$ ✓.

**d)** Obie strony: $a$ oraz dokładnie jedno z $b,c$ ✓.

**e)** Lewa: $\neg d\land[((a\lor d)\land c)\lor b]$; przy $\neg d$ człon $a\lor d$ to $a$, więc $\neg d\land((a\land c)\lor b)$ – prawa strona ✓.

**b)** Różnica tylko dla $a=c=1$, $b=0$: lewa $0$, prawa $1$. Kontrprzykład: $A=C=\{1\}$, $B=\emptyset$. Równość $\iff A\cap C\subseteq B$.

**f)** Przy $\neg d$ lewa to $c\land b$, prawa $(a\lor c)\land b$. Różnica dla $a=b=1$, $c=d=0$. Kontrprzykład: $A=B=\{1\}$, $C=D=\emptyset$. Równość $\iff A\cap B\subseteq C\cup D$.

**g)** Lewa strona jest zawsze pusta: $A\cap B$ nie przecina $D\setminus A$, a $C\setminus D$ nie przecina $D$. Kontrprzykład: $C=D=\{1\}$, $A=B=\emptyset$. Równość $\iff C\cap D\subseteq A\cup B$.
:::
::::

::::zadanie{#z10 title="3.9 h–o Iloczyny i zbiory potęgowe" topics="zbiory" lectures="3"}
Które równości są prawdziwe?
- h) $A\times(B\cup C)=(A\times B)\cup(A\times C)$, i) $A\times(B\cap C)=(A\times B)\cap(A\times C)$, j) $A\times(B-C)=(A\times B)-(A\times C)$
- k) $(A\times Y)\cap(B\times X)=A\times B$ dla $A\subseteq X$, $B\subseteq Y$ (tak w zestawie)
- l) $A\times B=B\times A$, m) $(A\cap B)\times(C\cap D)=(A\cap C)\times(B\cap D)$
- n) $2^{X\cap Y}=2^X\cap2^Y$, o) $2^{X\cup Y}=2^X\cup2^Y$

:::wskazowka
k) Rozpisz $(x,y)\in(A\times Y)\cap(B\times X)$ i zobacz, co wychodzi na pierwszej współrzędnej.
:::

:::odpowiedz
Prawdziwe: h, i, j, n. Fałszywe: k (w tej postaci; powinno być $(A\times Y)\cap(X\times B)$), l, m, o.
:::

:::rozwiazanie
**h, i, j)** $x\in A\land(y\in B\lor y\in C)$ itd. – rozdzielność. j) $(x,y)\in(A\times B)-(A\times C)\iff x\in A\land y\in B\land\neg(x\in A\land y\in C)\iff x\in A\land y\in B\land y\notin C$.

**k)** Lewa strona to $(A\cap B)\times(Y\cap X)$. Kontrprzykład: $A=\{1\}$, $B=\{2\}$, $X=Y=\{1,2\}$: lewa pusta, prawa $\{(1,2)\}$. Poprawny wzór: $(A\times Y)\cap(X\times B)=(A\cap X)\times(Y\cap B)=A\times B$.

**l)** $A=\{1\}$, $B=\{2\}$. Równość $\iff A=B$ lub któryś jest pusty.

**m)** $A=B=\{1\}$, $C=D=\{2\}$: lewa $\{(1,2)\}$, prawa $\emptyset$. Poprawnie: $(A\cap B)\times(C\cap D)=(A\times C)\cap(B\times D)$.

**n)** $Z\subseteq X\cap Y\iff Z\subseteq X\land Z\subseteq Y$ ✓.

**o)** Zawsze $\supseteq$. Kontrprzykład: $X=\{1\}$, $Y=\{2\}$: $\{1,2\}\in2^{X\cup Y}$. Równość $\iff X\subseteq Y$ lub $Y\subseteq X$.
:::
::::

::::zadanie{#z11 title="3.10 Różnica symetryczna" topics="zbiory" lectures="3"}
Niech $A\div B=(A-B)\cup(B-A)$. Udowodnić: a) $A=B\iff A\div B=\emptyset$; b) $A\div C\subseteq(A\div B)\cup(B\div C)$; c) $A\div(B\div C)=(A\div B)\div C$; d) $(A\div B)\cup(A\cap B)=A\cup B$.

:::wskazowka
c) $x\in A\div B$ oznacza: $x$ należy do dokładnie jednego z nich. Do ilu zbiorów należy $x$, gdy należy do $A\div B\div C$?
:::

:::rozwiazanie
**a)** $A\div B=\emptyset\iff A-B=\emptyset\land B-A=\emptyset\iff A\subseteq B\land B\subseteq A$.

**b)** Niech np. $x\in A$, $x\notin C$. Jeśli $x\in B$, to $x\in B\div C$; jeśli $x\notin B$, to $x\in A\div B$. Przypadek $x\in C$, $x\notin A$ symetrycznie.

**c)** $x\in A\div B\iff$ zdania $x\in A$, $x\in B$ mają różne wartości (XOR), czyli suma wartości $0/1$ jest nieparzysta. Obie strony oznaczają więc: $x$ należy do **nieparzystej** liczby spośród $A,B,C$.

**d)** Należy do dokładnie jednego lub do obu – czyli do co najmniej jednego.
:::
::::

::::zadanie{#z12 title="3.11 Równanie na zbiór X" topics="zbiory" lectures="3"}
Wyznaczyć $X$, jeśli $A-X=B$ oraz $X-A=C$.

:::wskazowka
Rozłóż $X=(X\cap A)\cup(X-A)$.
:::

:::odpowiedz
$X=(A-B)\cup C$; rozwiązanie istnieje $\iff B\subseteq A$ i $A\cap C=\emptyset$.
:::

:::rozwiazanie
$X\cap A=A-(A-X)=A-B$, a $X-A=C$. Zatem $X=(A-B)\cup C$. Warunki konieczne: $B=A-X\subseteq A$ oraz $C=X-A$ jest rozłączne z $A$. Są też wystarczające: wtedy $A-X=A-(A-B)=B$ i $X-A=C$.
:::
::::

::::zadanie{#z13 title="3.12–3.14 Iloczyny kartezjańskie w geometrii" topics="zbiory" lectures="3"}
(3.12) Niech $-A=X\setminus A$, $-B=Y\setminus B$. Wyrazić $-(A\times B)$ za pomocą $-A,-B,X,Y$. (3.13) Przedstawić jako iloczyn kartezjański: a) kwadrat o boku o wierzchołkach $(-1,4),(2,4)$; b) sześcian o krawędzi o wierzchołkach $(2,1,-2),(2,1,3)$; c) walec wysokości $1$ i podstawie o promieniu $1$. (3.14) Czy kulę można przedstawić jako iloczyn kartezjański?

:::wskazowka
(3.14) W iloczynie $A\times B$: jeśli $(a,b)$ i $(a',b')$ należą, to $(a,b')$ też.
:::

:::odpowiedz
(3.12) $(-A\times Y)\cup(X\times-B)$. (3.14) Nie.
:::

:::rozwiazanie
**3.12** $\neg(x\in A\land y\in B)\equiv x\notin A\lor y\notin B$, więc $-(A\times B)=(-A\times Y)\cup(X\times-B)$. (Nie $-A\times-B$!)

**3.13** Rozwiązania nie są jedyne:
- a) bok długości $3$: $[-1,2]\times[4,7]$ albo $[-1,2]\times[1,4]$;
- b) krawędź długości $5$: np. $[2,7]\times[1,6]\times[-2,3]$;
- c) $K\times[0,1]$, gdzie $K=\{(x,y):x^2+y^2\le1\}$.

**3.14** Niech kula o środku $0$ i promieniu $1$ będzie równa $D\times E$, $D\subseteq\mathbb R^2$, $E\subseteq\mathbb R$. Skoro $((1,0),0)$ i $((0,0),1)$ do niej należą, to należałby też $((1,0),1)$, którego odległość od środka to $\sqrt2>1$ – sprzeczność. Tak samo dla iloczynu trzech podzbiorów $\mathbb R$.
:::
::::
