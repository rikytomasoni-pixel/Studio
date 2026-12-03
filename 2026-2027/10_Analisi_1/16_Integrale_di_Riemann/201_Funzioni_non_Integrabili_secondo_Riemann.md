---
tags:
  - AM1
  - integrali
  - riemann
  - controesempio
  - dirichlet
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 6-8)"
---

# Funzioni non integrabili secondo Riemann

## Esempio 1: funzione illimitata
$$f(x)=\begin{cases}\dfrac1x&x\in(0,1]\\[1mm]0&x=0\end{cases}\qquad f:[0,1]\to\mathbb{R}$$
$f$ **non è limitata** $\Rightarrow$ non è Riemann integrabile (la definizione richiede $f$ limitata, [[198_Definizione_di_Integrale_di_Riemann]]).

## Esempio 2: funzione limitata ma non integrabile (Dirichlet)
Esempio di funzione definita in un intervallo chiuso e limitato, limitata, ma **non** Riemann integrabile: $f:[0,1]\to\mathbb{R}$
$$f(x)=\begin{cases}1&x\in\mathbb{Q}\cap[0,1]\\0&x\in[0,1]\setminus\mathbb{Q}\end{cases}\qquad\text{funzione di Dirichlet in }[0,1]\quad(a=0,\ b=1)$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 7: grafico della funzione di Dirichlet su $[0,1]$: assi cartesiani con i punti $0$ e $1$ sull'asse $x$ e il livello $1$ sull'asse $y$; tratteggio rosso alle quote $y=1$ e $y=0$ e un tratteggio verticale in $x=1$ (a indicare i due "rami" dei valori $1$ e $0$). Da inserire in questa nota.

Per $n\ge1$ costruiamo due successioni di somme di Cauchy-Riemann, $S_n$ e $s_n$.
- Per $S_n$, ad ogni passo $n$ scegliamo i punti $t_k^{(n)}\in[x_{k-1},x_k]$, $k=1,\dots,n$, **tutti in $\mathbb{Q}$**:
$$S_n=\frac{b-a}n\sum_{k=1}^nf(t_k^{(n)})=\frac1n\sum_{k=1}^n1=1\ \Rightarrow\ \lim_{n\to\infty}S_n=1$$
- Per $s_n$, ad ogni passo $n$ scegliamo i punti $t_k^{(n)}\in[x_{k-1},x_k]$, $k=1,\dots,n$, **tutti in $[0,1]\setminus\mathbb{Q}$**:
$$s_n=\frac1n\sum_{k=1}^n0=0\ \Rightarrow\ \lim_{n\to\infty}s_n=0$$

Poiché $\lim S_n\ne\lim s_n$, $f$ **non è Riemann integrabile** in $[0,1]$. (In ogni intervallo esistono infiniti punti razionali e infiniti punti irrazionali tra cui scegliere i $t_k^{(n)}$.)

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[202_Classi_di_Funzioni_Integrabili]]
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
