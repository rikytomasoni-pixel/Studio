---
tags: [GAL, spazi-euclidei, prodotto-scalare, matrici, traccia, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 218-219)"
---

# Prodotto scalare tra matrici: $\langle A,B\rangle=\mathrm{tr}(B^TA)$

Sia $V=M_{\mathbb{R}}(m,n)$. Per $A,B\in M_{\mathbb{R}}(m,n)$
$$\langle A,B\rangle=\mathrm{tr}(B^TA)$$

## Esempio
$A=\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}$, $B=\begin{bmatrix}0&1&-1\\7&5&4\end{bmatrix}$:
$$\langle A,B\rangle=\mathrm{tr}(B^TA)=\mathrm{tr}\left(\begin{bmatrix}0&7\\1&5\\-1&4\end{bmatrix}\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}\right)=\mathrm{tr}\begin{bmatrix}28&\cdot&\cdot\\\cdot&27&\cdot\\\cdot&\cdot&21\end{bmatrix}=76$$

## Verifica delle proprietà
- **Commutatività.** $\langle A,B\rangle=\mathrm{tr}(B^TA)$, $\langle B,A\rangle=\mathrm{tr}(A^TB)$. $B^TA,\,A^TB\in M_{\mathbb{R}}(n,n)$. Poiché $(B^TA)^T=A^T(B^T)^T=A^TB$, le matrici $B^TA$ e $A^TB$ hanno la stessa diagonale principale, quindi $\mathrm{tr}(B^TA)=\mathrm{tr}(A^TB)$.
- **Bilinearità.** Seguono dalla linearità della trasposizione, del prodotto matriciale (proprietà distributiva e omogeneità) e della traccia ([[137_Esempi_di_Applicazioni_Lineari_Matrici_Trasposizione_Traccia]]).
- **Positività.** Per $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}\in M_{\mathbb{R}}(2,2)$:
$$\langle A,A\rangle=\mathrm{tr}(A^TA)=\mathrm{tr}\begin{bmatrix}a^2+c^2&\cdot\\\cdot&b^2+d^2\end{bmatrix}=a^2+b^2+c^2+d^2$$

> [!note] Osservazione (non presente negli appunti)
> $a^2+b^2+c^2+d^2\ge0$ e vale $0$ solo se $A=0$.

## Note collegate
- [[191_Definizione_28_1_Spazio_Euclideo]]
- [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]
- [[198_Definizione_28_5_Vettori_Ortogonali]]
- [[257_Esempio_Proiezione_Ortogonale_di_una_Matrice_2x4_su_H]] (L35)
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
