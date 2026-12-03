---
tags: [GAL, spazi-euclidei, prodotto-scalare, esempi, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 217)"
---

# Esempi di spazi euclidei: $\mathbb{R}^n$ e funzioni continue

## (1) Piano e spazio dei vettori geometrici ($\mathbb{R}^2,\mathbb{R}^3$)
Con la base $\{\vec\imath,\vec\jmath,\vec k\}$, $\vec v=v_x\vec\imath+v_y\vec\jmath+v_z\vec k$, $\vec w=w_x\vec\imath+w_y\vec\jmath+w_z\vec k$:
$$\vec v\cdot\vec w=\langle\vec v,\vec w\rangle=v_xw_x+v_yw_y+v_zw_z=\begin{bmatrix}v_x&v_y&v_z\end{bmatrix}\begin{bmatrix}w_x\\w_y\\w_z\end{bmatrix}=\vec v^{\,T}\vec w$$
$$\vec v\cdot\vec v=v_x^2+v_y^2+v_z^2\ge0\qquad v_x^2+v_y^2+v_z^2=0\Rightarrow v_x=v_y=v_z=0$$
È il [[26_Prodotto_Interno_in_Coordinate|prodotto interno]] già visto.

## (2) Generalizzazione a $\mathbb{R}^n$
$$\forall\underline v,\underline w\in\mathbb{R}^n\qquad\langle\underline v,\underline w\rangle=\underline v^T\underline w=v_1w_1+v_2w_2+\dots+v_nw_n$$

## (3) Funzioni continue
Sia $I\subseteq\mathbb{R}$ chiuso e limitato, $I=[a,b]$, e $\mathcal{C}^0(I)=\{f:I\to\mathbb{R}\text{ continue}\}$. Per $f,g\in\mathcal{C}^0(I)$
$$\langle f,g\rangle=\int_a^bf(t)g(t)\,dt$$
$\mathcal{C}^0(I)$ con questo prodotto è uno spazio euclideo (importante in teoria dei segnali, analisi di immagini, ...).

## Note collegate
- [[191_Definizione_28_1_Spazio_Euclideo]]
- [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]]
- [[92_Esempi_di_Spazi_Vettoriali]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
