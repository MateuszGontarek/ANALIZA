---
title: Zestaw 5 – Pochodna funkcji jednej zmiennej
source: Zadania z AM1, zestaw 5 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="5.1" topics="pochodne" lectures="8"}
Korzystając z definicji obliczyć pochodną $f(x)=\sqrt{1-4x}$ w $x_0=-2$, a następnie wyznaczyć równanie stycznej w $x_0$.

:::wskazowka
Iloraz różnicowy $\frac{\sqrt{9-4h}-3}h$ – pomnóż przez sprzężenie.
:::

:::odpowiedz
$f'(-2)=-\frac23$; styczna $y=3-\frac23(x+2)$.
:::

:::rozwiazanie
$f(-2)=3$. $\frac{f(-2+h)-f(-2)}h=\frac{\sqrt{9-4h}-3}h=\frac{-4h}{h(\sqrt{9-4h}+3)}\to-\frac46=-\frac23$.
:::
::::

::::zadanie{title="5.2" topics="pochodne" lectures="8"}
Wykazać, że $f(x)=x^2$ dla $x\in\mathbb Q$, $f(x)=0$ dla $x\notin\mathbb Q$ ma pochodną tylko w $x_0=0$.

:::wskazowka
W zerze: $\left|\frac{f(h)}h\right|\le|h|$. Poza zerem: czy $f$ jest w ogóle ciągła? Gęstość $\mathbb Q$ i $\mathbb R\setminus\mathbb Q$.
:::

:::rozwiazanie
**$x_0=0$:** $\left|\frac{f(h)-f(0)}h\right|\le\frac{h^2}{|h|}=|h|\to0$, więc $f'(0)=0$.

**$a\ne0$:** z gęstości istnieją ciągi wymierne $q_n\to a$ i niewymierne $w_n\to a$; $f(q_n)=q_n^2\to a^2\ne0$, $f(w_n)=0$. Z definicji Heinego $f$ nie jest ciągła w $a$, więc (Tw. 8.1) nie jest różniczkowalna.
:::
::::

::::zadanie{title="5.3" topics="pochodne" lectures="8"}
Zbadać istnienie pochodnych jednostronnych w 0 funkcji $f(x)=\sqrt x$ dla $x\ge0$, $f(x)=-\sqrt{-x}$ dla $x<0$.

:::odpowiedz
Nie istnieją (ilorazy różnicowe dążą do $+\infty$ z obu stron – styczna pionowa).
:::

:::rozwiazanie
$h>0$: $\frac{\sqrt h}h=\frac1{\sqrt h}\to+\infty$. $h<0$: $\frac{-\sqrt{-h}}h=\frac1{\sqrt{-h}}\to+\infty$. Pochodna (także jednostronna) wymaga skończonej granicy.
:::
::::

::::zadanie{title="5.4" topics="pochodne" lectures="8"}
Wyprowadzić wzór na pochodną $\cos x$.

:::rozwiazanie
$\frac{\cos(x+h)-\cos x}h=\frac{-2\sin(x+\frac h2)\sin\frac h2}h=-\sin\left(x+\frac h2\right)\cdot\frac{\sin(h/2)}{h/2}\to-\sin x$ (ciągłość $\sin$ i $\frac{\sin t}t\to1$).
:::
::::

::::zadanie{title="5.5" topics="pochodne" lectures="8"}
Wyznaczyć pochodną $\operatorname{arctg}x$ z twierdzenia o pochodnej funkcji odwrotnej.

:::rozwiazanie
$\operatorname{arctg}$ jest odwrotna do $\operatorname{tg}:(-\frac\pi2,\frac\pi2)\to\mathbb R$ (ciągła, rosnąca, $\operatorname{tg}'=\frac1{\cos^2}\ne0$). Dla $x=\operatorname{tg}y$ z [Tw. 8.4](/wyklady/08#tw-8-4):
$$
(\operatorname{arctg})'(x)=\frac1{\operatorname{tg}'(y)}=\cos^2y=\frac1{1+\operatorname{tg}^2y}=\frac1{1+x^2}.
$$
:::
::::

::::zadanie{title="5.6" topics="pochodne" lectures="8"}
Wyznaczyć styczną do wykresu $f(x)=\sqrt x\sin2x$ w $x_0=\frac\pi4$ (lub wykazać, że nie istnieje).

:::odpowiedz
$y=\frac{\sqrt\pi}2+\frac1{\sqrt\pi}\left(x-\frac\pi4\right)$
:::

:::rozwiazanie
$f(\frac\pi4)=\frac{\sqrt\pi}2$. $f'(x)=\frac{\sin2x}{2\sqrt x}+2\sqrt x\cos2x$, $f'(\frac\pi4)=\frac1{2\cdot\frac{\sqrt\pi}2}+0=\frac1{\sqrt\pi}$.
:::
::::

::::zadanie{title="5.7" topics="pochodne" lectures="8"}
Zakładając, że $f$ jest różniczkowalna w $x_0$, obliczyć $\lim_{h\to0}\frac{f(x_0+h)-f(x_0-h)}{2h}$. Czy z istnienia tej granicy wynika różniczkowalność $f$?

:::odpowiedz
Granica $=f'(x_0)$. Nie wynika: $f(x)=|x|$, $x_0=0$ – granica równa 0, a $f$ nie jest różniczkowalna.
:::

:::rozwiazanie
$\frac{f(x_0+h)-f(x_0-h)}{2h}=\frac12\cdot\frac{f(x_0+h)-f(x_0)}h+\frac12\cdot\frac{f(x_0-h)-f(x_0)}{-h}\to\frac12f'(x_0)+\frac12f'(x_0)$.
:::
::::

::::zadanie{title="5.8" topics="pochodne,ciaglosc" lectures="8"}
Obliczyć pochodną $f(x)=x^2\sin\frac1x$ ($x\ne0$), $f(0)=0$. Czy $f'$ jest ciągła na $\mathbb R$?

:::odpowiedz
$f'(x)=2x\sin\frac1x-\cos\frac1x$ dla $x\ne0$, $f'(0)=0$. $f'$ nie jest ciągła w 0.
:::

:::rozwiazanie
$f'(0)=\lim\frac{h^2\sin(1/h)}h=\lim h\sin\frac1h=0$ (zero × ograniczony). Dla $x\to0$: $2x\sin\frac1x\to0$, ale $\cos\frac1x$ nie ma granicy, więc $\lim_{x\to0}f'(x)$ nie istnieje. Przykład funkcji różniczkowalnej, która nie jest klasy $C^1$.
:::
::::

::::zadanie{title="5.9" topics="pochodne" lectures="8"}
Dobrać $c\ne0$ tak, aby krzywa $y=c(1+x^2)\ln x$ przecinała oś $OX$ pod kątem $\alpha$.

:::odpowiedz
$c=\frac12\operatorname{tg}\alpha$ (dla $\alpha\ne0,\frac\pi2$).
:::

:::rozwiazanie
Krzywa przecina $OX$ tam, gdzie $\ln x=0$, czyli w $x=1$. $y'=c\left(2x\ln x+\frac{1+x^2}x\right)$, $y'(1)=2c$. Kąt nachylenia stycznej spełnia $\operatorname{tg}\alpha=2c$.
:::
::::
