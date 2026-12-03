---
tags:
  - AM1
  - integrali
  - riemann
  - esempi
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 5-6)"
---

# Esempio: integrale della funzione costante

Sia $f:[a,b]\to\mathbb{R}$, $f(x)=c$ per ogni $x\in[a,b]$.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 5: grafico della funzione costante $f=c$ (retta orizzontale all'altezza $c>0$) tra $x=a$ e $x=b$, con il rettangolo sottostante tratteggiato in rosso. Da inserire in questa nota.

Allora
$$\int_a^bc\,dx=c(b-a)$$
**Infatti**, per ogni $n\in\mathbb{N}$, $n\ge1$, con $x_k=a+\frac{b-a}nk$ ($k=0,\dots,n$) e per ogni $t_k^{(n)}\in[x_{k-1},x_k]$ vale $f(t_k^{(n)})=c$, $k=1,\dots,n$. Quindi
$$S_n=\frac{b-a}n\sum_{k=1}^nf\!\left(t_k^{(n)}\right)=\frac{b-a}n\sum_{k=1}^nc=(b-a)c\ \Rightarrow\ \lim_{n\to\infty}S_n=(b-a)c$$
**indipendentemente dalla scelta dei punti** $t_k^{(n)}$, $k=1,\dots,n$. Dunque $\int_a^bc\,dx=c(b-a)$.

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[199_Area_Sottesa_e_Area_con_Segno]]
- [[206_Teorema_della_Media_Integrale]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
