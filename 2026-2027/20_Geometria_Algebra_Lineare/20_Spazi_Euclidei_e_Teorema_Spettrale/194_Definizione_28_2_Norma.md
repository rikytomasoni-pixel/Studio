---
tags: [GAL, spazi-euclidei, norma, definizione, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 219)"
---

# Definizione 28.2: norma

> [!question] Domanda
> Cosa guadagniamo con un prodotto scalare?

> [!abstract] Definizione 28.2 (norma)
> Dato uno spazio euclideo $(V,\langle\cdot,\cdot\rangle)$, definiamo **norma** la funzione $\|\cdot\|:V\to\mathbb{R}$
> $$\|\underline v\|=\sqrt{\langle\underline v,\underline v\rangle}$$

**R:** la norma è una **misura di confronto**.

## Proprietà
- $\|\underline v\|\ge0$ per ogni $\underline v\in V$, e $\|\underline v\|=0\Rightarrow\underline v=\underline 0$ (dalla definizione e dalla positività del prodotto scalare).
- Omogeneità: per ogni $\lambda\in\mathbb{R}$
$$\|\lambda\underline v\|=\sqrt{\langle\lambda\underline v,\lambda\underline v\rangle}=\sqrt{\lambda^2\langle\underline v,\underline v\rangle}=\sqrt{\lambda^2}\sqrt{\langle\underline v,\underline v\rangle}=|\lambda|\,\|\underline v\|$$

Altre proprietà: [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz]] e [[196_Corollario_Disuguaglianza_Triangolare]].

## Note collegate
- [[191_Definizione_28_1_Spazio_Euclideo]]
- [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz]]
- [[235_Equazione_Canonica_dell_Ellisse]] (coniche, L34)
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
