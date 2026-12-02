---
tags:
  - AM1
  - integrali
  - integrale-definito
  - riemann
  - somma-di-cauchy-riemann
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 20-23)"
---

# Somma di Cauchy-Riemann

Sia $f:[a,b]\to\mathbb{R}$ limitata. Per ogni $n\in\mathbb{N}$, $n\ge1$, dividiamo $[a,b]$ in $n$ parti di **uguale lunghezza** tramite i punti equispaziati
$$x_k=a+k\,\frac{b-a}n\qquad k=0,\dots,n$$
$$a=x_0<x_1<x_2<\dots<x_{n-1}<x_n=b$$
ciascuno a distanza $\frac{b-a}n$ dal precedente e dal successivo. In ogni intervallo $[x_{k-1},x_k]$ scegliamo **arbitrariamente** un punto $t_k^{(n)}\in[x_{k-1},x_k]$, $k=1,\dots,n$.

> [!abstract] Somma di Cauchy-Riemann
> $$S_n=\sum_{k=1}^n(x_k-x_{k-1})\,f\!\left(t_k^{(n)}\right)=\frac{b-a}n\sum_{k=1}^nf\!\left(t_k^{(n)}\right)$$
> Ogni addendo è l'area (con segno) del rettangolo $R_k$ di base $[x_{k-1},x_k]$ e "altezza" (con segno) $f(t_k^{(n)})$:
> $$S_n=\sum_{k=1}^n\text{Area}(R_k)\quad\text{(con segno)}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 22: due grafici di una stessa $f$ (parte da un valore basso, scende a un minimo, poi risale a destra) con asse $x$ e i punti $a,b$. **$n=2$ ($S_2$)**: punti $x_0=a$, $x_1$, $x_2=b$, con $t_1^{(2)}\in[x_0,x_1]$ e $t_2^{(2)}\in[x_1,x_2]$ indicati da tratteggi azzurri; 2 rettangoli rossi con altezza $f(t_k^{(2)})$. **$n=3$ ($S_3$)**: punti $x_0,x_1,x_2,x_3$ e $t_1^{(3)},t_2^{(3)},t_3^{(3)}$; 3 rettangoli rossi. Segue "$n=4\ \dots$" senza disegno. Da inserire in questa nota.

Ad ogni passo della costruzione variano, in generale, sia i punti $x_0,\dots,x_n$ che realizzano la partizione di $[a,b]$, sia i punti $t_k^{(n)}\in[x_{k-1},x_k]$, per $n\in\mathbb{N}$, $n\ge1$ e $k=1,\dots,n$.

> [!info] Idea della definizione
> La somma di Cauchy-Riemann $S_n$ dà un valore **approssimato** di ciò che vogliamo definire "integrale di Riemann di $f$ in $[a,b]$", ottenuto come somma delle "aree" (con segno) dei rettangoli $R_k$, $k=1,\dots,n$.

## Note collegate
- [[196_Problema_dell_Area_Sottesa_al_Grafico]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
