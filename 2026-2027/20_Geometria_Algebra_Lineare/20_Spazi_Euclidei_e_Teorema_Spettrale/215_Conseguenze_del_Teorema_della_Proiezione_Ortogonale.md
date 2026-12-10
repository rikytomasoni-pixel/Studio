---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, somma-diretta, dimensione, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 241)"
---

# Conseguenze del teorema della proiezione ortogonale

Con $(V,\langle\cdot,\cdot\rangle)$ euclideo finitamente generato e $H\subseteq V$ sottospazio ([[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]).

## 1. $H\oplus H^\perp=V$
Avevamo già visto che la somma $H\oplus H^\perp$ è diretta ([[211_Complemento_Ortogonale_e_Somma_Diretta]]). Ora il teorema dice che per ogni $\underline v\in V$ esiste un unico $\underline v_H$ tale che
$$\underline v=\underbrace{\underline v_H}_{\in H}+\underbrace{(\underline v-\underline v_H)}_{\in H^\perp}\ \Rightarrow\ \boxed{H\oplus H^\perp=V}$$

## 2. Dimensione del complemento ortogonale
$$\dim(H\oplus H^\perp)=\dim(V),\qquad\dim(H\oplus H^\perp)=\dim(H)+\dim(H^\perp)$$
$$\boxed{\dim(H^\perp)=\dim(V)-\dim(H)}$$

## Commenti
- $(H^\perp)^\perp=H$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 241 (in basso a destra, "idea in $\mathbb{R}^2$"): due rette ortogonali passanti per l'origine: una verde ($H^\perp$) e una azzurra ($H=(H^\perp)^\perp$), con un punto nero nell'origine. Inserire il disegno qui.

> [!note] Osservazione (non presente negli appunti)
> Sulla slide $(H^\perp)^\perp=H$ è solo enunciato con l'idea in $\mathbb{R}^2$. Si può giustificare così: ogni $\underline h\in H$ è ortogonale a ogni elemento di $H^\perp$, quindi $H\subseteq(H^\perp)^\perp$; inoltre $\dim((H^\perp)^\perp)=\dim V-\dim H^\perp=\dim H$, per cui i due sottospazi coincidono.

Commento successivo sulla slide: l'algoritmo di Gram-Schmidt, in [[216_Algoritmo_di_Gram_Schmidt]].

## Note collegate
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[211_Complemento_Ortogonale_e_Somma_Diretta]]
- [[135_Formula_di_Grassmann_Teorema_16_3]]
- [[216_Algoritmo_di_Gram_Schmidt]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
