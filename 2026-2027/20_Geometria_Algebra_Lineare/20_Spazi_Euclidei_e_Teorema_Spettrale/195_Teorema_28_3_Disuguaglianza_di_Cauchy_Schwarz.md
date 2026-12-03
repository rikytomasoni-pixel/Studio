---
tags: [GAL, spazi-euclidei, cauchy-schwarz, teorema, dimostrazione, lezione-28]
data: 2026-12-02
lezione: 28
fonte: "GAL 2026-2027 - 20261202 - LEZIONE 28.pdf (slide 220-221)"
---

# Teorema 28.3: disuguaglianza di Cauchy-Schwarz

> [!abstract] Teorema 28.3 (disuguaglianza di Cauchy-Schwarz)
> **HP** $(V,\langle\cdot,\cdot\rangle)$ spazio euclideo.
> **TH** $\forall\underline v,\underline w\in V\quad|\langle\underline v,\underline w\rangle|\le\|\underline v\|\cdot\|\underline w\|$

## Dimostrazione
**Caso 1: $\underline w=\underline 0$.** $\langle\underline v,\underline 0\rangle=\langle\underline v,0\underline v\rangle=0\langle\underline v,\underline v\rangle=0$ e $\|\underline v\|\cdot\|\underline 0\|=\|\underline v\|\cdot0=0$. Quindi $0\le0$.

**Caso 2: $\underline w\ne\underline 0$.** Consideriamo la combinazione lineare $\underline v+x\underline w$, $x\in\mathbb{R}$. Per definizione di norma e per bilinearità (linearità nel II fattore, poi nel I):
$$\|\underline v+x\underline w\|^2=\langle\underline v+x\underline w,\underline v+x\underline w\rangle=\langle\underline v+x\underline w,\underline v\rangle+x\langle\underline v+x\underline w,\underline w\rangle$$
$$=\langle\underline v,\underline v\rangle+x\langle\underline w,\underline v\rangle+x\langle\underline v,\underline w\rangle+x^2\langle\underline w,\underline w\rangle=\|\underline v\|^2+2x\langle\underline v,\underline w\rangle+x^2\|\underline w\|^2$$
Sia $f(x)=\|\underline v+x\underline w\|^2=\|\underline w\|^2x^2+2\langle\underline v,\underline w\rangle x+\|\underline v\|^2$, con $\|\underline w\|^2\ne0$ (coefficiente di $x^2$). **Studio di $f$:**
- $f(x)\ge0$ per ogni $x$;
- il grafico di $f$ è una parabola rivolta verso l'alto, che sta nel semipiano $y\ge0$.

Devo evitare che abbia $2$ zeri distinti: $f(x)=0$ implica $\Delta\le0$:
$$\Delta=(2\langle\underline v,\underline w\rangle)^2-4\|\underline w\|^2\|\underline v\|^2\le0\ \Rightarrow\ \langle\underline v,\underline w\rangle^2\le\|\underline w\|^2\|\underline v\|^2$$
$$|\langle\underline v,\underline w\rangle|=\sqrt{\langle\underline v,\underline w\rangle^2}\le\sqrt{\|\underline w\|^2\|\underline v\|^2}=\|\underline w\|\cdot\|\underline v\|\qquad\blacksquare$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 220: grafico di $y=f(x)$, parabola viola rivolta verso l'alto, con vertice sopra o sull'asse $x$ (nessun punto sotto l'asse). Da inserire in questa nota.

## Note collegate
- [[194_Definizione_28_2_Norma]]
- [[196_Corollario_Disuguaglianza_Triangolare]]
- [[197_Definizione_28_4_Angolo_tra_Vettori]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
