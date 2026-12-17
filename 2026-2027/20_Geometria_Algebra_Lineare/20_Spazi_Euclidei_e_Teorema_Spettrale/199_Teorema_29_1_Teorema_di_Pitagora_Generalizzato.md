---
tags: [GAL, spazi-euclidei, pitagora, teorema, dimostrazione, indipendenza-lineare, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 226-227)"
---

# Teorema 29.1: teorema di Pitagora generalizzato

> [!abstract] Teorema 29.1 (teorema di Pitagora generalizzato)
> **HP** $(V,\langle\cdot,\cdot\rangle)$ spazio euclideo; $\{\underline v_1,\dots,\underline v_k\}$ vettori tali che
> - $\underline v_i\ne\underline 0$ per ogni $i=1,\dots,k$;
> - $\langle\underline v_i,\underline v_j\rangle=0$ per ogni $i\ne j$.
>
> **TH1** $\|\alpha_1\underline v_1+\dots+\alpha_k\underline v_k\|^2=\alpha_1^2\|\underline v_1\|^2+\alpha_2^2\|\underline v_2\|^2+\dots+\alpha_k^2\|\underline v_k\|^2$
> **TH2** $\{\underline v_1,\dots,\underline v_k\}$ è un insieme di vettori **linearmente indipendenti**.

## Dimostrazione
**(TH1)** Per bilinearità
$$\|\alpha_1\underline v_1+\dots+\alpha_k\underline v_k\|^2=\langle\alpha_1\underline v_1+\dots+\alpha_k\underline v_k,\alpha_1\underline v_1+\dots+\alpha_k\underline v_k\rangle$$
$$=\langle\alpha_1\underline v_1,\alpha_1\underline v_1\rangle+\dots+\langle\alpha_k\underline v_k,\alpha_k\underline v_k\rangle+\langle\alpha_1\underline v_1,\alpha_2\underline v_2\rangle+\dots+\langle\alpha_{k-1}\underline v_{k-1},\alpha_k\underline v_k\rangle$$
$$=\alpha_1^2\|\underline v_1\|^2+\dots+\alpha_k^2\|\underline v_k\|^2+\alpha_1\alpha_2\underbrace{\langle\underline v_1,\underline v_2\rangle}_{0}+\dots+\alpha_{k-1}\alpha_k\underbrace{\langle\underline v_{k-1},\underline v_k\rangle}_{0}$$
(tutti i prodotti misti sono nulli per ipotesi).

**(TH2)** $\{\underline v_1,\dots,\underline v_k\}$ sono [[98_Vettori_Linearmente_Indipendenti|linearmente indipendenti]] se
$$\lambda_1\underline v_1+\dots+\lambda_k\underline v_k=\underline 0\ \Rightarrow\ \lambda_1=\dots=\lambda_k=0$$
Poiché $V$ è euclideo, $\lambda_1\underline v_1+\dots+\lambda_k\underline v_k=\underline 0\iff\|\lambda_1\underline v_1+\dots+\lambda_k\underline v_k\|^2=0$. Per TH1
$$\lambda_1^2\|\underline v_1\|^2+\dots+\lambda_k^2\|\underline v_k\|^2=0\iff\forall i=1,\dots,k\quad\lambda_i^2\|\underline v_i\|^2=0$$
(somma di termini non negativi). Per ipotesi $\underline v_i\ne\underline 0\Rightarrow\|\underline v_i\|\ne0$, dunque $\lambda_i^2\|\underline v_i\|^2=0\Rightarrow\lambda_i^2=0\iff\lambda_i=0$ per ogni $i$. $\blacksquare$

Esempio: [[200_Esempio_sin_e_cos_Linearmente_Indipendenti_in_C0]].

## Note collegate
- [[198_Definizione_28_5_Vettori_Ortogonali]]
- [[200_Esempio_sin_e_cos_Linearmente_Indipendenti_in_C0]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[98_Vettori_Linearmente_Indipendenti]]
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH2 (minima distanza)|Dimostrazione di TH2 (minima distanza)]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
