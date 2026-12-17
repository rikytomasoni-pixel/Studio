---
tags: [GAL, forme-quadratiche, definizione, simmetrica, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 251)"
---

# Definizione 32.1: forma quadratica

## Dal polinomio alla matrice
Si può anche tornare indietro: da un polinomio omogeneo di grado 2 si costruisce una matrice simmetrica. Ad esempio
$$q(x,y,z)=ax^2+bxy+cy^2+dxz+eyz+fz^2=\begin{bmatrix}x&y&z\end{bmatrix}\begin{bmatrix}a&b/2&d/2\\b/2&c&e/2\\d/2&e/2&f\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}$$
La matrice è simmetrica, in $M_{\mathbb{R}}(3,3)$.

> [!note] Osservazione (non presente negli appunti)
> I coefficienti dei termini misti sono divisi a metà sulle posizioni speculari.

> [!abstract] Definizione 32.1
> Data $A\in M_{\mathbb{R}}(n,n)$ **simmetrica**, la **forma quadratica associata ad $A$** è la funzione polinomiale
> $$q_A:\mathbb{R}^n\to\mathbb{R},\qquad q_A(x_1,\dots,x_n)=\underline x^TA\,\underline x$$

> [!note] Osservazione (non presente negli appunti)
> Per $A=\mathrm{Id}$ si ottiene $q(\underline x)=\|\underline x\|^2$ (norma al quadrato).

## Note collegate
- [[224_Condizioni_su_A_per_un_Prodotto_Scalare_Bilinearita_Simmetria_Positivita]]
- [[226_Definizione_32_2_Forme_Quadratiche_Definite_Positive_e_Negative]]
- [[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]] (coniche, L34)
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/definizione
