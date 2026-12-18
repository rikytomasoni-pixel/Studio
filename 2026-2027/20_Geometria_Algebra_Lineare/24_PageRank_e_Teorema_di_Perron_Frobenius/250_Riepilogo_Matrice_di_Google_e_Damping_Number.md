---
tags: [GAL, pagerank, google, matrice-di-google, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 277)"
---

# Riepilogo: matrice di Google e damping number

Riprende il [[43_PageRank_e_Matrice_di_Google|PageRank della lezione 4]]. Per le tre pagine dell'esempio si hanno due grafi di navigazione.


![[GrafiLinkEGrafoCompletoPageRank.png]]

$$A=\begin{bmatrix}0&1&0\\\frac12&0&1\\\frac12&0&0\end{bmatrix}\qquad B=\begin{bmatrix}\frac13&\frac13&\frac13\\\frac13&\frac13&\frac13\\\frac13&\frac13&\frac13\end{bmatrix}$$

$$G=\alpha A+(1-\alpha)B\qquad\alpha\in(0,1)\quad(\text{damping number})$$

> [!note] Osservazione (non presente negli appunti)
> $A$ e $B$ sono le matrici $T$ (tap) e $K$ (keyboard) della nota 43 e $\alpha$ è il $p$ di quella nota. Ogni colonna di $A$, $B$, $G$ somma a $1$ (si passa certamente da una pagina a qualche altra) e, poiché $B$ ha tutte le entrate positive e $1-\alpha>0$, $G$ ha **tutte le entrate strettamente positive**: è proprio l'ipotesi del [[251_Teorema_35_1_Teorema_di_Perron_Frobenius|teorema di Perron-Frobenius]].

## Note collegate
- [[43_PageRank_e_Matrice_di_Google]]
- [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]]
- [[41_Prodotto_Matriciale_Righe_per_Colonne]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/matrice-di-google
