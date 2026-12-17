---
tags:
  - AM1
  - integrali
  - riemann
  - teorema
  - dimostrazione
  - media-integrale
  - D26
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 13-14)"
---

# Teorema della media integrale (D26)

> [!abstract] Teorema (della media integrale)
> Sia $f:[a,b]\to\mathbb{R}$ **continua** in $[a,b]$ (quindi Riemann integrabile). Allora esiste $x_0\in[a,b]$ tale che
> $$f(x_0)=\frac1{b-a}\int_a^bf(x)\,dx$$

> [!abstract] Definizione (valor medio)
> Se $f:[a,b]\to\mathbb{R}$ è Riemann integrabile in $[a,b]$, allora $\displaystyle\frac1{b-a}\int_a^bf(x)\,dx$ si dice **valor medio** di $f$ in $[a,b]$.

## Dimostrazione
Essendo $f$ continua in $[a,b]$, è Riemann integrabile ([[202_Classi_di_Funzioni_Integrabili]]). Inoltre, per [[112_Teorema_di_Weierstrass|Weierstrass]], assume valore massimo $M$ e valore minimo $m$ in $[a,b]$:
$$M=\max_{[a,b]}f(x)\qquad m=\min_{[a,b]}f(x)$$
Ovviamente $m\le f(x)\le M$ per ogni $x\in[a,b]$. Poiché le funzioni costanti sono integrabili ([[200_Integrale_della_Funzione_Costante]]), per la [[205_Positivita_e_Monotonia_dell_Integrale|monotonia dell'integrale]]
$$\underbrace{\int_a^bm\,dx}_{m(b-a)}\le\int_a^bf(x)\,dx\le\underbrace{\int_a^bM\,dx}_{M(b-a)}\ \Rightarrow\ m\le\frac1{b-a}\int_a^bf(x)\,dx\le M$$
cioè $\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx\in[m,M]=\mathrm{Im}\,f$. Infatti, poiché $f:[a,b]\to\mathbb{R}$ è continua, per il [[113_Teorema_dei_Valori_Intermedi|teorema dei valori intermedi]] $\mathrm{Im}\,f=[m,M]$. Dunque esiste $x_0\in[a,b]$ tale che
$$f(x_0)=\frac1{b-a}\int_a^bf(x)\,dx\qquad\square$$

## Note collegate
- [[205_Positivita_e_Monotonia_dell_Integrale]]
- [[200_Integrale_della_Funzione_Costante]]
- [[112_Teorema_di_Weierstrass]]
- [[113_Teorema_dei_Valori_Intermedi]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/media-integrale #AM1/dimostrazioni
