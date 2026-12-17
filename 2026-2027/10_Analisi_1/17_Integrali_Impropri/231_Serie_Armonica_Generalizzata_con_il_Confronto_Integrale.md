---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - serie
  - esempi
  - confronto-integrale
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 14-15)"
---

# Esempio: serie armonica generalizzata con il confronto integrale

$$\sum_{n=1}^\infty\frac1{n^\alpha}\qquad(\alpha>0)$$
converge se $\alpha>1$, diverge se $\alpha\le1$.

Infatti per [[230_Criterio_del_Confronto_Integrale_per_Serie|confronto integrale]]
$$\sum_{n=1}^\infty\frac1{n^\alpha}\qquad\text{e}\qquad\int_1^\infty\frac1{x^\alpha}\,dx$$
hanno lo stesso carattere (essendo $\alpha>0$, $\frac1{x^\alpha}$ è decrescente in $[1,\infty)$), poiché $\frac1{x^\alpha}$ è positiva, decrescente, continua in $[1,\infty)$.

Sappiamo che ([[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]])
$$\int_1^\infty\frac1{x^\alpha}\,dx=\begin{cases}\alpha>1 & \Big[\dfrac{x^{1-\alpha}}{1-\alpha}\Big]_1^\infty\\[2mm]\alpha=1 & \big[\log x\big]_1^\infty\\[2mm]\alpha<1 & \Big[\dfrac{x^{1-\alpha}}{1-\alpha}\Big]_1^\infty\end{cases}=\begin{cases}\alpha>1 & \dfrac1{\alpha-1}\quad\text{converge}\\[2mm]\alpha\le1 & +\infty\quad\text{diverge}\end{cases}$$
$$\Rightarrow\ \sum_{n=1}^\infty\frac1{n^\alpha}\ \text{converge se }\alpha>1,\ \text{diverge se }\alpha\le1$$

Inoltre $\forall\alpha>1$
$$\underbrace{\frac1{\alpha-1}}_{=\int_1^\infty\frac1{x^\alpha}dx}\ \le\ \sum_{n=1}^\infty\frac1{n^\alpha}\ \le\ \underbrace{1+\frac1{\alpha-1}}_{=\frac1{1^\alpha}+\int_1^\infty\frac1{x^\alpha}dx}$$

> [!note] Osservazione (non presente negli appunti)
> È lo stesso risultato della [[60_Serie_Armonica_Generalizzata|serie armonica generalizzata]], ottenuto qui con gli integrali; in più dà una stima della somma (per $\alpha=2$: $1\le\sum\frac1{n^2}\le2$).


## Note collegate
- [[230_Criterio_del_Confronto_Integrale_per_Serie]]
- [[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]]
- [[60_Serie_Armonica_Generalizzata]]
- [[55_Serie_Armonica]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri #AM1/serie/confronto-integrale
