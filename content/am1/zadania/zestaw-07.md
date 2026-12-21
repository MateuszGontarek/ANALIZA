---
title: Zestaw 7 – Wzór Taylora, badanie funkcji
source: Zadania z AM1, zestaw 7 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="7.1" topics="taylor" lectures="10"}
Udowodnić, że $\sqrt{1+x}\approx1+\frac12x-\frac18x^2$ dla $x\in[0,1]$ z błędem nieprzekraczającym $\frac1{16}$.

:::rozwiazanie
Reszta Lagrange'a dla $k=2$: $f'''(x)=\frac38(1+x)^{-5/2}$, więc $R_2(x)=\frac{f'''(c)}6x^3=\frac{x^3}{16(1+c)^{5/2}}$, $c\in(0,x)$. Dla $x\in[0,1]$: $0\le R_2\le\frac1{16}$.
:::
::::

::::zadanie{title="7.2" topics="taylor" lectures="10"}
Z jaką dokładnością $e^x\approx1+x+\frac{x^2}{2!}+\dots+\frac{x^n}{n!}$? Oszacować błąd dla $x\in[0,1]$.

:::odpowiedz
$R_n(x)=\frac{e^c}{(n+1)!}x^{n+1}$; na $[0,1]$: $0\le R_n\le\frac{e}{(n+1)!}<\frac3{(n+1)!}$.
:::
::::

::::zadanie{title="7.3" topics="taylor" lectures="10"}
Dla jakich $x$ wzór $\cos x\approx1-\frac{x^2}2$ ma błąd mniejszy niż $10^{-4}$?

:::wskazowka
Wyraz z $x^3$ w rozwinięciu $\cos$ jest zerowy, więc $1-\frac{x^2}2$ to też $T_3$ – użyj reszty $R_3=\frac{\cos c}{4!}x^4$.
:::

:::odpowiedz
Wystarczy $|x|<\sqrt[4]{24\cdot10^{-4}}\approx0{,}221$.
:::

:::rozwiazanie
$|R_3(x)|=\frac{|\cos c|}{24}x^4\le\frac{x^4}{24}<10^{-4}\iff x^4<0{,}0024$.
:::
::::

::::zadanie{title="7.4" topics="taylor" lectures="10"}
Korzystając ze wzoru Taylora obliczyć $\sqrt[4]{1{,}04}$ z błędem $\le10^{-4}$.

:::odpowiedz
$\sqrt[4]{1{,}04}\approx1{,}00985$.
:::

:::rozwiazanie
$f(x)=(1+x)^{1/4}$, $x=0{,}04$: $f'(0)=\frac14$, $f''(0)=-\frac3{16}$, $f'''(x)=\frac{21}{64}(1+x)^{-11/4}$.

$T_2=1+\frac x4-\frac{3x^2}{32}=1+0{,}01-0{,}00015=1{,}00985$. $|R_2|\le\frac{21}{64\cdot6}\cdot0{,}04^3\approx3{,}5\cdot10^{-6}<10^{-4}$. ($T_1$ nie wystarcza: $|R_1|$ może sięgać $\frac3{32}\cdot0{,}0016=1{,}5\cdot10^{-4}$.)
:::
::::

::::zadanie{title="7.5" topics="taylor,granice" lectures="10"}
Ze wzoru Taylora z resztą Peano obliczyć: (a) $\lim_{x\to0}\frac{e^x\sin x-x(1+x)}{x^3}$, (b) $\lim_{x\to+\infty}\left(\sqrt[6]{x^6+x^5}-\sqrt[6]{x^6-x^5}\right)$, (c) $\lim_{x\to+\infty}\left(x-x^2\ln\left(1+\frac1x\right)\right)$.

:::wskazowka
(b) Wyciągnij $x$: $x\left[(1+u)^{1/6}-(1-u)^{1/6}\right]$, $u=\frac1x\to0$. (c) $\ln(1+u)=u-\frac{u^2}2+o(u^2)$.
:::

:::odpowiedz
(a) $\frac13$ $\quad$ (b) $\frac13$ $\quad$ (c) $\frac12$
:::

:::rozwiazanie
(a) $e^x\sin x=(1+x+\frac{x^2}2)(x-\frac{x^3}6)+o(x^3)=x+x^2+\frac{x^3}3+o(x^3)$.

(b) $(1\pm u)^{1/6}=1\pm\frac u6+o(u)$, różnica $\frac u3+o(u)$, razy $x=\frac1u$ daje $\frac13$.

(c) $x-x^2\left(\frac1x-\frac1{2x^2}+o(\frac1{x^2})\right)=\frac12+o(1)$.
:::
::::

::::zadanie{title="7.6" topics="badanie,ekstrema,wypuklosc" lectures="9,11"}
Zbadać przebieg zmienności i naszkicować wykres $f(x)=xe^{-1/x^2}$ ($x\ne0$), $f(0)=0$.

:::wskazowka
$f$ nieparzysta. $f'(x)=e^{-1/x^2}\left(1+\frac2{x^2}\right)$, $f''(x)=\frac{2(2-x^2)}{x^5}e^{-1/x^2}$.
:::

:::odpowiedz
Dziedzina $\mathbb R$, ciągła, nieparzysta, rosnąca na $\mathbb R$ ($f'>0$ poza 0, $f'(0)=0$). Wypukła na $(-\infty,-\sqrt2]$ i $[0,\sqrt2]$, wklęsła na $[-\sqrt2,0]$ i $[\sqrt2,\infty)$; przegięcia w $0,\pm\sqrt2$ ($f(\pm\sqrt2)=\pm\sqrt{2/e}$). Asymptota ukośna $y=x$ w $\pm\infty$, brak pionowych.
:::

:::rozwiazanie
**Ciągłość w 0:** $|f(x)|\le|x|\to0$. **$f'(0)$:** $\lim\frac{he^{-1/h^2}}h=0$.

**Monotoniczność:** $f'(x)=e^{-1/x^2}\left(1+\frac2{x^2}\right)>0$ dla $x\ne0$ ⇒ $f$ rosnąca (pochodna $\ge0$, zeruje się tylko w punkcie).

**Wypukłość:** $f''(x)=\frac{2(2-x^2)}{x^5}e^{-1/x^2}$. Znak: $x\in(0,\sqrt2)$: $+$; $x>\sqrt2$: $-$; $x\in(-\sqrt2,0)$: $-$; $x<-\sqrt2$: $+$. Zmiana znaku w $-\sqrt2,0,\sqrt2$ – punkty przegięcia (w 0 styczna pozioma $y=0$).

**Asymptoty:** $\frac{f(x)}x=e^{-1/x^2}\to1$, $f(x)-x=x(e^{-1/x^2}-1)\sim x\cdot\left(-\frac1{x^2}\right)\to0$ ⇒ $y=x$.

**Szkic:** w otoczeniu 0 wykres jest bardzo płaski ($f(x)\approx0$, pozioma styczna), potem rośnie i zbliża się do prostej $y=x$ – dla $x>0$ od dołu, dla $x<0$ od góry (bo $e^{-1/x^2}<1$).
:::
::::
