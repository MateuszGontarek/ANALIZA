---
title: Zestaw 1 – Logika
source: ELiTM 1, Logika
kind: zestaw
note: Rozwiązania własne, nie z kursu.
---

::::zadanie{#z1 title="1.1 Wartość logiczna" topics="zdania" lectures="1"}
Obliczyć: a) $[(0\land1)\lor(1\lor0)]\Leftrightarrow(0\Rightarrow1)$, b) $[(1\Rightarrow0)\land(0\Rightarrow1)]\Rightarrow(1\Leftrightarrow0)$, c) $(0\Rightarrow1)\Rightarrow[(1\Rightarrow0)\land\neg(1\Rightarrow0)]$.

:::odpowiedz
a) $1$, b) $1$, c) $0$.
:::

:::rozwiazanie
a) $[0\lor1]\Leftrightarrow1$, czyli $1$. b) $[0\land1]\Rightarrow0$, czyli $0\Rightarrow0=1$. c) $1\Rightarrow[0\land1]=1\Rightarrow0=0$.
:::
::::

::::zadanie{#z2 title="1.2 Równania logiczne" topics="zdania" lectures="1"}
Rozwiązać dla zmiennych z $\{0,1\}$:
- a) $[(x\lor y)\Rightarrow(x\land y)]\land x=1$
- b) $[(x\lor y)\Rightarrow x]\Leftrightarrow y=0$
- c) $[(x\lor y)\Rightarrow x]\Leftrightarrow x=1$
- d) $[(x\lor z)\Rightarrow y]\Leftrightarrow[y\land(x\lor z)]=0$
- e) $\neg(u\Rightarrow(x\lor\neg y))\land(z\Leftrightarrow\neg x)\land(\neg u\Leftrightarrow v)=1$
- f) $(x\Rightarrow y)\lor(y\Rightarrow z)\lor(z\Rightarrow t)\lor(t\Rightarrow x)=0$

:::wskazowka
Koniunkcja równa $1$: wszystkie człony są $1$. Alternatywa równa $0$: wszystkie człony są $0$.
:::

:::odpowiedz
a) $x=y=1$. b) wszystko oprócz $x=y=1$. c) wszystko oprócz $x=y=0$. d) $x=z=0$, $y$ dowolne. e) $x=0,y=1,z=1,u=1,v=0$. f) brak rozwiązań.
:::

:::rozwiazanie
**a)** $x=1$, więc $1\Rightarrow y=1$, czyli $y=1$.

**b), c)** $(x\lor y)\Rightarrow x$ jest fałszywe tylko dla $x=0,y=1$. b) Szukamy, kiedy to **różni się** od $y$: $(0,0)$: $1$ i $0$ ✓; $(0,1)$: $0$ i $1$ ✓; $(1,0)$: $1$ i $0$ ✓; $(1,1)$: $1$ i $1$ ✗. c) Kiedy jest równe $x$: $(0,0)$: $1\ne0$ ✗; pozostałe ✓.

**d)** Niech $w=x\lor z$. Dla $w=1$: obie strony równe $y$, więc równoważność to $1$. Dla $w=0$: lewa $1$, prawa $0$ → wartość $0$ ✓.

**e)** Pierwszy człon: $u=1$, $x\lor\neg y=0$, czyli $x=0,y=1$. Dalej $z=\neg x=1$, $v=\neg u=0$.

**f)** Wszystkie człony musiałyby być $0$: $x=1,y=0$ oraz $y=1$ – sprzeczność. (Formuła jest tautologią.)
:::
::::

::::zadanie{#z3 title="1.3 Tautologie i postać DNF" topics="zdania" lectures="1"}
Sprawdzić, czy formuły są tautologiami, i zapisać je w postaci dysjunktywno-koniunktywnej:
- a) $(p\lor\neg q)\land(\neg p\lor q)\land(p\lor q)\land(\neg p\lor\neg q)$
- b) $[p\Rightarrow(q\Rightarrow r)]\Rightarrow[(p\Rightarrow q)\Rightarrow(p\Rightarrow r)]$
- c) $[(p\Rightarrow q)\Rightarrow r]\Rightarrow[(p\Rightarrow r)\Rightarrow(q\Rightarrow r)]$
- d) $[(p\Rightarrow q)\Rightarrow(r\Rightarrow q)]\Rightarrow[(p\Rightarrow r)\Rightarrow q]$
- e) $[(p\Rightarrow q)\Rightarrow\neg(p\Rightarrow r)]\Rightarrow[\neg(p\Rightarrow r)\Rightarrow(p\Rightarrow q)]$
- f) $[(p\Rightarrow\neg q)\Rightarrow\neg p]\Rightarrow[p\Rightarrow(q\Rightarrow p)]$
- g) $\neg[(p\lor q\lor r)\Rightarrow(\neg p\land\neg q\land\neg r)]$
- h) $(p\land q\land\neg r)\Leftrightarrow[(\neg p\Rightarrow\neg q)\lor r]$

:::wskazowka
Metoda skrócona: spróbuj uczynić implikację fałszywą. Jeśli dojdziesz do sprzeczności – to tautologia.
:::

:::odpowiedz
Tautologie: b), c), f). a) jest sprzeczna. d), e), g), h) – nie.
:::

:::rozwiazanie
**a)** Każdy z czterech nawiasów wyklucza jedno wartościowanie – razem wszystkie. Zdanie **sprzeczne**; DNF np. $p\land\neg p$.

**b)** Fałsz wymagałby $p\Rightarrow q=1$, $p=1$, $r=0$, więc $q=1$; wtedy $p\Rightarrow(q\Rightarrow r)=0$, a miało być $1$. **Tautologia.**

**c)** Fałsz: $q=1$, $r=0$, $p\Rightarrow r=1$, więc $p=0$; wtedy $(p\Rightarrow q)\Rightarrow r=1\Rightarrow0=0$ – sprzeczność. **Tautologia.**

**d)** Fałsz dla $q=0$ i $p=r$ (np. $p=q=r=0$). DNF: $q\lor(p\land\neg r)\lor(\neg p\land r)$.

**e)** Fałsz tylko dla $p=1,q=0,r=0$. DNF: $\neg p\lor q\lor r$.

**f)** $p\Rightarrow(q\Rightarrow p)$ jest zawsze prawdziwe. **Tautologia.**

**g)** Oznaczmy $w=p\lor q\lor r$; to $\neg(w\Rightarrow\neg w)\equiv w$. DNF: $p\lor q\lor r$; fałsz dla samych zer.

**h)** Prawda tylko dla $q=1,r=0$ ($p$ dowolne). DNF: $q\land\neg r$.

DNF tautologii: np. $p\lor\neg p$.
:::
::::

::::zadanie{#z4 title="1.4 Wieża implikacji" topics="zdania,indukcja" lectures="1"}
$\Phi_n(p):=(\dots(((p\Rightarrow p)\Rightarrow p)\Rightarrow p)\dots)\Rightarrow p$, gdzie $n$ to liczba wystąpień $p$. Dla jakich $n$ to tautologia?

:::wskazowka
Policz $\Phi_1,\Phi_2,\Phi_3,\Phi_4$.
:::

:::odpowiedz
Dla $n$ parzystych.
:::

:::rozwiazanie
$\Phi_1=p$, a $\Phi_{n+1}=\Phi_n\Rightarrow p$. Jeśli $\Phi_n\equiv p$, to $\Phi_{n+1}\equiv(p\Rightarrow p)\equiv\top$. Jeśli $\Phi_n\equiv\top$, to $\Phi_{n+1}\equiv(\top\Rightarrow p)\equiv p$. Indukcyjnie: $\Phi_n\equiv p$ dla $n$ nieparzystych, $\Phi_n\equiv\top$ dla parzystych.
:::
::::

::::zadanie{#z5 title="1.5–1.6 Tautologie z tautologii" topics="zdania" lectures="1"}
(1.5) Jeśli $\alpha\Rightarrow\neg\beta$ jest tautologią, to dla każdej $\gamma$ formuła $(\alpha\land\beta)\Rightarrow\gamma$ też. (1.6) Jeśli $\alpha\Leftrightarrow\gamma$ i $\beta\Leftrightarrow\delta$ są tautologiami, to jest nią też $(\alpha\land\beta)\Leftrightarrow(\gamma\land\delta)$.

:::wskazowka
Ustal dowolną waluację i porównaj wartości.
:::

:::rozwiazanie
**1.5.** Ustalmy waluację. Skoro $\alpha\Rightarrow\neg\beta$ ma wartość $1$, nie może być $\alpha=\beta=1$. Zatem $\alpha\land\beta=0$ i implikacja $(\alpha\land\beta)\Rightarrow\gamma$ ma wartość $1$. (To zasada eksplozji.)

**1.6.** Przy każdej waluacji $\alpha$ i $\gamma$ mają tę samą wartość, $\beta$ i $\delta$ też. Zatem $\alpha\land\beta$ i $\gamma\land\delta$ mają tę samą wartość.
:::
::::

::::zadanie{#z6 title="1.7 Zamknięty układ implikacji" topics="zdania" lectures="1"}
Pokazać, że jeśli prawdziwe są $p_1\Rightarrow q_1,\dots,p_n\Rightarrow q_n$ oraz $p_1\lor\dots\lor p_n$ i $\neg(q_i\land q_j)$ dla $i\ne j$, to prawdziwe są też $q_1\Rightarrow p_1,\dots,q_n\Rightarrow p_n$.

:::wskazowka
Załóż $q_i$. Któreś $p_j$ jest prawdziwe – co wtedy z $q_j$?
:::

:::rozwiazanie
Niech $q_i$ będzie prawdziwe. Z alternatywy pewne $p_j$ jest prawdziwe, więc prawdziwe jest $q_j$. Gdyby $j\ne i$, mielibyśmy $q_i\land q_j$ – sprzeczność. Zatem $j=i$, czyli $p_i$ jest prawdziwe.
:::
::::

::::zadanie{#z7 title="1.8 Funktory Sheffera i Peirce'a" topics="zdania" lectures="1"}
Zdefiniować negację, alternatywę, koniunkcję, implikację i równoważność przy pomocy a) funktora Sheffera $p\mid q\Leftrightarrow\neg p\lor\neg q$, b) funktora Peirce'a $p\downarrow q\Leftrightarrow\neg p\land\neg q$. Wykazać, że to jedyne dwa funktory dwuargumentowe, które na to pozwalają.

:::wskazowka
Zacznij od negacji: co daje $p\mid p$?
:::

:::wskazowka
Jedyność: jeśli $F(1,1)=1$, to każda formuła zbudowana z $F$ przyjmuje $1$ dla samych jedynek – nie da się dostać negacji.
:::

:::rozwiazanie
| | Sheffer | Peirce |
|---|---|---|
| $\neg p$ | $p\mid p$ | $p\downarrow p$ |
| $p\land q$ | $(p\mid q)\mid(p\mid q)$ | $(p\downarrow p)\downarrow(q\downarrow q)$ |
| $p\lor q$ | $(p\mid p)\mid(q\mid q)$ | $(p\downarrow q)\downarrow(p\downarrow q)$ |
| $p\Rightarrow q$ | $p\mid(q\mid q)$ | $((p\downarrow p)\downarrow q)\downarrow((p\downarrow p)\downarrow q)$ |
| $p\Leftrightarrow q$ | $(p\mid q)\mid((p\mid p)\mid(q\mid q))$ | $(p\downarrow(p\downarrow q))\downarrow(q\downarrow(p\downarrow q))$ |

**Jedyność.** Niech $F$ definiuje wszystkie spójniki. Gdyby $F(1,1)=1$, to każda formuła z samych $F$ miałaby wartość $1$ przy wszystkich zmiennych równych $1$, więc nie otrzymalibyśmy negacji. Zatem $F(1,1)=0$; tak samo $F(0,0)=1$. Zostają cztery możliwości dla $(F(1,0),F(0,1))$:
- $(1,1)$ – Sheffer; $(0,0)$ – Peirce;
- $(0,1)$ – to $F(p,q)=\neg p$; $(1,0)$ – to $F(p,q)=\neg q$. Z nich dostajemy tylko formuły zależne od jednej zmiennej, więc np. koniunkcji nie da się zdefiniować.
:::
::::

::::zadanie{#z8 title="1.9 Zdania o Krysi" topics="zdania" lectures="1"}
Czy dane zdania są prawdziwe (na mocy samej logiki)?
- a) Jeśli Krysia studiuje na PW i lubi ELiTM, to ma piątkę z ELiTMu lub studiuje na PW.
- b) Jeśli Krysia studiuje na PW i lubi ELiTM, to ma piątkę z ELiTMu i lubi ELiTM.
- c) Jeśli Krysia studiuje na PW i lubi ELiTM, to lubi PW, lub też jeśli Krysia lubi PW i ELiTM, to studiuje na PW.
- d) Z faktu, że pan A idzie w kapeluszu, jeśli pan B idzie do teatru, wynika, że jeden z nich idzie do teatru.
- e) Jeżeli figura $A$ jest czworokątem i ma wszystkie kąty równe, to z faktu, że $A$ jest czworokątem, wynika, że $A$ ma boki równe.
- f) Jeżeli $a$ dzieli się przez $3$ i przez $5$, to z faktu, że $a$ nie dzieli się przez $3$, wynika, że $a$ nie dzieli się przez $5$.

:::wskazowka
Zapisz każde zdanie symbolami i sprawdź, czy jest tautologią.
:::

:::odpowiedz
a) tak, b) nie, c) tak, d) nie, e) nie, f) tak.
:::

:::rozwiazanie
**a)** $(p\land q)\Rightarrow(r\lor p)$ – tautologia.

**b)** $(p\land q)\Rightarrow(r\land q)$ – fałsz dla $p=q=1$, $r=0$; nie wynika z logiki.

**c)** $[(p\land q)\Rightarrow s]\lor[(s\land q)\Rightarrow p]$. Żeby oba człony były fałszywe, trzeba $s=0$ i $s=1$ naraz. Tautologia.

**d)** $(t_B\Rightarrow k_A)\Rightarrow(t_A\lor t_B)$ – fałsz, gdy żaden nie idzie do teatru.

**e)** $(c\land k)\Rightarrow(c\Rightarrow b)$ – fałsz dla prostokąta, który nie jest kwadratem.

**f)** $(a\land b)\Rightarrow(\neg a\Rightarrow\neg b)$ – przy $a=1$ przesłanka $\neg a$ jest fałszywa, więc wewnętrzna implikacja jest prawdziwa. Tautologia (choć brzmi absurdalnie).
:::
::::
