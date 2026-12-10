---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, dimostrazione, minima-distanza, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 241)"
---

# Dimostrazione di TH2: $\underline v_H$ è il vettore di $H$ più vicino a $\underline v$

Enunciato: [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]].

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 241 (in alto): piano azzurro $H$ con un vettore $\underline v$ (rosso) e i vettori $\underline v-\underline v_H$ (rosso), $\underline v-\underline w$ (tratto nero spesso), $\underline v_H$ (viola), $\underline w$ (azzurro, in $H$) e $\underline v_H-\underline w$ (azzurro): il triangolo rettangolo con vertici $\underline v$, $\underline v_H$, $\underline w$. Inserire il disegno qui.

## Dimostrazione
Sia $\underline w\in H$. Scrivo
$$\|\underline v-\underline w\|^2=\|(\underline v-\underline v_H)+(\underline v_H-\underline w)\|^2$$
con $\underline v-\underline v_H\in H^\perp$ e $\underline v_H-\underline w\in H$, quindi i due addendi sono ortogonali e per il [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato|teorema di Pitagora]]
$$\|\underline v-\underline w\|^2=\|\underline v-\underline v_H\|^2+\|\underline v_H-\underline w\|^2\ \ge\ \|\underline v-\underline v_H\|^2$$
Dunque
$$\|\underline v-\underline w\|^2\ge\|\underline v-\underline v_H\|^2\iff\|\underline v-\underline w\|\ge\|\underline v-\underline v_H\|\qquad\blacksquare$$

## Note collegate
- [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]]
- [[213_Dimostrazione_Esistenza_e_Unicita_della_Proiezione_Ortogonale]]
- [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]]
- [[194_Definizione_28_2_Norma]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
