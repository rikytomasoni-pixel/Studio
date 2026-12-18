---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, endomorfismo, esempi, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 242)"
---

# Proprietà della proiezione ortogonale come endomorfismo

Sia $(V,\langle\cdot,\cdot\rangle)$ uno spazio euclideo e $H\subseteq V$ un sottospazio. Definiamo
$$P_H:V\to V\qquad\forall\underline v\in V\quad P_H(\underline v)=\underline v_H$$
(la proiezione ortogonale di $\underline v$ su $H$, [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]; endomorfismi: [[171_Endomorfismi_e_Matrici_Rappresentative]]).

> [!note] Osservazione (non presente negli appunti)
> Le slide non dimostrano esplicitamente che $P_H$ è lineare: lo trattano come endomorfismo. Con una base ortonormale $\{\underline b_1,\dots,\underline b_h\}$ di $H$ la formula $P_H(\underline v)=\sum_i\langle\underline v,\underline b_i\rangle\underline b_i$ ([[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH1 (esistenza e unicita)|Dimostrazione di TH1: esistenza e unicità della proiezione ortogonale]]) è lineare in $\underline v$ per la bilinearità del prodotto scalare.

## Esempio 1
Proiezione di $\underline v$ su un piano $H$ (vedi figura).

![[ProiezioneSuPianoEndomorfismo.png]]

## Esempio 2
In $\mathbb{R}^n$ con $H=\mathrm{Span}(\underline e_1)$:
$$P_H\left(\begin{bmatrix}v_1\\\vdots\\v_n\end{bmatrix}\right)=\begin{bmatrix}v_1\\0\\\vdots\\0\end{bmatrix}$$
(si annullano tutte le componenti tranne la prima).

Studio di $P_H$: [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]], [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]], [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]].

## Note collegate
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[171_Endomorfismi_e_Matrici_Rappresentative]]
- [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]]
- [[256_Compressione_di_Immagini_con_Proiezioni_Ortogonali]] (L35)
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
