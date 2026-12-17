---
tags: [GAL, spazi-euclidei, complemento-ortogonale, somma-diretta, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 239)"
---

# Perché "complemento" ortogonale: $H\cap H^\perp=\{\underline 0\}$

> [!question] Domanda
> Perché parliamo di "complemento" ortogonale?

**Risposta 1: $H\cap H^\perp=\{\underline 0\}$.** Sia $\underline v\in H\cap H^\perp$. Allora
$$\begin{cases}\underline v\in H\\\underline v\in H^\perp\end{cases}\ \Rightarrow\ \langle\underline v,\underline v\rangle=0\ \Rightarrow\ \|\underline v\|^2=0\ \Rightarrow\ \underline v=\underline 0$$
> [!note] Osservazione (non presente negli appunti)
> Il vettore sta in $H$ e quindi può essere usato come "$\underline w$" nella definizione di $H^\perp$, e per la positività del prodotto scalare $\|\underline v\|=0$ implica $\underline v=\underline 0$, [[194_Definizione_28_2_Norma]].

Per la [[135_Formula_di_Grassmann_Teorema_16_3|formula di Grassmann]], da $H\cap H^\perp=\{\underline 0\}$:
$$\dim(H+H^\perp)=\dim(H)+\dim(H^\perp)$$
> [!important] La somma tra $H$ e $H^\perp$ è diretta
> $$H\oplus H^\perp$$

**Risposta 2: $H\oplus H^\perp\subseteq V$ è tutto $V$?** La domanda ("$H\oplus H^\perp\subseteq V$ ?") trova risposta nel [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale|teorema della proiezione ortogonale]].

## Note collegate
- [[209_Definizione_31_1_Complemento_Ortogonale]]
- [[134_Unione_di_Sottospazi_e_Sottospazio_Somma]]
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/complemento-ortogonale
