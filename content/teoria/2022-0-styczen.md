---
title: Egzamin 0 z teorii, 29.01.2022
source: Moodle, termin 0 (2021/22)
kind: egzamin
year: "2021/22"
---

::::pytanie{title="Pytanie 1" topics="ciagi,ciaglosc,pochodne,calki" lectures="2,5,8,12"}
- (a) (4p) $\lim a_n=5$. Czy $\{a_n\}$ musi być ograniczony? Kontrprzykład lub twierdzenie z dowodem.
- (b) (4p) $\lim a_n=5$. Czy $\{a_n\}$ musi być monotoniczny?
- (c) (6p) Obliczyć $\int\sqrt{6+2x+x^2}\,dx$ (podstawowe wzory, przez części, podstawienie).
- (d) (4p) Definicja Cauchy'ego ciągłości $f:\mathbb R\to\mathbb R$ w $x_0=5$. Czy funkcja ciągła w 5 musi być tam różniczkowalna?

:::odpowiedz
(a) **Tak**, [Tw. 2.2](/wyklady/02#tw-2-2) z dowodem.

(b) **Nie**: $a_n=5+\frac{(-1)^n}n\to5$, ale wyrazy na przemian rosną i maleją.

(c) $6+2x+x^2=(x+1)^2+5$. Podstawiamy $t=x+1$ i korzystamy ze wzoru (wyprowadzanego przez części): $\int\sqrt{t^2+K}\,dt=\frac t2\sqrt{t^2+K}+\frac K2\ln\left|t+\sqrt{t^2+K}\right|+C$:
$$
\int\sqrt{x^2+2x+6}\,dx=\frac{x+1}2\sqrt{x^2+2x+6}+\frac52\ln\left(x+1+\sqrt{x^2+2x+6}\right)+C.
$$

(d) $\forall\varepsilon>0\ \exists\delta>0\ \forall x\ \ |x-5|<\delta\Rightarrow|f(x)-f(5)|<\varepsilon$. **Nie musi**: $f(x)=|x-5|$ jest ciągła w 5, ale $f'_-(5)=-1\ne1=f'_+(5)$.
:::
::::

::::pytanie{title="Pytanie 2 (wielokrotny wybór)" topics="ciagi" lectures="2,4"}
Wiemy, że $\lim a_n=0$. Które zdania są prawdziwe?
- (a) Może być $\limsup a_n>\liminf a_n$.
- (b) $\forall\varepsilon>0\ \exists n_0\ \forall n\ge n_0\ \varepsilon>a_n$.
- (c) $\exists n_0\ \forall\varepsilon>0\ \forall n\ge n_0\ \varepsilon>a_n$.
- (d) Jeśli $\{b_n\}$ jest dowolnym ciągiem liczb rzeczywistych, to $\lim a_nb_n=0$.

:::odpowiedz
Prawdziwe tylko **(b)** – wynika z definicji granicy ($a_n\le|a_n|<\varepsilon$).
- (a) fałsz: dla ciągu zbieżnego $\limsup=\liminf=\lim$.
- (c) fałsz: oznaczałoby $a_n\le0$ od pewnego miejsca, a np. $a_n=\frac1n$.
- (d) fałsz: $a_n=\frac1n$, $b_n=n$ daje $a_nb_n=1$. Potrzebna ograniczoność $b_n$ ([wniosek](/wyklady/02#wniosek-zero-ogr)).
:::
::::

::::pytanie{title="Pytanie 3 (P/F)" topics="calki" lectures="12,15"}
Funkcja $f(x)=\exp(-x^2)$ ma funkcję pierwotną.

:::odpowiedz
**Prawda** – każda funkcja ciągła określona na przedziale ma funkcję pierwotną (choć nie da się jej wyrazić przez funkcje elementarne).
:::
::::

::::pytanie{title="Pytanie 4 (wielokrotny wybór)" topics="ekstrema,wypuklosc" lectures="9,11"}
Które zdania są prawdziwe?
- (a) Jeśli $f'(0)=f''(0)=0$, to $f$ nie ma w 0 ekstremum lokalnego właściwego.
- (b) Jeśli $f''(x)>0$ dla $x\in\mathbb R$, to $f(x)>f'(0)x+f(0)$ dla $x\ne0$.
- (c) Jeśli $f$ ma w 0 minimum lokalne właściwe, to $f'(0)=0$.

:::odpowiedz
Prawdziwe tylko **(b)**: $f''>0$ ⇒ $f$ ściśle wypukła ⇒ wykres leży ściśle nad styczną ([Tw. 11.6](/wyklady/11#tw-11-6)).
- (a) fałsz: $f(x)=x^4$ ma minimum właściwe w 0.
- (c) fałsz: $f(x)=|x|$ (nie jest różniczkowalna w 0); lemat Fermata wymaga różniczkowalności.
:::
::::

::::pytanie{title="Pytanie 5" topics="taylor" lectures="10"}
We wzorze Maclaurina z resztą Peano i $n=2$ dla $f(x)=\sin(x^2)$: jaki jest współczynnik przy $x$, a jaki przy $x^2$?

:::odpowiedz
$\sin(x^2)=x^2+o(x^2)$ (bo $\sin u=u+o(u)$, a $o(x^2)$ dla $u=x^2$). Współczynnik przy $x$: **0**, przy $x^2$: **1**.
:::
::::
