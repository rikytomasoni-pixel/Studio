---
tags: [GAL, compressione-immagini, proiezione-ortogonale, spazio-euclideo, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 281)"
---

# Compressione di immagini con proiezioni ortogonali

Un'immagine in bianco e nero con $2\times4$ pixel è una matrice di $M_{\mathbb{R}}(2,4)$, con base canonica
$$\mathcal{B}=\{E_{11},E_{12},E_{13},E_{14},E_{21},E_{22},E_{23},E_{24}\}$$
cioè $\dim M_{\mathbb{R}}(2,4)=8$ (8 pixel). L'obiettivo è passare da $M_{\mathbb{R}}(2,4)$ a $M_{\mathbb{R}}(1,2)$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 281, in alto: griglia $2\times4$ di quadrati (immagine di partenza) e, sotto, a sinistra la stessa griglia $2\times4$ e a destra una griglia $1\times2$ evidenziata in rosso, con una freccia $M_{\mathbb{R}}(2,4)\leadsto M_{\mathbb{R}}(1,2)$. Da inserire a mano.

## Il sottospazio $H$
$$H=\mathrm{Span}\left(\begin{bmatrix}1&1&0&0\\1&1&0&0\end{bmatrix},\begin{bmatrix}0&0&1&1\\0&0&1&1\end{bmatrix}\right)=\mathrm{Span}\left(\frac12\begin{bmatrix}1&1&0&0\\1&1&0&0\end{bmatrix},\frac12\begin{bmatrix}0&0&1&1\\0&0&1&1\end{bmatrix}\right)$$
Le due matrici normalizzate sono una **base ortonormale di $H$** (rispetto al prodotto scalare di Frobenius, [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]]).

## Compressione
$$\text{immagine}\ \leadsto\ P_H(\text{immagine})$$
- immagine: **8 pixel** (8 = $\dim M_{\mathbb{R}}(2,4)$);
- $P_H(\text{immagine})$: **2 pixel** (2 = $\dim H$).

La proiezione ortogonale $P_H$ ([[217_Proiezione_Ortogonale_come_Endomorfismo]]) è l'immagine di $H$ più vicina all'immagine di partenza ([[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH2 (minima distanza)|minima distanza]]). Il calcolo è in [[257_Esempio_Proiezione_Ortogonale_di_una_Matrice_2x4_su_H]].

## Note collegate
- [[257_Esempio_Proiezione_Ortogonale_di_una_Matrice_2x4_su_H]]
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/compressione-immagini/idea
