---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, teorema, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 239); dimostrazione: GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 239-240) + GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 241)"
---

# Teorema 31.2: teorema della proiezione ortogonale

> [!abstract] Teorema 31.2 (teorema della proiezione ortogonale)
> **HP** $(V,\langle\cdot,\cdot\rangle)$ spazio euclideo **finitamente generato**; $H\subseteq V$ sottospazio vettoriale.
> **TH1** Per ogni $\underline v\in V$ esiste **un unico** $\underline v_H\in H$ tale che $\underline v-\underline v_H\in H^\perp$.
> **TH2** $\|\underline v-\underline v_H\|\le\|\underline v-\underline w\|$ per ogni $\underline w\in H$.

> [!note] Osservazione (non presente negli appunti)
> Il vettore $\underline v_H$ si chiama **proiezione ortogonale** di $\underline v$ su $H$. TH2 dice che $\underline v_H$ è il punto di $H$ **più vicino** a $\underline v$.

![[ProiezioneOrtogonaleSuH.png]]

Dimostrazioni:
- TH1 (esistenza e unicità): [[#Dimostrazione di TH1 (esistenza e unicita)|Dimostrazione di TH1: esistenza e unicità della proiezione ortogonale]]
- TH2 (minima distanza): [[#Dimostrazione di TH2 (minima distanza)|Dimostrazione di TH2 (minima distanza)]]

Conseguenze: [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]].

## Dimostrazione di TH1 (esistenza e unicita)

*Fonte: GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 239-240).*

### Esistenza
Nelle ipotesi del teorema posso costruire una base ortonormale per $H$: $\{\underline b_1,\dots,\underline b_h\}$.

> [!note] Osservazione (non presente negli appunti)
> Per questo serve che $V$ sia finitamente generato; vedi [[216_Algoritmo_di_Gram_Schmidt]].

Cerco $\underline v_H\in H$ tale che $\underline v-\underline v_H\in H^\perp=\{\underline b_1,\dots,\underline b_h\}^\perp$, cioè (per [[210_Complemento_Ortogonale_di_uno_Span_ed_Esempio]])
$$\underline v-\underline v_H\in H^\perp\iff\langle\underline v-\underline v_H,\underline b_i\rangle=0\quad\forall i=1,\dots,h$$
Poiché $\underline v_H\in H$, esistono $x_1,\dots,x_h\in\mathbb{R}$ con $\underline v_H=x_1\underline b_1+\dots+x_h\underline b_h$. Allora
$$\langle\underline v-(x_1\underline b_1+\dots+x_h\underline b_h),\underline b_i\rangle=0$$
Per la bilinearità:
$$\langle\underline v,\underline b_i\rangle-x_1\underbrace{\langle\underline b_1,\underline b_i\rangle}_{0}-\dots-x_i\langle\underline b_i,\underline b_i\rangle-\dots-x_h\underbrace{\langle\underline b_h,\underline b_i\rangle}_{0}=0$$
(i termini con $j\ne i$ si annullano perché la base è ortogonale)
$$\langle\underline v,\underline b_i\rangle-x_i\langle\underline b_i,\underline b_i\rangle=0\ \Rightarrow\ x_i=\frac{\langle\underline v,\underline b_i\rangle}{\langle\underline b_i,\underline b_i\rangle}$$
Questo dimostra l'**esistenza** di $\underline v_H$.

> [!note] Osservazione (non presente negli appunti)
> Ne dà anche la formula (vedi [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]):
> $$\underline v_H=\sum_{i=1}^h\frac{\langle\underline v,\underline b_i\rangle}{\langle\underline b_i,\underline b_i\rangle}\,\underline b_i$$

### Unicità
Devo dimostrare l'unicità. Supponiamo che ci siano due vettori $\underline v_H,\underline v_H'\in H$ tali che $\underline v-\underline v_H,\ \underline v-\underline v_H'\in H^\perp$. Allora
$$\underbrace{\underline v_H}_{\in H}+\underbrace{(\underline v-\underline v_H)}_{\in H^\perp}=\underline v=\underbrace{\underline v_H'}_{\in H}+\underbrace{(\underline v-\underline v_H')}_{\in H^\perp}$$
$$\Leftrightarrow\ \underline v_H-\underline v_H'=(\underline v-\underline v_H')-(\underline v-\underline v_H)$$
Il primo membro sta in $H$ (differenza di elementi di $H$), il secondo in $H^\perp$ (differenza di elementi di $H^\perp$): sono uguali, quindi appartengono a $H\cap H^\perp=\{\underline 0\}$ ([[211_Complemento_Ortogonale_e_Somma_Diretta]]):
$$\begin{cases}\underline v_H-\underline v_H'=\underline 0\\(\underline v-\underline v_H')-(\underline v-\underline v_H)=\underline 0\end{cases}\ \Rightarrow\ \underline v_H=\underline v_H'\qquad\blacksquare$$

## Dimostrazione di TH2 (minima distanza)

*Fonte: GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 241).*

![[MinimaDistanzaProiezione.png]]

Sia $\underline w\in H$. Scrivo
$$\|\underline v-\underline w\|^2=\|(\underline v-\underline v_H)+(\underline v_H-\underline w)\|^2$$
con $\underline v-\underline v_H\in H^\perp$ e $\underline v_H-\underline w\in H$, quindi i due addendi sono ortogonali e per il [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato|teorema di Pitagora]]
$$\|\underline v-\underline w\|^2=\|\underline v-\underline v_H\|^2+\|\underline v_H-\underline w\|^2\ \ge\ \|\underline v-\underline v_H\|^2$$
Dunque
$$\|\underline v-\underline w\|^2\ge\|\underline v-\underline v_H\|^2\iff\|\underline v-\underline w\|\ge\|\underline v-\underline v_H\|\qquad\blacksquare$$

## Note collegate
- [[211_Complemento_Ortogonale_e_Somma_Diretta]]
- [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]]
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- [[00_MOC_GAL]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]]
- [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]]
- [[194_Definizione_28_2_Norma]]

#GAL/spazi-euclidei/proiezione-ortogonale
