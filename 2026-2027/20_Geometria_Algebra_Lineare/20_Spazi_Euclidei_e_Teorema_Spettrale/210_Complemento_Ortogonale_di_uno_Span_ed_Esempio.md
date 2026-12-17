---
tags: [GAL, spazi-euclidei, complemento-ortogonale, esempio, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 238)"
---

# Complemento ortogonale di uno span ed esempio

## Riduzione ai generatori
Sia $H=\mathrm{Span}(\underline v_1,\dots,\underline v_k)\subseteq V$ un sottospazio vettoriale. Allora
$$\begin{aligned}H^\perp&=\{\underline v\in V\ |\ \langle\underline v,\underline w\rangle=0\ \ \forall\underline w\in H\}\\&=\{\underline v\in V\ |\ \langle\underline v,\lambda_1\underline v_1+\dots+\lambda_k\underline v_k\rangle=0\ \ \forall\lambda_i\in\mathbb{R}\}\\&=\{\underline v\in V\ |\ \lambda_1\langle\underline v,\underline v_1\rangle+\dots+\lambda_k\langle\underline v,\underline v_k\rangle=0\ \ \forall\lambda_i\in\mathbb{R}\}\\&\overset{(\ast)}{=}\{\underline v\in V\ |\ \langle\underline v,\underline v_i\rangle=0\ \ \forall i=1,\dots,k\}=\{\underline v_1,\dots,\underline v_k\}^\perp\end{aligned}$$

> [!note] Osservazione (non presente negli appunti)
> L'uguaglianza $(\ast)$, evidenziata in rosso sulla slide, si ottiene scegliendo i $\lambda_i$ uguali a $1$ in una posizione e $0$ nelle altre; il viceversa è immediato. In pratica, per calcolare $H^\perp$ basta imporre l'ortogonalità ai soli **generatori** di $H$: $\mathrm{Span}(\underline v_1,\dots,\underline v_k)^\perp=\{\underline v_1,\dots,\underline v_k\}^\perp$.

## Esempio in $\mathbb{R}^3$
$\mathbb{R}^3$ spazio euclideo, $H=\mathrm{Span}(\underline e_1+\underline e_3,\ \underline e_2+\underline e_3)$.
$$\begin{aligned}H^\perp&=\{\underline v\in\mathbb{R}^3\ |\ \langle\underline v,\underline w\rangle=0\ \ \forall\underline w\in H\}\\&=\{\underline v\in\mathbb{R}^3\ |\ \langle\underline v,\underline e_1+\underline e_3\rangle=0,\ \langle\underline v,\underline e_2+\underline e_3\rangle=0\}\\&=\left\{\begin{bmatrix}x\\y\\z\end{bmatrix}\in\mathbb{R}^3\ \Big|\ \left\langle\begin{bmatrix}x\\y\\z\end{bmatrix},\begin{bmatrix}1\\0\\1\end{bmatrix}\right\rangle=0,\ \left\langle\begin{bmatrix}x\\y\\z\end{bmatrix},\begin{bmatrix}0\\1\\1\end{bmatrix}\right\rangle=0\right\}\\&=\left\{\begin{bmatrix}x\\y\\z\end{bmatrix}\in\mathbb{R}^3\ \Big|\ x+z=0,\ y+z=0\right\}\\&=\mathrm{Ker}\left(\begin{bmatrix}1&0&1\\0&1&1\end{bmatrix}\right)=\mathrm{Ker}\left(\begin{bmatrix}(\underline e_1+\underline e_3)^T\\(\underline e_2+\underline e_3)^T\end{bmatrix}\right)\end{aligned}$$
> [!note] Osservazione (non presente negli appunti)
> Le righe della matrice sono i generatori di $H$ (trasposti): $H^\perp$ è il **nucleo** della matrice che ha per righe i generatori di $H$ ([[151_Nucleo_di_una_Applicazione_Lineare]]).

> [!note] Osservazione (non presente negli appunti)
> Risolvendo $x=-z$, $y=-z$ si ottiene $H^\perp=\mathrm{Span}\big((1,1,-1)^T\big)$, di dimensione $1=3-2=\dim\mathbb{R}^3-\dim H$, in accordo con [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]].

## Note collegate
- [[209_Definizione_31_1_Complemento_Ortogonale]]
- [[211_Complemento_Ortogonale_e_Somma_Diretta]]
- [[151_Nucleo_di_una_Applicazione_Lineare]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/complemento-ortogonale
