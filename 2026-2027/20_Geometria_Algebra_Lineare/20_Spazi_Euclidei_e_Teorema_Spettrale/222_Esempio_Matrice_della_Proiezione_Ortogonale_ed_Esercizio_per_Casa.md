---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, gram-schmidt, esempio, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 247-248)"
---

# Esempio: matrice rappresentativa della proiezione ortogonale

In $\mathbb{R}^3$ sia
$$H=\mathrm{Span}\left(\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}0\\1\\1\end{bmatrix}\right)$$
**Obiettivo:** trovare la matrice rappresentativa di $P_H$ rispetto alla base canonica $\mathcal{E}=\{\underline e_1,\underline e_2,\underline e_3\}$, con la formula di [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]].

## Primo ingrediente: una base ortonormale di $H$
I generatori $\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}0\\1\\1\end{bmatrix}$ sono una base di $H$ ma **non** ortogonale, perché il loro prodotto scalare è $1\neq0$. Applichiamo Gram-Schmidt ([[216_Algoritmo_di_Gram_Schmidt]]):
$$\underline b_1=\begin{bmatrix}1\\0\\1\end{bmatrix},\qquad \underline b_2=\begin{bmatrix}0\\1\\1\end{bmatrix}-\frac{\left\langle\begin{bmatrix}0\\1\\1\end{bmatrix},\begin{bmatrix}1\\0\\1\end{bmatrix}\right\rangle}{\left\|\begin{bmatrix}1\\0\\1\end{bmatrix}\right\|^2}\begin{bmatrix}1\\0\\1\end{bmatrix}=\begin{bmatrix}0\\1\\1\end{bmatrix}-\frac12\begin{bmatrix}1\\0\\1\end{bmatrix}=\frac12\begin{bmatrix}-1\\2\\1\end{bmatrix}$$
Base **ortogonale** di $H$: $\left\{\begin{bmatrix}1\\0\\1\end{bmatrix},\begin{bmatrix}-1\\2\\1\end{bmatrix}\right\}$. Normalizzando si ottiene la base **ortonormale**
$$\tilde{\underline b}_1=\frac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix},\qquad\tilde{\underline b}_2=\frac1{\sqrt6}\begin{bmatrix}-1\\2\\1\end{bmatrix}$$

## Calcolo della matrice
$$\begin{aligned}M_{\mathcal{E}}^{\mathcal{E}}(P_H)&=\mathcal{X}_{\mathcal{E}}(\tilde{\underline b}_1)\mathcal{X}_{\mathcal{E}}(\tilde{\underline b}_1)^T+\mathcal{X}_{\mathcal{E}}(\tilde{\underline b}_2)\mathcal{X}_{\mathcal{E}}(\tilde{\underline b}_2)^T\\&=\left(\frac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix}\right)\left(\frac1{\sqrt2}\begin{bmatrix}1&0&1\end{bmatrix}\right)+\left(\frac1{\sqrt6}\begin{bmatrix}-1\\2\\1\end{bmatrix}\right)\left(\frac1{\sqrt6}\begin{bmatrix}-1&2&1\end{bmatrix}\right)\\&=\frac12\begin{bmatrix}1\\0\\1\end{bmatrix}\begin{bmatrix}1&0&1\end{bmatrix}+\frac16\begin{bmatrix}-1\\2\\1\end{bmatrix}\begin{bmatrix}-1&2&1\end{bmatrix}\\&=\frac12\begin{bmatrix}1&0&1\\0&0&0\\1&0&1\end{bmatrix}+\frac16\begin{bmatrix}1&-2&-1\\-2&4&2\\-1&2&1\end{bmatrix}\\&=\frac16\left(\begin{bmatrix}3&0&3\\0&0&0\\3&0&3\end{bmatrix}+\begin{bmatrix}1&-2&-1\\-2&4&2\\-1&2&1\end{bmatrix}\right)=\frac16\begin{bmatrix}4&-2&2\\-2&4&2\\2&2&4\end{bmatrix}=\frac13\begin{bmatrix}2&-1&1\\-1&2&1\\1&1&2\end{bmatrix}\end{aligned}$$
> [!note] Osservazione (non presente negli appunti)
> La matrice è simmetrica, come previsto.

> [!todo] Esercizio per casa
> Diagonalizzare la matrice ottenuta e verificare che ci sono **due autospazi**, corrispondenti a $H$ (autovalore $1$) e a $H^\perp$ (autovalore $0$). *(Non svolto a lezione.)* Vedi [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]].

## Note collegate
- [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]]
- [[216_Algoritmo_di_Gram_Schmidt]]
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- [[210_Complemento_Ortogonale_di_uno_Span_ed_Esempio]] (stesso $H$ dell'esempio in $\mathbb{R}^3$)
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
