---
tags: [GAL, forme-quadratiche, teorema-spettrale, diagonalizzazione, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 253)"
---

# La forma quadratica in base di autovettori

> [!note] Osservazione
> $A$ simmetrica $\Rightarrow$ $A$ ortogonalmente diagonalizzabile ([[206_Teorema_29_6_Teorema_Spettrale]]).

Sia $Q$ la matrice di cambio di base ortonormale che diagonalizza $A$, con $D=Q^TAQ$ diagonale. Si hanno due identificazioni di $\mathbb{R}^n$ legate da
$$\underline x=Q\underline y,\qquad\underline y=Q^T\underline x$$
e due forme quadratiche, $q_A$ (nelle coordinate $\underline x$) e $q_D$ (nelle coordinate $\underline y$).

![[DiagrammaFormaQuadraticaAutovettori.png]]

## Calcolo
$$q_D(\underline y)=q_A(Q\underline y)=q_A(\underline x)=(Q\underline y)^TA(Q\underline y)=\underline y^T\underbrace{(Q^TAQ)}_{D}\underline y=\underline y^TD\,\underline y$$
con $D=\begin{bmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{bmatrix}$ ($\lambda_i$ autovalori di $A$). Quindi
$$q_D(\underline y)=\begin{bmatrix}y_1&\dots&y_n\end{bmatrix}\begin{bmatrix}\lambda_1&&0\\&\ddots&\\0&&\lambda_n\end{bmatrix}\begin{bmatrix}y_1\\\vdots\\y_n\end{bmatrix}=\lambda_1y_1^2+\lambda_2y_2^2+\dots+\lambda_ny_n^2$$

> [!note] Osservazione (non presente negli appunti)
> In base di autovettori la forma quadratica è una **somma di quadrati pesati dagli autovalori**.

Si pone $\lambda_{\max}=\max\{\lambda_1,\dots,\lambda_n\}$ e $\lambda_{\min}=\min\{\lambda_1,\dots,\lambda_n\}$. Il confronto con $\|\underline y\|^2$ è in [[229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi]].

## Note collegate
- [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]
- [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/diagonalizzazione
