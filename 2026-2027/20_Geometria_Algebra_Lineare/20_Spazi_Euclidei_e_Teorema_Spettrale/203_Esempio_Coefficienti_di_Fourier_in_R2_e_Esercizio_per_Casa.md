---
tags: [GAL, spazi-euclidei, esempi, basi, fourier, esercizio-per-casa, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 230)"
---

# Esempio: coefficienti di Fourier in $\mathbb{R}^2$

In $\mathbb{R}^2$ sia $\mathcal{B}=\left\{\begin{bmatrix}3\\1\end{bmatrix},\begin{bmatrix}1\\-3\end{bmatrix}\right\}$. $\mathcal{B}$ è **ortogonale** perché $\left\langle\begin{bmatrix}3\\1\end{bmatrix},\begin{bmatrix}1\\-3\end{bmatrix}\right\rangle=3\cdot1+1\cdot(-3)=0$.

> [!question] Domanda
> Qual è la combinazione lineare che descrive il vettore $\begin{bmatrix}13\\7\end{bmatrix}$ rispetto a $\mathcal{B}$?

**Strategia classica.** Risolvere $x_1\begin{bmatrix}3\\1\end{bmatrix}+x_2\begin{bmatrix}1\\-3\end{bmatrix}=\begin{bmatrix}13\\7\end{bmatrix}$, cioè il sistema con matrice $\left[\begin{array}{cc|c}3&1&13\\1&-3&7\end{array}\right]$ con il MEG.

**Strategia euclidea** ([[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]):
$$x_1=\frac{\left\langle\begin{bmatrix}3\\1\end{bmatrix},\begin{bmatrix}13\\7\end{bmatrix}\right\rangle}{\left\|\begin{bmatrix}3\\1\end{bmatrix}\right\|^2}\qquad x_2=\frac{\left\langle\begin{bmatrix}1\\-3\end{bmatrix},\begin{bmatrix}13\\7\end{bmatrix}\right\rangle}{\left\|\begin{bmatrix}1\\-3\end{bmatrix}\right\|^2}$$

> [!todo] Per casa (slide 230)
> Svolgere i due approcci e confrontare la quantità di calcoli richiesti. Cosa ci aspettiamo che succeda aumentando la dimensione dello spazio vettoriale? *(Non svolto negli appunti.)*

## Note collegate
- [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
