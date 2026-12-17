---
tags: [GAL, spazi-euclidei, ortogonalita, definizione, esempi, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 223-224)"
---

# Definizione 28.5: vettori ortogonali

> [!abstract] Definizione 28.5
> In uno spazio euclideo $(V,\langle\cdot,\cdot\rangle)$, due vettori $\underline v$ e $\underline w$ si dicono **ortogonali** se $\langle\underline v,\underline w\rangle=0$.

- In $\mathbb{R}^2/\mathbb{R}^3$, per $\underline v,\underline w\ne\underline 0$: ortogonalità $=$ perpendicolarità, infatti $\widehat{\underline v\underline w}=\arccos0=\frac\pi2$.
- $\underline 0$ è ortogonale a tutti i vettori: $\langle\underline 0,\underline v\rangle=0$ per ogni $\underline v\in V$.

## Esempio: vettore ortogonale a una matrice
Calcoliamo una matrice ortogonale a $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ in $M_{\mathbb{R}}(2,2)$ rispetto a $\langle A,B\rangle=\mathrm{tr}(B^TA)$ ([[193_Prodotto_Scalare_tra_Matrici_e_Traccia]]). Sia $X=\begin{bmatrix}x_{11}&x_{12}\\x_{21}&x_{22}\end{bmatrix}$. $X$ è ortogonale a $\begin{bmatrix}1&1\\0&1\end{bmatrix}$ se e solo se
$$\mathrm{tr}\left(X^T\begin{bmatrix}1&1\\0&1\end{bmatrix}\right)=\mathrm{tr}\left(\begin{bmatrix}x_{11}&x_{21}\\x_{12}&x_{22}\end{bmatrix}\begin{bmatrix}1&1\\0&1\end{bmatrix}\right)=\mathrm{tr}\begin{bmatrix}x_{11}&*\\ *&x_{12}+x_{22}\end{bmatrix}=x_{11}+x_{12}+x_{22}=0$$
Basta scegliere $x_{11},x_{12},x_{21},x_{22}$ tali che $x_{11}+x_{12}+x_{22}=0$. Esempi:
$$\begin{bmatrix}0&0\\1&0\end{bmatrix},\quad\begin{bmatrix}1&1\\0&-2\end{bmatrix},\quad\begin{bmatrix}1&-1\\0&0\end{bmatrix},\ \dots$$
Sono **infinite**, dipendenti da $3$ parametri: $x_{12}=t_1$, $x_{21}=t_2$, $x_{22}=t_3$:
$$\begin{bmatrix}-t_1-t_3&t_1\\t_2&t_3\end{bmatrix}$$

## Note collegate
- [[197_Definizione_28_4_Angolo_tra_Vettori]]
- [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]]
- [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]]
- [[209_Definizione_31_1_Complemento_Ortogonale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
