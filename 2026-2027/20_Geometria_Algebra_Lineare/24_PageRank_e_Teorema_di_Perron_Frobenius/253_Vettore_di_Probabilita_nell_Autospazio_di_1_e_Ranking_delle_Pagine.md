---
tags: [GAL, pagerank, perron-frobenius, autospazio, ranking, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 278-279)"
---

# Il vettore di probabilità nell'autospazio di $1$ e il ranking delle pagine

Per TH1 e TH3 del [[251_Teorema_35_1_Teorema_di_Perron_Frobenius|teorema di Perron-Frobenius]]:
$$V_1=\mathrm{Span}(\underline w_1),\qquad\underline w_1=\begin{bmatrix}w_{11}\\\vdots\\w_{1n}\end{bmatrix}\ \text{ con }\ w_{1i}\ge0\ \text{ (posso supporlo)}$$
Normalizzando con la somma delle coordinate:
$$\underline p=\frac1{w_{11}+\cdots+w_{1n}}\begin{bmatrix}w_{11}\\\vdots\\w_{1n}\end{bmatrix}=\begin{bmatrix}p_1\\\vdots\\p_n\end{bmatrix}\qquad p_i\ge0,\quad\sum_ip_i=1$$

## Il ranking
**Google ordina le pagine usando i valori $p_i$:**
- $p_i$ più grande $\Rightarrow$ **pagina rilevante**;
- $p_i$ più piccolo $\Rightarrow$ **pagina trascurabile**.

> [!note] Osservazione (non presente negli appunti)
> Normalizzare è possibile perché le coordinate di $\underline w_1$ sono concordi (TH3): se fossero di segno diverso la somma potrebbe annullarsi e $\underline p$ non sarebbe un vettore di probabilità. L'interpretazione di $p_i$ come probabilità di trovarsi nella pagina $i$ è in [[255_Stima_del_PageRank_con_Cammini_Aleatori]].

## Note collegate
- [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]]
- [[252_Perche_1_e_Autovalore_di_una_Matrice_a_Colonne_Somma_1]]
- [[254_Convergenza_di_A_alla_k_per_v0_all_Autovettore_di_1]]
- [[255_Stima_del_PageRank_con_Cammini_Aleatori]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/ranking
