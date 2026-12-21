---
title: Zestaw 0 – Indukcja
source: ELiTM 0, Indukcja
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="0.1–0.7 Wzory na sumy" topics="indukcja" lectures="8"}
Udowodnić indukcyjnie:
1. $1\cdot2^1+2\cdot2^2+\dots+n\cdot2^n=2+(n-1)2^{n+1}$
2. $\frac1{1\cdot2}+\frac1{2\cdot3}+\dots+\frac1{n(n+1)}=\frac n{n+1}$
3. $1^2+2^2+\dots+n^2=\frac{n^3}3+\frac{n^2}2+\frac n6$
4. $1^3+2^3+\dots+n^3=\frac14(1+n)^2n^2$
5. $1\cdot2+2\cdot3+\dots+n(n+1)=\frac13n(n+1)(n+2)$
6. $2^3+4^3+\dots+(2n)^3=2n^2(n+1)^2$
7. $1\cdot1!+2\cdot2!+\dots+n\cdot n!=(n+1)!-1$

:::wskazowka
Wspólny schemat: jeśli prawa strona to $S(n)$, a kolejny składnik to $a_{n+1}$, wystarczy sprawdzić $S(1)=a_1$ oraz $S(n+1)-S(n)=a_{n+1}$.
:::

:::wskazowka
Wyłączaj wspólny czynnik, zamiast wymnażać wszystko.
:::

:::rozwiazanie
Dla $n=1$ każdy wzór sprawdzamy przez podstawienie (kolejno: $2$, $\frac12$, $1$, $1$, $2$, $8$, $1$). Krok: z założenia lewa strona dla $n+1$ to $S(n)+a_{n+1}$, więc trzeba pokazać $S(n)+a_{n+1}=S(n+1)$.

1. $2+(n-1)2^{n+1}+(n+1)2^{n+1}=2+2n\cdot2^{n+1}=2+n2^{n+2}$ ✓
2. $\frac n{n+1}+\frac1{(n+1)(n+2)}=\frac{n^2+2n+1}{(n+1)(n+2)}=\frac{n+1}{n+2}$ ✓
3. $S(n)=\frac{n(n+1)(2n+1)}6$; $\ S(n)+(n+1)^2=\frac{(n+1)(2n^2+7n+6)}6=\frac{(n+1)(n+2)(2n+3)}6$ ✓
4. $\frac{n^2(n+1)^2}4+(n+1)^3=\frac{(n+1)^2(n^2+4n+4)}4=\frac{(n+1)^2(n+2)^2}4$ ✓
5. $\frac{n(n+1)(n+2)}3+(n+1)(n+2)=\frac{(n+1)(n+2)(n+3)}3$ ✓
6. $2n^2(n+1)^2+8(n+1)^3=2(n+1)^2(n^2+4n+4)=2(n+1)^2(n+2)^2$ ✓ (to $8\times$ wzór 4)
7. $(n+1)!-1+(n+1)(n+1)!=(n+2)(n+1)!-1=(n+2)!-1$ ✓
:::
::::

::::zadanie{#z2 title="0.8–0.11 Nierówności" topics="indukcja" lectures="8"}
Udowodnić: (0.8) $1+\frac1{\sqrt2}+\dots+\frac1{\sqrt n}>\sqrt n$ dla $n\ge2$; (0.9) $n^3<4^n$; (0.10) $3^n>n2^2$ (tak w zestawie; prawdopodobnie chodziło o $3^n>n2^n$); (0.11) $5n\le n^2-3$ dla $n\ge6$.

:::wskazowka
(0.8) Wystarczy $\sqrt n+\frac1{\sqrt{n+1}}>\sqrt{n+1}$. Pomnóż przez $\sqrt{n+1}$.
:::

:::wskazowka
(0.9), (0.10) Porównaj, ile razy rośnie każda strona przy przejściu od $n$ do $n+1$.
:::

:::rozwiazanie
**0.8.** $n=2$: $1+\frac1{\sqrt2}\approx1{,}707>\sqrt2$. Krok: $\sqrt n+\frac1{\sqrt{n+1}}=\frac{\sqrt{n(n+1)}+1}{\sqrt{n+1}}>\frac{n+1}{\sqrt{n+1}}=\sqrt{n+1}$, bo $\sqrt{n(n+1)}>n$.

**0.9.** $n=0,1,2$: $0<1$, $1<4$, $8<16$. Krok dla $n\ge2$: $\left(\frac{n+1}n\right)^3\le\left(\frac32\right)^3=\frac{27}8<4$, więc $(n+1)^3<4n^3<4\cdot4^n=4^{n+1}$.

**0.10.** *Dosłownie* $3^n>4n$: fałsz dla $n=1$ ($3<4$), prawda dla $n\ge2$: $9>8$, a krok $3^{n+1}>12n\ge4n+4$. *Wersja* $3^n>n2^n$ ($n\ge1$): $3>2$, $9>8$; krok dla $n\ge2$: $3^{n+1}>3n2^n\ge2(n+1)2^n=(n+1)2^{n+1}$, bo $3n\ge2n+2$.

**0.11.** $n=6$: $30\le33$. Krok: $5(n+1)=5n+5\le n^2-3+5\le n^2-3+2n+1=(n+1)^2-3$, bo $2n+1\ge5$.
:::
::::

::::zadanie{#z3 title="0.12–0.16 Podzielność" topics="indukcja" lectures="8"}
Udowodnić: (0.12) $8\mid5^n+2\cdot3^{n-1}+1$ ($n\ge1$); (0.13) $8\mid11^n-3^n$; (0.14) $11\mid2^{6n+1}+3^{2n+2}$; (0.15) $133\mid11^{n+2}+12^{2n+1}$; (0.16) $9\mid4^n+24n-1$.

:::wskazowka
Oznacz wyrażenie przez $a_n$ i zapisz $a_{n+1}=(\text{jedna z podstaw})\cdot a_n+\text{reszta}$; pokaż, że reszta się dzieli.
:::

:::rozwiazanie
**0.12.** $a_1=8$. $a_{n+1}=5a_n-4(3^{n-1}+1)$, a $3^{n-1}+1$ jest parzyste, więc $8\mid4(3^{n-1}+1)$.

**0.13.** $a_0=0$. $a_{n+1}=11(11^n-3^n)+8\cdot3^n$.

**0.14.** $a_0=2+9=11$. $a_{n+1}=64\cdot2^{6n+1}+9\cdot3^{2n+2}=64a_n-55\cdot3^{2n+2}$.

**0.15.** $a_0=121+12=133$. $a_{n+1}=11\cdot11^{n+2}+144\cdot12^{2n+1}=11a_n+133\cdot12^{2n+1}$.

**0.16.** $a_0=0$. $a_{n+1}=4^{n+1}+24n+23=4a_n-72n+27=4a_n-9(8n-3)$.
:::
::::

::::zadanie{#z4 title="0.17 Suma kątów wielokąta" topics="indukcja" lectures="8"}
Udowodnić indukcyjnie, że suma kątów wewnętrznych dowolnego $n$-kąta wynosi $(n-2)\pi$.

:::wskazowka
Podziel wielokąt przekątną na dwa mniejsze i użyj **silnej** indukcji.
:::

:::rozwiazanie
$n=3$: suma kątów trójkąta to $\pi$. Niech teza zachodzi dla wszystkich $k$-kątów, $3\le k<n$, i niech $n\ge4$. Każdy wielokąt ma przekątną leżącą w jego wnętrzu (dla wypukłego – dowolna; ogólnie to znany fakt geometryczny). Dzieli ona $n$-kąt na $k$-kąt i $l$-kąt, gdzie $k+l=n+2$ (dwa wierzchołki liczymy podwójnie) i $k,l<n$. Kąty obu części składają się na kąty całości, więc suma to $(k-2)\pi+(l-2)\pi=(n-2)\pi$.
:::
::::

::::zadanie{#z5 title="0.18 Sam krok to za mało" topics="indukcja" lectures="8"}
Niech $A=\{n\in\mathbb N:2\mid n^2-3n+3\}$. Wykazać, że jeśli $n\in A$, to $n+1\in A$. Znaleźć dowolny element zbioru $A$.

:::wskazowka
$n^2-3n=n(n-3)$. Jaka jest parzystość tego iloczynu?
:::

:::odpowiedz
$A=\emptyset$ – elementu nie da się znaleźć.
:::

:::rozwiazanie
Krok: $(n+1)^2-3(n+1)+3=(n^2-3n+3)+2(n-1)$, więc parzystość się nie zmienia i $n\in A\Rightarrow n+1\in A$.

Ale liczby $n$ i $n-3$ mają różną parzystość, więc $n(n-3)$ jest zawsze parzyste, a $n^2-3n+3$ zawsze **nieparzyste**. Zatem $A=\emptyset$. Morał: bez sprawdzenia bazy krok indukcyjny niczego nie dowodzi.
:::
::::

::::zadanie{#z6 title="0.19 Ciąg rekurencyjny" topics="indukcja" lectures="8"}
Dany jest ciąg $a_0\in\mathbb R$, $a_n=\frac{a_{n-1}}{2a_{n-1}+1}$. Napisać i udowodnić ogólny wzór.

:::wskazowka
Wypisz $a_1,a_2,a_3$. Albo (dla $a_0\ne0$) zobacz, co się dzieje z $\frac1{a_n}$.
:::

:::odpowiedz
$a_n=\dfrac{a_0}{2na_0+1}$.
:::

:::rozwiazanie
Zakładamy, że $2ka_0+1\ne0$ dla każdego $k\ge1$ (inaczej ciąg w pewnym miejscu nie jest określony).

$n=0$: zgadza się. Krok:
$$
a_{n+1}=\frac{\frac{a_0}{2na_0+1}}{\frac{2a_0}{2na_0+1}+1}=\frac{a_0}{2a_0+2na_0+1}=\frac{a_0}{2(n+1)a_0+1}.
$$
Skąd wzór: $\frac1{a_n}=2+\frac1{a_{n-1}}$, więc $\frac1{a_n}=\frac1{a_0}+2n$.
:::
::::

::::zadanie{#z7 title="0.20 Dzieci w wagonikach" topics="indukcja" lectures="8"}
Sadzamy $2n$ dzieci do $n$ wagoników po dwoje. Na ile sposobów można to zrobić?

:::wskazowka
Ile jest możliwości wyboru pary do pierwszego wagonika?
:::

:::odpowiedz
$\dfrac{(2n)!}{2^n}$ (wagoniki rozróżnialne, miejsca w wagoniku nie).
:::

:::rozwiazanie
Niech $w_n$ będzie szukaną liczbą. $w_1=1=\frac{2!}2$. Do ostatniego z $n+1$ wagoników wybieramy parę na $\binom{2n+2}2$ sposobów, resztę sadzamy na $w_n$ sposobów:
$$
w_{n+1}=\frac{(2n+2)(2n+1)}2\cdot\frac{(2n)!}{2^n}=\frac{(2n+2)!}{2^{n+1}}.
$$
Gdyby wagoniki były nierozróżnialne, dzielimy jeszcze przez $n!$.
:::
::::

::::zadanie{#z8 title="0.21 Krojenie pizzy" topics="indukcja" lectures="8"}
Na ile najwięcej kawałków można podzielić pizzę przy pomocy $n$ cięć? Znaleźć zależność rekurencyjną oraz wzór ogólny i udowodnić go.

:::wskazowka
Nowe cięcie przecina co najwyżej $n$ poprzednich. Na ile odcinków dzieli je $n$ punktów?
:::

:::odpowiedz
$p_{n+1}=p_n+n+1$, $p_0=1$, $\ p_n=\dfrac{n(n+1)}2+1$.
:::

:::rozwiazanie
$(n+1)$-sze cięcie przecina poprzednie w co najwyżej $n$ punktach, które dzielą je na co najwyżej $n+1$ odcinków. Każdy odcinek dzieli jeden kawałek na dwa, więc przybywa co najwyżej $n+1$ kawałków. Maksimum jest osiągane, gdy cięcia parami przecinają się wewnątrz pizzy i żadne trzy nie mają punktu wspólnego.

Wzór: $p_0=1$; $p_{n+1}=\frac{n(n+1)}2+1+(n+1)=\frac{(n+1)(n+2)}2+1$ ✓
:::
::::

::::zadanie{#z9 title="0.22 Łamanie czekolady" topics="indukcja" lectures="8"}
Udowodnić, że aby połamać czekoladę o wymiarach $p$ na $r$, aby były same kawałki $1$ na $1$, potrzeba $p\cdot r-1$ złamań oraz że ta liczba nie zależy od sposobu łamania.

:::wskazowka
Co się dzieje z liczbą kawałków przy jednym złamaniu?
:::

:::rozwiazanie
*Najprościej:* każde złamanie zwiększa liczbę kawałków dokładnie o $1$. Zaczynamy od $1$, kończymy na $pr$, więc złamań jest $pr-1$.

*Silna indukcja po $m=pr$:* dla $m=1$ potrzeba $0$ złamań. Dla $m>1$ pierwsze złamanie daje kawałki o polach $m_1+m_2=m$, $m_1,m_2<m$. Z założenia wymagają one $m_1-1$ i $m_2-1$ złamań – niezależnie od sposobu. Razem $1+(m_1-1)+(m_2-1)=m-1$.
:::
::::

::::zadanie{#z10 title="0.23 Nieskończenie wiele liczb pierwszych" topics="indukcja" lectures="8"}
Udowodnić, że istnieje nieskończenie wiele liczb pierwszych.

:::wskazowka
Załóż, że są tylko $p_1,\dots,p_k$, i rozważ $p_1\cdots p_k+1$.
:::

:::rozwiazanie
Przypuśćmy, że $p_1,\dots,p_k$ to wszystkie liczby pierwsze. Liczba $N=p_1\cdots p_k+1>1$ ma dzielnik pierwszy (najmniejszy dzielnik większy od $1$ jest pierwszy), czyli pewne $p_i\mid N$. Ale $p_i\mid p_1\cdots p_k$, więc $p_i\mid1$ – sprzeczność.
:::
::::

::::zadanie{#z11 title="0.24 Rozkład na czynniki pierwsze" topics="indukcja" lectures="8"}
Udowodnić indukcyjnie, że każdą liczbę naturalną większą od $1$ można w sposób jednoznaczny przedstawić jako iloczyn liczb pierwszych.

:::wskazowka
Istnienie: silna indukcja. Jednoznaczność: lemat Euklidesa „$p\mid ab\Rightarrow p\mid a\lor p\mid b$”.
:::

:::rozwiazanie
**Istnienie.** Niech teza zachodzi dla wszystkich $2\le k<n$. Jeśli $n$ jest pierwsza – gotowe. Jeśli nie, to $n=ab$, $1<a,b<n$, i łączymy rozkłady $a$ i $b$.

**Jednoznaczność** (z dokładnością do kolejności). Niech teza zachodzi dla liczb mniejszych od $n$ i niech $n=p_1\cdots p_k=q_1\cdots q_l$. Z lematu Euklidesa $p_1\mid q_j$ dla pewnego $j$, a $q_j$ jest pierwsza, więc $p_1=q_j$. Skracamy: $\frac n{p_1}<n$ ma dwa rozkłady, które z założenia (albo dlatego, że $\frac n{p_1}=1$) są takie same. Zatem takie same są rozkłady $n$.
:::
::::

::::zadanie{#z12 title="0.25 Liczby Fermata" topics="indukcja" lectures="8"}
Udowodnić, że liczby Fermata $F_n=2^{2^n}+1$, $n\ge0$, są względnie pierwsze.

:::wskazowka
Pokaż indukcyjnie $F_0F_1\cdots F_{n-1}=F_n-2$.
:::

:::rozwiazanie
**Lemat:** $F_0\cdots F_{n-1}=F_n-2$ dla $n\ge1$. $n=1$: $F_0=3=5-2$. Krok: $F_0\cdots F_n=(F_n-2)F_n=(2^{2^n}-1)(2^{2^n}+1)=2^{2^{n+1}}-1=F_{n+1}-2$.

Niech $m<n$ i $d\mid F_m$, $d\mid F_n$. Wtedy $d\mid F_0\cdots F_{n-1}=F_n-2$, więc $d\mid2$. Liczby Fermata są nieparzyste, zatem $d=1$.
:::
::::

::::zadanie{#z13 title="0.26 Koty tego samego koloru" topics="indukcja" lectures="8"}
„Dowód”, że wszystkie koty są tego samego koloru: jeden kot ma ten sam kolor co on sam. Załóżmy, że każde $n$ kotów ma ten sam kolor. Weźmy $n+1$ kotów: bez pierwszego jest ich $n$, bez ostatniego też $n$, a środkowe koty nie zmieniają koloru, więc wszystkie $n+1$ są tego samego koloru. Gdzie jest błąd?

:::wskazowka
Sprawdź krok dla $n=1$.
:::

:::odpowiedz
Krok nie działa dla $n=1$.
:::

:::rozwiazanie
Argument wymaga „środkowych kotów”, wspólnych dla obu grup. Przy przejściu od $n=1$ do $n+1=2$ grupa bez pierwszego i grupa bez ostatniego są **rozłączne** – nie ma środkowego kota, więc nic nie łączy ich kolorów. Implikacja $T(1)\Rightarrow T(2)$ jest nieudowodniona (i fałszywa), choć $T(n)\Rightarrow T(n+1)$ dla $n\ge2$ jest poprawna.
:::
::::
