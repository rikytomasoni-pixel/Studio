---
tags: [GAL, pagerank, perron-frobenius, autovalori, polinomio-caratteristico, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 278)"
---

# Perché $\lambda=1$ è un autovalore

Commento al [[251_Teorema_35_1_Teorema_di_Perron_Frobenius|teorema di Perron-Frobenius]]: se le colonne di $A$ sommano a $1$, allora $1$ è autovalore di $A$.

## $A$ e $A^T$ hanno lo stesso polinomio caratteristico
Poiché $\det(A)=\det(A^T)$:
$$\chi_A(x)=\det(A-x\,\mathrm{Id})=\det\left((A-x\,\mathrm{Id})^T\right)=\det\left(A^T-x\,\mathrm{Id}^T\right)=\det(A^T-x\,\mathrm{Id})=\chi_{A^T}(x)$$

## Somma delle colonne di $A$ = somma delle righe di $A^T$
$$A^T\begin{bmatrix}1\\1\\\vdots\\1\end{bmatrix}=\begin{bmatrix}a_{11}&a_{21}&\cdots&a_{n1}\\a_{12}&&&\\\vdots&&&\\a_{1n}&\cdots&&a_{nn}\end{bmatrix}\begin{bmatrix}1\\1\\\vdots\\1\end{bmatrix}=\begin{bmatrix}a_{11}+a_{21}+\cdots+a_{n1}\\\vdots\end{bmatrix}=\begin{bmatrix}\text{somma }R_1(A^T)\\\text{somma }R_2(A^T)\\\vdots\end{bmatrix}=\begin{bmatrix}1\\1\\\vdots\\1\end{bmatrix}$$

Quindi $\begin{bmatrix}1\\\vdots\\1\end{bmatrix}$ è un autovettore di $A^T$ con autovalore $1$, e dunque $\lambda=1$ è radice di $\chi_{A^T}(x)=\chi_A(x)$: **$1$ è autovalore di $A$**.

> [!note] Osservazione (non presente negli appunti)
> L'autovettore di $A$ relativo a $1$ non è $(1,\dots,1)^T$ in generale (lo è per $A^T$): è il vettore $\underline w_1$ che dà il ranking ([[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]).  $A$ e $A^T$ hanno gli stessi autovalori ma, in generale, autovettori diversi.

## Note collegate
- [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]]
- [[185_Definizione_26_1_Polinomio_Caratteristico]]
- [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/autovalore-1
