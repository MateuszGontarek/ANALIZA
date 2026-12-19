---
title: Zestaw 6 – Rolle, Lagrange, de l'Hospital
source: Zadania z AM1, zestaw 6 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="6.1" topics="nierownosci" lectures="9"}
Stosując tw. Lagrange'a udowodnić $|\cos x-\cos y|\le|x-y|$ dla $x,y\in\mathbb R$.

:::rozwiazanie
Dla $x\ne y$ z tw. Lagrange'a: $\cos x-\cos y=-\sin c\,(x-y)$ dla $c$ między $x,y$. Stąd $|\cos x-\cos y|=|\sin c||x-y|\le|x-y|$.
:::
::::

::::zadanie{title="6.2" topics="ciaglosc" lectures="7,9"}
Czy $f(x)=\operatorname{arctg}x$ jest jednostajnie ciągła na $\mathbb R$?

:::odpowiedz
Tak: $|f'(x)|=\frac1{1+x^2}\le1$ ⇒ Lipschitz ze stałą 1 ⇒ jednostajna ciągłość.
:::
::::

::::zadanie{title="6.3" topics="ciaglosc,nierownosci" lectures="7,9"}
$-\infty\le a<b\le\infty$. Udowodnić: jeśli $f$ ma ograniczoną pochodną na $(a,b)$, to jest jednostajnie ciągła. Czy każda jednostajnie ciągła i różniczkowalna funkcja na $(a,b)$ ma ograniczoną pochodną?

:::odpowiedz
Tak (Lagrange ⇒ Lipschitz). Nie: $\sqrt x$ na $(0,1)$.
:::

:::rozwiazanie
$|f'|\le L$ ⇒ $|f(x)-f(y)|=|f'(c)||x-y|\le L|x-y|$ ⇒ dla $\varepsilon>0$ bierzemy $\delta=\varepsilon/L$.

Kontrprzykład: $f(x)=\sqrt x$ na $(0,1)$ – przedłuża się do funkcji ciągłej na $[0,1]$, więc (tw. Cantora) jest jednostajnie ciągła, a $f'(x)=\frac1{2\sqrt x}$ jest nieograniczona.
:::
::::

::::zadanie{title="6.4" topics="pochodne" lectures="8,10"}
Wykazać, że $f(x)=e^{-1/x^2}$ ($x\ne0$), $f(0)=0$ jest dwukrotnie różniczkowalna w 0.

:::wskazowka
Podstawienie $t=\frac1h$: $\frac{e^{-1/h^2}}{h^k}=t^ke^{-t^2}\to0$ przy $|t|\to\infty$.
:::

:::rozwiazanie
$f'(0)=\lim_{h\to0}\frac{e^{-1/h^2}}h=\lim_{|t|\to\infty}te^{-t^2}=0$. Dla $x\ne0$: $f'(x)=\frac2{x^3}e^{-1/x^2}$. Zatem
$$
f''(0)=\lim_{h\to0}\frac{f'(h)-f'(0)}h=\lim\frac{2e^{-1/h^2}}{h^4}=\lim2t^4e^{-t^2}=0.
$$
(Granice $t^ke^{-t^2}\to0$: np. de l'Hospital.) Faktycznie $f\in C^\infty$ i wszystkie pochodne w 0 są zerowe.
:::
::::

::::zadanie{title="6.5" topics="lhospital,granice" lectures="10"}
Obliczyć: (a) $\lim_{x\to0}\frac{\arcsin3x-3\arcsin x}{x^3}$, (b) $\lim_{x\to0^+}x^{1/\ln(e^x-1)}$, (c) $\lim_{x\to\pi/4}(\operatorname{tg}x)^{\operatorname{tg}2x}$, (d) $\lim_{x\to0}\left(\frac2\pi\arccos x\right)^{1/x}$, (e) $\lim_{x\to0}\left(\frac{\sin x}x\right)^{1/x^2}$.

:::wskazowka
Symbole $1^\infty$, $0^0$: zawsze $f^g=e^{g\ln f}$ i liczymy granicę wykładnika. W (a) i (e) szybciej z rozwinięć Taylora: $\arcsin u=u+\frac{u^3}6+o(u^3)$, $\frac{\sin x}x=1-\frac{x^2}6+o(x^2)$.
:::

:::odpowiedz
(a) 4 $\quad$ (b) $e$ $\quad$ (c) $e^{-1}$ $\quad$ (d) $e^{-2/\pi}$ $\quad$ (e) $e^{-1/6}$
:::

:::rozwiazanie
(a) $\frac{3x+\frac{27x^3}6-3x-\frac{3x^3}6+o(x^3)}{x^3}\to\frac{24}6=4$.

(b) wykładnik $\frac{\ln x}{\ln(e^x-1)}\overset H=\frac{1/x}{e^x/(e^x-1)}=\frac{e^x-1}{xe^x}\to1$, granica $e$.

(c) $u=\operatorname{tg}x\to1$: $\operatorname{tg}2x\ln\operatorname{tg}x=\frac{2u\ln u}{1-u^2}\overset H=\frac{2\ln u+2}{-2u}\to-1$, granica $e^{-1}$.

(d) $\frac{\ln(\frac2\pi\arccos x)}x\overset H=\frac{-\frac1{\sqrt{1-x^2}}}{\arccos x}\to-\frac2\pi$.

(e) $\frac{\ln(1-\frac{x^2}6+o(x^2))}{x^2}\to-\frac16$.
:::
::::

::::zadanie{title="6.6" topics="lhospital" lectures="10"}
Obliczyć $\lim_{x\to0}\frac{x^2\sin\frac1x}{\sin x}$. Czy są spełnione założenia reguły de l'Hospitala?

:::odpowiedz
Granica $=0$; reguły nie można zastosować, bo $\lim\frac{f'}{g'}$ nie istnieje.
:::

:::rozwiazanie
$\frac{x^2\sin\frac1x}{\sin x}=\frac x{\sin x}\cdot x\sin\frac1x\to1\cdot0=0$. Iloraz pochodnych $\frac{2x\sin\frac1x-\cos\frac1x}{\cos x}$ nie ma granicy w 0 – założenie o istnieniu $\lim\frac{f'}{g'}$ nie jest spełnione. Reguła de l'Hospitala działa tylko w jedną stronę.
:::
::::

::::zadanie{title="6.7" topics="granice,badanie" lectures="5,10"}
Wyznaczyć asymptoty $f(x)=x\exp\left(\frac{-1}{x+2}\right)$.

:::odpowiedz
Pionowa lewostronna $x=-2$ ($f\to-\infty$ przy $x\to-2^-$; przy $x\to-2^+$: $f\to0$). Ukośna $y=x-1$ w $\pm\infty$.
:::

:::rozwiazanie
$x\to-2^-$: $-\frac1{x+2}\to+\infty$, więc $f\to-2\cdot(+\infty)=-\infty$. $x\to-2^+$: wykładnik $\to-\infty$, $f\to0$.

$a=\lim\frac{f(x)}x=\lim e^{-1/(x+2)}=1$; $b=\lim x\left(e^{-1/(x+2)}-1\right)=\lim x\cdot\frac{-1}{x+2}=-1$ (bo $e^u-1\sim u$).
:::
::::

::::zadanie{title="6.8" topics="nierownosci,ekstrema" lectures="6,9"}
Udowodnić: (a) $\forall x>0\ \forall k\in\mathbb N\ \ln x<k\sqrt[k]x$; (b) $-\frac1{\sqrt{2e}}\le xe^{-x^2}\le\frac1{\sqrt{2e}}$; (c) $\operatorname{arctg}\frac1x+\operatorname{arctg}x=\frac\pi2$ dla $x>0$; (d) $\ln(1+x)>\frac{\operatorname{arctg}x}{1+x}$ dla $x>0$.

:::wskazowka
(a) $\ln y\le y-1$ dla $y=\sqrt[k]x$. (b) ekstrema. (c) pochodna lewej strony $\equiv0$. (d) zbadaj $\varphi(x)=(1+x)\ln(1+x)-\operatorname{arctg}x$.
:::

:::rozwiazanie
(a) $\frac1k\ln x=\ln\sqrt[k]x\le\sqrt[k]x-1<\sqrt[k]x$ ([własność ln](/wyklady/06#tw-6-5)).

(b) $g=xe^{-x^2}$, $g'=(1-2x^2)e^{-x^2}$, ekstrema w $\pm\frac1{\sqrt2}$, $g(\pm\frac1{\sqrt2})=\pm\frac1{\sqrt2}e^{-1/2}=\pm\frac1{\sqrt{2e}}$, a $g\to0$ w $\pm\infty$ – to wartości największa i najmniejsza.

(c) $h'(x)=\frac{-1/x^2}{1+1/x^2}+\frac1{1+x^2}=0$ na przedziale $(0,\infty)$, więc $h$ stała ([wniosek](/wyklady/09#wniosek-stala)), $h(1)=\frac\pi4+\frac\pi4$.

(d) $\varphi(0)=0$, $\varphi'(x)=\ln(1+x)+1-\frac1{1+x^2}>0$ dla $x>0$, więc $\varphi$ rosnąca i $\varphi(x)>0$, czyli $(1+x)\ln(1+x)>\operatorname{arctg}x$.
:::
::::
