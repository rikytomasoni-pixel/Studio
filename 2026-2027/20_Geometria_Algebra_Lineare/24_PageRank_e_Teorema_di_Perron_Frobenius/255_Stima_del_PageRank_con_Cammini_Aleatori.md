---
tags: [GAL, pagerank, cammini-aleatori, probabilita, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 280)"
---

# Stima del PageRank con cammini aleatori

> [!tip] Ultimo colpo di scena
> **Google non calcola davvero $A^k\underline v_0$!** La matrice $A\in M_{\mathbb{R}}(10^{e},10^{e})$ è **troppo grande**.

Si usa l'autospazio
$$V_1=\mathrm{Span}\left(\begin{bmatrix}p_1\\\vdots\\p_n\end{bmatrix}\right),\qquad p_i\ge0,\quad\sum_ip_i=1$$
con $p_i$ = **probabilità di trovarsi nel nodo $i$-esimo dopo infinite iterazioni** ([[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]).

## Metodo
Si stimano i $p_i$ mediante $N$ **cammini aleatori**. Si salva il vettore
$$\underline a=\begin{bmatrix}a_1\\\vdots\\a_n\end{bmatrix},\qquad a_i=\#\text{ cammini aleatori arrivati nel nodo }i\text{-esimo}$$
$$p_i\approx\frac{a_i}N\qquad\text{per }N\text{ sufficientemente grande}$$

> [!note] Osservazione (non presente negli appunti)
> - L'esponente di $10^{e}$ nel PDF non è leggibile con certezza (slide 280): è un numero molto grande di pagine, non un valore specifico.
> - Il metodo è un **metodo Monte Carlo**: invece di moltiplicare per una matrice enorme si simula la navigazione (si parte da un nodo, si sceglie il link successivo con le probabilità delle colonne di $G$, si segna dove ci si ferma). La legge dei grandi numeri dà $\frac{a_i}N\to p_i$.

## Note collegate
- [[254_Convergenza_di_A_alla_k_per_v0_all_Autovettore_di_1]]
- [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]
- [[250_Riepilogo_Matrice_di_Google_e_Damping_Number]]
- [[43_PageRank_e_Matrice_di_Google]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/cammini-aleatori
