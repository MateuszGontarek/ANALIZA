---
title: Zestaw 2 – Indukcja, nierówności, kresy zbiorów
source: Zadania z AM1, zestaw 2 (ćwiczenia)
kind: zestaw
---

::::zadanie{title="2.1" topics="nierownosci" lectures="1"}
Udowodnić nierówności: $|x+y|\le|x|+|y|$, $\ \big||x|-|y|\big|\le|x-y|$.

:::wskazowka
Pierwsza: $-|x|\le x\le|x|$ i to samo dla $y$ – dodaj stronami. Druga: zapisz $x=(x-y)+y$ i użyj pierwszej.
:::

:::rozwiazanie
$-|x|\le x\le|x|$, $-|y|\le y\le|y|$, więc $-(|x|+|y|)\le x+y\le|x|+|y|$, czyli $|x+y|\le|x|+|y|$.

$|x|=|(x-y)+y|\le|x-y|+|y|$, więc $|x|-|y|\le|x-y|$. Zamieniając rolami: $|y|-|x|\le|x-y|$. Razem $\big||x|-|y|\big|\le|x-y|$.
:::
::::

::::zadanie{title="2.2" topics="indukcja" lectures="1"}
Stosując indukcję, udowodnić: (a) $\forall n\ge3:\ 2n+1\le2^n$, (b) $\forall n\in\mathbb N:\ 7\mid\left(10^{3n+1}-3(-1)^n\right)$.

:::wskazowka
(b) Krok: $10^{3(n+1)+1}=1000\cdot10^{3n+1}$ i $1000=7\cdot143-1$, czyli $1000\equiv-1\pmod 7$.
:::

:::rozwiazanie
(a) $n=3$: $7\le8$. Krok: $2(n+1)+1=(2n+1)+2\le2^n+2\le2^n+2^n=2^{n+1}$ (bo $2^n\ge2$).

(b) $n=1$: $10^4+3=10003=7\cdot1429$. Niech $a_n=10^{3n+1}-3(-1)^n$ i $7\mid a_n$. Wtedy
$$
a_{n+1}=1000\cdot10^{3n+1}+3(-1)^n=1000\,a_n+3000(-1)^n+3(-1)^n=1000\,a_n+3003(-1)^n,
$$
a $3003=7\cdot429$. Zatem $7\mid a_{n+1}$.
:::
::::

::::zadanie{title="2.3" topics="indukcja,nierownosci" lectures="1"}
Niech $n>1$. Udowodnić $(1+x_1)\cdots(1+x_n)>1+x_1+\dots+x_n$ dla $x_i$ tego samego znaku, $x_i\ne0$, $x_i>-1$. Wyprowadzić nierówność Bernoulliego $(1+x)^n\ge1+nx$ dla $x>-1$. Kiedy jest ostra?

:::wskazowka
Indukcja; w kroku pomnóż przez $1+x_{n+1}>0$ i zauważ, że $x_{n+1}(x_1+\dots+x_n)>0$ (ten sam znak).
:::

:::odpowiedz
Bernoulli jest ostra dla $n\ge2$ i $x\ne0$ ($x>-1$).
:::

:::rozwiazanie
$n=2$: $(1+x_1)(1+x_2)=1+x_1+x_2+x_1x_2>1+x_1+x_2$, bo $x_1x_2>0$.

Krok: $P_{n+1}=P_n(1+x_{n+1})>(1+S_n)(1+x_{n+1})=1+S_n+x_{n+1}+x_{n+1}S_n>1+S_{n+1}$, gdzie użyliśmy $1+x_{n+1}>0$ oraz $x_{n+1}S_n>0$.

Bernoulli: kładziemy $x_1=\dots=x_n=x$. Dla $x\ne0$, $n\ge2$ dostajemy nierówność ostrą; dla $x=0$ lub $n=1$ – równość.
:::
::::

::::zadanie{title="2.4" topics="indukcja" lectures="1"}
Udowodnić wzór dwumianowy $(a+b)^n=\sum_{k=0}^n\binom nk a^{n-k}b^k$.

:::wskazowka
Indukcja i tożsamość Pascala $\binom nk+\binom n{k-1}=\binom{n+1}k$.
:::

:::rozwiazanie
$n=1$: $a+b$. Krok:
$$
(a+b)^{n+1}=(a+b)\sum_{k=0}^n\binom nk a^{n-k}b^k=\sum_{k=0}^n\binom nk a^{n+1-k}b^k+\sum_{k=1}^{n+1}\binom n{k-1}a^{n+1-k}b^k.
$$
Łącząc wyrazy przy $a^{n+1-k}b^k$ dla $1\le k\le n$: $\binom nk+\binom n{k-1}=\binom{n+1}k$; skrajne wyrazy to $a^{n+1}$ i $b^{n+1}$. Otrzymujemy $\sum_{k=0}^{n+1}\binom{n+1}k a^{n+1-k}b^k$.
:::
::::

::::zadanie{title="2.5" topics="kresy" lectures="1"}
Korzystając z definicji, wyznaczyć kresy zbiorów (a) $\{4+\frac1n:\ n\in\mathbb N\}$, (b) $\{\frac x{x^2+1}:\ x\in\mathbb R_+\}$. Czy kresy należą do zbiorów?

:::wskazowka
Zgadnij kres, potem sprawdź dwa warunki definicji: (1) jest ograniczeniem, (2) każde mniejsze (większe) nie jest – tu przyda się zasada Archimedesa. (b) $\frac x{x^2+1}\le\frac12\iff(x-1)^2\ge0$.
:::

:::odpowiedz
(a) $\sup=5\in A$ (to max), $\inf=4\notin A$. (b) $\sup=\frac12\in B$ ($x=1$), $\inf=0\notin B$.
:::

:::rozwiazanie
(a) $4<4+\frac1n\le5$. Dla $\varepsilon>0$ z Archimedesa istnieje $n>\frac1\varepsilon$, wtedy $4+\frac1n<4+\varepsilon$ – więc $\inf=4$, nieosiągany. $5$ jest osiągane dla $n=1$.

(b) $0<\frac x{x^2+1}\le\frac12$, równość dla $x=1$, więc $\sup=\max=\frac12$. Dla $\varepsilon\in(0,1)$ weź $x>\frac1\varepsilon$: $\frac x{x^2+1}<\frac1x<\varepsilon$. Zatem $\inf=0$ i $0\notin B$.
:::
::::

::::zadanie{title="2.6" topics="kresy" lectures="1"}
Udowodnić, że dla niepustych, ograniczonych z góry $A,B\subset\mathbb R$: $\sup(A+B)=\sup A+\sup B$. Jaki jest $\sup(A\cup B)$?

:::wskazowka
Ograniczenie: $a+b\le\sup A+\sup B$. Najmniejsze: dla $\varepsilon>0$ weź $a>\sup A-\frac\varepsilon2$, $b>\sup B-\frac\varepsilon2$.
:::

:::odpowiedz
$\sup(A\cup B)=\max\{\sup A,\sup B\}$.
:::

:::rozwiazanie
Niech $\alpha=\sup A$, $\beta=\sup B$. Dla $a\in A$, $b\in B$: $a+b\le\alpha+\beta$. Dla $\varepsilon>0$ istnieją $a>\alpha-\frac\varepsilon2$, $b>\beta-\frac\varepsilon2$, więc $a+b>\alpha+\beta-\varepsilon$. Z charakteryzacji kresu: $\sup(A+B)=\alpha+\beta$.

$A\cup B$: $M=\max\{\alpha,\beta\}$ ogranicza oba zbiory; jeśli np. $M=\alpha$, to dla $\varepsilon>0$ istnieje $a\in A\subset A\cup B$, $a>\alpha-\varepsilon$.
:::
::::

::::zadanie{title="2.7" topics="kresy" lectures="1"}
Udowodnić, że dla niepustego, ograniczonego $A\subset\mathbb R$: $\inf(-A)=-\sup A$.

:::rozwiazanie
Niech $s=\sup A$. Dla $a\in A$: $a\le s\Rightarrow -a\ge-s$, więc $-s$ ogranicza $-A$ z dołu. Dla $\varepsilon>0$ istnieje $a\in A$, $a>s-\varepsilon$, czyli $-a<-s+\varepsilon$ i $-a\in-A$. Zatem $\inf(-A)=-s$.
:::
::::

::::zadanie{title="2.8" topics="kresy" lectures="1"}
Dla ograniczonych $f,g:A\to\mathbb R$ udowodnić: (a) $\sup(f+g)\le\sup f+\sup g$, (b) $|\sup f-\sup g|\le\sup|f-g|$. Podać przykłady, gdy nierówności są ostre.

:::wskazowka
(b) $f=(f-g)+g\le\sup|f-g|+\sup g$ – weź sup po lewej stronie, potem zamień rolami $f$ i $g$.
:::

:::rozwiazanie
(a) $f(x)+g(x)\le\sup f+\sup g$ dla każdego $x$, więc też sup lewej strony.

(b) $f(x)=f(x)-g(x)+g(x)\le\sup|f-g|+\sup g$, więc $\sup f-\sup g\le\sup|f-g|$; symetrycznie $\sup g-\sup f\le\sup|f-g|$.

Przykłady na $A=[0,1]$: (a) $f(x)=x$, $g(x)=-x$: $\sup(f+g)=0<1+0$. (b) $f(x)=x$, $g(x)=1-x$: $|1-1|=0<\sup|2x-1|=1$.
:::
::::
