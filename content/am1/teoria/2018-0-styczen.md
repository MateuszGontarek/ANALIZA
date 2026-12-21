---
title: Egzamin 25.01.2018 (termin 0, obie grupy)
source: Część teoretyczna, termin „zerowy” 25.01.2018
kind: egzamin
year: "2017/18"
---

::::pytanie{title="Zadanie 1" topics="ciagi,kresy" lectures="1,2,3"}
- (2p) Definicja granicy niewłaściwej $+\infty$ ciągu (gr. B: granicy ciągu).
- (2p) Definicja kresu górnego (gr. B: dolnego) zbioru.
- (4p) Wykazać, że jeśli $\{a_n\}$ jest ograniczony z góry i rosnący, to $\lim a_n=\sup\{a_n:n\in\mathbb N\}$.

:::odpowiedz
[Granica niewłaściwa](/wyklady/02#granica-niewlasciwa), [granica](/wyklady/02#granica-ciagu), [sup](/wyklady/01#kres-gorny), [inf](/wyklady/01#kres-dolny). Dowód: [Tw. 3.1](/wyklady/03#tw-3-1).
:::
::::

::::pytanie{title="Zadanie 2" topics="ciaglosc,nierownosci" lectures="7,9"}
- (2p) Definicja jednostajnej ciągłości.
- (1p) Czy funkcja jednostajnie ciągła musi być ograniczona?
- (3p) Czy funkcja o ograniczonej pochodnej musi być jednostajnie ciągła?
- (3p) Czy funkcja jednostajnie ciągła i różniczkowalna musi mieć ograniczoną pochodną?

:::odpowiedz
[Definicja](/wyklady/07#jednostajna-ciaglosc).

**Nie**: $f(x)=x$ na $\mathbb R$ ($\delta=\varepsilon$), nieograniczona.

**Tak** (na przedziale): jeśli $|f'|\le L$, to z tw. Lagrange'a $|f(x)-f(y)|\le L|x-y|$ – warunek Lipschitza ⇒ jednostajna ciągłość ($\delta=\varepsilon/L$).

**Nie**: $f(x)=\sqrt x$ na $(0,1)$ jest jednostajnie ciągła (rozszerza się do funkcji ciągłej na $[0,1]$ – tw. Cantora), a $f'(x)=\frac1{2\sqrt x}\to+\infty$ przy $x\to0^+$.
:::
::::

::::pytanie{title="Zadanie 3" topics="ekstrema" lectures="9,11"}
- (2p) Definicja minimum (gr. B: maksimum) lokalnego.
- (5p) Sformułować i udowodnić warunek wystarczający istnienia minimum (gr. B: maksimum) lokalnego w terminach drugiej pochodnej.

:::odpowiedz
[Definicja](/wyklady/09#ekstremum-lokalne), [Tw. 11.1](/wyklady/11#tw-11-1) z dowodem.
:::
::::

::::pytanie{title="Zadanie 4" topics="taylor" lectures="10"}
- Gr. A: (3p) wzór Taylora z resztą Lagrange'a (z założeniami); (3p) napisać go dla $f(x)=\ln x$, $x_0=1$, $k=2$. Dla jakich $x$ zachodzi?
- Gr. B: (3p) wzór Taylora z resztą Peano; (3p) napisać go dla $f(x)=\frac1x$, $x_0=1$, $k=2$. Dla jakich $x$?

:::odpowiedz
**Gr. A.** $f'=\frac1x$, $f''=-\frac1{x^2}$, $f'''=\frac2{x^3}$:
$$
\ln x=(x-1)-\frac{(x-1)^2}2+\frac{(x-1)^3}{3c^3},\qquad c\text{ między }1\text{ i }x,
$$
dla każdego $x>0$ (dziedzina; $(0,\infty)$ jest przedziałem zawierającym 1).

**Gr. B.** $f(1)=1$, $f'(1)=-1$, $f''(1)=2$:
$$
\frac1x=1-(x-1)+(x-1)^2+o((x-1)^2)\quad(x\to1),
$$
wzór zachodzi dla $x>0$.
:::
::::
