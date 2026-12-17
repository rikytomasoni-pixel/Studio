---
tags: [GAL, coniche, esempio, termine-misto, diagonalizzazione-ortogonale, cambio-di-base, parabola, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 264-266)"
---

# Esempio 2: eliminazione del termine misto con una base ortonormale

$$x^2-2xy+y^2-8x-8y=0$$
$$\begin{bmatrix}x&y\end{bmatrix}\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}+\begin{bmatrix}-8&-8\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=0$$

C'è il **termine misto**! Lo voglio eliminare:
$$\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\rightsquigarrow\begin{bmatrix}*&0\\0&*\end{bmatrix}$$

> [!tip] Idea
> **Diagonalizziamo** la matrice $A$. Lo possiamo fare con un **cambio di coordinate descritto da una base ortonormale**, perché $A$ è simmetrica ([[206_Teorema_29_6_Teorema_Spettrale]]).

## Autovalori
$$A=\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\qquad\det(A)=0=\lambda_1\lambda_2,\qquad\mathrm{tr}(A)=2=\lambda_1+\lambda_2$$
quindi $\lambda_1=0$, $\lambda_2=2$.

## Autospazi
**$\lambda=0$:** $\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$ (la seconda riga è ridondante): $v_1-v_2=0\iff v_1=v_2$
$$V_0=\mathrm{Span}\left(\begin{bmatrix}1\\1\end{bmatrix}\right)=\mathrm{Span}\left(\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}\right)$$

**$\lambda=2$:** $A-2\,\mathrm{Id}=\begin{bmatrix}-1&-1\\-1&-1\end{bmatrix}$ (la seconda riga è ridondante): $v_1+v_2=0$, $v_1=-v_2$
$$V_0^\perp=V_2=\mathrm{Span}\left(\begin{bmatrix}-1\\1\end{bmatrix}\right)=\mathrm{Span}\left(\frac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix}\right)$$
(autospazi ortogonali: [[207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali]]).

## Base ortonormale e matrice di cambio
$$\mathcal{B}^{ON}=\left\{\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix},\ \frac1{\sqrt2}\begin{bmatrix}-1\\1\end{bmatrix}\right\}\qquad P=\begin{bmatrix}\frac1{\sqrt2}&-\frac1{\sqrt2}\\[2pt]\frac1{\sqrt2}&\frac1{\sqrt2}\end{bmatrix}\qquad\begin{bmatrix}x\\y\end{bmatrix}=P\begin{bmatrix}X\\Y\end{bmatrix}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 265, al centro.** Gli assi $x,y$ (neri) e i nuovi assi $X,Y$ (blu) ruotati di $45^\circ$: $X$ lungo la bisettrice $y=x$, $Y$ lungo $y=-x$; i due versori della base ortonormale sono segnati in rosso/viola sugli assi blu. In arancione la **parabola**, con vertice nell'origine e asse lungo $X$, aperta verso il primo quadrante; una retta viola parallela all'asse $Y$, sotto l'origine.

## Sostituzione
$$\begin{bmatrix}x&y\end{bmatrix}A\begin{bmatrix}x\\y\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\end{bmatrix}+c=0$$
$$\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)^TA\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)+\underline b^T\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)+c=0$$
$$\begin{bmatrix}X&Y\end{bmatrix}\left(P^TAP\right)\begin{bmatrix}X\\Y\end{bmatrix}+\left(\underline b^TP\right)\begin{bmatrix}X\\Y\end{bmatrix}+c=0$$

dove $P^TAP=\begin{bmatrix}0&0\\0&2\end{bmatrix}$ e
$$\underline b^TP=\begin{bmatrix}-8&-8\end{bmatrix}\begin{bmatrix}\frac1{\sqrt2}&-\frac1{\sqrt2}\\[2pt]\frac1{\sqrt2}&\frac1{\sqrt2}\end{bmatrix}=\begin{bmatrix}-\frac{16}{\sqrt2}&0\end{bmatrix}$$

Quindi
$$\begin{bmatrix}X&Y\end{bmatrix}\begin{bmatrix}0&0\\0&2\end{bmatrix}\begin{bmatrix}X\\Y\end{bmatrix}+\begin{bmatrix}-\frac{16}{\sqrt2}&0\end{bmatrix}\begin{bmatrix}X\\Y\end{bmatrix}+0=0$$
$$2Y^2-\frac{16}{\sqrt2}X+0=0\qquad\Longrightarrow\qquad X=\frac{\sqrt2}{16}\,2Y^2=\frac{\sqrt2}{8}Y^2$$

È una **parabola** con asse lungo $X$ ([[237_Parabola_come_Luogo_Geometrico]], forma $x=by^2$).

> [!note] Osservazione (non presente negli appunti)
> - $P$ è ortogonale ($P^{-1}=P^T$, [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]), quindi $P^TAP=P^{-1}AP=\mathrm{diag}(\lambda_1,\lambda_2)$: l'ordine degli autovalori sulla diagonale segue l'ordine delle colonne di $P$. Con $\det P=1$ il cambio di coordinate è una **rotazione** (qui di $45^\circ$), che non deforma la conica.
> - La forma quadratica in base di autovettori è $q_A=\lambda_1X^2+\lambda_2Y^2=2Y^2$, come in [[228_Forma_Quadratica_in_Base_di_Autovettori]].

## Note collegate
- [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[168_Matrice_del_Cambio_di_Base_Definizione_23_1]]
- [[241_Classificazione_delle_Coniche_Reali]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/esempio
