---
title: Ściąga – metody do części zadaniowej
---

Typowe zadania z egzaminów (2016–2023) i przepisy, jak je rozwiązywać. Przy każdej metodzie odnośnik do zadań, gdzie ją przećwiczysz.

## 1. Granice ciągów

:::metoda{title="Wyciąganie dominującego składnika"}
$\frac{\text{wielomian}}{\text{wielomian}}$, $\sqrt[n]{a^n+b^n}$: wyciągamy najszybciej rosnący wyraz. Hierarchia: $\ln n\ll n^\alpha\ll a^n\ll n!\ll n^n$.
Przykład: $\sqrt[n]{5^n-3^n}=5\sqrt[n]{1-(3/5)^n}\to5$.
:::

:::metoda{title="Twierdzenie o trzech ciągach"}
Szacujemy z obu stron prostszymi ciągami o tej samej granicy. Przydatne: $\ln y\le y-1$, $\ln n<2\sqrt n$, $|\sin|\le1$, $\sqrt[n]{c}\to1$, $\sqrt[n]n\to1$, $\sqrt[n]{n^k}\to1$.
:::

:::metoda{title="Symbol 1^∞ i liczba e"}
$\left(1+\frac1{a_n}\right)^{a_n}\to e$ gdy $a_n\to\pm\infty$. Ogólnie $f^g=e^{g\ln f}$ i liczymy granicę $g\ln f$ (często z $\ln(1+u)\sim u$).
:::

:::metoda{title="Ciąg rekurencyjny aₙ₊₁ = φ(aₙ)"}
1. Znajdź kandydata: $g=\varphi(g)$.
2. Indukcyjnie: ograniczoność (np. $a_n<g$) i monotoniczność (np. $a_n<a_{n+1}$ – jeśli $\varphi$ jest rosnąca, wystarczy sprawdzić $a_1<a_2$).
3. Tw. o ciągu monotonicznym i ograniczonym ⇒ zbieżność.
4. Przejdź do granicy w rekurencji i wybierz właściwy pierwiastek.

Ćwiczenia: [2023 t2 z1](/zadania/egz-2023-2), [2019 gr A z1](/zadania/egz-2019-1a), [2019 gr B z1](/zadania/egz-2019-1b), [2016 z4](/zadania/egz-2016).
:::

## 2. Granice funkcji

:::metoda{title="Reguła de l'Hospitala"}
Tylko dla $\frac00$ i $\frac\infty\infty$; inne symbole przekształcamy: $0\cdot\infty=\frac{0}{1/\infty}$, $\infty-\infty$ – wspólny mianownik, $1^\infty,0^0,\infty^0$ – przez $e^{g\ln f}$. Zawsze sprawdź, że granica $\frac{f'}{g'}$ **istnieje**.
:::

:::metoda{title="Rozwinięcia Taylora (reszta Peano)"}
Najszybsze przy różnicach typu $e^x\sin x-x-x^2$. Rozwijamy do pierwszego niezerowego wyrazu w liczniku/mianowniku:
$e^x=1+x+\frac{x^2}2+\frac{x^3}6$, $\sin x=x-\frac{x^3}6$, $\cos x=1-\frac{x^2}2+\frac{x^4}{24}$, $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3$, $(1+x)^\alpha=1+\alpha x+\binom\alpha2x^2$, $\arcsin x=x+\frac{x^3}6$, $\operatorname{tg}x=x+\frac{x^3}3$, $\operatorname{arctg}x=x-\frac{x^3}3$.

W $\pm\infty$ podstaw $u=\frac1x\to0$.
:::

:::metoda{title="Asymptoty"}
- pionowe: w punktach brzegowych dziedziny liczymy granice jednostronne – asymptota, gdy któraś jest $\pm\infty$;
- ukośne/poziome: $a=\lim_{x\to\pm\infty}\frac{f(x)}x$, $b=\lim_{x\to\pm\infty}(f(x)-ax)$ – osobno w $+\infty$ i $-\infty$.

Ćwiczenia: [2019 gr A z3](/zadania/egz-2019-1a), [zestaw 6.7](/zadania/zestaw-06).
:::

## 3. Ciągłość i różniczkowalność „z parametrami”

:::metoda{title="Funkcja sklejana"}
1. Poza punktami sklejenia – różniczkowalna jako złożenie funkcji elementarnych.
2. W punkcie sklejenia najpierw **ciągłość** (granice jednostronne = wartość), potem **pochodne jednostronne** z definicji (iloraz różnicowy!), nie przez wzór na pochodną kawałka.

Ćwiczenie: [2023 t2 z3](/zadania/egz-2023-2).
:::

## 4. Jednostajna ciągłość

:::metoda{title="Jak wykazać / obalić"}
- **TAK:** ograniczona pochodna ⇒ Lipschitz ⇒ jednostajna ciągłość; albo tw. Cantora (ciągła na $[a,b]$); albo funkcja ciągła na $(a,b)$ z skończonymi granicami na końcach.
- **NIE:** dwa ciągi $x_n-y_n\to0$ z $f(x_n)-f(y_n)\not\to0$ (np. przy $\frac1x$ w 0 lub $x^2$ w $\infty$).

Ćwiczenia: [2023 t1 z2](/zadania/egz-2023-1), [2021 p1](/zadania/egz-2021-1), [zestaw 6](/zadania/zestaw-06).
:::

## 5. Nierówności

:::metoda{title="Przez wzór Taylora"}
Rozwiń $f$ w $x_0=0$ z resztą Lagrange'a do odpowiedniego stopnia i zbadaj **znak reszty** dla danych $x$ (punkt pośredni $c$ leży między 0 a $x$).
Ćwiczenia: [2023 t1 z3](/zadania/egz-2023-1), [2019 t2 z3](/zadania/egz-2019-2), [2019 t3 z3](/zadania/egz-2019-3).
:::

:::metoda{title="Przez monotoniczność"}
$\varphi=L-P$, sprawdź $\varphi(0)=0$ i $\varphi'>0$ dla $x>0$ ⇒ $\varphi>0$. Albo Lagrange: $|f(x)-f(y)|=|f'(c)||x-y|$.
:::

## 6. Wzór Taylora – szacowanie błędu

:::metoda{title="Przepis"}
1. Policz pochodne do rzędu $k+1$.
2. $R_k(x)=\frac{f^{(k+1)}(c)}{(k+1)!}(x-x_0)^{k+1}$, $c$ między $x_0$ i $x$.
3. Oszacuj $|f^{(k+1)}(c)|$ przez maksimum na przedziale, w którym może leżeć $c$.
4. Jeśli wyraz rzędu $k+1$ w rozwinięciu jest zerowy (np. $\cos$, $\sin$), weź resztę o rząd wyższą – lepsze oszacowanie.
:::

## 7. Badanie przebiegu funkcji

:::metoda{title="Schemat"}
1. Dziedzina, parzystość, miejsca zerowe, ciągłość.
2. Granice na końcach dziedziny ⇒ asymptoty.
3. $f'$: monotoniczność, ekstrema (warunek I lub II); punkty nieróżniczkowalności osobno.
4. $f''$: wypukłość, punkty przegięcia (zmiana znaku $f''$, nie samo $f''=0$!).
5. Tabelka + szkic.

Kresy zbioru wartości = porównanie ekstremów z granicami na końcach. Ćwiczenia: [2023 t2 z2](/zadania/egz-2023-2), [2016 z3](/zadania/egz-2016), [zestaw 7.6](/zadania/zestaw-07).
:::

## 8. Całki (wykład 12; dalsza część po wykładach 13–15)

:::metoda{title="Najczęstsze techniki z egzaminów"}
- przez części: $\int fg'=fg-\int f'g$ ($\ln^nx$, $x^k e^x$, $e^{ax}\sin bx$ – dwa razy i równanie na $I$);
- podstawienie uniwersalne $t=\operatorname{tg}\frac x2$: $\sin x=\frac{2t}{1+t^2}$, $\cos x=\frac{1-t^2}{1+t^2}$, $dx=\frac{2dt}{1+t^2}$;
- uzupełnienie do kwadratu: $\int\frac{dx}{(x+p)^2+q^2}=\frac1q\operatorname{arctg}\frac{x+p}q$, $\int\frac{dx}{\sqrt{a^2-(x+p)^2}}=\arcsin\frac{x+p}a$;
- $\int\sqrt{x^2+K}\,dx=\frac x2\sqrt{x^2+K}+\frac K2\ln|x+\sqrt{x^2+K}|$, $\int\frac{dx}{\sqrt{x^2+K}}=\ln|x+\sqrt{x^2+K}|$;
- funkcja pierwotna funkcji z $|\cdot|$ musi być **ciągła** – dobierz stałe na kawałkach.
:::
