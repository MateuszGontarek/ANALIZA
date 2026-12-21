---
title: Przykładowy zestaw 2026/27 (od prowadzącego)
source: Wymagania na egzamin 2026/2027 – przykładowy zestaw (45 min)
kind: przykladowy
year: "2026/27"
---

::::pytanie{title="Pytanie 1" topics="kresy" lectures="1"}
Podać definicję kresu dolnego zbioru. Powołując się bezpośrednio na definicję uzasadnić, że liczba $0{,}99$ nie jest kresem dolnym zbioru $\left\{\left(1+\frac1n\right)^2:n\in\mathbb N\right\}$.

:::odpowiedz
**Definicja** ([wykład 1](/wyklady/01#kres-dolny)): $m=\inf A$ wtw (1) $\forall x\in A\ x\ge m$ oraz (2) $\forall\varepsilon>0\ \exists x\in A\ x<m+\varepsilon$.

Każdy element $A$ spełnia $(1+\frac1n)^2>1$. Weźmy $\varepsilon=0{,}01$. Warunek (2) wymagałby elementu $x\in A$ z $x<0{,}99+0{,}01=1$ – takiego nie ma. Zatem warunek (2) nie zachodzi i $0{,}99\ne\inf A$.
:::
::::

::::pytanie{title="Pytanie 2" topics="taylor" lectures="10"}
- (a) Podać (wraz z założeniami) wzór Taylora z resztą Peano.
- (b) Wykazać, że jeśli $f:\mathbb R\to\mathbb R$ jest różniczkowalna na $\mathbb R$, istnieje $f''(0)$ oraz $f(0)=f'(0)=f''(0)=0$, to $\lim_{x\to0}\frac{f(x)}{x^2}=0$.
- (c) Napisać setny wielomian Taylora dla funkcji $f(x)=2x^3+x+1$ w $x_0=5$.

:::odpowiedz
(a) [Tw. 10.3](/wyklady/10#tw-10-3).

(b) Założenia wzoru Peano dla $k=2$ są spełnione ($f'$ istnieje na $\mathbb R$, istnieje $f''(0)$). Zatem $f(x)=f(0)+f'(0)x+\frac{f''(0)}2x^2+R_2(x)=R_2(x)$, gdzie $\frac{R_2(x)}{x^2}\to0$. Stąd $\frac{f(x)}{x^2}=\frac{R_2(x)}{x^2}\to0$.

(c) Pochodne rzędu $\ge4$ są zerowe, więc wielomian Taylora stopnia 100 to sama funkcja zapisana w potęgach $(x-5)$: $f(5)=256$, $f'(5)=151$, $f''(5)=60$, $f'''(5)=12$:
$$
T_{100}(x)=256+151(x-5)+30(x-5)^2+2(x-5)^3.
$$
:::
::::

::::pytanie{title="Pytanie 3" topics="ciaglosc" lectures="7"}
Sformułować i udowodnić twierdzenie Weierstrassa.

:::odpowiedz
[Tw. 7.1](/wyklady/07#tw-7-1) – ograniczoność nie wprost przez Bolzano–Weierstrassa, osiąganie kresu przez funkcję pomocniczą $F(x)=\frac1{M-f(x)}$.
:::
::::
