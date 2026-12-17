---
tags: [GAL, forme-quadratiche, definizione, semidefinita, indefinita, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 252-253)"
---

# Definizione 32.2 (parte 2): semidefinite e indefinite

> [!abstract] Definizione 32.2 (continua)
> - $q_A$ è **semidefinita positiva** se $q_A(\underline x)\ge0\ \ \forall\underline x$ ed esiste $\underline v=(v_1,\dots,v_n)\neq\underline 0$ con $q_A(\underline v)=0$.
> - $q_A$ è **semidefinita negativa** se $q_A(\underline x)\le0\ \ \forall\underline x$ ed esiste $\underline v\neq\underline 0$ con $q_A(\underline v)=0$.
> - $q_A$ è **indefinita** se esistono $\underline v_1,\underline v_2\in\mathbb{R}^n$ con $q_A(\underline v_1)>0$ e $q_A(\underline v_2)<0$.

## Esempi in $\mathbb{R}^2$
- **Semidefinita positiva:** $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $q(x,y)=x^2+0\cdot y^2=x^2\ge0$ per ogni $(x,y)$, ma $q(0,1)=0$.
- **Semidefinita negativa:** $A=\begin{bmatrix}0&0\\0&-1\end{bmatrix}$, $q(x,y)=-y^2$.

> [!note] Osservazione (non presente negli appunti)
> Per la semidefinita negativa: $-y^2\le0$ per ogni $(x,y)$ e $q(1,0)=0$.

- **Indefinita:** $A=\begin{bmatrix}1&0\\0&-1\end{bmatrix}$,
$$q(x,y)=\begin{bmatrix}x&y\end{bmatrix}\begin{bmatrix}1&0\\0&-1\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=x^2-y^2$$
con $q(1,0)=1>0$ e $q(0,1)=-1<0$.

## Note collegate
- [[226_Definizione_32_2_Forme_Quadratiche_Definite_Positive_e_Negative]]
- [[230_Classificazione_delle_Forme_Quadratiche_tramite_gli_Autovalori]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/classificazione
