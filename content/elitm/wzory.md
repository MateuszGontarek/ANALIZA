---
title: Prawa logiki i teorii mnogości
---

Tabele do powtórki tuż przed testem. Najważniejsza rzecz: **co jest równością, a co tylko inkluzją (implikacją)** – większość pytań TAK/NIE dotyczy właśnie tego. Na dole strony jest **trening** w stylu testu.

## 1. Rachunek zdań

| prawo | postać |
|---|---|
| implikacja | $p\Rightarrow q\equiv\neg p\lor q$ |
| zaprzeczenie implikacji | $\neg(p\Rightarrow q)\equiv p\land\neg q$ |
| kontrapozycja | $p\Rightarrow q\equiv\neg q\Rightarrow\neg p$ |
| de Morgan | $\neg(p\land q)\equiv\neg p\lor\neg q$, $\ \neg(p\lor q)\equiv\neg p\land\neg q$ |
| rozdzielność | $p\land(q\lor r)\equiv(p\land q)\lor(p\land r)$, $\ p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$ |
| eksportacja | $(p\land q)\Rightarrow r\equiv p\Rightarrow(q\Rightarrow r)$ |
| pochłanianie | $p\lor(p\land q)\equiv p$, $\ p\land(p\lor q)\equiv p$ |

:::uwaga{title="Nie mylić"}
$q\Rightarrow p$ (odwrotna) **nie** jest równoważna $p\Rightarrow q$. Implikacja nie jest łączna: $(p\Rightarrow q)\Rightarrow r\not\equiv p\Rightarrow(q\Rightarrow r)$.
:::

## 2. Kwantyfikatory

| związek | zachodzi |
|---|---|
| $\neg\forall x\,\varphi$ i $\exists x\,\neg\varphi$ | $\Leftrightarrow$ |
| $\forall x(\varphi\land\psi)$ i $\forall x\varphi\land\forall x\psi$ | $\Leftrightarrow$ |
| $\exists x(\varphi\lor\psi)$ i $\exists x\varphi\lor\exists x\psi$ | $\Leftrightarrow$ |
| $\exists x(\varphi\land\psi)$ i $\exists x\varphi\land\exists x\psi$ | tylko $\Rightarrow$ |
| $\forall x(\varphi\lor\psi)$ i $\forall x\varphi\lor\forall x\psi$ | tylko $\Leftarrow$ |
| $\forall x(\varphi\Rightarrow\psi)$ i $\forall x\varphi\Rightarrow\forall x\psi$ | tylko $\Rightarrow$ |
| $\exists x(\varphi\Rightarrow\psi)$ i $\forall x\varphi\Rightarrow\exists x\psi$ | $\Leftrightarrow$ |
| $\exists x\forall y\,\varphi$ i $\forall y\exists x\,\varphi$ | tylko $\Rightarrow$ |

## 3. Zbiory

| lewa | | prawa |
|---|---|---|
| $A\setminus(B\cup C)$ | $=$ | $(A\setminus B)\cap(A\setminus C)$ |
| $A\setminus(B\cap C)$ | $=$ | $(A\setminus B)\cup(A\setminus C)$ |
| $P(A\cap B)$ | $=$ | $P(A)\cap P(B)$ |
| $P(A\cup B)$ | $\supseteq$ | $P(A)\cup P(B)$ |
| $(A\times C)\cap(B\times D)$ | $=$ | $(A\cap B)\times(C\cap D)$ |
| $(A\times C)\cup(B\times D)$ | $\subseteq$ | $(A\cup B)\times(C\cup D)$ |
| $\bigcup(A_t\cup B_t)$ | $=$ | $\bigcup A_t\cup\bigcup B_t$ |
| $\bigcap(A_t\cap B_t)$ | $=$ | $\bigcap A_t\cap\bigcap B_t$ |
| $\bigcup(A_t\cap B_t)$ | $\subseteq$ | $\bigcup A_t\cap\bigcup B_t$ |
| $\bigcap(A_t\cup B_t)$ | $\supseteq$ | $\bigcap A_t\cup\bigcap B_t$ |

## 4. Obrazy i przeciwobrazy

| lewa | | prawa | równość, gdy |
|---|---|---|---|
| $f[A\cup B]$ | $=$ | $f[A]\cup f[B]$ | zawsze |
| $f[A\cap B]$ | $\subseteq$ | $f[A]\cap f[B]$ | $f$ jest 1-1 |
| $f[A\setminus B]$ | $\supseteq$ | $f[A]\setminus f[B]$ | $f$ jest 1-1 |
| $f^{-1}[A\cup B]$ | $=$ | $f^{-1}[A]\cup f^{-1}[B]$ | zawsze |
| $f^{-1}[A\cap B]$ | $=$ | $f^{-1}[A]\cap f^{-1}[B]$ | zawsze |
| $f^{-1}[A\setminus B]$ | $=$ | $f^{-1}[A]\setminus f^{-1}[B]$ | zawsze |
| $f^{-1}[f[A]]$ | $\supseteq$ | $A$ | $f$ jest 1-1 |
| $f[f^{-1}[B]]$ | $\subseteq$ | $B$ | $f$ jest „na” |

## 5. Relacje i funkcje

| fakt | uwagi |
|---|---|
| $(R\circ S)^{-1}=S^{-1}\circ R^{-1}$ | kolejność się odwraca |
| $R\circ(S\circ T)=(R\circ S)\circ T$ | łączność, ale brak przemienności |
| $R$ przechodnia $\iff R\circ R\subseteq R$ | równość np. przy zwrotności |
| $R,S$ równoważności $\Rightarrow R\cap S$ równoważność | $R\cup S$ na ogół nie |
| $g\circ f$ jest 1-1 $\Rightarrow f$ jest 1-1 | o $g$ nic nie wiemy |
| $g\circ f$ jest „na” $\Rightarrow g$ jest „na” | o $f$ nic nie wiemy |
| $\chi_{A\cap B}=\chi_A\chi_B$, $\ \chi_{A\cup B}=\chi_A+\chi_B-\chi_A\chi_B$ | $\chi_{X\setminus A}=1-\chi_A$ |

## 6. Porządki

| fakt | prawda? |
|---|---|
| największy $\Rightarrow$ jedyny maksymalny | tak |
| jedyny maksymalny $\Rightarrow$ największy | w skończonych tak, ogólnie nie: $\mathbb Z\cup\{a\}$ |
| każdy skończony niepusty porządek ma element maksymalny | tak |
| dobry porządek $\Rightarrow$ liniowy | tak |
| liniowy $\Rightarrow$ dobry | nie: $\mathbb Z$, $[0,1]$ |
| skończony liniowy $\Rightarrow$ dobry | tak |
| każdy łańcuch ma ograniczenie górne $\Rightarrow$ istnieje maksymalny | tak (lemat Kuratowskiego–Zorna) |

## 7. Moce

| zbiór | moc |
|---|---|
| $\mathbb N,\mathbb Z,\mathbb Q,\mathbb N^k,\mathbb Q[x]$, skończone podzbiory $\mathbb N$ | $\aleph_0$ |
| $\mathbb R,(a,b),\mathbb R^n,\mathbb C,P(\mathbb N),\{0,1\}^{\mathbb N},\mathbb N^{\mathbb N},\mathbb R^{\mathbb N},\mathbb R\setminus\mathbb Q$ | $\mathfrak c$ |
| $P(\mathbb R),\{0,1\}^{\mathbb R},\mathbb R^{\mathbb R}$ | $2^{\mathfrak c}$ |

| działanie | wynik |
|---|---|
| $\aleph_0+\aleph_0=\aleph_0\cdot\aleph_0$ | $\aleph_0$ |
| $\mathfrak c+\aleph_0=\mathfrak c\cdot\aleph_0=\mathfrak c\cdot\mathfrak c$ | $\mathfrak c$ |
| $2^{\aleph_0}=\aleph_0^{\aleph_0}=\mathfrak c^{\aleph_0}$ | $\mathfrak c$ |
| $\lvert P(X)\rvert$ | $2^{\lvert X\rvert}>\lvert X\rvert$ |
