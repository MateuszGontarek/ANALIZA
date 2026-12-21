---
title: Pytania z teorii 2011/12 (lista)
source: ELiTM – Pytania z teorii na egzamin pisemny (Inf., 2011/12)
kind: zestaw
year: "2011/12"
note: Lista zagadnień, nie arkusz. Odpowiedzi prowadzą do pełnych dowodów w wykładach.
---

::::pytanie{title="1. Formuła rachunku predykatów" topics="kwantyfikatory" lectures="2"}
Podaj definicję formuły rachunku predykatów.

:::odpowiedz
Najpierw [term](/wyklady/02#term), potem formuły atomowe, na końcu [formuły](/wyklady/02#formula-kwantyfikatorow): atomowe, zamknięte na $\neg,\land,\lor,\to,\leftrightarrow$ oraz na $\forall x\,\varphi$, $\exists x\,\varphi$.
:::
::::

::::pytanie{title="2. Podział zbioru a relacja równoważności" topics="rownowaznosc" lectures="5"}
Sformułuj i udowodnij twierdzenie o podziale zbioru wyznaczającym relację równoważności.

:::odpowiedz
[Twierdzenie z dowodem](/wyklady/05#tw-podzial). Kluczowy krok: w przechodniości $y\in X\cap Y\neq\emptyset$, a różne zbiory rozbicia są rozłączne, więc $X=Y$.
:::
::::

::::pytanie{title="3. Zbiory potęgowe zbiorów równolicznych" topics="moce" lectures="7"}
Udowodnij, że jeśli $X\sim Y$, to $P(X)\sim P(Y)$.

:::odpowiedz
Bijekcja $f:X\to Y$ daje bijekcję $A\mapsto f[A]$. [Pełny dowód](/wyklady/07#potegowe-rownoliczne).
:::
::::

::::pytanie{title="4. Przeliczalność sum i iloczynów" topics="moce" lectures="7"}
Udowodnij przeliczalność: skończonej sumy i iloczynu zbiorów przeliczalnych oraz przeliczalnej sumy zbiorów przeliczalnych. Podaj wnioski.

:::odpowiedz
[Suma i iloczyn dwóch](/wyklady/07#nxn), [suma przeliczalna i wnioski](/wyklady/07#suma-przeliczalna) (m.in. $\mathbb Z$, $\mathbb Q$, $\mathbb Z[x]$, skończone podzbiory).
:::
::::

::::pytanie{title="5. Funkcja z X na Y a moce" topics="moce,funkcje" lectures="7"}
Udowodnij: jeśli istnieje funkcja z $X$ na $Y$, to $Y$ jest nie większej mocy niż $X$.

:::odpowiedz
Z każdego przeciwobrazu $f^{-1}[\{y\}]$ wybieramy jeden element (AC) – dostajemy iniekcję $Y\to X$. [Pełny dowód](/wyklady/07#surjekcja-moc).
:::
::::

::::pytanie{title="6. Podzbiór zbioru przeliczalnego" topics="moce" lectures="7"}
Udowodnij, że podzbiór zbioru przeliczalnego jest przeliczalny lub skończony.

:::odpowiedz
Ustawiamy elementy $A\subseteq\mathbb N$ rosnąco, za każdym razem biorąc najmniejszy z pozostałych. [Pełny dowód](/wyklady/07#podzbior-przeliczalnego).
:::
::::

::::pytanie{title="7. Własności klas abstrakcji" topics="rownowaznosc" lectures="5"}
Podaj i udowodnij własności klas abstrakcji.

:::odpowiedz
$x\in[x]$; $x\sim y\Rightarrow[x]=[y]$; $\neg(x\sim y)\Rightarrow[x]\cap[y]=\emptyset$. [Tw. 5.1](/wyklady/05#tw-5-1).
:::
::::

::::pytanie{title="8. Składanie relacji i funkcji" topics="relacje,funkcje" lectures="4"}
Podaj i udowodnij twierdzenia o składaniu relacji jednoznacznych (funkcji), funkcji różnowartościowych i o relacjach odwrotnych.

:::odpowiedz
[Tw. 7](/wyklady/04#w4-7): łączność i $(R\circ S)^{-1}=S^{-1}\circ R^{-1}$; [Tw. 11](/wyklady/04#w4-11): $f$ iniekcja $\iff f^{-1}$ funkcja; [Tw. 12](/wyklady/04#w4-12): złożenia iniekcji/surjekcji/bijekcji.

Złożenie relacji jednoznacznych jest jednoznaczne: jeśli $xSy_1$, $y_1Rz_1$ oraz $xSy_2$, $y_2Rz_2$, to $y_1=y_2$, a więc $z_1=z_2$.
:::
::::

::::pytanie{title="9. Tautologie rachunku predykatów" topics="kwantyfikatory" lectures="2"}
Podaj tautologie rachunku predykatów. W którą stronę prawdziwa jest implikacja? Podaj kontrprzykład na implikację w przeciwną stronę.

:::odpowiedz
Tylko w jedną stronę: $\exists x(\varphi\land\psi)\to\exists x\varphi\land\exists x\psi$; $\ \forall x\varphi\lor\forall x\psi\to\forall x(\varphi\lor\psi)$; $\ \exists x\forall y\,\varphi\to\forall y\exists x\,\varphi$. [Pełna lista z kontrprzykładami](/wyklady/02#w2-tautologie), [kolejność](/wyklady/02#kolejnosc-kwantyfikatorow).
:::
::::

::::pytanie{title="10. Własności obrazu" topics="obrazy" lectures="5"}
Podaj i udowodnij własności obrazu funkcji.

:::odpowiedz
$f[A\cup B]=f[A]\cup f[B]$, $f[A\cap B]\subseteq f[A]\cap f[B]$, a także $f[A]\setminus f[B]\subseteq f[A\setminus B]$. [Tw. 4.7](/wyklady/05#tw-4-7).
:::
::::

::::pytanie{title="11. Własności przeciwobrazu" topics="obrazy" lectures="5"}
Podaj i udowodnij własności przeciwobrazu funkcji.

:::odpowiedz
Przeciwobraz zachowuje sumę, przecięcie i różnicę – zawsze **równości**. [Tw. 4.8](/wyklady/05#tw-4-8).
:::
::::

::::pytanie{title="12. Konstrukcja liczb naturalnych" topics="indukcja" lectures="8"}
Opisz konstrukcję zbioru liczb naturalnych, zdefiniuj dodawanie i mnożenie, udowodnij łączność dodawania.

:::odpowiedz
[Konstrukcja](/wyklady/08#liczby-naturalne), [działania](/wyklady/08#dodawanie), [łączność](/wyklady/08#lacznosc-dodawania) (indukcja po ostatnim składniku).
:::
::::

::::pytanie{title="13. Konstrukcja liczb całkowitych" topics="rownowaznosc" lectures="5"}
Opisz konstrukcję zbioru liczb całkowitych. Udowodnij, że odpowiednia relacja jest relacją równoważności i że dodawanie jest dobrze określone.

:::odpowiedz
$(x,y)\sim(x',y')\iff x+y'=x'+y$ na $\mathbb N^2$. [Pełny dowód](/wyklady/05#calkowite).
:::
::::

::::pytanie{title="14. Konstrukcja liczb wymiernych" topics="rownowaznosc" lectures="5"}
Opisz konstrukcję zbioru liczb wymiernych.

:::odpowiedz
$(k,n)\approx(k',n')\iff kn'=k'n$ na $\mathbb Z\times(\mathbb Z\setminus\{0\})$. [Pełny dowód](/wyklady/05#wymierne).
:::
::::

::::pytanie{title="15. Twierdzenie Cantora" topics="moce" lectures="7"}
Sformułuj i udowodnij twierdzenie Cantora o zbiorze potęgowym.

:::odpowiedz
$|X|<|P(X)|$; zbiór $S=\{x:x\notin f(x)\}$ nie jest wartością $f$. [Pełny dowód](/wyklady/07#cantor).
:::
::::

::::pytanie{title="16. Antynomia Russella" topics="zbiory" lectures="3"}
Omów antynomię Russella.

:::odpowiedz
Gdyby istniał zbiór wszystkich zbiorów $V$, to dla $A=\{x\in V:x\notin x\}$ mielibyśmy $A\in A\iff A\notin A$. [Pełny dowód](/wyklady/03#russell).
:::
::::
