---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
  - funzioni-potenza
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 24-26)"
---

# Integrale improprio di $\frac1{x^\alpha}$ in $(0,1]$

$$\int_0^1\frac1{x^\alpha}\,dx\qquad\alpha\in\mathbb{R}$$
$f(x)=\frac1{x^\alpha}$, $f:(0,1]\to\mathbb{R}$. $f$ è continua in $(0,1]$, quindi Riemann integrabile in $[h,1]$ per ogni $h\in(0,1)$ (estremo sinistro "problematico", [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]).

![[ImproprioUnoSuXAlfa.png]]

**$\alpha=1$.**
$$\int_h^1\frac1x\,dx=\big[\log x\big]_h^1=-\log h\ \Rightarrow\ \int_0^1\frac1x\,dx=\lim_{h\to0^+}(-\log h)=+\infty\quad\text{diverge}$$

**$\alpha\ne1$.**
$$\int_h^1\frac1{x^\alpha}\,dx=\left[\frac{x^{1-\alpha}}{1-\alpha}\right]_h^1=\frac{1-h^{1-\alpha}}{1-\alpha}\ \Rightarrow\ \int_0^1\frac1{x^\alpha}\,dx=\lim_{h\to0^+}\frac{1-h^{1-\alpha}}{1-\alpha}=\begin{cases}\dfrac1{1-\alpha}&\alpha<1\ \text{converge}\\[2mm]+\infty&\alpha>1\ \text{diverge}\end{cases}$$

> [!important] Risultato
> $$\int_0^1\frac1{x^\alpha}\,dx=\begin{cases}+\infty&\text{diverge}\quad\alpha\ge1\\[1mm]\dfrac1{1-\alpha}&\text{converge}\quad\alpha<1\end{cases}$$

## Osservazione
Si dimostra in modo simile che
$$\int_a^b\frac1{(x-a)^\alpha}\,dx=\begin{cases}\text{diverge}&\alpha\ge1\\\text{converge}&\alpha<1\end{cases}\qquad\text{e}\qquad\int_{-1}^0\frac1{|x|^\alpha}\,dx=\begin{cases}\text{diverge}&\alpha\ge1\\\text{converge}&\alpha<1\end{cases}$$

## Note collegate
- [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]
- [[213_Esempio_Integrale_Improprio_di_sin_x_su_0_Infinito]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
