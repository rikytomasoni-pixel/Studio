---
tags: [GAL, quadriche, esempio, cambio-di-coordinate, paraboloide-iperbolico, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 275-276)"
---

# Esempio: riconoscimento di una quadrica (cambio di coordinate e forma canonica)

Prosegue [[248_Esempio_Riconoscimento_di_una_Quadrica_Segnatura_e_Autospazi]]: $x^2-2y^2+2xz+z^2-4x-4y+1=0$, con $P$ e $\begin{bmatrix}x\\y\\z\end{bmatrix}=P\begin{bmatrix}u\\v\\w\end{bmatrix}$.

## Sostituzione
$$\left(P\begin{bmatrix}u\\v\\w\end{bmatrix}\right)^TA\left(P\begin{bmatrix}u\\v\\w\end{bmatrix}\right)+\underline b^TP\begin{bmatrix}u\\v\\w\end{bmatrix}+c=0$$
$$\begin{bmatrix}u&v&w\end{bmatrix}P^TAP\begin{bmatrix}u\\v\\w\end{bmatrix}+\underline b^TP\begin{bmatrix}u\\v\\w\end{bmatrix}+c=0$$
con $P^TAP=D$ e
$$\underline b^TP=\begin{bmatrix}-4&-4&0\end{bmatrix}\begin{bmatrix}\frac1{\sqrt2}&0&-\frac1{\sqrt2}\\[2pt]0&1&0\\[2pt]\frac1{\sqrt2}&0&\frac1{\sqrt2}\end{bmatrix}=\begin{bmatrix}-\frac4{\sqrt2}&-4&\frac4{\sqrt2}\end{bmatrix}$$
$$\begin{bmatrix}u&v&w\end{bmatrix}\begin{bmatrix}2&0&0\\0&-2&0\\0&0&0\end{bmatrix}\begin{bmatrix}u\\v\\w\end{bmatrix}+\begin{bmatrix}-\frac4{\sqrt2}&-4&\frac4{\sqrt2}\end{bmatrix}\begin{bmatrix}u\\v\\w\end{bmatrix}+1=0$$
$$2u^2-\frac4{\sqrt2}u-2v^2-4v+\frac4{\sqrt2}w+1=0$$

## Completamento dei quadrati
$$2\left(u^2-\frac2{\sqrt2}u+\frac12\right)-1-2\left(v^2+2v+1\right)+2+\frac4{\sqrt2}w+1=0$$
$$\left(u-\frac1{\sqrt2}\right)^2-(v+1)^2+\frac2{\sqrt2}w+1=0$$
$$\left(u-\frac1{\sqrt2}\right)^2-(v+1)^2+\frac2{\sqrt2}\left(w+\frac{\sqrt2}2\right)=0$$

## Traslazione
$$\begin{cases}X=u-\dfrac1{\sqrt2}\\[4pt]Y=v+1\\[2pt]Z=w+\dfrac{\sqrt2}2\end{cases}\quad\Longrightarrow\quad X^2-Y^2+\sqrt2\,Z=0\quad\Longrightarrow\quad\frac{X^2}{\sqrt2}-\frac{Y^2}{\sqrt2}=-Z$$

Questa è la forma $\frac{x^2}{a^2}-\frac{y^2}{b^2}=\pm z$ con $a^2=b^2=\sqrt2$: la quadrica è un **paraboloide iperbolico** ([[246_Classificazione_Quadriche_Rango_2_Paraboloidi_e_Cilindri]]), coerente con rango $2$ e segnatura $(1,1)$.

> [!note] Osservazione (non presente negli appunti)
> - Nella riga del completamento dei quadrati le costanti sono: $2\cdot\frac12=1$ (da sottrarre), $2\cdot1=2$ (da aggiungere) e il $+1$ di partenza; il termine in $w$ resta intatto perché $\lambda_3=0$ (non c'è $w^2$).
> - $\frac{2}{\sqrt2}\cdot\frac{\sqrt2}{2}=1$: è questo che permette di assorbire il $+1$ nella traslazione di $w$.

## Note collegate
- [[248_Esempio_Riconoscimento_di_una_Quadrica_Segnatura_e_Autospazi]]
- [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]
- [[246_Classificazione_Quadriche_Rango_2_Paraboloidi_e_Cilindri]]
- [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]]
- [[168_Matrice_del_Cambio_di_Base_Definizione_23_1]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/quadriche/esempio
