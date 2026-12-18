---
tags: [GAL, pagerank, perron-frobenius, diagonalizzabilita, limite, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 279-280)"
---

# Convergenza di $A^k\underline v_0$ all'autovettore di $1$

Supponiamo che $A$ sia **diagonalizzabile** (con le ipotesi di [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]]). Prendiamo una base di autovettori $\mathcal{B}=\{\underline w_1,\underline w_2,\dots,\underline w_n\}$ con $\mathrm{Span}(\underline w_1)=V_1$ e $\underline v_0\in\mathbb{R}^n$ **vettore di inizio ricerca**. Calcoliamo
$$A\underline v_0,\quad A(A\underline v_0)=A^2\underline v_0,\ \dots,\ A^k\underline v_0\qquad\lim_{k\to\infty}A^k\underline v_0=\ ?$$

## Calcolo
Scriviamo $\underline v_0=x_1\underline w_1+\cdots+x_n\underline w_n$. Con $\lambda_1=1$:
$$A\underline v_0=x_1A\underline w_1+\cdots+x_nA\underline w_n=x_1\underline w_1+x_2\lambda_2\underline w_2+\cdots+x_n\lambda_n\underline w_n$$
$$A^2\underline v_0=A(A\underline v_0)=x_1\underline w_1+x_2\lambda_2^2\underline w_2+\cdots+x_n\lambda_n^2\underline w_n$$
$$\vdots$$
$$A^k\underline v_0=x_1\underline w_1+x_2\lambda_2^k\underline w_2+\cdots+x_n\lambda_n^k\underline w_n$$

Per **TH2**: $|\lambda|\le1$ e, ancora di più, per ogni $\lambda\neq1$ vale $|\lambda|<1$. Quindi
$$|\lambda_2|<1,\ |\lambda_3|<1,\ \dots,\ |\lambda_n|<1\ \Rightarrow\ \lim_{k\to\infty}\lambda_i^k=0\ \ (i\ge2)$$
$$\lim_{k\to\infty}A^k\underline v_0=\begin{cases}x_1\underline w_1&x_1\neq0\\\underline 0&x_1=0\quad(\text{probabilisticamente molto improbabile})\end{cases}$$

> [!note] Osservazione (non presente negli appunti)
> - TH2 come enunciato nel teorema 35.1 dice solo $|\lambda|\le1$; la disuguaglianza **stretta** per $\lambda\neq1$ ("ancora di più") è l'affermazione aggiunta a lezione e usata qui; vale per le matrici con entrate strettamente positive (come $G$).
> - Se $\underline v_0$ è un vettore di probabilità ($\sum$ delle coordinate $=1$) il limite è proprio $\underline p$ di [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]], perché $A$ conserva la somma delle coordinate (colonne di somma $1$).
> - La diagonalizzabilità è assunta (non dimostrata): vedi [[174_Matrici_Diagonalizzabili_Definizione_23_3]].

## Note collegate
- [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]]
- [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]
- [[255_Stima_del_PageRank_con_Cammini_Aleatori]]
- [[43_PageRank_e_Matrice_di_Google]]
- [[176_Obiettivo_1_Azione_di_L_sulla_Base_Diagonalizzante]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/convergenza
