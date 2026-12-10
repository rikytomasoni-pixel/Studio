---
tags: [GAL, spazi-euclidei, gram-schmidt, basi, algoritmo, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 242)"
---

# Algoritmo di Gram-Schmidt

Risponde all'[[208_Obiettivo_Algoritmo_di_Gram_Schmidt|obiettivo annunciato a L29]]: trasformare una base qualsiasi $\{\underline v_1,\dots,\underline v_k\}$ in una base ortogonale $\{\underline b_1,\dots,\underline b_k\}$ dello stesso spazio.
$$\{\underline v_1,\dots,\underline v_k\}\ \rightsquigarrow\ \{\underline b_1,\dots,\underline b_k\}$$
$$\begin{aligned}\underline b_1&=\underline v_1\\\underline b_2&=\underline v_2-\frac{\langle\underline v_2,\underline b_1\rangle}{\|\underline b_1\|^2}\,\underline b_1\\\underline b_3&=\underline v_3-\frac{\langle\underline v_3,\underline b_1\rangle}{\|\underline b_1\|^2}\,\underline b_1-\frac{\langle\underline v_3,\underline b_2\rangle}{\|\underline b_2\|^2}\,\underline b_2\\&\ \vdots\end{aligned}$$

## Interpretazione con la proiezione ortogonale
- Il termine $\dfrac{\langle\underline v_2,\underline b_1\rangle}{\|\underline b_1\|^2}\underline b_1$ in $\underline b_2$ è la **proiezione ortogonale di $\underline v_2$ su $\mathrm{Span}(\underline b_1)=\mathrm{Span}(\underline v_1)$**. Quindi $\underline b_2=\underline v_2-(\underline v_2)_{\mathrm{Span}(\underline v_1)}$ è ortogonale a $\underline b_1$ per [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale|TH1]].
- La somma dei due termini in $\underline b_3$ è la **proiezione ortogonale di $\underline v_3$ su $\mathrm{Span}(\underline b_1,\underline b_2)=\mathrm{Span}(\underline v_1,\underline v_2)$**: $\underline b_3$ è $\underline v_3$ meno la sua proiezione, quindi ortogonale a $\underline b_1,\underline b_2$.
- Il coefficiente di $\underline b_i$ è quello di [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]] e di [[213_Dimostrazione_Esistenza_e_Unicita_della_Proiezione_Ortogonale]].

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 242: le due formule di $\underline b_2$ e $\underline b_3$ hanno un termine cerchiato (verde per la proiezione su $\mathrm{Span}(\underline b_1)$, viola per quella su $\mathrm{Span}(\underline b_1,\underline b_2)$) con le scritte a mano "proiezione ortogonale di $\underline v_2$ su $\mathrm{Span}(\underline b_1)=\mathrm{Span}(\underline v_1)$" e "di $\underline v_3$ su $\mathrm{Span}(\underline b_1,\underline b_2)=\mathrm{Span}(\underline v_1,\underline v_2)$". Se vuoi, inserire qui uno screenshot della slide.

> [!note] Cosa non è stato svolto
> Negli appunti l'algoritmo è mostrato solo fino a $\underline b_3$ ("$\vdots$" per i successivi) e non è dimostrato che $\{\underline b_i\}$ sia ortogonale; i vettori $\underline b_i$ non sono normalizzati (per ottenere una base **ortonormale** si divide ciascun $\underline b_i$ per $\|\underline b_i\|$; passaggio non scritto sulla slide).

## Note collegate
- [[208_Obiettivo_Algoritmo_di_Gram_Schmidt]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[220_La_Proiezione_Ortogonale_e_Ortogonalmente_Diagonalizzabile]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/gram-schmidt
