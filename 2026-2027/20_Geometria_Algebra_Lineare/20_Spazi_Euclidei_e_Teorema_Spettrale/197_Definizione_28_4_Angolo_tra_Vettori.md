---
tags: [GAL, spazi-euclidei, angolo, definizione, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 222)"
---

# Definizione 28.4: angolo tra vettori

(Parliamo di angoli.) Dalla [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz|disuguaglianza di Cauchy-Schwarz]], per $\|\underline v\|,\|\underline w\|\ne0$:
$$|\langle\underline v,\underline w\rangle|\le\|\underline v\|\|\underline w\|\iff\frac{|\langle\underline v,\underline w\rangle|}{\|\underline v\|\|\underline w\|}\le1\iff-1\le\frac{\langle\underline v,\underline w\rangle}{\|\underline v\|\cdot\|\underline w\|}\le1$$
> [!note] Osservazione (non presente negli appunti)
> Quindi il rapporto è l'argomento ammissibile di un arcocoseno.

> [!abstract] Definizione 28.4 (angolo)
> Dati due vettori $\underline v,\underline w\ne\underline 0$ in uno spazio euclideo $(V,\langle\cdot,\cdot\rangle)$, si definisce **angolo** tra $\underline v$ e $\underline w$
> $$\widehat{\underline v\underline w}=\arccos\frac{\langle\underline v,\underline w\rangle}{\|\underline v\|\cdot\|\underline w\|}$$

> [!info] Osservazioni
> - In $\mathbb{R}^2/\mathbb{R}^3$: $\cos(\widehat{\underline v\underline w})=\dfrac{\langle\underline v,\underline w\rangle}{\|\underline v\|\|\underline w\|}\iff\langle\underline v,\underline w\rangle=\|\underline v\|\|\underline w\|\cos(\widehat{\underline v\underline w})$, cioè il [[25_Prodotto_Interno_e_Ortogonalita|prodotto interno]] geometrico.
> - Si può parlare di angoli anche con **oggetti non geometrici**: "angolo tra matrici", "angolo tra funzioni".

## Note collegate
- [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz]]
- [[198_Definizione_28_5_Vettori_Ortogonali]]
- [[25_Prodotto_Interno_e_Ortogonalita]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
