---
title: Egzamin poprawkowy 11.09.2018
source: Część teoretyczna, termin poprawkowy 11.09.2018
kind: egzamin
year: "2017/18"
---

::::pytanie{title="Zadanie 1" topics="ciagi" lectures="1,2,3"}
- (2p) Definicja granicy ciągu.
- (2p) Z definicji wykazać, że $\lim\left(1+\frac1n\right)=1$.
- (1p) Przykład ciągu nieograniczonego, który ma zbieżny podciąg.
- (2p) Tw. Bolzano–Weierstrassa.

:::odpowiedz
Ustalmy $\varepsilon>0$. $|a_n-1|=\frac1n<\varepsilon\iff n>\frac1\varepsilon$. Z zasady Archimedesa istnieje $n_0>\frac1\varepsilon$; wtedy dla $n>n_0$: $|a_n-1|=\frac1n<\frac1{n_0}<\varepsilon$.

Przykład: $a_n=n$ dla $n$ nieparzystych, $a_n=0$ dla parzystych. [Tw. 3.4](/wyklady/03#tw-3-4).
:::
::::

::::pytanie{title="Zadanie 2" topics="ciaglosc" lectures="7"}
- (2p) Definicja funkcji ograniczonej $f:D\to\mathbb R$.
- (2p) Przykład funkcji, która nie osiąga kresu górnego.
- (4p) Przykład funkcji ciągłej, która nie jest jednostajnie ciągła – szczegółowo uzasadnić.

:::odpowiedz
$\exists M\ \forall x\in D\ |f(x)|\le M$.

$f(x)=x$ na $[0,1)$: $\sup=1$ nie jest osiągany.

$f(x)=\frac1x$ na $(0,1)$ – pełne uzasadnienie w [wykładzie 7](/wyklady/07#jednostajna-ciaglosc): dla $\varepsilon=\frac12$ i dowolnego $\delta$ biorąc $x_1=\frac1n$, $x_2=\frac1{n+1}$ z $\frac1{n(n+1)}<\delta$ mamy $|f(x_1)-f(x_2)|=1\ge\varepsilon$. Inny przykład: $x^2$ na $\mathbb R$ ($x_n=n+\frac1n$, $y_n=n$: $x_n^2-y_n^2=2+\frac1{n^2}\not\to0$).
:::
::::

::::pytanie{title="Zadanie 3" topics="ekstrema" lectures="9"}
(7p) Sformułować i udowodnić tw. Rolle'a.

:::odpowiedz
[Tw. 9.2](/wyklady/09#tw-9-2).
:::
::::

::::pytanie{title="Zadanie 4" topics="ekstrema,taylor" lectures="9,10,11"}
- (2p) Tw. Lagrange'a.
- (2p) Wniosek: $f'\equiv0$ na przedziale $I$ ⇒ $f$ stała.
- (2p) 3 pierwsze wyrazy wzoru Taylora dla $\sqrt{1+x}$, $x_0=0$, oraz reszta Lagrange'a.
- (2p) Warunek wystarczający ekstremum (I albo II).

:::odpowiedz
[Wniosek](/wyklady/09#wniosek-stala).

$f=(1+x)^{1/2}$, $f'=\frac12(1+x)^{-1/2}$, $f''=-\frac14(1+x)^{-3/2}$, $f'''=\frac38(1+x)^{-5/2}$:
$$
\sqrt{1+x}=1+\frac x2-\frac{x^2}8+\frac{x^3}{16(1+c)^{5/2}},\quad c\text{ między }0\text{ i }x,\ x>-1.
$$

[Tw. 9.7](/wyklady/09#tw-9-7) lub [Tw. 11.1](/wyklady/11#tw-11-1).
:::
::::
