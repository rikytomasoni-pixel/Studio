---
tags: [GAL, spazi-euclidei, diagonalizzazione, matrici-simmetriche, autovettori, proposizione, dimostrazione, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 234-235)"
---

# Autovettori di autovalori distinti di matrici simmetriche sono ortogonali

> [!abstract] Proposizione
> **HP** $A\in M_{\mathbb{R}}(n,n)$ con $A^T=A$; $\lambda,\mu$ autovalori con $\lambda\ne\mu$; $\underline v$ autovettore di $A$ di autovalore $\lambda$; $\underline w$ autovettore di $A$ di autovalore $\mu$.
> **TH** $\langle\underline v,\underline w\rangle=0$

## Dimostrazione
$$\langle A\underline v,\underline w\rangle=\langle\lambda\underline v,\underline w\rangle=\lambda\langle\underline v,\underline w\rangle\qquad\langle\underline v,A\underline w\rangle=\langle\underline v,\mu\underline w\rangle=\mu\langle\underline v,\underline w\rangle$$
Inoltre, con $A^T=A$ (ipotesi):
$$\langle A\underline v,\underline w\rangle=(A\underline v)^T\underline w=\underline v^TA^T\underline w\overset{\text{HP}}=\underline v^T(A\underline w)=\langle\underline v,A\underline w\rangle$$
Quindi $\lambda\langle\underline v,\underline w\rangle=\mu\langle\underline v,\underline w\rangle\iff(\lambda-\mu)\langle\underline v,\underline w\rangle=0$ con $\lambda-\mu\ne0$, da cui $\langle\underline v,\underline w\rangle=0$. $\blacksquare$

Tornando alla ricerca della base ortonormale di autovettori ([[206_Teorema_29_6_Teorema_Spettrale]]):
$$\mathcal{B}=\mathcal{B}_{V_{\lambda_1}}\cup\mathcal{B}_{V_{\lambda_2}}\cup\dots\cup\mathcal{B}_{V_{\lambda_s}}$$
La proposizione garantisce l'**ortogonalità tra coppie di vettori appartenenti ad autospazi diversi**. Rimane da ottenere l'ortogonalità tra gli elementi delle basi di un **singolo** autospazio!

> [!note] Osservazione (non presente negli appunti)
> Per questo serve l'[[208_Obiettivo_Algoritmo_di_Gram_Schmidt|algoritmo di Gram-Schmidt]].

## Note collegate
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[187_Autospazi_di_Autovalori_Distinti_e_Somma_Diretta]]
- [[208_Obiettivo_Algoritmo_di_Gram_Schmidt]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/diagonalizzazione
