---
title: Egzamin 31.01.2026 (termin 0)
source: Część teoretyczna, 31.01.2026 (odczytane ze zdjęć pracy)
kind: egzamin
year: "2025/26"
---

::::pytanie{title="Pytanie 1" topics="ciagi,kresy" lectures="2,3,4"}
- (1p) Podać definicję ciągu ograniczonego z góry.
- (4p) Udowodnić, że ciąg $a_n=\left(1+\frac1n\right)^n$ jest ograniczony z góry.
- (2p) Wiemy, że $\liminf_{n\to\infty}b_n=5$. Czy ciąg $\{b_n\}$ musi być ograniczony z góry? Odpowiedź uzasadnić podając dowód lub kontrprzykład.

:::odpowiedz
**Definicja:** $\{a_n\}$ jest ograniczony z góry, gdy $\exists M\in\mathbb R\ \forall n\in\mathbb N\ a_n\le M$.

**Ograniczoność przez 3** – dwumian Newtona i $\binom nk\frac1{n^k}\le\frac1{k!}\le\frac1{2^{k-1}}$, potem suma ciągu geometrycznego: $a_n\le1+\sum_{k=1}^n\frac1{2^{k-1}}<3$. Pełny dowód: [Fakt z wykładu 3](/wyklady/03#fakt-e-rosnacy).

**$\liminf b_n=5$ nie daje ograniczoności z góry.** Kontrprzykład: $b_n=5$ dla $n$ parzystych, $b_n=n$ dla $n$ nieparzystych. Punkty skupienia ciągu to $5$ i $+\infty$, więc $\liminf b_n=5$, a ciąg nie jest ograniczony z góry.

⚠️ Uwaga z oceny: nie wolno pisać „$\lim b_n=+\infty$ dla $n$ nieparzystych” – granica dotyczy całego ciągu; mówimy o **podciągu** $b_{2k+1}\to+\infty$.
:::
::::

::::pytanie{title="Pytanie 2" topics="ekstrema,ciaglosc" lectures="7,9"}
- (2p) Podać twierdzenie Rolle'a.
- (3p) Podać twierdzenie Lagrange'a i udowodnić je, korzystając z twierdzenia Rolle'a.
- (3p) Co znaczy, że funkcja $f:[0,1]\to\mathbb R$ ma własność Darboux? Podać przykład funkcji $f:[0,1]\to\mathbb R$ (wzór lub wykres), która nie ma własności Darboux.

:::odpowiedz
**Rolle** i **Lagrange** z dowodem: [Tw. 9.2](/wyklady/09#tw-9-2), [Tw. 9.3](/wyklady/09#tw-9-3) (funkcja pomocnicza $F(x)=f(x)-\frac{f(b)-f(a)}{b-a}(x-a)-f(a)$).

**Własność Darboux:** $f$ ma własność Darboux na $[0,1]$, jeśli dla dowolnych $a<b$ z $[0,1]$ i dowolnego $c$ leżącego między $f(a)$ i $f(b)$ istnieje $x\in[a,b]$ takie, że $f(x)=c$ (funkcja „nie przeskakuje” wartości).

⚠️ To **nie** jest to samo co twierdzenie Darboux – ciągłość jest warunkiem wystarczającym, a nie definicją (za to w ocenianej pracy odjęto punkty).

**Przykład bez własności Darboux:** $f(x)=0$ dla $x\in[0,\frac12)$, $f(x)=1$ dla $x\in[\frac12,1]$. Dla $c=\frac12$ nie ma $x$ z $f(x)=\frac12$.
:::
::::

::::pytanie{title="Pytanie 3" topics="ekstrema,ciaglosc" lectures="5,9"}
- (2p) Niech $f:\mathbb R\to\mathbb R$. Podać definicję maksimum lokalnego w punkcie $x_0\in\mathbb R$.
- (2p) Niech $f$ ma w $x_0$ maksimum lokalne. Czy stąd wynika, że $f$ musi być ciągła w $x_0$? Uzasadnić kontrprzykładem lub twierdzeniem.
- (4p) Podać i udowodnić warunek konieczny istnienia maksimum lokalnego.

:::odpowiedz
**Definicja:** $\exists\delta>0\ \forall x\in(x_0-\delta,x_0+\delta)\ f(x_0)\ge f(x)$.

**Nie musi być ciągła.** $f(0)=1$, $f(x)=0$ dla $x\ne0$: maksimum lokalne w 0, a $\lim_{x\to0}f(x)=0\ne f(0)$. (Typowy błąd: zakładanie, że $f'(x_0)$ istnieje – w treści nie ma takiego założenia.)

**Warunek konieczny (lemat Fermata):** jeśli $f$ jest różniczkowalna w $x_0$ i ma tam ekstremum lokalne, to $f'(x_0)=0$. Dowód przez granice jednostronne ilorazu różnicowego: [Tw. 9.1](/wyklady/09#tw-9-1).
:::
::::

::::pytanie{title="Pytanie 4" topics="calki" lectures="12,13"}
- (5p) Podać podstawienie uniwersalne. Wyprowadzić wzory na $dx$ i $\sin x$ w tym podstawieniu. Następnie obliczyć $\displaystyle\int\frac{dx}{2+2\sin x}$.
- (2p) Podać, wraz z założeniami, wzór na całkowanie przez części.

:::odpowiedz
**Podstawienie uniwersalne:** $t=\operatorname{tg}\frac x2$, $x\in(-\pi,\pi)$. Wtedy $x=2\operatorname{arctg}t$, $dx=\frac{2\,dt}{1+t^2}$,
$$
\sin x=\frac{2\sin\frac x2\cos\frac x2}{\sin^2\frac x2+\cos^2\frac x2}=\frac{2t}{1+t^2},\qquad\cos x=\frac{1-t^2}{1+t^2}.
$$

**Całka:**
$$
\int\frac{dx}{2+2\sin x}=\int\frac{1}{2+\frac{4t}{1+t^2}}\cdot\frac{2\,dt}{1+t^2}=\int\frac{dt}{t^2+2t+1}=\int\frac{dt}{(t+1)^2}=-\frac1{t+1}+C=-\frac1{\operatorname{tg}\frac x2+1}+C.
$$

**Całkowanie przez części:** jeśli $f,g$ są różniczkowalne na przedziale $I$ i funkcja $f'g$ ma funkcję pierwotną na $I$ (np. gdy $f',g'$ są ciągłe), to $fg'$ ma funkcję pierwotną i
$$
\int f(x)g'(x)\,dx=f(x)g(x)-\int f'(x)g(x)\,dx.
$$
:::
::::
