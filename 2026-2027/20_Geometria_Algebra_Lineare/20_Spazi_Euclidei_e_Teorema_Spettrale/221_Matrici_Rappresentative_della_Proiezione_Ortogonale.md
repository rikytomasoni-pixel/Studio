---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, matrice-rappresentativa, simmetrica, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 244-245)"
---

# Matrici rappresentative della proiezione ortogonale

Sia $V=\mathbb{R}^n$, $\mathcal{E}=\{\underline e_1,\dots,\underline e_n\}$ la base canonica, e $\mathcal{C}=\mathcal{B}_1=\{\underline b_1,\dots,\underline b_h\}$ una base **ortonormale** di $H$ (Gram-Schmidt, [[216_Algoritmo_di_Gram_Schmidt]]).

## In base canonica
$$M_{\mathcal{E}}^{\mathcal{E}}(P_H)=\mathcal{X}_{\mathcal{E}}(\underline b_1)\mathcal{X}_{\mathcal{E}}(\underline b_1)^T+\mathcal{X}_{\mathcal{E}}(\underline b_2)\mathcal{X}_{\mathcal{E}}(\underline b_2)^T+\dots+\mathcal{X}_{\mathcal{E}}(\underline b_h)\mathcal{X}_{\mathcal{E}}(\underline b_h)^T$$
($\mathcal{X}_{\mathcal{E}}(\underline b_i)$ è il vettore colonna delle coordinate di $\underline b_i$ in base canonica, [[162_Matrice_Rappresentativa_Definizione_22_1]].)

> [!note] Osservazione (non presente negli appunti)
> Sulle slide la formula è scritta senza giustificazione. Si ottiene da $P_H(\underline v)=\sum_i\langle\underline v,\underline b_i\rangle\underline b_i=\sum_i\underline b_i(\underline b_i^T\underline v)=\big(\sum_i\underline b_i\underline b_i^T\big)\underline v$.

**Verifichiamo che $M_{\mathcal{E}}^{\mathcal{E}}(P_H)$ è simmetrica.** Usando $(AB)^T=B^TA^T$ e $(A^T)^T=A$:
$$\begin{aligned}M_{\mathcal{E}}^{\mathcal{E}}(P_H)^T&=\Big(\mathcal{X}_{\mathcal{E}}(\underline b_1)\mathcal{X}_{\mathcal{E}}(\underline b_1)^T+\dots+\mathcal{X}_{\mathcal{E}}(\underline b_h)\mathcal{X}_{\mathcal{E}}(\underline b_h)^T\Big)^T\\&=\big(\mathcal{X}_{\mathcal{E}}(\underline b_1)\mathcal{X}_{\mathcal{E}}(\underline b_1)^T\big)^T+\dots+\big(\mathcal{X}_{\mathcal{E}}(\underline b_h)\mathcal{X}_{\mathcal{E}}(\underline b_h)^T\big)^T\\&=\big(\mathcal{X}_{\mathcal{E}}(\underline b_1)^T\big)^T\mathcal{X}_{\mathcal{E}}(\underline b_1)^T+\dots+\big(\mathcal{X}_{\mathcal{E}}(\underline b_h)^T\big)^T\mathcal{X}_{\mathcal{E}}(\underline b_h)^T\\&=M_{\mathcal{E}}^{\mathcal{E}}(P_H)\end{aligned}$$

## In base ortonormale di autovettori
Siano $\mathcal{B}_0=\{\underline b_{h+1},\dots,\underline b_n\}$ una base ortonormale di $V_0=H^\perp$, $\mathcal{B}_1=\{\underline b_1,\dots,\underline b_h\}$ una base ortonormale di $V_1=H$ e $\mathcal{B}=\mathcal{B}_1\cup\mathcal{B}_0=\{\underline b_1,\dots,\underline b_h,\underline b_{h+1},\dots,\underline b_n\}$. Poiché
$$P_H(\underline b_i)=1\cdot\underline b_i=\underline b_i\quad(i=1,\dots,h)\qquad P_H(\underline b_i)=\underline 0\quad\forall i=h+1,\dots,n$$
la matrice rappresentativa è diagonale:
$$M_{\mathcal{B}}^{\mathcal{B}}(P_H)=\begin{bmatrix}1&&&&&\\&\ddots&&&0&\\&&1&&&\\&&&0&&\\&0&&&\ddots&\\&&&&&0\end{bmatrix}$$
con $h$ uni (le colonne sono $P_H(\underline b_1),\dots,P_H(\underline b_h),P_H(\underline b_{h+1}),\dots,P_H(\underline b_n)$) seguiti da $n-h$ zeri.

![[MatriceRappresentativaProiezione.png]]

## Note collegate
- [[220_La_Proiezione_Ortogonale_e_Ortogonalmente_Diagonalizzabile]]
- [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]
- [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]]
- [[165_Dipendenza_della_Matrice_Rappresentativa_dalle_Basi]]
- [[222_Esempio_Matrice_della_Proiezione_Ortogonale_ed_Esercizio_per_Casa]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
