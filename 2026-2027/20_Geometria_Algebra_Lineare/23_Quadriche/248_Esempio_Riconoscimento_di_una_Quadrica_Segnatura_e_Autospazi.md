---
tags: [GAL, quadriche, esempio, autovalori, autospazi, segnatura, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 274-275)"
---

# Esempio: riconoscimento di una quadrica (segnatura e autospazi)

> [!example] Esempio
> Determinare quale quadrica è descritta dall'equazione
> $$x^2-2y^2+2xz+z^2-4x-4y+1=0$$

Scriviamola in forma matriciale ([[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]):
$$\begin{bmatrix}x&y&z\end{bmatrix}A\begin{bmatrix}x\\y\\z\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\\z\end{bmatrix}+c=0$$
$$A=\begin{bmatrix}1&0&1\\0&-2&0\\1&0&1\end{bmatrix},\qquad\underline b^T=\begin{bmatrix}-4&-4&0\end{bmatrix},\qquad c=1$$

Domande: qual è $r(A)$? Qual è la segnatura?

## Rango e segnatura
$r(A)=2$ (la terza riga coincide con la prima), quindi $\lambda_3=0$. Dalla traccia
$$\lambda_1+\lambda_2+0=\mathrm{tr}(A)=0\ \Rightarrow\ \lambda_2=-\lambda_1$$
perciò la segnatura è $(1,1)$.

## Autovalori
$$\chi_A(x)=\det\begin{bmatrix}1-x&0&1\\0&-2-x&0\\1&0&1-x\end{bmatrix}=(-2-x)\det\begin{bmatrix}1-x&1\\1&1-x\end{bmatrix}$$

> [!note] N.B.
> $\lambda_2=-2\ \Rightarrow\ \lambda_1=2$.

## Base ortonormale del nuovo sistema di riferimento (data dagli autovettori)

**$\lambda_1=2$:**
$$A-2\,\mathrm{Id}=\begin{bmatrix}-1&0&1\\0&-4&0\\1&0&-1\end{bmatrix}\quad(\text{la terza riga è ridondante})\qquad v_1=v_3,\ v_2=0$$
$$V_2=\mathrm{Span}\left(\begin{bmatrix}1\\0\\1\end{bmatrix}\right)=\mathrm{Span}\left(\frac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix}\right)$$

**$\lambda_2=-2$:**
$$A+2\,\mathrm{Id}=\begin{bmatrix}3&0&1\\0&0&0\\1&0&3\end{bmatrix}\quad(\text{la seconda riga è nulla})\qquad v_1=0,\ v_3=0\ (v_2\text{ sicuramente libera})$$
$$V_{-2}=\mathrm{Span}\left(\begin{bmatrix}0\\1\\0\end{bmatrix}\right)$$

**$\lambda_3=0$:**
$$A=\begin{bmatrix}1&0&1\\0&-2&0\\1&0&1\end{bmatrix}\quad(\text{la terza riga è ridondante})\qquad v_1=-v_3,\ v_2=0$$
$$V_0=\mathrm{Span}\left(\begin{bmatrix}-1\\0\\1\end{bmatrix}\right)=\mathrm{Span}\left(\frac1{\sqrt2}\begin{bmatrix}-1\\0\\1\end{bmatrix}\right)$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 275, in centro: assi $x$, $y$, $z$ con i tre vettori della base ortonormale in rosso: $\frac1{\sqrt2}\begin{bmatrix}1\\0\\1\end{bmatrix}$, $\begin{bmatrix}0\\1\\0\end{bmatrix}$ lungo $y$ e $\frac1{\sqrt2}\begin{bmatrix}-1\\0\\1\end{bmatrix}$ (con il simbolo dell'angolo retto tra i due nel piano $xz$); è tratteggiata la retta del primo vettore. Da inserire a mano.

## Matrice di cambio di base
$$P=\begin{bmatrix}\frac1{\sqrt2}&0&-\frac1{\sqrt2}\\[2pt]0&1&0\\[2pt]\frac1{\sqrt2}&0&\frac1{\sqrt2}\end{bmatrix},\qquad\begin{bmatrix}x\\y\\z\end{bmatrix}=P\begin{bmatrix}u\\v\\w\end{bmatrix}$$
Le colonne di $P$ sono gli autovettori normalizzati, nell'ordine $\lambda=2,\ -2,\ 0$. Il calcolo della sostituzione è in [[249_Esempio_Riconoscimento_di_una_Quadrica_Cambio_di_Coordinate_e_Forma_Canonica]].

> [!note] Osservazione (non presente negli appunti)
> Gli autospazi sono a due a due ortogonali perché $A$ è simmetrica ([[207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali]]); qui è verificabile direttamente: $(1,0,1)\cdot(-1,0,1)=0$, e $(0,1,0)$ è ortogonale a entrambi. Perciò $P$ è ortogonale e $P^TAP=P^{-1}AP=D=\mathrm{diag}(2,-2,0)$.

## Note collegate
- [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]
- [[249_Esempio_Riconoscimento_di_una_Quadrica_Cambio_di_Coordinate_e_Forma_Canonica]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[185_Definizione_26_1_Polinomio_Caratteristico]]
- [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/quadriche/esempio
