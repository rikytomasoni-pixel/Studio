---
tags: [GAL, vettori, geometria, prodotto-interno, dimostrazione, lezione-2]
data: 2026-09-18
lezione: 2
fonte: "GAL_2026-2027_-_20260918_-_LEZIONE_2.pdf (p. 5-6)"
---

# Prodotto interno in coordinate

> [!abstract] Teorema (Proposizione — Prodotto interno in coordinate)
> Fissato un riferimento cartesiano ([[23_Sistemi_di_Riferimento_e_Coordinate]]), se
> $$u = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}, \qquad v = \begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix},$$
> allora
> $$u \cdot v = x_1 y_1 + x_2 y_2 + x_3 y_3.$$

**dim:** Se $u$ ha coordinate $(x_1, x_2, x_3)^T$ allora $u = x_1 e_1 + x_2 e_2 + x_3 e_3$ e allo stesso modo $v = y_1 e_1 + y_2 e_2 + y_3 e_3$. Allora
$$
\begin{aligned}
u \cdot v &= \Big(\sum_{i=1}^{3} x_i e_i\Big) \cdot \Big(\sum_{j=1}^{3} y_j e_j\Big) \\
&= \sum_{i,j=1}^{3} (x_i e_i) \cdot (y_j e_j) \\
&= \sum_{i,j=1}^{3} x_i y_j \,(e_i \cdot e_j) \qquad (e_i \cdot e_j = 0 \text{ se } i \neq j) \\
&= \sum_{i=1}^{3} x_i y_i \,(e_i \cdot e_i) \qquad (e_i \cdot e_i = 1) \\
&= \sum_{i=1}^{3} x_i y_i. \qquad \blacksquare
\end{aligned}
$$

![[versori.png|400]]

## Note collegate
- [[25_Prodotto_Interno_e_Ortogonalita]]
- [[23_Sistemi_di_Riferimento_e_Coordinate]]
- [[27_Prodotto_Esterno]]
- Lezione: [[00_MOC_GAL#Lezione 2 · 18-09-2026|Lezione 2]] · [[00_MOC_GAL]]
- [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]

#GAL/vettori-geometrici/prodotto-interno-in-coordinate
