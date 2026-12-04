---
tags: [GAL, spazi-euclidei, diagonalizzazione, matrici-ortogonali, definizione, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 231-232)"
---

# Definizione 29.5: matrice ortogonalmente diagonalizzabile

Per diagonalizzare una matrice abbiamo dovuto accettare di rinunciare alla base canonica.

> [!question] Domande
> Posso rinunciare alla base canonica senza rinunciare alle sue proprietà più importanti? Posso sostituire la base canonica con un'altra base **ortonormale**?

> [!abstract] Definizione 29.5
> Una matrice $A\in M_{\mathbb{R}}(n,n)$ si dice **ortogonalmente diagonalizzabile** se è diagonalizzabile su $\mathbb{R}$ mediante una base **ortonormale** di $\mathbb{R}^n$ formata da autovettori di $A$.

> [!question] Esistono matrici di questo tipo?
> Sia $\mathcal{E}$ la base canonica e $\mathcal{B}=\{\underline b_1,\dots,\underline b_n\}$ la base di autovettori. Assumiamo che $\mathcal{B}$ sia **ortonormale**, e sia $P=[\underline b_1|\dots|\underline b_n]$ (matrice di cambio di base, vedi [[174_Matrici_Diagonalizzabili_Definizione_23_3]]):

```mermaid
flowchart LR
    A1["ℝⁿ (base ε)"] -- "A" --> A2["ℝⁿ (base ε)"]
    B1["ℝⁿ (base ℬ)"] -- "D" --> B2["ℝⁿ (base ℬ)"]
    B1 -- "P" --> A1
    A1 -- "P⁻¹" --> B1
    B2 -- "P" --> A2
    A2 -- "P⁻¹" --> B2
```
![[DiagrammaDiagonalizzazioneOrtogonale.png]]
$$P^TP=\begin{bmatrix}\underline b_1^T\\\vdots\\\underline b_n^T\end{bmatrix}\begin{bmatrix}\underline b_1|\dots|\underline b_n\end{bmatrix}=\begin{bmatrix}\underline b_1^T\underline b_1&\cdots&\underline b_1^T\underline b_n\\\vdots&&\vdots\\\underline b_n^T\underline b_1&\cdots&\underline b_n^T\underline b_n\end{bmatrix}=\begin{bmatrix}\langle\underline b_1,\underline b_1\rangle&\cdots&\langle\underline b_1,\underline b_n\rangle\\\vdots&&\vdots\\\langle\underline b_n,\underline b_1\rangle&\cdots&\langle\underline b_n,\underline b_n\rangle\end{bmatrix}=\mathrm{Id}$$
perché $\langle\underline b_i,\underline b_i\rangle=1$ e $\langle\underline b_i,\underline b_j\rangle=0$ per $i\ne j$.

> [!important] Scoperta
> Se $P$ descrive il cambio di base di una base **ortonormale**, allora $P^{-1}=P^T$.

**Vantaggio 1**: enorme semplificazione per il calcolo di $P^{-1}$. Il diagramma diventa quello con $P^T$ al posto di $P^{-1}$, e $A=PDP^T$.

Conseguenza: [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]].

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 231: il quadrato commutativo $\mathbb{R}^n\xrightarrow{A}\mathbb{R}^n$ (in alto, base canonica $\mathcal{E}$) e $\mathbb{R}^n\xrightarrow{D}\mathbb{R}^n$ (in basso, base di autovettori $\mathcal{B}$), con $P$ verso l'alto e $P^{-1}$ verso il basso. Reso qui con un diagramma Mermaid; da sostituire con il disegno se si preferisce.

## Note collegate
- [[174_Matrici_Diagonalizzabili_Definizione_23_3]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]
- [[206_Teorema_29_6_Teorema_Spettrale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/diagonalizzazione
