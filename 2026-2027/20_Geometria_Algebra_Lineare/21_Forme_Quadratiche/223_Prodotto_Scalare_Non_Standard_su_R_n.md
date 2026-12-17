---
tags: [GAL, forme-quadratiche, prodotto-scalare, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 249)"
---

# Prodotto scalare non standard su $\mathbb{R}^n$

**Domanda.** Esistono altri prodotti scalari su $\mathbb{R}^n$, oltre a quello standard?

Il prodotto scalare standard è
$$\langle\underline v,\underline w\rangle=\underline v^T\underline w=v_1w_1+\dots+v_nw_n$$
(vedi [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]).

> [!note] Osservazione
> $\underline v^T\underline w=\underline v^T\,\mathrm{Id}\,\underline w=\langle\underline v,\underline w\rangle_{\mathrm{Id}}$.

**Idea.** Sostituire $\mathrm{Id}$ con un'altra matrice $A\in M_{\mathbb{R}}(n,n)$:
$$\boxed{\langle\underline v,\underline w\rangle_A=\underline v^TA\,\underline w}$$

**Domanda successiva:** quali proprietà deve soddisfare $A$ perché $\langle\cdot,\cdot\rangle_A$ sia un prodotto scalare (Def. 28.1, [[191_Definizione_28_1_Spazio_Euclideo]])? Risposta in [[224_Condizioni_su_A_per_un_Prodotto_Scalare_Bilinearita_Simmetria_Positivita]].

## Note collegate
- [[191_Definizione_28_1_Spazio_Euclideo]]
- [[224_Condizioni_su_A_per_un_Prodotto_Scalare_Bilinearita_Simmetria_Positivita]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/prodotto-scalare
