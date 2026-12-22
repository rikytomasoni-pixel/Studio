---
tags: [GAL, spazi-euclidei, prodotto-scalare, definizione, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 216)"
---

# Definizione 28.1: spazio euclideo

> [!abstract] Definizione 28.1
> Uno **spazio euclideo** $V$ è uno spazio vettoriale **reale** ($\mathbb{K}=\mathbb{R}$) dotato di un **prodotto scalare**
> $$\langle\cdot,\cdot\rangle:V\times V\to\mathbb{R}$$
> che soddisfa le seguenti proprietà:
>
> **(1) Commutatività.** $\forall\underline v,\underline w\in V\quad\langle\underline v,\underline w\rangle=\langle\underline w,\underline v\rangle$
>
> **(2) Bilinearità.** $\forall\underline v,\underline w,\underline u\in V$
> $$\begin{gathered}\langle\underline v+\underline w,\underline u\rangle=\langle\underline v,\underline u\rangle+\langle\underline w,\underline u\rangle\\ \langle\underline v,\underline w+\underline u\rangle=\langle\underline v,\underline w\rangle+\langle\underline v,\underline u\rangle\end{gathered}$$
> e $\forall\lambda\in\mathbb{R}$, $\forall\underline v,\underline w\in V$
> $$\langle\lambda\underline v,\underline w\rangle=\lambda\langle\underline v,\underline w\rangle=\langle\underline v,\lambda\underline w\rangle$$
>
> **(3) Positività.** $\forall\underline v\in V\quad\langle\underline v,\underline v\rangle\ge0$ e $\langle\underline v,\underline v\rangle=0\Rightarrow\underline v=\underline 0$

> [!info] Dove vivono le operazioni
> Nella somma $\langle\underline v+\underline w,\underline u\rangle$ la somma $\underline v+\underline w$ è in $V$, mentre il segno $+$ a destra dell'uguale è una somma in $\mathbb{R}$. Nell'omogeneità, $\lambda\underline v$ è un prodotto per scalari in $V$, $\lambda\langle\underline v,\underline w\rangle$ un prodotto in $\mathbb{R}$.

Esempi in [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]] e [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]].

## Note collegate
- [[91_Spazio_Vettoriale_Definizione]]
- [[25_Prodotto_Interno_e_Ortogonalita]]
- [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]
- [[194_Definizione_28_2_Norma]]
- [[223_Prodotto_Scalare_Non_Standard_su_R_n]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
