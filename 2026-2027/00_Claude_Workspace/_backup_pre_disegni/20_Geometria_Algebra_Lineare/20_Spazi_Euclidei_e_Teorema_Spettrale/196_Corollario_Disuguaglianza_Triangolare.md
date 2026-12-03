---
tags: [GAL, spazi-euclidei, norma, disuguaglianza-triangolare, dimostrazione, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 221)"
---

# Corollario: disuguaglianza triangolare

> [!abstract] Corollario (disuguaglianza triangolare)
> Per ogni $\underline v,\underline w$ in uno spazio euclideo: $\ \|\underline v+\underline w\|\le\|\underline v\|+\|\underline w\|$

**Dimostrazione.**
$$\|\underline v+\underline w\|^2=\langle\underline v+\underline w,\underline v+\underline w\rangle=f(1)=\|\underline v\|^2+2\langle\underline v,\underline w\rangle+\|\underline w\|^2$$
$$\le\|\underline v\|^2+2|\langle\underline v,\underline w\rangle|+\|\underline w\|^2\overset{\text{Cauchy-Schwarz}}\le\|\underline v\|^2+2\|\underline v\|\|\underline w\|+\|\underline w\|^2=(\|\underline v\|+\|\underline w\|)^2$$
Quindi $\|\underline v+\underline w\|^2\le(\|\underline v\|+\|\underline w\|)^2$ e, passando alla radice, $\|\underline v+\underline w\|\le\|\underline v\|+\|\underline w\|$. $\blacksquare$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 221: triangolo con vertici nell'origine $O$, nell'estremo di $\underline v$ e nell'estremo di $\underline v+\underline w$; il lato da $O$ a $\underline v$ è $\underline v$, quello successivo è $\underline w$, la diagonale da $O$ è $\underline v+\underline w$. Da inserire in questa nota.

## Note collegate
- [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz]]
- [[194_Definizione_28_2_Norma]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
