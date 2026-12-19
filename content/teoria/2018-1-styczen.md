---
title: Egzamin 31.01.2018 (termin 1)
source: Część teoretyczna, I termin 31.01.2018
kind: egzamin
year: "2017/18"
---

::::pytanie{title="Zadanie 1" topics="ciagi" lectures="2,3"}
- (2p) Definicja granicy ciągu.
- (2p) Korzystając z definicji wykazać, że 1 nie jest granicą $a_n=(-1)^n$.
- (2p) Tw. Bolzano–Weierstrassa.
- (2p) Przykład ciągu, dla którego teza tego twierdzenia nie zachodzi.

:::odpowiedz
Negacja definicji: $\exists\varepsilon>0\ \forall n_0\ \exists n>n_0\ |a_n-1|\ge\varepsilon$. Weźmy $\varepsilon=1$: dla dowolnego $n_0$ istnieje nieparzyste $n>n_0$, a wtedy $|a_n-1|=|-1-1|=2\ge1$.

[Tw. 3.4](/wyklady/03#tw-3-4). Przykład: $a_n=n$ – nieograniczony, każdy podciąg dąży do $+\infty$, więc nie ma podciągu zbieżnego (do granicy skończonej).
:::
::::

::::pytanie{title="Zadanie 2" topics="ekstrema" lectures="9"}
- (6p) Sformułować i udowodnić tw. Rolle'a.
- (2p) Czy $f(x)=\sqrt[3]{x^2}$ spełnia na $[-1,1]$ założenia tego twierdzenia?

:::odpowiedz
[Tw. 9.2](/wyklady/09#tw-9-2).

**Nie.** $f$ jest ciągła na $[-1,1]$ i $f(-1)=f(1)=1$, ale nie jest różniczkowalna w $0\in(-1,1)$: $\frac{f(h)-f(0)}h=h^{-1/3}\to\pm\infty$. (Teza zresztą też nie zachodzi: $f'(x)=\frac2{3\sqrt[3]x}\ne0$.)
:::
::::

::::pytanie{title="Zadanie 3" topics="pochodne" lectures="8"}
- (2p) Twierdzenie o pochodnej funkcji złożonej.
- (4p) Wzór na pochodną iloczynu – sformułowanie i dowód.

:::odpowiedz
[Tw. 8.3](/wyklady/08#tw-8-3), [Tw. 8.2](/wyklady/08#tw-8-2).
:::
::::

::::pytanie{title="Zadanie 4" topics="taylor,calki" lectures="10,15"}
- (3p) Wzór Taylora z resztą Lagrange'a (z założeniami).
- (2p) Główne twierdzenie rachunku całkowego.
- (3p) Wyznaczyć pochodną $g(x)=\int_0^x\sqrt{1+t^2}\,dt$, $x>0$.

:::odpowiedz
[Tw. 10.4](/wyklady/10#tw-10-4).

**GTRC** *(wykład 15 – do potwierdzenia)*: jeśli $f$ jest ciągła na $[a,b]$, to $F(x)=\int_a^xf(t)\,dt$ jest różniczkowalna na $[a,b]$ i $F'(x)=f(x)$; ponadto dla dowolnej funkcji pierwotnej $\Phi$: $\int_a^bf=\Phi(b)-\Phi(a)$.

$g'(x)=\sqrt{1+x^2}$ (funkcja podcałkowa ciągła).
:::
::::
