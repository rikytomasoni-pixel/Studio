---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 4-5)"
---

# Integrale improprio in $(a,b)$ (doppio limite)

> [!abstract] Definizione
> Sia $f:(a,b)\to\mathbb{R}$, con $a,b\in\overline{\mathbb{R}}$, $a<b$, con $f$ possibilmente illimitata (per $x\to a^+$ o per $x\to b^-$). Sia $f$ Riemann integrabile in $[h,k]$ per ogni $h,k\in(a,b)$ con $h<k$ (cioè per ogni $[h,k]\subset(a,b)$).
> Diciamo che $f$ è **Riemann integrabile in senso improprio o generalizzato** in $(a,b)$ se il doppio limite
> $$\int_a^bf(x)\,dx=\lim_{\substack{h\to a^+\\k\to b^-}}\int_h^kf(x)\,dx\ \in\mathbb{R}$$
> esiste **finito** (limite congiunto della funzione $\int_h^kf(x)\,dx$ nelle due variabili $(h,k)$).
> In tal caso diciamo che $\int_a^bf(x)\,dx$ **converge**.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 4 del PDF: grafico di una funzione oscillante in $(a,b)$ con $a,b\in\mathbb{R}$; due rette verticali rosse in $h$ (vicino ad $a$, freccia $h\to a^+$) e in $k$ (vicino a $b$, freccia $k\to b^-$); tratteggiata in azzurro l'area sottesa tra $h$ e $k$ (positiva e negativa). Inserire il disegno qui.

## Osservazione: separazione in due integrali
$f$ è integrabile secondo la definizione se e solo se, comunque si fissi $c\in(a,b)$ arbitrariamente, $f$ è Riemann integrabile in senso improprio **separatamente** in $(a,c]$ e in $[c,b)$ (vedi [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]] e [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]). I due limiti vengono presi in maniera **indipendente** e
$$\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx=\lim_{h\to a^+}\int_h^cf(x)\,dx+\lim_{k\to b^-}\int_c^kf(x)\,dx$$

I casi di divergenza e di non esistenza sono in [[216_Divergenza_e_Non_Esistenza_dell_Integrale_Improprio]].

## Note collegate
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]
- [[216_Divergenza_e_Non_Esistenza_dell_Integrale_Improprio]]
- [[217_Esempi_di_Integrali_Impropri_su_R]]
- [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
