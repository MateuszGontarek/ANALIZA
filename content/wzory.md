---
title: Wzory – pochodne funkcji elementarnych i ich odwracanie w całkach
---

Każdy wzór na pochodną czytany „od prawej do lewej” daje wzór na całkę. Naucz się tabeli pochodnych na pamięć, a całki podstawowe dostaniesz za darmo. Na dole strony jest **trening**: losowe pytania „policz pochodną” i „znajdź funkcję pierwotną”.

## 1. Funkcja wykładnicza i logarytm

| $f(x)$ | $f'(x)$ | dziedzina $f'$ |
|---|---|---|
| $a^x$ ($a>0$) | $a^x\ln a$ | $\mathbb R$ |
| $e^x$ | $e^x$ | $\mathbb R$ |
| $\ln x$ | $\frac1x$ | $x>0$ |
| $\ln\lvert x\rvert $ | $\frac1x$ | $x\ne0$ |
| $\log_a x$ | $\frac1{x\ln a}$ | $x>0$ |
| $x^\alpha$ | $\alpha x^{\alpha-1}$ | zależy od $\alpha$ |
| $x^x$ | $x^x(\ln x+1)$ | $x>0$ |

:::uwaga{title="Skąd się bierze ln a"}
$a^x=e^{x\ln a}$, więc z reguły łańcuchowej $(a^x)'=e^{x\ln a}\cdot\ln a=a^x\ln a$. Ta sama sztuczka działa dla $f(x)^{g(x)}=e^{g(x)\ln f(x)}$, np. $x^x$.
:::

## 2. Funkcje trygonometryczne

| $f(x)$ | $f'(x)$ | uwagi |
|---|---|---|
| $\sin x$ | $\cos x$ | |
| $\cos x$ | $-\sin x$ | |
| $\operatorname{tg}x$ | $\frac1{\cos^2x}=1+\operatorname{tg}^2x$ | $x\ne\frac\pi2+k\pi$ |
| $\operatorname{ctg}x$ | $-\frac1{\sin^2x}=-(1+\operatorname{ctg}^2x)$ | $x\ne k\pi$ |

:::uwaga{title="Zapamiętaj znaki"}
Pochodne funkcji zaczynających się na **„co”** ($\cos$, $\operatorname{ctg}$, $\arccos$, $\operatorname{arcctg}$) mają **minus**.
:::

## 3. Funkcje cyklometryczne

| $f(x)$ | $f'(x)$ | dziedzina $f$ | zbiór wartości $f$ |
|---|---|---|---|
| $\arcsin x$ | $\frac1{\sqrt{1-x^2}}$ ($\lvert x\rvert <1$) | $[-1,1]$ | $[-\frac\pi2,\frac\pi2]$ |
| $\arccos x$ | $-\frac1{\sqrt{1-x^2}}$ ($\lvert x\rvert <1$) | $[-1,1]$ | $[0,\pi]$ |
| $\operatorname{arctg}x$ | $\frac1{1+x^2}$ | $\mathbb R$ | $(-\frac\pi2,\frac\pi2)$ |
| $\operatorname{arcctg}x$ | $-\frac1{1+x^2}$ | $\mathbb R$ | $(0,\pi)$ |

:::metoda{title="Wyprowadzenie z twierdzenia o pochodnej funkcji odwrotnej"}
Jeśli $y=f^{-1}(x)$, to $(f^{-1})'(x)=\frac1{f'(y)}$.

- $y=\arcsin x$, czyli $x=\sin y$, $y\in(-\frac\pi2,\frac\pi2)$: $(\arcsin x)'=\frac1{\cos y}=\frac1{\sqrt{1-\sin^2y}}=\frac1{\sqrt{1-x^2}}$. Pierwiastek jest dodatni, bo $\cos y>0$ na tym przedziale.
- $y=\operatorname{arctg}x$, czyli $x=\operatorname{tg}y$: $(\operatorname{arctg}x)'=\frac1{1+\operatorname{tg}^2y}=\frac1{1+x^2}$.
- $\arccos x=\frac\pi2-\arcsin x$ oraz $\operatorname{arcctg}x=\frac\pi2-\operatorname{arctg}x$, stąd te same pochodne z minusem.
:::

## 4. Reguły różniczkowania

| reguła | wzór |
|---|---|
| iloczyn | $(fg)'=f'g+fg'$ |
| iloraz | $\left(\frac fg\right)'=\frac{f'g-fg'}{g^2}$ |
| złożenie | $(f(g(x)))'=f'(g(x))\cdot g'(x)$ |
| funkcja odwrotna | $(f^{-1})'(x)=\frac1{f'(f^{-1}(x))}$ |

:::przyklad{title="Reguła łańcuchowa z funkcjami cyklometrycznymi"}
- $(\arcsin 2x)'=\frac{2}{\sqrt{1-4x^2}}$
- $(\operatorname{arctg}x^2)'=\frac{2x}{1+x^4}$
- $(\operatorname{arctg}\frac1x)'=\frac{1}{1+\frac1{x^2}}\cdot\left(-\frac1{x^2}\right)=-\frac1{1+x^2}$, a więc dla $x>0$: $\operatorname{arctg}x+\operatorname{arctg}\frac1x=\frac\pi2$.
- $(3^{x^2})'=3^{x^2}\ln3\cdot2x$
:::

## 5. Odwracanie – całki podstawowe

Odczytujemy tabele pochodnych od prawej strony ($C$ – stała):

| całka | wynik | skąd |
|---|---|---|
| $\int x^\alpha\,dx$ ($\alpha\ne-1$) | $\frac{x^{\alpha+1}}{\alpha+1}+C$ | $(x^{\alpha+1})'=(\alpha+1)x^\alpha$ |
| $\int\frac{dx}x$ | $\ln\lvert x\rvert +C$ | $(\ln\lvert x\rvert )'=\frac1x$ |
| $\int a^x\,dx$ | $\frac{a^x}{\ln a}+C$ | $(a^x)'=a^x\ln a$ |
| $\int e^x\,dx$ | $e^x+C$ | |
| $\int\sin x\,dx$ | $-\cos x+C$ | |
| $\int\cos x\,dx$ | $\sin x+C$ | |
| $\int\frac{dx}{\cos^2x}$ | $\operatorname{tg}x+C$ | |
| $\int\frac{dx}{\sin^2x}$ | $-\operatorname{ctg}x+C$ | |
| $\int\frac{dx}{1+x^2}$ | $\operatorname{arctg}x+C$ | $=-\operatorname{arcctg}x+C'$ |
| $\int\frac{dx}{\sqrt{1-x^2}}$ | $\arcsin x+C$ | $=-\arccos x+C'$ |

:::uwaga{title="Dwie odpowiedzi – obie poprawne"}
$\int\frac{dx}{1+x^2}$ to $\operatorname{arctg}x+C$, ale też $-\operatorname{arcctg}x+C$. Różnią się o stałą ($\frac\pi2$), bo $\operatorname{arctg}x+\operatorname{arcctg}x=\frac\pi2$. Tak samo $\arcsin x=-\arccos x+\frac\pi2$.
:::

## 6. Odwracanie z przeskalowaniem – najczęstsze na egzaminie

:::metoda{title="Podstawienie liniowe"}
Jeśli $\int f(x)\,dx=F(x)+C$, to
$$
\int f(ax+b)\,dx=\frac1a F(ax+b)+C.
$$
Przykłady: $\int\cos5x\,dx=\frac15\sin5x+C$, $\int e^{-x}dx=-e^{-x}+C$, $\int2^{3x}dx=\frac{2^{3x}}{3\ln2}+C$, $\int\frac{dx}{\cos^2 2x}=\frac12\operatorname{tg}2x+C$.
:::

:::metoda{title="Wzory z parametrem a > 0"}
$$
\int\frac{dx}{a^2+x^2}=\frac1a\operatorname{arctg}\frac xa+C,\qquad\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C.
$$
Wyprowadzenie: wyciągnij $a^2$ przed nawias, np. $\frac1{a^2+x^2}=\frac1{a^2}\cdot\frac1{1+(x/a)^2}$, i użyj podstawienia liniowego.

Przykłady: $\int\frac{dx}{4+x^2}=\frac12\operatorname{arctg}\frac x2+C$, $\int\frac{dx}{\sqrt{9-x^2}}=\arcsin\frac x3+C$, $\int\frac{dx}{9+4x^2}=\frac16\operatorname{arctg}\frac{2x}3+C$.
:::

:::metoda{title="Uzupełnianie do kwadratu"}
Trójmian bez pierwiastków rzeczywistych sprowadzamy do $a^2+(x+p)^2$:
$$
\int\frac{dx}{x^2+2x+5}=\int\frac{dx}{(x+1)^2+4}=\frac12\operatorname{arctg}\frac{x+1}2+C.
$$
Pod pierwiastkiem: $4x-x^2=4-(x-2)^2$, więc $\int\frac{dx}{\sqrt{4x-x^2}}=\arcsin\frac{x-2}2+C$.
:::

:::metoda{title="Rozpoznawanie pochodnej wewnętrznej: ∫ f'(g)·g' = f(g)"}
Szukaj w całce funkcji $g$ wraz z jej pochodną $g'$:

- $\int\frac{f'(x)}{f(x)}dx=\ln|f(x)|+C$, np. $\int\frac{x}{1+x^2}dx=\frac12\ln(1+x^2)+C$, $\int\operatorname{tg}x\,dx=-\ln|\cos x|+C$, $\int\operatorname{ctg}x\,dx=\ln|\sin x|+C$
- $\int\frac{g'(x)}{1+g(x)^2}dx=\operatorname{arctg}g(x)+C$, np. $\int\frac{x\,dx}{1+x^4}=\frac12\operatorname{arctg}x^2+C$ ($g=x^2$), $\int\frac{e^x}{1+e^{2x}}dx=\operatorname{arctg}e^x+C$ ($g=e^x$), $\int\frac{\cos x}{1+\sin^2x}dx=\operatorname{arctg}(\sin x)+C$
- $\int\frac{g'(x)}{\sqrt{1-g(x)^2}}dx=\arcsin g(x)+C$, np. $\int\frac{dx}{x\sqrt{1-\ln^2x}}=\arcsin(\ln x)+C$ ($g=\ln x$)
- $\int g'(x)e^{g(x)}dx=e^{g(x)}+C$, np. $\int x^2e^{x^3}dx=\frac13e^{x^3}+C$
:::

:::uwaga{title="Sprawdzaj wynik różniczkując"}
Każdą całkę nieoznaczoną sprawdzisz w kilka sekund: policz pochodną wyniku i porównaj z funkcją podcałkową.
:::
