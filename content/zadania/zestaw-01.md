---
title: Zestaw 1 – Funkcje i ich własności, funkcje cyklometryczne
source: Zadania z AM1, zestaw 1 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="1.1" topics="funkcje"}
Wykazać, że złożenie funkcji rosnących jest funkcją rosnącą. Czy złożenie funkcji malejących jest funkcją malejącą? Odpowiedź uzasadnić.

:::wskazowka
Weź $x_1<x_2$ i zastosuj monotoniczność najpierw funkcji wewnętrznej, potem zewnętrznej. Dla malejących: każda z nich „odwraca” nierówność.
:::

:::odpowiedz
Złożenie rosnących jest rosnące. Złożenie dwóch malejących jest **rosnące** (nie malejące), np. $f(x)=g(x)=-x$, $f(g(x))=x$.
:::

:::rozwiazanie
Niech $f,g$ rosnące, $x_1<x_2$. Wtedy $g(x_1)<g(x_2)$, więc $f(g(x_1))<f(g(x_2))$.

Dla malejących: $x_1<x_2\Rightarrow g(x_1)>g(x_2)\Rightarrow f(g(x_1))<f(g(x_2))$ – złożenie jest rosnące. Kontrprzykład na „malejące”: $f(x)=g(x)=-x$ daje $f\circ g=\mathrm{id}$.
:::
::::

::::zadanie{title="1.2" topics="funkcje"}
Sprawdzić, czy funkcja $f:\mathbb Z\times\mathbb Z\to\mathbb Z$, $f(k,l)=\min\{k,l\}$ jest (a) „na”, (b) różnowartościowa.

:::odpowiedz
(a) Tak. (b) Nie.
:::

:::rozwiazanie
(a) Dla $m\in\mathbb Z$: $f(m,m)=m$. (b) $f(0,1)=f(0,2)=0$, a $(0,1)\neq(0,2)$.
:::
::::

::::zadanie{title="1.3" topics="funkcje"}
Udowodnić, że $f(x)=x^2-4x+1$ jest różnowartościowa na $(-\infty,2)$. Wyznaczyć funkcję odwrotną na tym przedziale.

:::wskazowka
Postać kanoniczna: $f(x)=(x-2)^2-3$.
:::

:::odpowiedz
$f^{-1}(y)=2-\sqrt{y+3}$, $y\in(-3,\infty)$.
:::

:::rozwiazanie
$f(x)=(x-2)^2-3$. Dla $x_1,x_2<2$: $f(x_1)=f(x_2)\Rightarrow(x_1-2)^2=(x_2-2)^2\Rightarrow|x_1-2|=|x_2-2|\Rightarrow 2-x_1=2-x_2\Rightarrow x_1=x_2$.

Odwracamy: $y=(x-2)^2-3\Rightarrow|x-2|=\sqrt{y+3}$, a ponieważ $x<2$, $x=2-\sqrt{y+3}$. Zbiór wartości na $(-\infty,2)$ to $(-3,\infty)$.
:::
::::

::::zadanie{title="1.4" topics="funkcje"}
Narysować wykresy funkcji odwrotnych do: a) $\sin x$ na $[-\frac\pi2,\frac\pi2]$, b) $\cos x$ na $[0,\pi]$, c) $\operatorname{tg}x$ na $(-\frac\pi2,\frac\pi2)$, d) $\operatorname{ctg}x$ na $(0,\pi)$.

:::wskazowka
Wykres funkcji odwrotnej to odbicie względem prostej $y=x$.
:::

:::rozwiazanie
| funkcja | dziedzina | zbiór wartości | monotoniczność | charakterystyczne punkty |
|---|---|---|---|---|
| $\arcsin$ | $[-1,1]$ | $[-\frac\pi2,\frac\pi2]$ | rosnąca, nieparzysta | $(-1,-\frac\pi2),(0,0),(1,\frac\pi2)$ |
| $\arccos$ | $[-1,1]$ | $[0,\pi]$ | malejąca | $(-1,\pi),(0,\frac\pi2),(1,0)$ |
| $\operatorname{arctg}$ | $\mathbb R$ | $(-\frac\pi2,\frac\pi2)$ | rosnąca, nieparzysta | asymptoty $y=\pm\frac\pi2$ |
| $\operatorname{arcctg}$ | $\mathbb R$ | $(0,\pi)$ | malejąca | $(0,\frac\pi2)$, asymptoty $y=0$ (w $+\infty$), $y=\pi$ (w $-\infty$) |
:::
::::

::::zadanie{title="1.5" topics="funkcje"}
Wyznaczyć:
a) $\arcsin(-\frac12)$, b) $\arcsin\frac{\sqrt3}2$, c) $\arccos 0$, d) $\operatorname{arctg}0$, e) $\operatorname{arcctg}0$, f) $\operatorname{arcctg}(-\sqrt3)$, g) $\operatorname{arcctg}(\operatorname{tg}\frac{7\pi}8)$, h) $\cos(2\arcsin\frac45)$, i) $\arccos(\sin\frac{15\pi}7)$, j) $\sin(\frac12\arccos\frac37)$.

:::wskazowka
Zawsze szukaj kąta **w zbiorze wartości** danej funkcji: $\arcsin\in[-\frac\pi2,\frac\pi2]$, $\arccos\in[0,\pi]$, $\operatorname{arctg}\in(-\frac\pi2,\frac\pi2)$, $\operatorname{arcctg}\in(0,\pi)$.
:::

:::wskazowka
h) $\cos2\alpha=1-2\sin^2\alpha$. j) $\sin\frac\beta2=\sqrt{\frac{1-\cos\beta}2}$ dla $\beta\in[0,\pi]$. g), i) zamień $\operatorname{tg}$ na $\operatorname{ctg}$ i $\sin$ na $\cos$ wzorami redukcyjnymi.
:::

:::odpowiedz
a) $-\frac\pi6$, b) $\frac\pi3$, c) $\frac\pi2$, d) $0$, e) $\frac\pi2$, f) $\frac{5\pi}6$, g) $\frac{5\pi}8$, h) $-\frac7{25}$, i) $\frac{5\pi}{14}$, j) $\sqrt{\frac27}$.
:::

:::rozwiazanie
f) $\operatorname{ctg}\frac{5\pi}6=-\sqrt3$ i $\frac{5\pi}6\in(0,\pi)$.

g) $\operatorname{tg}\frac{7\pi}8=\operatorname{ctg}\left(\frac\pi2-\frac{7\pi}8\right)=\operatorname{ctg}\left(-\frac{3\pi}8\right)=\operatorname{ctg}\left(\frac{5\pi}8\right)$ (okres $\pi$), a $\frac{5\pi}8\in(0,\pi)$.

h) $\alpha=\arcsin\frac45$: $\cos2\alpha=1-2\cdot\frac{16}{25}=-\frac7{25}$.

i) $\sin\frac{15\pi}7=\sin\frac\pi7=\cos\left(\frac\pi2-\frac\pi7\right)=\cos\frac{5\pi}{14}$, $\frac{5\pi}{14}\in[0,\pi]$.

j) $\beta=\arccos\frac37\in[0,\frac\pi2]$, więc $\frac\beta2\in[0,\frac\pi4]$ i $\sin\frac\beta2=\sqrt{\frac{1-3/7}2}=\sqrt{\frac27}$.
:::
::::

::::zadanie{title="1.6" topics="funkcje"}
Przedstawić funkcję odwrotną do $f(x)=\sin x$ na $[\frac\pi2,\frac{3\pi}2]$ za pomocą a) $\arcsin x$, b) $\arccos x$.

:::wskazowka
Przesuń argument do przedziału „głównego”: dla $x\in[\frac\pi2,\frac{3\pi}2]$ mamy $\pi-x\in[-\frac\pi2,\frac\pi2]$ oraz $x-\frac\pi2\in[0,\pi]$.
:::

:::odpowiedz
a) $f^{-1}(y)=\pi-\arcsin y$, b) $f^{-1}(y)=\frac\pi2+\arccos y$, $y\in[-1,1]$.
:::

:::rozwiazanie
a) $y=\sin x=\sin(\pi-x)$, $\pi-x\in[-\frac\pi2,\frac\pi2]$, więc $\pi-x=\arcsin y$.

b) $y=\sin x=\cos\left(x-\frac\pi2\right)$, $x-\frac\pi2\in[0,\pi]$, więc $x-\frac\pi2=\arccos y$.

Zgodność: $\arcsin y+\arccos y=\frac\pi2$. Kontrola: $y=1\mapsto\frac\pi2$, $y=-1\mapsto\frac{3\pi}2$.
:::
::::

::::zadanie{title="1.7" topics="funkcje"}
Przedstawić funkcję odwrotną do $f(x)=\operatorname{tg}x$ na $[\frac{3\pi}4,\frac{5\pi}4]$ za pomocą $\operatorname{arctg}x$.

:::odpowiedz
$f^{-1}(y)=\pi+\operatorname{arctg}y$, $y\in[-1,1]$.
:::

:::rozwiazanie
$\operatorname{tg}$ ma okres $\pi$: $y=\operatorname{tg}x=\operatorname{tg}(x-\pi)$, a $x-\pi\in[-\frac\pi4,\frac\pi4]\subset(-\frac\pi2,\frac\pi2)$. Stąd $x-\pi=\operatorname{arctg}y$. Zbiór wartości: $\operatorname{tg}$ na $[-\frac\pi4,\frac\pi4]$ to $[-1,1]$.
:::
::::

::::zadanie{title="1.8" topics="funkcje"}
Narysować wykresy funkcji $f(x)=\arcsin(\sin x)$ i $g(x)=\sin(\arcsin x)$.

:::wskazowka
$\arcsin(\sin x)=x$ tylko dla $x\in[-\frac\pi2,\frac\pi2]$. Dla $x\in[\frac\pi2,\frac{3\pi}2]$ użyj zadania 1.6.
:::

:::rozwiazanie
$g(x)=x$ dla $x\in[-1,1]$ (dziedzina $\arcsin$), to odcinek prostej.

$f$ jest określona na $\mathbb R$, okresowa (okres $2\pi$) i „trójkątna” (piła symetryczna): $f(x)=x$ na $[-\frac\pi2,\frac\pi2]$, $f(x)=\pi-x$ na $[\frac\pi2,\frac{3\pi}2]$, dalej okresowo. Wartości w $[-\frac\pi2,\frac\pi2]$, wierzchołki w $(\frac\pi2+k\pi,\ (-1)^k\frac\pi2)$.
:::
::::
