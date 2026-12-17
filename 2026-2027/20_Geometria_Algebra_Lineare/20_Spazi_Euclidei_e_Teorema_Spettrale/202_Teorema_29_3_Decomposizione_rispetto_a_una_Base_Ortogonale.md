---
tags: [GAL, spazi-euclidei, basi, ortogonalita, teorema, dimostrazione, fourier, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 229)"
---

# Teorema 29.3: decomposizione rispetto a una base ortogonale

> [!abstract] Teorema 29.3 (teorema di decomposizione rispetto a una base ortogonale)
> **HP** $(V,\langle\cdot,\cdot\rangle)$ spazio euclideo; $H\subseteq V$ sottospazio con base ortogonale $\{\underline b_1,\dots,\underline b_h\}$.
> **TH** $\forall\underline v\in H$
> $$\underline v=\frac{\langle\underline v,\underline b_1\rangle}{\|\underline b_1\|^2}\underline b_1+\dots+\frac{\langle\underline v,\underline b_h\rangle}{\|\underline b_h\|^2}\underline b_h$$

## Dimostrazione
Sappiamo a priori che c'è un'unica combinazione lineare ([[101_Teorema_di_Unicita_della_Rappresentazione_rispetto_a_una_Base]])
$$\underline v=x_1\underline b_1+\dots+x_h\underline b_h$$
(di solito risolvo il sistema lineare con rappresentazione del III tipo $[\underline b_1\ \dots\ \underline b_h\,|\,\underline v]$). Per ogni $i=1,\dots,h$, per bilinearità
$$\langle\underline b_i,\underline v\rangle=\langle\underline b_i,x_1\underline b_1+\dots+x_i\underline b_i+\dots+x_h\underline b_h\rangle=x_1\underbrace{\langle\underline b_i,\underline b_1\rangle}_{0}+\dots+x_i\langle\underline b_i,\underline b_i\rangle+\dots+x_h\underbrace{\langle\underline b_i,\underline b_h\rangle}_{0}$$
(per ortogonalità della base). Quindi
$$\langle\underline b_i,\underline v\rangle=x_i\|\underline b_i\|^2\ \Rightarrow\ x_i=\frac{\langle\underline b_i,\underline v\rangle}{\|\underline b_i\|^2}\qquad\blacksquare$$

> [!info] Coefficienti di Fourier
> $x_i=\dfrac{\langle\underline b_i,\underline v\rangle}{\|\underline b_i\|^2}$ è il **coefficiente di Fourier** di $\underline v$ rispetto a $\underline b_i$.

Esempio in [[203_Esempio_Coefficienti_di_Fourier_in_R2_e_Esercizio_per_Casa]].

## Note collegate
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[203_Esempio_Coefficienti_di_Fourier_in_R2_e_Esercizio_per_Casa]]
- [[101_Teorema_di_Unicita_della_Rappresentazione_rispetto_a_una_Base]]
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH1 (esistenza e unicita)|Dimostrazione di TH1: esistenza e unicità della proiezione ortogonale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
