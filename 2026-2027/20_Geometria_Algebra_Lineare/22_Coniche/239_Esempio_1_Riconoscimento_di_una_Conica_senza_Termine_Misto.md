---
tags: [GAL, coniche, esempio, traslazione, completamento-del-quadrato, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 263-264)"
---

# Esempio 1: riconoscimento di una conica senza termine misto

**Step 3: riconoscimento della conica.** Caso facile: **nessun termine misto** $xy$.

$$9x^2+16y^2-36x+32y-92=0$$

In forma matriciale ([[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]]):
$$\begin{bmatrix}x&y\end{bmatrix}\begin{bmatrix}9&0\\0&16\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}+\begin{bmatrix}-36&32\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}-92=0$$

## Completo i quadrati
$$9\left(x^2-4x+4\right)-36+16\left(y^2+2y+1\right)-16-92=0$$
$$9(x-2)^2+16(y+1)^2=144$$

## Traslazione dell'origine
Pongo
$$X=x-2,\qquad Y=y+1$$
e ottengo
$$9X^2+16Y^2=144\qquad\Longrightarrow\qquad\frac{X^2}{16}+\frac{Y^2}{9}=1$$
con $a^2=16$, $b^2=9$, cioè $a=4$, $b=3$: è un'**ellisse** ([[235_Equazione_Canonica_dell_Ellisse]]).

La nuova origine $(X,Y)=(0,0)$ corrisponde a
$$\begin{cases}x-2=0\\y+1=0\end{cases}\qquad\Longrightarrow\qquad x=2,\quad y=-1$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 264, in alto.** Gli assi originali $x,y$ (neri) e gli assi traslati $X,Y$ (blu) con origine nel punto $(2,-1)$; l'ellisse viola centrata in $(2,-1)$ con semiassi $a=4$ (orizzontale) e $b=3$ (verticale) segnati con parentesi graffe; sugli assi neri sono indicati i valori $-1$ e $2$.

> [!success] Morale
> Se **non c'è** $xy$ nell'equazione, **traslo** il sistema di riferimento e trovo un'equazione in **forma canonica**!

## Note collegate
- [[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]]
- [[235_Equazione_Canonica_dell_Ellisse]]
- [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]]
- [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/esempio
