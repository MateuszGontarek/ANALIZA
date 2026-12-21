---
title: Egzamin 25.01.2023 (termin 0)
source: Część teoretyczna, termin „zerowy” 25.01.2023
kind: egzamin
year: "2022/23"
---

::::pytanie{title="Zadanie 1" topics="ciagi,kresy" lectures="1,3"}
- (5p) Niech dany będzie ciąg rosnący i ograniczony o wyrazach $a_n$, $A$ – zbiór wyrazów. Czy wówczas $\lim a_n=\sup A$? Uzasadnić.
- (3p) Podać przykład ciągu zbieżnego, którego granica nie jest ani kresem górnym, ani dolnym zbioru wyrazów (podać kresy i granicę).

:::odpowiedz
**Tak** – to [Tw. 3.1](/wyklady/03#tw-3-1) wraz z dowodem (definicja supremum + monotoniczność).

**Przykład:** $a_n=\frac{(-1)^n}n$: wyrazy $-1,\frac12,-\frac13,\frac14,\dots$, więc $\sup A=\frac12$, $\inf A=-1$, $\lim a_n=0$.
:::
::::

::::pytanie{title="Zadanie 2" topics="pochodne" lectures="8"}
- (5p) Sformułować (wraz z założeniami) i udowodnić wzór na pochodną iloczynu funkcji.
- (2p) Czy iloczyn funkcji nieróżniczkowalnych w $x_0$ może być różniczkowalny w $x_0$?

:::odpowiedz
Wzór i dowód: [Tw. 8.2](/wyklady/08#tw-8-2).

**Tak.** $f(x)=g(x)=|x|$ nie są różniczkowalne w 0, a $f(x)g(x)=x^2$ jest. Inny: $f(x)=g(x)=\begin{cases}1,&x\ge0\\-1,&x<0\end{cases}$ – obie nieciągłe w 0, a $fg\equiv1$.
:::
::::

::::pytanie{title="Zadanie 3" topics="ekstrema,nierownosci" lectures="7,9"}
- (3p) Sformułować tw. Lagrange'a.
- (5p) Wyprowadzić z tw. Lagrange'a: jeśli $f$ ma ograniczoną pochodną na $(a,b)$, to $f$ spełnia na tym przedziale warunek Lipschitza.

:::odpowiedz
[Tw. 9.3](/wyklady/09#tw-9-3).

Niech $|f'(x)|\le L$ na $(a,b)$ i $x_1<x_2$ w $(a,b)$. $f$ jest różniczkowalna, więc ciągła na $[x_1,x_2]$ i różniczkowalna w $(x_1,x_2)$; z tw. Lagrange'a istnieje $c\in(x_1,x_2)$:
$$
|f(x_2)-f(x_1)|=|f'(c)|\,|x_2-x_1|\le L|x_2-x_1|.
$$
To jest warunek Lipschitza ze stałą $L$.
:::
::::

::::pytanie{title="Zadanie 4" topics="taylor" lectures="10"}
- (3p) Podać (wraz z założeniami) wzór Taylora z resztą Peano.
- (2p) Napisać setny wielomian Taylora dla $f(x)=2x^3+x+1$ w $x_0=0$.
- (2p) Wykazać: jeśli $f$ różniczkowalna na $\mathbb R$, istnieje $f''(0)$ i $f(0)=f'(0)=f''(0)=0$, to $\lim_{x\to0}\frac{f(x)}{x^2}=0$.

:::odpowiedz
[Tw. 10.3](/wyklady/10#tw-10-3). Setny wielomian Taylora w 0 to $2x^3+x+1$ (wielomian jest swoim własnym rozwinięciem). Granica – patrz [przykład w wykładzie 10](/wyklady/10): $f=R_2$ i $\frac{R_2(x)}{x^2}\to0$.
:::
::::
