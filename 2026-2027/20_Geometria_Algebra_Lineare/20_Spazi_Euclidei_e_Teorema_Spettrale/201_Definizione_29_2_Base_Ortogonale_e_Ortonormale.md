---
tags: [GAL, spazi-euclidei, basi, ortogonalita, definizione, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 228)"
---

# Definizione 29.2: base ortogonale e ortonormale

> [!abstract] Definizione 29.2
> Sia $(V,\langle\cdot,\cdot\rangle)$ uno spazio euclideo finitamente generato. Una [[100_Base_di_uno_Spazio_Vettoriale|base]] $\mathcal{B}=\{\underline v_1,\dots,\underline v_n\}$ di $V$ si dice
> - **ortogonale** se $\langle\underline v_i,\underline v_j\rangle=0$ per ogni $i\ne j$;
> - **ortonormale** se $\langle\underline v_i,\underline v_j\rangle=0$ per ogni $i\ne j$ e $\|\underline v_i\|=1$ per ogni $i$.

## Esempi
- In $\mathbb{R}^2/\mathbb{R}^3$: $\{\vec\imath,\vec\jmath,\vec k\}$ è una base ortonormale.
- In $\mathbb{R}^n$: la base canonica $\{\underline e_1,\dots,\underline e_n\}$ è ortonormale ([[121_Basi_Canoniche]]).
- $H=\mathrm{Span}(\sin x,\cos x)\subseteq\mathcal{C}^0([0,2\pi])$: $\{\sin x,\cos x\}$ è una base ortogonale ([[200_Esempio_sin_e_cos_Linearmente_Indipendenti_in_C0]]), con
$$\|\sin x\|=\sqrt{\langle\sin x,\sin x\rangle}=\sqrt{\int_0^{2\pi}\sin^2x\,dx}=\dots=\sqrt\pi$$

> [!info] Da una base ortogonale a una ortonormale
> Data una base ortogonale è sempre possibile ricavarne una ortonormale, dividendo ogni vettore per la sua norma:
> $$\{\underline v_1,\dots,\underline v_k\}\ \rightsquigarrow\ \left\{\frac1{\|\underline v_1\|}\underline v_1,\dots,\frac1{\|\underline v_k\|}\underline v_k\right\}$$
> Ad esempio $\{\sin x,\cos x\}\rightsquigarrow\left\{\frac1{\|\sin x\|}\sin x,\frac1{\|\cos x\|}\cos x\right\}$.

## Note collegate
- [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]]
- [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]
- [[100_Base_di_uno_Spazio_Vettoriale]]
- [[216_Algoritmo_di_Gram_Schmidt]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
