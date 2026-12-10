---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, nucleo, immagine, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 243)"
---

# Nucleo e immagine della proiezione ortogonale

Per $P_H:V\to V$ ([[217_Proiezione_Ortogonale_come_Endomorfismo]]):
$$\boxed{\mathrm{Im}(P_H)=H}\qquad\boxed{\mathrm{Ker}(P_H)=H^\perp}$$
- $P_H(\underline v)=\underline v_H\in H$, e per $\underline v\in H$ vale $P_H(\underline v)=\underline v$: l'immagine è tutto $H$.
- $P_H(\underline v)=\underline 0\iff\underline v_H=\underline 0\iff\underline v-\underline 0=\underline v\in H^\perp$: i vettori mandati in $\underline 0$ sono quelli di $H^\perp$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 243 (in alto a destra): piano azzurro $H$ con un vettore rosso $\underline v$ che parte da un punto del piano ed è perpendicolare ad esso, con la scritta $P_H(\underline v)=\underline 0$ sul punto, e la freccia $P_H$ che indica la proiezione. Inserire il disegno qui.

Di conseguenza
$$\dim(H)=\dim\mathrm{Im}(P_H)\qquad\dim(H^\perp)=\dim\mathrm{Ker}(P_H)$$
(coerente con [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]] e col teorema di nullità più rango, [[164_Teorema_22_2_Teorema_di_Nullita_piu_Rango]]).

## Note collegate
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]]
- [[151_Nucleo_di_una_Applicazione_Lineare]]
- [[147_Immagine_di_una_Applicazione_Lineare_e_Suriettivita]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
