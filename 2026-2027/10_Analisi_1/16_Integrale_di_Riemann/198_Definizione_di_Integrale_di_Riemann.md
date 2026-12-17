---
tags:
  - AM1
  - integrali
  - riemann
  - definizione
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 2-3)"
---

# Definizione di integrale di Riemann

> [!abstract] Somma di Cauchy-Riemann
> Sia $f:[a,b]\to\mathbb{R}$ limitata in $[a,b]$. Per ogni $n\in\mathbb{N}$, $n\ge1$, siano
> $$x_k=a+\frac{b-a}nk\quad k=0,\dots,n\qquad t_k^{(n)}\in[x_{k-1},x_k]\quad k=1,\dots,n$$
> Definiamo $\displaystyle S_n=\frac{b-a}n\sum_{k=1}^nf\!\left(t_k^{(n)}\right)$, **somma di Cauchy-Riemann** di $f$ (costruzione in [[197_Somma_di_Cauchy_Riemann]]).

> [!abstract] Definizione (integrabilità secondo Riemann)
> Diciamo che $f:[a,b]\to\mathbb{R}$ limitata in $[a,b]$ è **integrabile secondo Riemann** (in senso proprio) se, detta $S_n$ una qualsiasi successione di somme di Cauchy-Riemann (costruita come sopra), esiste finito
> $$\lim_{n\to\infty}S_n=L\in\mathbb{R}$$
> ed inoltre tale limite $L\in\mathbb{R}$ **NON DIPENDE** dalla scelta dei punti $t_k^{(n)}\in[x_{k-1},x_k]$, $k=1,\dots,n$, operata ad ogni passo $n$ della costruzione.

Chiameremo
$$L=\lim_{n\to\infty}S_n=\int_a^bf(x)\,dx$$
**integrale di Riemann** di $f$ in $[a,b]$.

Significato geometrico in [[199_Area_Sottesa_e_Area_con_Segno]]; esempi in [[200_Integrale_della_Funzione_Costante]] e [[201_Funzioni_non_Integrabili_secondo_Riemann]].

## Note collegate
- [[196_Problema_dell_Area_Sottesa_al_Grafico]]
- [[197_Somma_di_Cauchy_Riemann]]
- [[199_Area_Sottesa_e_Area_con_Segno]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
