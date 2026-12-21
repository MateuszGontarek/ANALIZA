---
title: Zestaw 3 – Ciągi liczbowe
source: Zadania z AM1, zestaw 3 (ćwiczenia)
kind: zestaw
note: "Tw. 1: jeśli aₙ ≥ 0 i aₙ → a, to ᵏ√aₙ → ᵏ√a. Tw. 2: jeśli aₙ → ±∞, to (1 + 1/aₙ)^aₙ → e."
---

::::zadanie{title="3.1" topics="ciagi" lectures="3"}
Zbadać monotoniczność ciągów: a) $x_n=\frac{(n+1)!}{3^n}$, b) $y_n=\frac{n+1}{2n-7}$.

:::wskazowka
a) Iloraz $\frac{x_{n+1}}{x_n}$. b) Rozłóż $y_n=\frac12+\frac{9/2}{2n-7}$ i uważaj na znak mianownika.
:::

:::odpowiedz
a) Niemalejący ($x_1=x_2$), od $n=2$ rosnący. b) Nie jest monotoniczny; malejący dla $n\ge4$.
:::

:::rozwiazanie
a) $\frac{x_{n+1}}{x_n}=\frac{n+2}3\ge1$, równość tylko dla $n=1$.

b) $y_n=\frac12+\frac9{2(2n-7)}$. Dla $n\le3$ mianownik ujemny, $y_1=-\frac25$, $y_2=-1$, $y_3=-4$ (maleje), potem $y_4=5$ (skok w górę), a dla $n\ge4$ $\frac9{2(2n-7)}$ maleje.
:::
::::

::::zadanie{title="3.2" topics="ciagi" lectures="2"}
Bezpośrednio z definicji wykazać: a) $\lim\frac{n-3}{2n+1}=\frac12$, b) $\lim(3-\sqrt n)=-\infty$.

:::wskazowka
a) Oblicz $\left|\frac{n-3}{2n+1}-\frac12\right|=\frac{7}{2(2n+1)}$ i dobierz $N$ do $\varepsilon$.
:::

:::rozwiazanie
a) $\left|\frac{n-3}{2n+1}-\frac12\right|=\frac7{2(2n+1)}<\frac7{4n}<\varepsilon$ dla $n>\frac7{4\varepsilon}$. Bierzemy $N=\lceil\frac7{4\varepsilon}\rceil$.

b) Dla $M\in\mathbb R$: $3-\sqrt n<M\iff\sqrt n>3-M$; wystarczy $n>(3-M)^2$ (dla $M<3$; dla $M\ge3$ wystarczy $n>0$).
:::
::::

::::zadanie{title="3.3" topics="ciagi" lectures="2"}
Udowodnić, że $\lim\frac{3^n}{n!}=0$.

:::rozwiazanie
Dla $n\ge4$: $\frac{3^n}{n!}=\frac{3\cdot3\cdot3}{1\cdot2\cdot3}\cdot\frac34\cdot\frac35\cdots\frac3n\le\frac92\cdot\frac3n$. Z twierdzenia o trzech ciągach $0\le\frac{3^n}{n!}\le\frac{27}{2n}\to0$.
:::
::::

::::zadanie{title="3.4" topics="ciagi" lectures="2"}
Udowodnić Tw. 1 dla $k=4$: jeśli $a_n\ge0$, $a_n\to a$, to $\sqrt[4]{a_n}\to\sqrt[4]a$.

:::wskazowka
$u^4-v^4=(u-v)(u^3+u^2v+uv^2+v^3)$. Osobno przypadek $a=0$.
:::

:::rozwiazanie
$a=0$: dla $\varepsilon>0$ istnieje $N$, że $a_n<\varepsilon^4$, czyli $\sqrt[4]{a_n}<\varepsilon$.

$a>0$: z $u=\sqrt[4]{a_n}$, $v=\sqrt[4]a$:
$$
|u-v|=\frac{|a_n-a|}{u^3+u^2v+uv^2+v^3}\le\frac{|a_n-a|}{v^3}=\frac{|a_n-a|}{a^{3/4}}\to0.
$$
:::
::::

::::zadanie{title="3.5" topics="ciagi" lectures="2,3"}
Obliczyć granice:
a) $\frac{n^2}{\sqrt{n+1}-\sqrt{n+4}}$, b) $n\left(\sqrt[3]{n^3+n}-n\right)$, c) $\sqrt[n]{n^2+5}$, d) $\sqrt[n]{7^n+(-3)^n}$, e) $\sqrt[n]{1^2+2^2+\dots+n^2}$, f) $\frac1{n^2+1}+\frac2{n^2+2}+\dots+\frac n{n^2+n}$, g) $\sqrt[n]{7^{n+1}+\sin n}$, h) $\frac{n^2+\sin n}{n^2+\cos n^3}$, i) $\frac{6+9^{n+1}}{5^n+3^{2n-1}}$, j) $\frac{1+a+\dots+a^n}{1+b+\dots+b^n}$ ($|a|,|b|<1$), k) $(\sqrt2-\sqrt[3]2)(\sqrt2-\sqrt[5]2)\cdots(\sqrt2-\sqrt[2n+1]2)$, l) $\frac1{1\cdot2}+\dots+\frac1{n(n+1)}$, m) $\frac{n+2}{n+5}(-1)^{\frac{n(n+1)}2}$.

:::wskazowka
Sprzężenia: a) $\sqrt{n+1}+\sqrt{n+4}$, b) $u^3-v^3=(u-v)(u^2+uv+v^2)$. Pierwiastki $n$-tego stopnia (c, d, e, g) – twierdzenie o trzech ciągach i $\sqrt[n]{C}\to1$, $\sqrt[n]{n^k}\to1$.
:::

:::wskazowka
f) oszacuj każdy składnik przez $\frac k{n^2+n}\le\frac k{n^2+k}\le\frac k{n^2+1}$. j) suma geometryczna. k) każdy czynnik leży w $(0,\sqrt2-1]$. l) $\frac1{k(k+1)}=\frac1k-\frac1{k+1}$. m) wypisz kilka znaków $(-1)^{n(n+1)/2}$.
:::

:::odpowiedz
a) $-\infty$, b) $\frac13$, c) $1$, d) $7$, e) $1$, f) $\frac12$, g) $7$, h) $1$, i) $27$, j) $\frac{1-b}{1-a}$, k) $0$, l) $1$, m) nie istnieje (punkty skupienia $\pm1$).
:::

:::rozwiazanie
a) $\frac{n^2(\sqrt{n+1}+\sqrt{n+4})}{-3}\to-\infty$.

b) $n\cdot\frac{n}{(\sqrt[3]{n^3+n})^2+n\sqrt[3]{n^3+n}+n^2}=\frac{n^2}{n^2(\dots)}\to\frac13$, bo nawias $\to1+1+1$.

c) $1\le\sqrt[n]{n^2+5}\le\sqrt[n]{6n^2}\to1$. d) $\sqrt[n]{7^n-3^n}\le\sqrt[n]{7^n+(-3)^n}\le\sqrt[n]{2\cdot7^n}$, obie strony $\to7$. e) $1\le\sqrt[n]{\dots}\le\sqrt[n]{n^3}\to1$.

f) $\frac{n(n+1)/2}{n^2+n}\le S_n\le\frac{n(n+1)/2}{n^2+1}$, obie $\to\frac12$. g) $\sqrt[n]{7^{n+1}-1}\le\dots\le\sqrt[n]{7^{n+1}+1}$, obie $\to7$. h) dziel przez $n^2$.

i) $\frac{6+9\cdot9^n}{5^n+\frac13 9^n}=\frac{6/9^n+9}{(5/9)^n+\frac13}\to27$. j) $\frac{(1-a^{n+1})/(1-a)}{(1-b^{n+1})/(1-b)}\to\frac{1-b}{1-a}$.

k) $\sqrt[2k+1]2\in(1,\sqrt[3]2]$, więc $0<\sqrt2-\sqrt[2k+1]2<\sqrt2-1$; iloczyn $<(\sqrt2-1)^n\to0$.

l) suma teleskopowa $=1-\frac1{n+1}\to1$. m) znaki: $-,-,+,+,-,-,\dots$; podciągi dążą do $1$ i $-1$.
:::
::::

::::zadanie{title="3.6" topics="ciagi" lectures="2"}
a) $\alpha_n$ – kąt wewnętrzny $n$-kąta foremnego; obliczyć $\lim\alpha_n$. b) $p_n$ – najkrótsza przekątna $n$-kąta foremnego o boku 1; obliczyć $\lim p_n$. Interpretacja?

:::odpowiedz
a) $\pi$, b) $2$. Wielokąt „wygładza się” – lokalnie wygląda jak prosta: dwa sąsiednie boki leżą prawie na jednej prostej.
:::

:::rozwiazanie
a) $\alpha_n=\frac{(n-2)\pi}n\to\pi$.

b) Najkrótsza przekątna łączy wierzchołki co drugi; z twierdzenia cosinusów w trójkącie o bokach $1,1$ i kącie $\alpha_n$: $p_n=2\sin\frac{\alpha_n}2\to2\sin\frac\pi2=2$.
:::
::::

::::zadanie{title="3.7" topics="szeregi" lectures="3"}
Uzasadnić zbieżność i obliczyć granicę ciągu $a_1=\sqrt2$, $a_{n+1}=\sqrt{a_n+2}$.

:::wskazowka
Indukcyjnie: $a_n<2$ i $a_n<a_{n+1}$. Granica spełnia $g=\sqrt{g+2}$.
:::

:::odpowiedz
$\lim a_n=2$.
:::

:::rozwiazanie
Ograniczoność: $a_1<2$; jeśli $a_n<2$, to $a_{n+1}<\sqrt4=2$. Monotoniczność: $a_{n+1}>a_n\iff a_n+2>a_n^2\iff(a_n-2)(a_n+1)<0$, co zachodzi dla $0<a_n<2$. Z Tw. 3.1 ciąg jest zbieżny do $g\in[\sqrt2,2]$; przechodząc do granicy, $g^2=g+2$, więc $g=2$.
:::
::::

::::zadanie{title="3.8" topics="szeregi" lectures="3"}
Zbadać zbieżność ciągu $a_1=1$, $a_2=2$, $a_{n+1}=\sqrt{a_{n-1}}+\sqrt{a_n}$.

:::wskazowka
Kandydat na granicę: $g=2\sqrt g\Rightarrow g=4$. Pokaż indukcyjnie $a_n<4$ i $a_n<a_{n+1}$ (indukcja „dwukrokowa”).
:::

:::odpowiedz
Zbieżny, $\lim a_n=4$.
:::

:::rozwiazanie
Indukcja: jeśli $a_{n-1},a_n<4$, to $a_{n+1}<2+2=4$. Jeśli $a_{n-1}<a_n$ i $a_n<a_{n+1}$, to $a_{n+2}=\sqrt{a_n}+\sqrt{a_{n+1}}>\sqrt{a_{n-1}}+\sqrt{a_n}=a_{n+1}$. Start: $a_1<a_2<a_3=1+\sqrt2$. Ciąg rosnący i ograniczony, więc zbieżny do $g\in[1,4]$, a $g=2\sqrt g$ daje $g=4$.
:::
::::

::::zadanie{title="3.9" topics="ciagi" lectures="3"}
Korzystając z Tw. 2 obliczyć: a) $\left(\frac{2n+3}{2n+5}\right)^{1+n}$, b) $\left(\frac{n^3+4}{n^3+2}\right)^{2n^3}$.

:::wskazowka
Zapisz podstawę jako $1+\frac1{a_n}$: a) $a_n=-\frac{2n+5}2$, b) $a_n=\frac{n^3+2}2$. Potem wykładnik $=a_n\cdot(\text{coś})$.
:::

:::odpowiedz
a) $e^{-1}$, b) $e^4$.
:::

:::rozwiazanie
a) $\left(1-\frac2{2n+5}\right)^{n+1}=\left[\left(1+\frac1{a_n}\right)^{a_n}\right]^{\frac{n+1}{a_n}}$, $a_n=-\frac{2n+5}2\to-\infty$, $\frac{n+1}{a_n}=-\frac{2n+2}{2n+5}\to-1$. Wynik $e^{-1}$.

b) $\left(1+\frac2{n^3+2}\right)^{2n^3}$, $a_n=\frac{n^3+2}2$, wykładnik$/a_n=\frac{4n^3}{n^3+2}\to4$. Wynik $e^4$.
:::
::::

::::zadanie{title="3.10" topics="ciagi" lectures="2,3"}
Z twierdzenia o trzech ciągach (lub o dwóch) obliczyć: a) $\left(1+\frac1{n^2}\right)^n$, b) $\left(1+\frac1n\right)^{n^2}$.

:::odpowiedz
a) $1$, b) $+\infty$.
:::

:::rozwiazanie
a) $1\le\left(1+\frac1{n^2}\right)^n=\left[\left(1+\frac1{n^2}\right)^{n^2}\right]^{1/n}\le e^{1/n}\to1$ (ciąg $(1+\frac1m)^m<e$).

b) Bernoulli: $\left(1+\frac1n\right)^{n^2}\ge1+n^2\cdot\frac1n=1+n\to\infty$.
:::
::::

::::zadanie{title="3.11" topics="ciagi" lectures="3"}
Udowodnić, że ciąg $d_n=\left(1+\frac1n\right)^{n+1}$ jest malejący.

:::wskazowka
Pokaż $\frac{d_{n-1}}{d_n}>1$; sprowadza się to do nierówności Bernoulliego dla $\left(1+\frac1{n^2-1}\right)^n$.
:::

:::rozwiazanie
$$
\frac{d_{n-1}}{d_n}=\frac{\left(\frac n{n-1}\right)^n}{\left(\frac{n+1}n\right)^{n+1}}=\left(\frac{n^2}{n^2-1}\right)^n\cdot\frac n{n+1}=\left(1+\frac1{n^2-1}\right)^n\frac n{n+1}.
$$
Z Bernoulliego $\left(1+\frac1{n^2-1}\right)^n\ge1+\frac n{n^2-1}>1+\frac1n=\frac{n+1}n$. Zatem $\frac{d_{n-1}}{d_n}>1$.
:::
::::

::::zadanie{title="3.12" topics="ciagi" lectures="4"}
Obliczyć granicę górną i dolną ciągów: a) $x_n=\frac{n^2}{n^2+1}\sin\frac{2\pi n}3$, b) $y_n=(-1)^n\left(1+\frac2n\right)^n+\cos\frac{n\pi}4$, c) $z_n=\sum_{i=1}^n\frac{(-1)^n}{\sqrt{n^2+i}}$.

:::wskazowka
Podziel na podciągi według reszty z dzielenia $n$ (przez 3, 8, 2). W c) $(-1)^n$ nie zależy od $i$ – wyciągnij przed sumę.
:::

:::odpowiedz
a) $\limsup=\frac{\sqrt3}2$, $\liminf=-\frac{\sqrt3}2$. b) $\limsup=e^2+1$, $\liminf=-e^2-\frac{\sqrt2}2$. c) $\limsup=1$, $\liminf=-1$.
:::

:::rozwiazanie
a) $\sin\frac{2\pi n}3$ przyjmuje $\frac{\sqrt3}2,-\frac{\sqrt3}2,0$ dla $n\equiv1,2,0\pmod3$; czynnik $\frac{n^2}{n^2+1}\to1$. Punkty skupienia: $\pm\frac{\sqrt3}2,0$.

b) $\left(1+\frac2n\right)^n\to e^2$. Dla $n$ parzystych $\cos\frac{n\pi}4\in\{1,0,-1,0\}$ → punkty skupienia $e^2+1,e^2,e^2-1$. Dla nieparzystych $\cos\frac{n\pi}4=\pm\frac{\sqrt2}2$ → $-e^2\pm\frac{\sqrt2}2$.

c) $z_n=(-1)^nS_n$, $\frac n{\sqrt{n^2+n}}\le S_n\le\frac n{\sqrt{n^2+1}}$, więc $S_n\to1$ i punkty skupienia to $\pm1$.
:::
::::
