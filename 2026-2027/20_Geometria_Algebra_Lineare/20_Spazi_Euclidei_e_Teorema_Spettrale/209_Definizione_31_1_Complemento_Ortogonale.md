---
tags: [GAL, spazi-euclidei, complemento-ortogonale, definizione, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 237)"
---

# Definizione 31.1: complemento ortogonale

> [!abstract] Definizione 31.1
> Sia $(V,\langle\cdot,\cdot\rangle)$ uno spazio euclideo e $S\subseteq V$ un sottoinsieme qualsiasi. Il sottoinsieme
> $$S^\perp=\{\underline v\in V\ |\ \langle\underline v,\underline w\rangle=0\quad\forall\underline w\in S\}$$
> si dice **complemento ortogonale** di $S$.

## Idea in $\mathbb{R}^3$
Con $\mathbb{R}^3$ dei vettori geometrici e $S=\{\vec w\}$:
$$S^\perp=\{\vec v\in\mathbb{R}^3\ |\ \langle\vec v,\vec w\rangle=0\}=\{\vec v\in\mathbb{R}^3\ |\ \vec v\perp\vec w\}$$
è il piano dei vettori perpendicolari a $\vec w$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 237: piano azzurro (indicato come $S^\perp$) con un vettore $\vec w$ viola che parte da un punto del piano e punta verso l'alto, perpendicolare al piano. Inserire il disegno qui.

## $S^\perp$ è sempre un sottospazio vettoriale
$S^\perp$ è chiuso rispetto alla somma e al prodotto per scalari.

**Somma.** Siano $\underline v_1,\underline v_2\in S^\perp$. Per ogni $\underline w\in S$, per la bilinearità,
$$\langle\underline v_1+\underline v_2,\underline w\rangle=\underbrace{\langle\underline v_1,\underline w\rangle}_{0}+\underbrace{\langle\underline v_2,\underline w\rangle}_{0}=0\ \Rightarrow\ \underline v_1+\underline v_2\in S^\perp$$

**Prodotto per scalari.** Sia $\lambda\in\mathbb{R}$, $\underline v\in S^\perp$. Per ogni $\underline w\in S$
$$\langle\lambda\underline v,\underline w\rangle=\lambda\underbrace{\langle\underline v,\underline w\rangle}_{0}=0\ \Rightarrow\ \lambda\underline v\in S^\perp$$

> [!important] Conclusione
> $S^\perp$ è **sempre un sottospazio vettoriale** di $V$ (anche se $S$ è un sottoinsieme qualsiasi).

Il caso in cui $S$ è lo span di vettori: [[210_Complemento_Ortogonale_di_uno_Span_ed_Esempio]].

## Note collegate
- [[191_Definizione_28_1_Spazio_Euclideo]]
- [[198_Definizione_28_5_Vettori_Ortogonali]]
- [[94_Sottospazi_Vettoriali]]
- [[210_Complemento_Ortogonale_di_uno_Span_ed_Esempio]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/complemento-ortogonale
