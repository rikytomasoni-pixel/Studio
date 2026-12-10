---
tags: [GAL, forme-quadratiche, prodotto-scalare, simmetrica, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 249-250)"
---

# Condizioni su $A$ perché $\langle\cdot,\cdot\rangle_A$ sia un prodotto scalare

Si controllano le tre proprietà della Def. 28.1 ([[191_Definizione_28_1_Spazio_Euclideo]]) per $\langle\underline v,\underline w\rangle_A=\underline v^TA\underline w$.

## Bilinearità
È garantita dalle proprietà del prodotto matriciale. Ad esempio, sulla somma nel primo argomento:
$$\langle\underline v_1+\underline v_2,\underline w\rangle_A=(\underline v_1+\underline v_2)^TA\underline w=\underline v_1^TA\underline w+\underline v_2^TA\underline w=\langle\underline v_1,\underline w\rangle_A+\langle\underline v_2,\underline w\rangle_A$$
e analogamente per le altre proprietà (prodotto per scalari, secondo argomento). Nessuna condizione su $A$.

## Commutatività
$\langle\underline v,\underline w\rangle_A=\underline v^TA\underline w\in\mathbb{R}$ e $\langle\underline w,\underline v\rangle_A=\underline w^TA\underline v\in\mathbb{R}$. Poiché un numero coincide con la sua trasposta,
$$\underline v^TA\underline w=\underline w^TA\underline v=\left(\underline w^TA\underline v\right)^T=\underline v^TA^T\underline w$$
quindi si vuole $A=A^T$.

> [!important] Per la commutatività $A$ deve essere **simmetrica**.

## Positività
Deve valere
$$\langle\underline v,\underline v\rangle_A=\underline v^TA\underline v\ge0\quad\forall\underline v\in\mathbb{R}^n\qquad\text{e}\qquad\langle\underline v,\underline v\rangle_A=0\Rightarrow\underline v=\underline 0$$

## Caso $n=2$
Sia $A=\begin{bmatrix}a_{11}&a_{12}\\a_{12}&a_{22}\end{bmatrix}$ simmetrica. Allora
$$\langle\underline v,\underline v\rangle_A=a_{11}v_1^2+2a_{12}v_1v_2+a_{22}v_2^2$$
che è un **polinomio omogeneo di grado 2** nelle coordinate $v_1,v_2$.

> [!question] Obiettivo
> Capire per quali valori di $a_{11},a_{12},a_{22}$ questo polinomio è $>0$ per ogni $(v_1,v_2)\neq(0,0)$. Si risponde in generale con le forme quadratiche: [[225_Definizione_32_1_Forma_Quadratica]].

## Note collegate
- [[223_Prodotto_Scalare_Non_Standard_su_R_n]]
- [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]
- [[225_Definizione_32_1_Forma_Quadratica]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/prodotto-scalare
