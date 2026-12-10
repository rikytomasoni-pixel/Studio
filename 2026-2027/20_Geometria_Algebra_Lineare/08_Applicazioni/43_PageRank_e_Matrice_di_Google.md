---
tags: [GAL, matrici, applicazioni, pagerank, google, lezione-4]
data: 2026-10-01
lezione: 4
fonte: "GAL_2026-2027_-_20261001_-_LEZIONE_4.pdf (slide 39-42)"
---

# PageRank e matrice di Google (parte 1)

> [!example] Esempio (come funziona Google — parte 1)
> $S = \{\text{insieme delle pagine web (di interesse)}\}$
> $S \times S = \{(\text{pagina 1},\text{pagina 2}) \mid \text{pagina 1, pagina 2} \in S\}$
> [annotazioni: pagina 1 = pagina di arrivo (rosso); pagina 2 = pagina di partenza (blu)]
>
> Considero delle funzioni $f : S \times S \to \mathbb{R}$ che misurano la probabilità di navigare tra le pagine (secondo criteri assegnati) ([[30_Matrici_come_Rappresentazione_di_Funzioni]]).
> $$A : S \times S \to \mathbb{R}, \qquad a_{ij} = \text{probabilità di passare dalla pagina } j \text{ alla pagina } i.$$

**Google considera 2 comportamenti:** TAP RANDOM SURFER e KEYBOARD RANDOM SURFER.
*Random* significa che ogni possibile trasferimento è equiprobabile.
- **TAP:** mi muovo solo con i link ipertestuali.
- **KEYBOARD:** mi muovo solo scrivendo l'indirizzo esplicito della pagina.

![[PageRankGrafiTapKeyboard.png]]



$$T = \begin{bmatrix} 0 & 1 & 0 \\ \tfrac12 & 0 & 1 \\ \tfrac12 & 0 & 0 \end{bmatrix}, \qquad K = \begin{bmatrix} \tfrac13 & \tfrac13 & \tfrac13 \\ \tfrac13 & \tfrac13 & \tfrac13 \\ \tfrac13 & \tfrac13 & \tfrac13 \end{bmatrix}$$
(righe: arrivo pag. 1, 2, 3; colonne: partenza pag. 1, 2, 3).

> [!warning] Def. Matrice di Google
> $G$ = matrice di Google = media pesata tra le due matrici, con $p \in (0,1)$ (**damping number**):
> $$G = p\,T + (1-p)\,K$$

**Idea di Google:** la significatività corrisponde a per quanto tempo / quante volte visito una pagina.
- $G$ descrive le probabilità di navigazione in 1 step
- $G^2 = G \cdot G$ descrive le probabilità di navigazione in 2 step
- $G^3 = G \cdot G \cdot G$ descrive le probabilità di navigazione in 3 step
- $\vdots$
- $G^k$ descrive le probabilità di navigazione in $k$ step
- $\vdots$

(Le potenze sono prodotti righe per colonne: [[41_Prodotto_Matriciale_Righe_per_Colonne]].)

> [!example] Esempio (Python)
> Simulazione dell'evoluzione del PageRank su un grafo di 5 pagine (nodi 0-4): iterazione 0, iterazione 3, iterazione 10.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 42 (in alto): tre grafi «Evoluzione PageRank - Iterazione 0 / 3 / 10» con 5 nodi colorati secondo il valore di PageRank (scala di colore a lato). All'iterazione 0 i nodi hanno tutti lo stesso valore; nelle iterazioni successive i colori si differenziano e si stabilizzano.

**Domande**
- È sempre vero che questo processo si stabilizza?
- È importante come allochiamo le misure iniziali?

## Note collegate
- [[42_Prodotto_e_Composizione_di_Funzioni]]
- [[41_Prodotto_Matriciale_Righe_per_Colonne]]
- [[30_Matrici_come_Rappresentazione_di_Funzioni]]
- [[44_Proprieta_del_Prodotto_Matriciale]]
- Indice: [[05_Indice_Lezione_4]] · [[00_MOC_GAL]]

#GAL/applicazioni/pagerank-e-matrice-di-google
