---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
  - funzioni-potenza
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 2-3)"
---

# Integrale improprio di $\frac1{x^\alpha}$ in $[1,\infty)$

$$\int_1^{\infty}\frac1{x^\alpha}\,dx\qquad\alpha\in\mathbb{R}$$
$f:[1,\infty)\to\mathbb{R}$, $f(x)=\dfrac1{x^\alpha}$ è continua, quindi integrabile secondo Riemann in $[1,k]$ per ogni $k>1$, e
$$\int_1^{\infty}f(x)\,dx=\lim_{k\to\infty}\int_1^kf(x)\,dx$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 2 del PDF: grafico di $\frac1{x^\alpha}$ per $\alpha>0$ (scritto in rosso): curva decrescente che passa per $(1,1)$ con tratteggio in $x=1$ e $y=1$, e un tratto tratteggiato per $x<1$ (fino all'asse $y$) dove la funzione cresce. Inserire il disegno qui.

**Caso $\alpha=1$.**
$$\int_1^kf(x)\,dx=\int_1^k\frac1x\,dx=\big[\log x\big]_1^k=\log k\ \Rightarrow\ \int_1^{\infty}\frac1x\,dx=\lim_{k\to\infty}\int_1^k\frac1x\,dx=\lim_{k\to\infty}\log k=+\infty\quad\text{diverge}$$

**Caso $\alpha\ne1$.**
$$\int_1^kf(x)\,dx=\int_1^kx^{-\alpha}\,dx=\left[\frac{x^{1-\alpha}}{1-\alpha}\right]_1^k=\frac{k^{1-\alpha}-1}{1-\alpha}$$
$$\Rightarrow\ \int_1^{\infty}\frac1{x^\alpha}\,dx=\lim_{k\to\infty}\frac{k^{1-\alpha}-1}{1-\alpha}=\begin{cases}\dfrac1{\alpha-1}&\alpha>1\ \text{converge}\\[2mm]+\infty&\alpha<1\ \text{diverge}\end{cases}$$

> [!important] Risultato
> $$\int_1^{\infty}\frac1{x^\alpha}\,dx=\begin{cases}+\infty\ \text{(diverge)}&\alpha\le1\\[1mm]\dfrac1{\alpha-1}\ \text{(converge)}&\alpha>1\end{cases}$$

## Confronto con $(0,1]$
$$\int_0^1\frac1{x^\alpha}\,dx=\begin{cases}\text{diverge}&\alpha\ge1\\\text{converge}&\alpha<1\end{cases}\qquad\int_1^{\infty}\frac1{x^\alpha}\,dx=\begin{cases}\text{diverge}&\alpha\le1\\\text{converge}&\alpha>1\end{cases}$$
Il caso in $(0,1]$ è in [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]. Sono gli integrali di riferimento per il confronto: [[225_Integrali_Impropri_di_Riferimento]]. Analogo per le serie: [[58_Criterio_del_Confronto_per_Serie]].

## Note collegate
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
