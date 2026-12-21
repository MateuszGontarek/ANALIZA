---
title: Zestaw 4 – Sumy i przecięcia rodzin
source: ELiTM 4, Sumy i przecięcia rodzin zbiorów
kind: zestaw
note: Rozwiązania własne, nie z kursu. Przyjmujemy 0 ∈ N.
---

::::zadanie{#z1 title="4.1 Przecięcia" topics="rodziny" lectures="3"}
Znaleźć $\bigcap_{i\in\mathbb N}A_i$: a) $(0;\frac1{i+1})$, b) $(0;\frac1{i+1}]$, c) $[0;\frac1{i+1}]$, d) $(i;\infty)$, e) $\{(x,y):x+y\le\frac1{i+1}\}$, f) $\{(x,y):x,y\ge0,\ y\le x^i\}$.

:::wskazowka
Pytaj: które punkty należą do **wszystkich** $A_i$? W f) osobno $x<1$ i $x\ge1$.
:::

:::odpowiedz
a) $\emptyset$, b) $\emptyset$, c) $\{0\}$, d) $\emptyset$, e) $\{x+y\le0\}$, f) $\big([0,1)\times\{0\}\big)\cup\big([1,\infty)\times[0,1]\big)$.
:::

:::rozwiazanie
**a), b)** Dla $x>0$ istnieje $i$ z $\frac1{i+1}<x$; $x=0$ nie należy do żadnego. **c)** Tak samo, ale $0$ należy do wszystkich. **d)** Dla każdego $x$ istnieje $i\ge x$.

**e)** $x+y\le\frac1{i+1}$ dla każdego $i$ $\iff x+y\le0$.

**f)** Dla $x\ge1$ najmniejsze z $x^i$ to $x^0=1$, więc $0\le y\le1$. Dla $0\le x<1$: $x^i\to0$, więc $y=0$.
:::
::::

::::zadanie{#z2 title="4.2 Sumy" topics="rodziny" lectures="3"}
Znaleźć $\bigcup_{i\in\mathbb N}A_i$: a), d) $(i;\infty)$, b) $(\frac1{i+1};1-\frac1{i+1}]$, c) $(-i;i)$, e) $\{x+y\le i\}$, f) $\{x+y\le\frac1{i+1}\}$, h) $\{x,y\ge0,\ y\le x^i\}$.

:::wskazowka
Rodzina zstępująca: suma to pierwszy zbiór. Wstępująca: sprawdź, które punkty w końcu „wpadną”.
:::

:::odpowiedz
a), d) $(0,\infty)$; b) $(0,1)$; c) $\mathbb R$; e) $\mathbb R^2$; f) $\{x+y\le1\}$; h) $\big([0,1]\times[0,1]\big)\cup\big((1,\infty)\times[0,\infty)\big)$.
:::

:::rozwiazanie
**b)** Końce dążą do $0$ i $1$, ale $1-\frac1{i+1}<1$ zawsze, więc $1$ nie należy.

**h)** Dla $x>1$: $x^i\to\infty$, więc każde $y\ge0$. Dla $x\le1$ największe jest $x^0=1$ (umowa $0^0=1$), więc $0\le y\le1$.
:::
::::

::::zadanie{#z3 title="4.3 a–c Rodziny dwuindeksowe" topics="rodziny" lectures="3"}
Wyznaczyć $\bigcup_a\bigcap_bX_{a,b}$, $\bigcap_a\bigcup_bX_{a,b}$, $\bigcap_b\bigcup_aX_{a,b}$, $\bigcup_b\bigcap_aX_{a,b}$:
- a) $X_{a,b}=\{(x,y):0<x\land0\le y\land\frac xa+\frac yb\le1\}$, $a,b>0$
- b) $X_{a,b}=\{(x,y):y\le ax+b\}$, $a,b\in\mathbb R$
- c) $X_{a,b}=\{(x,y):y\le ax(x-b)\}$, $a,b>0$

:::wskazowka
Ustal zewnętrzny indeks, policz wewnętrzną operację, dopiero potem zewnętrzną.
:::

:::wskazowka
Kontrola: zawsze $\bigcup_a\bigcap_b\subseteq\bigcap_b\bigcup_a$ oraz $\bigcup_b\bigcap_a\subseteq\bigcap_a\bigcup_b$.
:::

:::rozwiazanie
| | $\bigcup_a\bigcap_b$ | $\bigcap_a\bigcup_b$ | $\bigcap_b\bigcup_a$ | $\bigcup_b\bigcap_a$ |
|---|---|---|---|---|
| a | $\{x>0,y=0\}$ | $\emptyset$ | $\{x>0,y=0\}$ | $\emptyset$ |
| b | $\emptyset$ | $\mathbb R^2$ | $\{x\ne0\}$ | $\{x=0\}$ |
| c | $\{x<0\}\cup\{x=0,y\le0\}$ | $\{x<0\}\cup\{y\le0\}$ | $\{x<0\}\cup\{x=0,y\le0\}\cup\{y<0\}$ | $\{y\le0\}$ |

**a)** Trójkąt o wierzchołkach $(0,0),(a,0),(0,b)$ bez osi $Oy$. $\bigcap_b$: $b\to0$ wymusza $y=0$, zostaje $0<x\le a$; suma po $a$: półprosta. $\bigcup_b$: $\{0<x<a,y\ge0\}\cup\{(a,0)\}$; $a\to0$ nie zostawia nic. $\bigcup_a$: $\{x>0,0\le y<b\}$; po $\bigcap_b$ zostaje $y=0$. $\bigcap_a=\emptyset$.

**b)** Zmieniając $b$, przesuwamy prostą dowolnie: $\bigcap_b=\emptyset$, $\bigcup_b=\mathbb R^2$. Zmieniając $a$ (nachylenie przy ustalonym punkcie $(0,b)$): dla $x\ne0$ wartość $ax$ jest dowolna. $\bigcup_a=\{x\ne0\}\cup\{x=0,y\le b\}$, a $\bigcap_a=\{x=0,y\le b\}$.

**c)** Niech $g=ax(x-b)$.
- *Ustalone $a$, zmienne $b>0$.* Dla $x<0$: $g=ax^2+ab\lvert x\rvert$ przebiega $(ax^2,\infty)$; dla $x>0$: przebiega $(-\infty,ax^2)$; dla $x=0$: $g=0$. Zatem $\bigcap_b=\{x<0,y\le ax^2\}\cup\{x=0,y\le0\}$ i po $\bigcup_a$ dostajemy pierwszą kolumnę. $\bigcup_b=\{x<0\}\cup\{x=0,y\le0\}\cup\{x>0,y<ax^2\}$; przecięcie po $a>0$ daje dla $x>0$: $y\le0$.
- *Ustalone $b$, zmienne $a>0$.* $g$ przebiega $(0,\infty)$ dla $x<0$ lub $x>b$, jest zerem dla $x\in\{0,b\}$, przebiega $(-\infty,0)$ dla $0<x<b$. Stąd $\bigcup_a$: wszystkie $y$ dla $x<0$ i $x>b$; $y\le0$ dla $x\in\{0,b\}$; $y<0$ dla $0<x<b$. Biorąc duże $b$, dla $x>0$ zostaje $y<0$. $\bigcap_a$: $y\le0$ poza $(0,b)$; dla $x>0$ wystarczy wziąć $b\le x$, więc $\bigcup_b\bigcap_a=\{y\le0\}$.
:::
::::

::::zadanie{#z4 title="4.3 d–f Rodziny dwuindeksowe" topics="rodziny" lectures="3"}
To samo dla:
- d) $X_{a,b}=\{(x,y):y\ge\frac a{b^2}x(x-2b)\}$ (przyjmujemy $a,b>0$ – w zestawie brak zakresu)
- e) $X_{a,b}=\{(x,y):0\le x\land0<y\land\frac{x^2}{a^2}+\frac{y^2}{b^2}<1\}$, $a,b>0$
- f) $X_{a,b}=\{x\in\mathbb R:a-\frac1b\le x<a+\frac1b\}$, $a\in\mathbb Z$, $b\in\mathbb N\setminus\{0\}$

:::wskazowka
d) Podstaw $u=\frac xb$: prawa strona to $a(u^2-2u)$, z minimum $-a$ dla $u=1$.
:::

:::wskazowka
f) Przedział o środku $a$ zwęża się do $\{a\}$.
:::

:::rozwiazanie
| | $\bigcup_a\bigcap_b$ | $\bigcap_a\bigcup_b$ | $\bigcap_b\bigcup_a$ | $\bigcup_b\bigcap_a$ |
|---|---|---|---|---|
| d | $\{x=0,y\ge0\}$ | $\{x\ge0,y\ge0\}\cup\{x<0,y>0\}$ | $\{y>0\}\cup\{(0,0)\}$ | $\{x\ge0,y\ge0\}$ |
| e | $\emptyset$ | $\{x=0,y>0\}$ | $\emptyset$ | $\{x=0,y>0\}$ |
| f | $\mathbb Z$ | $\emptyset$ | $\mathbb Z$ | $\emptyset$ |

**d)** *Ustalone $a$:* dla $x>0$ wartości $a(u^2-2u)$ przebiegają $[-a,\infty)$, dla $x<0$ – $(0,\infty)$, dla $x=0$ – $\{0\}$. Zatem $\bigcap_b=\{x=0,y\ge0\}$, $\bigcup_b=\{x>0,y\ge-a\}\cup\{x=0,y\ge0\}\cup\{x<0,y>0\}$; przecięcie po $a\to0$ daje dla $x>0$: $y\ge0$. *Ustalone $b$:* dla $x<0$ lub $x>2b$ wartości przebiegają $(0,\infty)$, dla $x\in\{0,2b\}$ są zerem, dla $0<x<2b$ przebiegają $(-\infty,0)$. $\bigcup_a$ dla punktu $x>0$: gdy $b<\frac x2$, trzeba $y>0$; więc po $\bigcap_b$ zostaje $y>0$ (i $y\ge0$ dla $x=0$). $\bigcap_a=\{0\le x\le2b,\ y\ge0\}$, suma po $b$: $\{x\ge0,y\ge0\}$.

**e)** Ćwiartka elipsy bez osi $Ox$. $\bigcap_b=\emptyset$ (bo $y>0$, a $b\to0$). $\bigcup_b=\{0\le x<a,y>0\}$, po $\bigcap_a$: $x=0$. $\bigcup_a=\{x\ge0,0<y<b\}$, po $\bigcap_b$: $\emptyset$. $\bigcap_a=\{x=0,0<y<b\}$, po $\bigcup_b$: $\{x=0,y>0\}$.

**f)** $\bigcap_b=\{a\}$, $\bigcup_b=[a-1,a+1)$. $\bigcup_a$ to wszystkie liczby blisko całkowitych; dla dużych $b$ zostają tylko całkowite. $\bigcap_a=\emptyset$ (przedziały o odległych środkach są rozłączne).
:::
::::

::::zadanie{#z5 title="4.3 g–i Rodziny dwuindeksowe (trudniejsze)" topics="rodziny" lectures="3"}
To samo dla:
- g) $X_{a,b}=\{(x,y):0<y\le ax^2+b\}$, $a<0$, $b>0$
- h) $X_{a,b}=\{(x,y):y=a(x-b)^3+b\}$, $a,b>0$
- i) $X_{a,b}=\{(x,y)\in\mathbb R_+^2:ax^2<y\le\sqrt[3]{ab^2}\}$, $a,b>0$ (przyjmujemy $\mathbb R_+=(0,\infty)$)

:::wskazowka
h) Dla ustalonego $b$ wszystkie krzywe mają wspólny punkt $(b,b)$ leżący na prostej $y=x$.
:::

:::wskazowka
h) $\bigcap_a\bigcup_b$: przy ustalonych $a,x$ zbadaj zbiór wartości funkcji $b\mapsto a(x-b)^3+b$ na $(0,\infty)$ (pochodna!).
:::

:::rozwiazanie
| | $\bigcup_a\bigcap_b$ | $\bigcap_a\bigcup_b$ | $\bigcap_b\bigcup_a$ | $\bigcup_b\bigcap_a$ |
|---|---|---|---|---|
| g | $\emptyset$ | $\{y>0\}$ | $\emptyset$ | $\{x=0,y>0\}$ |
| h | $\emptyset$ | $\{x\ge0,\ y\le\frac43x\}$ | $\{x\le0,y\le0\}\cup\{y=x>0\}$ | $\{y=x>0\}$ |
| i | $\emptyset$ | $\emptyset$ | $\emptyset$ | $\emptyset$ |

**g)** $\bigcap_b$: $0<y\le ax^2\le0$ – pusto. $\bigcup_b$: każde $y>0$. $\bigcup_a=\{0<y<b\}\cup\{(0,b)\}$, po $\bigcap_b$ pusto. $\bigcap_a$: dla $x\ne0$ prawa strona dąży do $-\infty$, zostaje $x=0$, $0<y\le b$; suma po $b$: $\{x=0,y>0\}$.

**h)** *Ustalone $b$:* dla $x>b$ wartości $a(x-b)^3+b$ przebiegają $(b,\infty)$, dla $x=b$ to $b$, dla $x<b$ przebiegają $(-\infty,b)$. $\bigcap_a=\{(b,b)\}$, więc $\bigcup_b\bigcap_a=\{y=x>0\}$. $\bigcap_b\bigcup_a$: dla $x\le0$ zawsze $x<b$, więc $y<b$ dla każdego $b>0$, czyli $y\le0$; dla $x>0$: z $b<x$ mamy $y>b$, więc $y\ge x$, a z $b>x$: $y\le x$; razem $y=x$.

*Ustalone $a$:* $h(b)=a(x-b)^3+b$ nie jest stałe, więc $\bigcap_b=\emptyset$. Dla $\bigcup_b$ badamy $h$ na $(0,\infty)$: $h(b)\to-\infty$ przy $b\to\infty$, $h(0^+)=ax^3$, a maksimum lokalne jest w $b=x+s$, $s=\frac1{\sqrt{3a}}$, z wartością $x+\frac23s$. Punkt $(x,y)$ leży w $\bigcup_b$, gdy $y$ nie przekracza większej z liczb $ax^3$ (kresu nieosiąganego) i $x+\frac23s$. Dla $x>0$ najgorsze $a$ to takie, dla którego są równe: $x=2s$, i wtedy obie wynoszą $\frac43x$ (osiągane w $b=x+s$). Stąd warunek $y\le\frac43x$. Dla $x=0$: $y\le\frac23s$ dla każdego $s>0$, czyli $y\le0$. Dla $x<0$ i dużych $a$ mamy $y<ax^3\to-\infty$ – pusto.

**i)** $\bigcap_b$: $b\to0$ wymusza $y\le0$. $\bigcup_b=\{y>ax^2\}$, a dla $a\to\infty$ nie zostaje żaden punkt z $x>0$. $\bigcup_a$: istnieje $a$ z $\frac{y^3}{b^2}\le a<\frac y{x^2}$ $\iff xy<b$; po $\bigcap_b$ pusto. $\bigcap_a=\emptyset$.
:::
::::

::::zadanie{#z6 title="4.4 Półpłaszczyzny styczne" topics="rodziny" lectures="3"}
$C$ – okrąg o promieniu $1$ i środku w początku układu; $l_x$ – styczna do $C$ w punkcie $x\in C$; $R_x$ – otwarta półpłaszczyzna wyznaczona przez $l_x$, zawierająca początek układu. Znaleźć a) $\bigcap_{x\in C}R_x$, b) $\bigcap_{x\in C-\{x_0\}}R_x$, c) $\bigcap_{x\in C-C_0}R_x$, gdzie $C_0$ jest łukiem $C$.

:::wskazowka
$R_x=\{p:\langle p,x\rangle<1\}$.
:::

:::odpowiedz
a) Otwarte koło jednostkowe. b) To koło z dołączonym punktem $x_0$. c) Koło powiększone o obszar między łukiem $C_0$ a stycznymi w jego końcach.
:::

:::rozwiazanie
**a)** Jeśli $\lvert p\rvert<1$, to $\langle p,x\rangle\le\lvert p\rvert<1$ dla każdego $x$. Jeśli $\lvert p\rvert\ge1$, to dla $x=\frac p{\lvert p\rvert}$: $\langle p,x\rangle=\lvert p\rvert\ge1$. Wynik: $\{\lvert p\rvert<1\}$.

**b)** Punkt $x_0$ spełnia $\langle x_0,x\rangle<1$ dla $x\ne x_0$, więc należy. Inny punkt $p$ okręgu odpada przez $x=p$. Punkt z $\lvert p\rvert>1$ odpada: dla $x$ bliskich $\frac p{\lvert p\rvert}$ nadal $\langle p,x\rangle>1$. Wynik: $\{\lvert p\rvert<1\}\cup\{x_0\}$.

**c)** Odpadają tylko ograniczenia od stycznych w punktach $C_0$. Dochodzi obszar ograniczony łukiem $C_0$ i stycznymi w jego końcach („trójkąt krzywoliniowy”); jeśli $C_0$ jest co najmniej półokręgiem, styczne się nie spotykają po tej stronie i obszar jest nieograniczony. To, czy brzeg należy do zbioru, zależy od tego, czy końce łuku należą do $C_0$.
:::
::::

::::zadanie{#z7 title="4.5 Pusty zbiór indeksów" topics="rodziny" lectures="3"}
Wyznaczyć $\bigcup_{i\in\emptyset}A_i$ oraz $\bigcap_{i\in\emptyset}A_i$.

:::wskazowka
Kiedy prawdziwe jest $\exists_{i\in\emptyset}\dots$, a kiedy $\forall_{i\in\emptyset}\dots$?
:::

:::odpowiedz
$\emptyset$ oraz cała przestrzeń $\Omega$.
:::

:::rozwiazanie
$x\in\bigcup_{i\in\emptyset}A_i\iff(\exists i\in\emptyset)\,x\in A_i$ – zawsze fałsz, więc $\emptyset$. $x\in\bigcap_{i\in\emptyset}A_i\iff(\forall i\in\emptyset)\,x\in A_i$ – zawsze prawda, więc cała ustalona przestrzeń $\Omega$. Bez ustalonej przestrzeni przecięcie nie jest zbiorem (byłby to „zbiór wszystkich zbiorów”).
:::
::::

::::zadanie{#z8 title="4.6 Inkluzje między rodzinami" topics="rodziny" lectures="3"}
Jakie inkluzje zachodzą? Dla przeciwnych podać kontrprzykład.
- a) $\bigcup A_i\cap\bigcup B_i$ i $\bigcup(A_i\cap B_i)$
- b) $\bigcap A_i\cup\bigcap B_i$ i $\bigcap(A_i\cup B_i)$
- c) $\bigcup(A_i-B_i)$ i $\bigcup A_i-\bigcap B_i$
- d) $\bigcap(A_i\cup-B_i)$ i $\bigcap A_i\cup-\bigcup B_i$

:::wskazowka
Zapisz obie strony kwantyfikatorami i sprawdź, którą implikację znasz.
:::

:::odpowiedz
a) $\supseteq$, b) $\subseteq$, c) $\subseteq$, d) $\supseteq$ (lewa względem prawej).
:::

:::rozwiazanie
**a), b)** [Propozycja 11](/wyklady/03#w3-11) z kontrprzykładem.

**c)** Jeśli $x\in A_i$ i $x\notin B_i$ dla pewnego $i$, to $x\in\bigcup A_i$ i $x\notin\bigcap B_i$. Odwrotnie nie: $A_1=B_1=\{1\}$, $A_2=B_2=\emptyset$. Lewa: $\emptyset$; prawa: $\{1\}-\emptyset=\{1\}$.

**d)** Jeśli $x\in\bigcap A_i$ lub $x\notin\bigcup B_i$, to dla każdego $i$ $x\in A_i$ lub $x\notin B_i$. Zatem prawa $\subseteq$ lewa. Odwrotnie nie – ten sam przykład: $1$ należy do obu $A_i\cup-B_i$, ale $1\notin\bigcap A_i=\emptyset$ i $1\in\bigcup B_i$.
:::
::::

::::zadanie{#z9 title="4.7 Rozłączanie ciągu zbiorów" topics="rodziny" lectures="3"}
Niech $(A_i:i\in\mathbb N)$ będzie ciągiem zbiorów. Skonstruować $(B_i)$ parami rozłączne z $\bigcup B_i=\bigcup A_i$. Jak zmieni się konstrukcja, jeśli $A_0\subseteq A_1\subseteq\dots$?

:::wskazowka
Każdy element przypisz do **pierwszego** zbioru, w którym się pojawia.
:::

:::odpowiedz
$B_i=A_i\setminus\bigcup_{j<i}A_j$; dla ciągu wstępującego $B_0=A_0$, $B_i=A_i\setminus A_{i-1}$.
:::

:::rozwiazanie
*Rozłączność:* dla $j<i$, $B_j\subseteq A_j$, a $B_i\cap A_j=\emptyset$. *Suma:* $\subseteq$ jasne; dla $x\in\bigcup A_i$ niech $i$ będzie najmniejszym indeksem z $x\in A_i$ (zasada minimum) – wtedy $x\in B_i$. Dla ciągu wstępującego $\bigcup_{j<i}A_j=A_{i-1}$.
:::
::::

::::zadanie{#z10 title="4.8 Ciągi zstępujące" topics="rodziny" lectures="3"}
Udowodnić, że jeśli $A_0\supseteq A_1\supseteq\dots$ i $B_0\supseteq B_1\supseteq\dots$, to $\bigcap(A_i\cup B_i)=\bigcap A_i\cup\bigcap B_i$.

:::wskazowka
Załóż, że $x$ nie należy do prawej strony: wypada z $A_k$ i z $B_l$. Weź $\max(k,l)$.
:::

:::rozwiazanie
To [Propozycja 13](/wyklady/03#w3-13) z wykładu – pełny dowód jest tam.
:::
::::

::::zadanie{#z11 title="4.9 Iloczyn kartezjański sum i przecięć" topics="rodziny" lectures="3"}
Udowodnić: a) $(\bigcup_{i\in I}A_i)\times(\bigcup_{j\in J}B_j)=\bigcup_{i\in I}\bigcup_{j\in J}(A_i\times B_j)$; b) to samo dla przecięć.

:::rozwiazanie
**a)** $(x,y)\in L\iff(\exists i\ x\in A_i)\land(\exists j\ y\in B_j)\iff\exists i\exists j\ (x\in A_i\land y\in B_j)\iff(x,y)\in P$. Wolno połączyć kwantyfikatory, bo $x\in A_i$ nie zależy od $j$, a $y\in B_j$ od $i$.

**b)** Dla $I,J\ne\emptyset$ tak samo: $(\forall i\ x\in A_i)\land(\forall j\ y\in B_j)\iff\forall i\forall j\ (x\in A_i\land y\in B_j)$.
:::
::::

::::zadanie{#z12 title="4.10 Rodzina o pustym przecięciu" topics="rodziny" lectures="3"}
Znaleźć nieskończoną rodzinę $\mathcal X$ podzbiorów $\mathbb N$ taką, że $\bigcap\mathcal X=\emptyset$ oraz $\bigcap\mathcal Y\ne\emptyset$ dla dowolnej właściwej podrodziny $\mathcal Y$.

:::wskazowka
Niech każdy zbiór „zabija” dokładnie jedną liczbę.
:::

:::odpowiedz
$\mathcal X=\{\mathbb N\setminus\{n\}:n\in\mathbb N\}$.
:::

:::rozwiazanie
$\bigcap_n(\mathbb N\setminus\{n\})=\emptyset$. Jeśli w $\mathcal Y$ brakuje $\mathbb N\setminus\{m\}$, to $m$ należy do każdego zbioru z $\mathcal Y$, więc $m\in\bigcap\mathcal Y$.
:::
::::
