---
tags: [GAL, spazi-euclidei, diagonalizzazione, matrici-simmetriche, dimostrazione, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 232-233)"
---

# Le matrici ortogonalmente diagonalizzabili sono simmetriche

Se $A$ è ortogonalmente diagonalizzabile, $A=PDP^T$ con $D$ diagonale ([[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]). Allora
$$A^T=(PDP^T)^T=(P^T)^TD^TP^T=PD^TP^T=PDP^T=A$$
(una matrice diagonale è uguale alla sua trasposta, $D^T=D$).

> [!important] Conclusione
> $A$ ortogonalmente diagonalizzabile $\Rightarrow$ $A=A^T$, cioè $A$ è una matrice **simmetrica**: $a_{ij}=a_{ji}$, simmetrica rispetto alla diagonale principale.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 233 (in alto): matrice generica $A=A^T$ con elementi $a_{11},a_{12},\dots,a_{1n}$ nella prima riga e $a_{12},a_{22},a_{23},\dots$ nella seconda; la diagonale principale in blu, e frecce viola che collegano elementi simmetrici rispetto alla diagonale (es. $a_{12}\leftrightarrow a_{12}$, $a_{1n}\leftrightarrow a_{1n}$). Da inserire in questa nota.

Il viceversa è il [[206_Teorema_29_6_Teorema_Spettrale|teorema spettrale]].

## Note collegate
- [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/diagonalizzazione
