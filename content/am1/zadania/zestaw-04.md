---
title: Zestaw 4 – Granica i ciągłość funkcji
source: Zadania z AM1, zestaw 4 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="4.1" topics="granice" lectures="4"}
Wykazać, że $f(x)=\sin\frac1{x^3}$ nie ma granicy prawostronnej w $x_0=0$.

:::wskazowka
Definicja Heinego: znajdź dwa ciągi $x_n\to0^+$, na których $f$ ma różne granice, np. gdzie $\frac1{x^3}=2n\pi$ i $\frac1{x^3}=\frac\pi2+2n\pi$.
:::

:::rozwiazanie
$x_n=(2n\pi)^{-1/3}\to0^+$, $f(x_n)=0$. $y_n=\left(\frac\pi2+2n\pi\right)^{-1/3}\to0^+$, $f(y_n)=1$. Różne granice, więc z definicji Heinego granica prawostronna nie istnieje.
:::
::::

::::zadanie{title="4.2" topics="granice" lectures="4,5,6"}
Obliczyć granice (jeśli istnieją):
(a) $\lim_{x\to2}\frac{\sqrt{5-2x}-\sqrt{3-x}}{x^3-8}$, (b) $\lim_{x\to-\infty}(\sqrt{x^2+\pi x}+x)$, (c) $\lim_{x\to-\frac\pi4}\frac{\sin x+\cos x}{\cos2x}$, (d) $\lim_{x\to2}\exp\frac{-1}{x^2-4}$, (e) $\lim_{x\to1}(1-x)\operatorname{tg}\frac{\pi x}2$, (f) $\lim_{x\to\infty}x^2(1-\cos\frac1x)$, (g) $\lim_{x\to0}\frac{\sin3x}{2x+\operatorname{tg}x}$, (h) $\lim_{x\to0}\frac{\sqrt{1-\sqrt{\cos x}}}x$, (i) $\lim_{x\to+\infty}(\sin\sqrt{x+1}-\sin\sqrt x)$, (j) $\lim_{x\to+\infty}\sqrt x\sin(\sqrt{x+1}-\sqrt x)$, (k) $\lim_{x\to-\infty}\left(\frac{1+2x^2}{5+2x^2}\right)^{-x^2}$, (l) $\lim_{x\to0}\frac{\cos px-\cos qx}{x^2}$.

:::wskazowka
Sprzężenia w (a), (b), (h), (j). W (c) $\cos2x=(\cos x-\sin x)(\cos x+\sin x)$. Granice podstawowe: $\frac{\sin t}t\to1$, $\frac{1-\cos t}{t^2}\to\frac12$. W (e) podstaw $t=1-x$. W (i) różnica sinusów na iloczyn.
:::

:::wskazowka
(d) i (h) – policz granice jednostronne osobno. (k) sprowadź do $(1+\frac1{a})^{a}\to e$.
:::

:::odpowiedz
(a) $-\frac1{24}$, (b) $-\frac\pi2$, (c) $\frac{\sqrt2}2$, (d) nie istnieje ($0$ z prawej, $+\infty$ z lewej), (e) $\frac2\pi$, (f) $\frac12$, (g) $1$, (h) nie istnieje ($\pm\frac12$), (i) $0$, (j) $\frac12$, (k) $e^2$, (l) $\frac{q^2-p^2}2$.
:::

:::rozwiazanie
(a) Licznik $=\frac{(5-2x)-(3-x)}{\sqrt{5-2x}+\sqrt{3-x}}=\frac{2-x}{\sqrt{5-2x}+\sqrt{3-x}}$, mianownik $(x-2)(x^2+2x+4)$. Iloraz $\to\frac{-1}{2\cdot12}=-\frac1{24}$.

(b) $\frac{\pi x}{\sqrt{x^2+\pi x}-x}$; dla $x<0$: $\sqrt{x^2+\pi x}=|x|\sqrt{1+\frac\pi x}=-x\sqrt{\dots}$, więc $=\frac{\pi}{-\sqrt{1+\pi/x}-1}\to-\frac\pi2$.

(c) $\frac1{\cos x-\sin x}\to\frac1{\frac{\sqrt2}2+\frac{\sqrt2}2}=\frac{\sqrt2}2$.

(d) $x\to2^+$: $x^2-4\to0^+$, wykładnik $\to-\infty$, $f\to0$. $x\to2^-$: wykładnik $\to+\infty$.

(e) $t=1-x\to0$: $t\operatorname{tg}\left(\frac\pi2-\frac{\pi t}2\right)=t\operatorname{ctg}\frac{\pi t}2=\frac{t}{\operatorname{tg}(\pi t/2)}\to\frac2\pi$.

(f) $t=\frac1x$: $\frac{1-\cos t}{t^2}\to\frac12$. (g) dziel przez $x$: $\frac{3\frac{\sin3x}{3x}}{2+\frac{\operatorname{tg}x}x}\to\frac33$.

(h) $1-\sqrt{\cos x}=\frac{1-\cos x}{1+\sqrt{\cos x}}\approx\frac{x^2}4$, więc $\frac{\sqrt{\dots}}x\to\frac{|x|/2}x=\pm\frac12$.

(i) $2\cos\frac{\sqrt{x+1}+\sqrt x}2\sin\frac{\sqrt{x+1}-\sqrt x}2$; $|\cos|\le1$, a $\sqrt{x+1}-\sqrt x=\frac1{\sqrt{x+1}+\sqrt x}\to0$.

(j) $u=\sqrt{x+1}-\sqrt x\to0$: $\sqrt x\,u\cdot\frac{\sin u}u$, $\sqrt x\,u=\frac{\sqrt x}{\sqrt{x+1}+\sqrt x}\to\frac12$.

(k) $\left(1-\frac4{5+2x^2}\right)^{-x^2}$, $a=-\frac{5+2x^2}4$, wykładnik$/a=\frac{4x^2}{5+2x^2}\to2$. Wynik $e^2$.

(l) $\frac{(1-\cos qx)-(1-\cos px)}{x^2}\to\frac{q^2}2-\frac{p^2}2$.
:::
::::

::::zadanie{title="4.3" topics="granice" lectures="4,5"}
Z twierdzenia o trzech funkcjach obliczyć: (a) $\lim_{x\to0}x\left[\frac1x\right]$, (b) $\lim_{x\to+\infty}\frac{\ln(1+e^x)}x$.

:::odpowiedz
(a) $1$, (b) $1$.
:::

:::rozwiazanie
(a) $\frac1x-1<\left[\frac1x\right]\le\frac1x$. Dla $x>0$: $1-x<x\left[\frac1x\right]\le1$; dla $x<0$ nierówności się odwracają: $1\le x\left[\frac1x\right]<1-x$. Obie strony $\to1$.

(b) $x=\ln e^x<\ln(1+e^x)\le\ln(2e^x)=x+\ln2$ (dla $x\ge0$). Dzieląc przez $x$: $1<\dots\le1+\frac{\ln2}x\to1$.
:::
::::

::::zadanie{title="4.4" topics="granice" lectures="5"}
Wykazać, że $y=mx+k$ ($m\ne0$) jest asymptotą ukośną prawostronną $f$ wtedy i tylko wtedy, gdy $m=\lim_{x\to+\infty}\frac{f(x)}x$ i $k=\lim_{x\to+\infty}(f(x)-mx)$.

:::rozwiazanie
Definicja: $\lim_{x\to+\infty}(f(x)-mx-k)=0$.

$(\Rightarrow)$ Wtedy $f(x)-mx\to k$, a $\frac{f(x)}x-m=\frac{f(x)-mx-k}x+\frac kx\to0$.

$(\Leftarrow)$ Z $f(x)-mx\to k$ od razu $f(x)-mx-k\to0$.
:::
::::

::::zadanie{title="4.5" topics="granice" lectures="5"}
Wyznaczyć asymptoty funkcji $f(x)=\frac{-3x^2}{x-2}$.

:::wskazowka
Podziel wielomiany: $-3x^2=(x-2)(-3x-6)-12$.
:::

:::odpowiedz
Pionowa $x=2$ (obustronna: $f\to-\infty$ dla $x\to2^+$, $+\infty$ dla $x\to2^-$), ukośna $y=-3x-6$ w $\pm\infty$.
:::

:::rozwiazanie
$f(x)=-3x-6-\frac{12}{x-2}$; ostatni składnik $\to0$ w $\pm\infty$ i ma biegun w $2$.
:::
::::

::::zadanie{title="4.6" topics="ciaglosc" lectures="5"}
Zbadać ciągłość funkcji: (a) $f:(-1,\infty)\to\mathbb R$, $f(x)=\lim_{n\to\infty}\frac{x^2}{1+x^n}$, (b) $f:\mathbb R\to\mathbb R$, $f(x)=\lim_{n\to\infty}\frac{e^{nx}+1}{xe^{nx}+2}$.

:::wskazowka
Najpierw wyznacz wzór $f$ w przypadkach: (a) $|x|<1$, $x=1$, $x>1$; (b) $x<0$, $x=0$, $x>0$.
:::

:::odpowiedz
(a) $f=x^2$ na $(-1,1)$, $f(1)=\frac12$, $f=0$ dla $x>1$; nieciągła tylko w $x=1$. (b) $f=\frac12$ dla $x<0$, $f(0)=1$, $f=\frac1x$ dla $x>0$; nieciągła tylko w $x=0$.
:::

:::rozwiazanie
(a) $x^n\to0$ dla $|x|<1$, $=1$ dla $x=1$, $\to\infty$ dla $x>1$. W $1$: lewostronnie $1$, prawostronnie $0$.

(b) $x<0$: $e^{nx}\to0$, $f=\frac12$. $x>0$: dzieląc przez $e^{nx}$: $\frac{1+e^{-nx}}{x+2e^{-nx}}\to\frac1x$. W $0$: z lewej $\frac12$, z prawej $+\infty$.
:::
::::

::::zadanie{title="4.7" topics="ciaglosc" lectures="5"}
Wykazać, że jeśli $f$ jest ciągła w $x_0$, to $|f|$ też. Czy prawdziwe jest twierdzenie odwrotne?

:::odpowiedz
Odwrotne – nie, np. $f(x)=1$ dla $x\ge0$, $f(x)=-1$ dla $x<0$: $|f|\equiv1$ ciągła, $f$ nieciągła w $0$.
:::

:::rozwiazanie
$\big||f(x)|-|f(x_0)|\big|\le|f(x)-f(x_0)|<\varepsilon$ dla $|x-x_0|<\delta$ (ta sama $\delta$ co dla $f$).
:::
::::

::::zadanie{title="4.8" topics="ciaglosc" lectures="5"}
W których punktach ciągła jest $f(x)=x^2$ dla $x\in\mathbb Q$, $f(x)=0$ dla $x\notin\mathbb Q$?

:::odpowiedz
Tylko w $x_0=0$.
:::

:::rozwiazanie
W $0$: $|f(x)-f(0)|\le x^2\to0$. W $a\ne0$: ciąg wymiernych $q_n\to a$ daje $f(q_n)\to a^2\ne0$, a ciąg niewymiernych $w_n\to a$ daje $0$ – z Heinego brak granicy.
:::
::::

::::zadanie{title="4.9" topics="ciaglosc" lectures="7"}
Korzystając z własności Darboux udowodnić, że równanie $e^{-x}=\sin\frac{\pi x}2$ ma rozwiązanie w $(0,1)$.

:::rozwiazanie
$g(x)=e^{-x}-\sin\frac{\pi x}2$ jest ciągła na $[0,1]$, $g(0)=1>0$, $g(1)=e^{-1}-1<0$. Z własności Darboux istnieje $c\in(0,1)$, $g(c)=0$.
:::
::::

::::zadanie{title="4.10" topics="ciaglosc" lectures="7"}
Zbadać jednostajną ciągłość: (a) $e^{-2x}$ na $\mathbb R$, (b) $\frac1{x^2+1}$ na $\mathbb R$, (c) $x^3$ na $(-\infty,0)$, (d) $\operatorname{ctg}x$ na $(0,\pi)$.

:::wskazowka
Jeśli $|f'|$ ograniczona – z tw. Lagrange'a $f$ jest lipschitzowska, więc jednostajnie ciągła. Aby zaprzeczyć: dwa ciągi $x_n,y_n$, $x_n-y_n\to0$, ale $|f(x_n)-f(y_n)|\not\to0$.
:::

:::odpowiedz
(a) nie, (b) tak, (c) nie, (d) nie.
:::

:::rozwiazanie
(a) $x_n=-n$, $y_n=-n-\frac1n$: $f(y_n)-f(x_n)=e^{2n}(e^{2/n}-1)\ge e^{2n}\cdot\frac2n\to\infty$.

(b) $|f'(x)|=\frac{2|x|}{(x^2+1)^2}\le1$ (bo $2|x|\le x^2+1$), więc $|f(x)-f(y)|\le|x-y|$.

(c) $x_n=-n$, $y_n=-n-\frac1n$: $|y_n^3-x_n^3|\ge3n^2\cdot\frac1n=3n\to\infty$.

(d) $x_n=\frac1n$, $y_n=\frac1{2n}$: $x_n-y_n\to0$, a $\operatorname{ctg}y_n-\operatorname{ctg}x_n\to\infty$ (bo $\operatorname{ctg}t\approx\frac1t$, różnica $\approx n$).
:::
::::

::::zadanie{title="4.11" topics="ciaglosc" lectures="7"}
Udowodnić, że $f(x)=\sqrt x$ na $[0,\infty)$ jest jednostajnie ciągła, ale nie spełnia warunku Lipschitza.

:::wskazowka
Pokaż $|\sqrt x-\sqrt y|\le\sqrt{|x-y|}$.
:::

:::rozwiazanie
Dla $x\ge y\ge0$: $(\sqrt x-\sqrt y)^2\le(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)=x-y$. Zatem dla $\varepsilon>0$ wystarczy $\delta=\varepsilon^2$.

Brak Lipschitza: $\frac{|\sqrt x-\sqrt0|}{|x-0|}=\frac1{\sqrt x}\to\infty$ dla $x\to0^+$, więc żadna stała $L$ nie wystarcza.
:::
::::
