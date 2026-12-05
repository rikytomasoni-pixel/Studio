---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
  - confronto
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 19)"
---

# Integrali impropri di riferimento

Esempi notevoli, da usare come termini di paragone con il [[223_Teorema_del_Confronto_per_Integrali_Impropri|teorema del confronto]].

$$\int_1^{\infty}\frac1{x^\alpha}\,dx=\begin{cases}\text{converge}&\alpha>1\\\text{diverge}&\alpha\le1\end{cases}\qquad\int_0^{\infty}e^{\alpha x}\,dx=\begin{cases}\text{converge}&\alpha<0\\\text{diverge}&\alpha\ge0\end{cases}$$
$$\int_0^1\frac1{x^\alpha}\,dx=\begin{cases}\text{converge}&\alpha<1\\\text{diverge}&\alpha\ge1\end{cases}\qquad\int_0^1|\log x|\,dx\ \text{converge}$$

Dimostrazioni: $\frac1{x^\alpha}$ su $[1,\infty)$ in [[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]], su $(0,1]$ in [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]].

> [!note] Osservazione (non presente negli appunti)
> Per $\alpha\ne0$: $\int_0^k e^{\alpha x}\,dx=\dfrac{e^{\alpha k}-1}{\alpha}$, che per $k\to\infty$ tende a $-\frac1\alpha$ se $\alpha<0$ e a $+\infty$ se $\alpha>0$; per $\alpha=0$ vale $k\to+\infty$. Per $\int_0^1|\log x|\,dx$ negli appunti c'è solo il grafico (il risultato è $1$: $\int_h^1(-\log x)\,dx=\big[x-x\log x\big]_h^1=1-h+h\log h\to1$).

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 19 del PDF (esempio $\int_0^1|\log x|\,dx$): grafico con $\log x$ in azzurro (sotto l'asse per $0<x<1$, area tratteggiata a destra dell'asse $y$ verso il basso) e $|\log x|$ in verde (sopra l'asse, che tende a $+\infty$ per $x\to0^+$) con la parte a sinistra tratteggiata. Inserire il disegno qui.

## Note collegate
- [[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]]
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
