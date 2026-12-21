---
title: Zestaw 8 – Moce zbiorów
source: ELiTM 8, Moce zbiorów
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="8.1 Równoliczność – konstruowanie bijekcji" topics="moce,funkcje" lectures="7"}
Wykazać równoliczność $A$ i $B$:
- a) liczby całkowite parzyste i nieparzyste; b) $\mathbb N$ i $\mathbb N\cup\{a_1,\dots,a_n\}$, $a_i\notin\mathbb N$
- c) dowolne dwa odcinki otwarte; d) odcinek otwarty i jednostronnie domknięty
- e) dowolne dwa okręgi; f) dowolne dwa koła; g) prosta i odcinek otwarty; h) prosta i półprosta domknięta

:::wskazowka
c), e), f) – przekształcenie liniowe (jednokładność z przesunięciem). d), h) – „hotel Hilberta”: przesuń jeden ciąg, resztę zostaw.
:::

:::rozwiazanie
**a)** $x\mapsto x+1$.

**b)** $f(i)=a_{i+1}$ dla $i<n$, $f(i)=i-n$ dla $i\ge n$.

**c)** $(a,b)\to(c,d)$: $f(x)=c+\frac{d-c}{b-a}(x-a)$.

**d)** Z c) wystarczy $(0,1]\to(0,1)$: $f\left(\frac1n\right)=\frac1{n+1}$ dla $n\ge1$, $f(x)=x$ dla pozostałych. Punkt $1$ przechodzi na $\frac12$, $\frac12$ na $\frac13$ itd. – bijekcja.

**e), f)** $f(p)=s'+\frac{r'}r(p-s)$ przekształca okrąg (koło) o środku $s$ i promieniu $r$ na okrąg (koło) o środku $s'$ i promieniu $r'$. (Jeśli jedno koło jest otwarte, a drugie domknięte: obie moce to $\mathfrak c$.)

**g)** $\operatorname{tg}:\left(-\frac\pi2,\frac\pi2\right)\to\mathbb R$ i c).

**h)** $x\mapsto e^x$ to bijekcja $\mathbb R\to(0,\infty)$. Potem $(0,\infty)\to[0,\infty)$: $n\mapsto n-1$ dla $n=1,2,3,\dots$, a pozostałe punkty bez zmian.
:::
::::

::::zadanie{#z2 title="8.2–8.3 Zbiory potęgowe" topics="moce" lectures="7"}
(8.2) Udowodnić, że jeśli $X\sim Y$, to $P(X)\sim P(Y)$. (8.3) Udowodnić, że dla każdego $X$ $P(X)\sim\{0,1\}^X$.

:::wskazowka
(8.2) Podzbiorowi przypisz jego obraz. (8.3) Podzbiorowi przypisz jego funkcję charakterystyczną.
:::

:::rozwiazanie
**8.2** Niech $f:X\to Y$ będzie bijekcją i $F(A)=f[A]$. Odwrotna: $B\mapsto f^{-1}[B]$, bo dla bijekcji $f^{-1}[f[A]]=A$ i $f[f^{-1}[B]]=B$. Zatem $F$ jest bijekcją. ([Wersja z wykładu](/wyklady/07#potegowe-rownoliczne))

**8.3** $A\mapsto\chi_A$. *1-1:* $\chi_A=\chi_B$ daje $x\in A\iff\chi_A(x)=1\iff x\in B$. *Na:* dla $g:X\to\{0,1\}$ weź $A=g^{-1}[\{1\}]$; wtedy $\chi_A=g$.
:::
::::

::::zadanie{#z3 title="8.4 Ciągi zero-jedynkowe i ciągi liczb rzeczywistych" topics="moce" lectures="7"}
Udowodnić, że rodzina nieskończonych ciągów zero-jedynkowych jest równoliczna z rodziną nieskończonych ciągów liczb rzeczywistych.

:::wskazowka
$\mathbb R\sim\{0,1\}^{\mathbb N}$. Ciąg ciągów zero-jedynkowych to nieskończona tabelka zer i jedynek.
:::

:::rozwiazanie
$\mathbb R\sim\{0,1\}^{\mathbb N}$, więc
$$
\mathbb R^{\mathbb N}\sim\left(\{0,1\}^{\mathbb N}\right)^{\mathbb N}\sim\{0,1\}^{\mathbb N\times\mathbb N}\sim\{0,1\}^{\mathbb N}.
$$
Druga równoliczność: ciągowi $(a_n)$ ciągów przypisujemy tabelkę $(n,k)\mapsto a_n(k)$. Trzecia: $\mathbb N\times\mathbb N\sim\mathbb N$ ([dowód](/wyklady/07#nxn)). Na mocach: $\left(2^{\aleph_0}\right)^{\aleph_0}=2^{\aleph_0\cdot\aleph_0}=2^{\aleph_0}$.
:::
::::

::::zadanie{#z4 title="8.5 a–h Wyznacz moc" topics="moce" lectures="7"}
- a) $\{x\in\mathbb N:\exists_{y\in\mathbb R}\ x=\sin y\}$; b) $\{x\in\mathbb R:\exists_{y\in\mathbb N}\ x=\ln y\}$; c) $\{x\in\mathbb N:\exists_{y\in\mathbb R}\ x=\operatorname{tg}y\}$; d) $\{(x,y)\in\mathbb R^2:y=3x-4\}$
- e) $\{x\in\mathbb R:(\exists n\in\mathbb N)\ x^n\in\mathbb Q\}$; f) rodzina rozłącznych przedziałów liczb rzeczywistych; g) $\{x\in\mathbb R:(\exists n\in\mathbb N)\ \sin^nx\in\mathbb Q\}$; h) wielomiany o współczynnikach wymiernych

:::wskazowka
Szukaj postaci „przeliczalna suma zbiorów przeliczalnych” (→ $\aleph_0$) albo włożenia odcinka (→ $\mathfrak c$).
:::

:::odpowiedz
a) $2$; b) $\aleph_0$; c) $\aleph_0$; d) $\mathfrak c$; e) $\aleph_0$; f) co najwyżej $\aleph_0$; g) $\aleph_0$; h) $\aleph_0$ (w e i g przyjmujemy $n\ge1$).
:::

:::rozwiazanie
**a)** $\sin y\in[-1,1]$, więc zbiór to $\{0,1\}$ (gdy $0\in\mathbb N$; inaczej $\{1\}$).

**b)** Obraz $\mathbb N_+$ przez różnowartościowy $\ln$. **c)** Całe $\mathbb N$, bo $\operatorname{tg}$ jest „na” $\mathbb R$. **d)** $x\mapsto(x,3x-4)$ to bijekcja z $\mathbb R$.

**e)** $\bigcup_{n\ge1}\bigcup_{q\in\mathbb Q}\{x:x^n=q\}$ – przeliczalna suma zbiorów co najwyżej dwuelementowych; zawiera $\mathbb Q$. Dla $n=0$ byłoby $x^0=1\in\mathbb Q$ i wyszłoby całe $\mathbb R$ – stąd zastrzeżenie.

**f)** W każdym (niezdegenerowanym) przedziale wybieramy liczbę wymierną; z rozłączności otrzymujemy iniekcję w $\mathbb Q$. Może być też skończona.

**g)** Dla $n\ge1$ i $q\in\mathbb Q$ równanie $\sin^nx=q$ ma przeliczalnie wiele rozwiązań. Przeliczalna suma; zawiera $\{k\pi\}$, więc jest nieskończona.

**h)** Wielomiany stopnia $\le n$ odpowiadają $\mathbb Q^{n+1}\sim\mathbb N$; suma po $n$ jest przeliczalna.
:::
::::

::::zadanie{#z5 title="8.5 i–s Wyznacz moc" topics="moce" lectures="7"}
- i) ciągi o wyrazach rzeczywistych stałe od pewnego miejsca; j) rodzina rozłącznych kwadratów na płaszczyźnie; k) $\{(x,y)\in\mathbb R^2:xy<1\}$; l) skończone podzbiory $\mathbb Q$
- m) ściśle rosnące ciągi liczb naturalnych; n) ściśle rosnące ciągi liczb rzeczywistych; o) $\{x\in\mathbb R:\exists_{y\in\mathbb R}\ x=2y\}$
- p) prosta $x=y$; r) okrąg $x^2+y^2=1$; s) prosta $x-y=3$; ostatni) $\{x\in\mathbb R:\operatorname{tg}\frac1x\in\mathbb N\}$

:::wskazowka
m) Ściśle rosnący ciąg liczb naturalnych to to samo, co nieskończony podzbiór $\mathbb N$.
:::

:::odpowiedz
$\mathfrak c$: i, k, m, n, o, p, r, s. $\aleph_0$: l oraz ostatni. j) co najwyżej $\aleph_0$.
:::

:::rozwiazanie
**i)** Ciągi stałe dają $\ge\mathfrak c$, a wszystkich ciągów jest $\mathfrak c^{\aleph_0}=\mathfrak c$.

**j)** Kwadraty jako obszary: w każdym wybieramy punkt z $\mathbb Q^2$ – co najwyżej $\aleph_0$. (Gdyby „kwadrat” oznaczał sam brzeg, rozłącznych kwadratów współśrodkowych może być $\mathfrak c$.)

**k)** Zawiera prostą $\mathbb R\times\{0\}$ i zawiera się w $\mathbb R^2$; Cantor–Bernstein.

**l)** $\bigcup_n\{\text{podzbiory o }n\text{ elementach}\}$, każdy składnik ma moc $\le\lvert\mathbb Q^n\rvert=\aleph_0$; singletonów jest $\aleph_0$.

**m)** Ciąg $\mapsto$ zbiór wyrazów to bijekcja na nieskończone podzbiory $\mathbb N$. Wszystkich podzbiorów jest $\mathfrak c$, skończonych $\aleph_0$, więc nieskończonych $\mathfrak c$.

**n)** $\ge\mathfrak c$: ciągi $a,a+1,a+2,\dots$; $\le\mathfrak c^{\aleph_0}=\mathfrak c$.

**o)** To całe $\mathbb R$. **p), s)** Wykresy funkcji na $\mathbb R$. **r)** $t\mapsto(\cos t,\sin t)$ jest bijekcją z $[0,2\pi)$.

**Ostatni:** $\frac1x=\operatorname{arctg}n+k\pi$ ($n\in\mathbb N$, $k\in\mathbb Z$, prawa strona $\ne0$) – przeliczalnie wiele rozwiązań, i nieskończenie wiele.
:::
::::

::::zadanie{#z6 title="8.6 Zbiór potęgowy mocy ℵ₀?" topics="moce" lectures="7"}
Czy istnieje zbiór $X$ taki, że $P(X)$ jest mocy $\aleph_0$?

:::wskazowka
Osobno $X$ skończony i nieskończony.
:::

:::odpowiedz
Nie.
:::

:::rozwiazanie
Jeśli $X$ jest skończony, $\lvert X\rvert=n$, to $\lvert P(X)\rvert=2^n$ – zbiór skończony. Jeśli $X$ jest nieskończony, to $\lvert X\rvert\ge\aleph_0$ i z [twierdzenia Cantora](/wyklady/07#cantor) $\lvert P(X)\rvert>\lvert X\rvert\ge\aleph_0$.
:::
::::
