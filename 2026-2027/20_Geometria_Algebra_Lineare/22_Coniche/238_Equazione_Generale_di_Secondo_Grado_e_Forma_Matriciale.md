---
tags: [GAL, coniche, forme-quadratiche, forma-matriciale, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 262-263)"
---

# Equazione generale di secondo grado e forma matriciale

**Step 2:** supponiamo di **non poter scegliere** il sistema di riferimento adatto (come in [[235_Equazione_Canonica_dell_Ellisse]] e [[237_Parabola_come_Luogo_Geometrico]]).

> [!tip] Osservazione
> La costruzione delle coniche come luoghi geometrici a partire da punti/rette arbitrari porta sempre a considerare **equazioni di secondo grado**.

Dobbiamo quindi studiare i punti $(x,y)\in\mathbb{R}^2$ che soddisfano equazioni del tipo
$$ax^2+2bxy+cy^2+dx+ey+f=0$$

> [!question] Domanda
> Tutte le equazioni di questo tipo producono delle coniche?

> [!note] Osservazione (non presente negli appunti)
> La risposta arriva con la [[241_Classificazione_delle_Coniche_Reali|classificazione]]: oltre a ellissi, iperboli e parabole compaiono anche casi degeneri (un punto, rette, l'insieme vuoto).

## Lettura matriciale
$$\underbrace{ax^2+2bxy+cy^2}_{\text{forma quadratica in }x,y}+\underbrace{dx+ey}_{\text{prodotto scalare }\left\langle\begin{bmatrix}d\\e\end{bmatrix},\begin{bmatrix}x\\y\end{bmatrix}\right\rangle}+f=0$$

La prima parte è una [[225_Definizione_32_1_Forma_Quadratica|forma quadratica]], la seconda un prodotto scalare, quindi
$$\begin{bmatrix}x&y\end{bmatrix}\underbrace{\begin{bmatrix}a&b\\b&c\end{bmatrix}}_{A}\begin{bmatrix}x\\y\end{bmatrix}+\begin{bmatrix}d&e\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}+f=0$$

> [!abstract] Notazione
> Un polinomio di secondo grado in $x$ e $y$ si può sempre scrivere come
> $$\begin{bmatrix}x&y\end{bmatrix}A\begin{bmatrix}x\\y\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\end{bmatrix}+c=0\qquad A=A^T\in M_{\mathbb{R}}(2,2),\quad\underline b\in\mathbb{R}^2,\quad c\in\mathbb{R}$$

> [!note] Osservazione (non presente negli appunti)
> Nella notazione le lettere cambiano significato: $\underline b=\begin{bmatrix}d\\e\end{bmatrix}$ e $c=f$ (non sono i coefficienti $b,c$ dell'equazione sopra). Il coefficiente $2b$ del termine misto si divide a metà tra le due posizioni fuori diagonale di $A$, che così è simmetrica.

**Step 3:** riconoscimento della conica: [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto]], [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]].

## Note collegate
- [[225_Definizione_32_1_Forma_Quadratica]]
- [[223_Prodotto_Scalare_Non_Standard_su_R_n]]
- [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto]]
- [[241_Classificazione_delle_Coniche_Reali]]
- [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/forma-matriciale
