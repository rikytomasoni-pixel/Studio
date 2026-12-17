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

![[MatriceSimmetricaElementiSpeculari.png]]

Il viceversa è il [[206_Teorema_29_6_Teorema_Spettrale|teorema spettrale]].

## Note collegate
- [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]]
- [[225_Definizione_32_1_Forma_Quadratica]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/diagonalizzazione
