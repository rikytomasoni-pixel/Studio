---
tags: [GAL, compressione-immagini, proiezione-ortogonale, esempio, prodotto-di-frobenius, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 281-282)"
---

# Esempio: proiezione ortogonale di una matrice $2\times4$ su $H$

Sia $A=\begin{bmatrix}a_{11}&a_{12}&a_{13}&a_{14}\\a_{21}&a_{22}&a_{23}&a_{24}\end{bmatrix}$ e $H$ come in [[256_Compressione_di_Immagini_con_Proiezioni_Ortogonali]], con
$$E_1=\begin{bmatrix}1&1&0&0\\1&1&0&0\end{bmatrix},\qquad E_2=\begin{bmatrix}0&0&1&1\\0&0&1&1\end{bmatrix}$$
base ortogonale di $H$. Per la formula della proiezione su una base ortogonale ([[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]):
$$P_H(A)=\frac{\langle A,E_1\rangle_F}{\|E_1\|^2}E_1+\frac{\langle A,E_2\rangle_F}{\|E_2\|^2}E_2$$

## Prodotti scalari
$$\langle A,E_1\rangle_F=\mathrm{tr}\left(\begin{bmatrix}1&1\\1&1\\0&0\\0&0\end{bmatrix}\begin{bmatrix}a_{11}&a_{12}&a_{13}&a_{14}\\a_{21}&a_{22}&a_{23}&a_{24}\end{bmatrix}\right)=\mathrm{tr}\begin{bmatrix}a_{11}+a_{21}&*&*&*\\*&a_{12}+a_{22}&*&*\\0&0&0&0\\0&0&0&0\end{bmatrix}=a_{11}+a_{12}+a_{21}+a_{22}$$
$$\langle A,E_2\rangle_F=\cdots=a_{13}+a_{14}+a_{23}+a_{24}$$
$$\langle E_1,E_1\rangle_F=\cdots=4=\langle E_2,E_2\rangle_F$$

## Risultato
$$P_H(A)=\frac{a_{11}+a_{12}+a_{21}+a_{22}}4\begin{bmatrix}1&1&0&0\\1&1&0&0\end{bmatrix}+\frac{a_{13}+a_{14}+a_{23}+a_{24}}4\begin{bmatrix}0&0&1&1\\0&0&1&1\end{bmatrix}$$

> [!note] Osservazione (non presente negli appunti)
> $P_H(A)$ sostituisce ciascun blocco $2\times2$ di pixel con la **media** dei suoi quattro valori: l'immagine compressa si memorizza con 2 numeri invece di 8. Nei calcoli i simboli "$*$" indicano le entrate di $E_1^TA$ non necessarie per la traccia (nel PDF sono omesse o scritte con zeri/puntini); i valori usati sono solo quelli sulla diagonale.

## Note collegate
- [[256_Compressione_di_Immagini_con_Proiezioni_Ortogonali]]
- [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]]
- [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/compressione-immagini/esempio
