---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, endomorfismo, esempi, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 242)"
---

# Proprietà della proiezione ortogonale come endomorfismo

Sia $(V,\langle\cdot,\cdot\rangle)$ uno spazio euclideo e $H\subseteq V$ un sottospazio. Definiamo
$$P_H:V\to V\qquad\forall\underline v\in V\quad P_H(\underline v)=\underline v_H$$
(la proiezione ortogonale di $\underline v$ su $H$, [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]). È un **endomorfismo** di $V$ ([[171_Endomorfismi_e_Matrici_Rappresentative]]).

> [!note] Linearità
> Le slide non dimostrano esplicitamente che $P_H$ è lineare: lo trattano come endomorfismo. Con una base ortonormale $\{\underline b_1,\dots,\underline b_h\}$ di $H$ la formula $P_H(\underline v)=\sum_i\langle\underline v,\underline b_i\rangle\underline b_i$ ([[213_Dimostrazione_Esistenza_e_Unicita_della_Proiezione_Ortogonale]]) è lineare in $\underline v$ per la bilinearità del prodotto scalare.

## Esempio 1
$V$ spazio dei vettori geometrici, $H$ un piano: $P_H(\underline v)$ è il "piede" della perpendicolare da $\underline v$ a $H$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 242 (Esempio 1): piano azzurro $H$, vettore $\underline v$ rosso uscente da un punto del piano, proiezione $P_H(\underline v)$ viola sul piano e tratteggio ortogonale tra le due punte. Inserire il disegno qui.

## Esempio 2
In $\mathbb{R}^n$ con $H=\mathrm{Span}(\underline e_1)$:
$$P_H\left(\begin{bmatrix}v_1\\\vdots\\v_n\end{bmatrix}\right)=\begin{bmatrix}v_1\\0\\\vdots\\0\end{bmatrix}$$
(si annullano tutte le componenti tranne la prima).

Studio di $P_H$: [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]], [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]], [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]].

## Note collegate
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[171_Endomorfismi_e_Matrici_Rappresentative]]
- [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
