---
tags:
  - AM1
  - integrali
  - riemann
  - funzioni-a-tratti
  - salto
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 18-19)"
---

# Integrale di funzioni con discontinuità a salto (o definite a tratti)

Siano $f:[a,b]\to\mathbb{R}$ e $r_1,\dots,r_N$ punti in $[a,b]$ tali che
$$r_0=a<r_1<r_2<\dots<r_N<r_{N+1}=b\qquad N\in\mathbb{N}$$
e
$$f(x)=\begin{cases}f_1(x)&x\in[a,r_1)\\f_2(x)&x\in(r_1,r_2)\\\ \vdots\\f_{N+1}(x)&x\in(r_N,b]\end{cases}$$
con $f_k:[r_{k-1},r_k]\to\mathbb{R}$, $k=1,\dots,N+1$, **Riemann integrabili** in $[r_{k-1},r_k]$ ($f$ può essere definita arbitrariamente in $r_1,r_2,\dots,r_N$).

![[FunzioneATrattiSalti.png]]

> [!abstract] Risultato
> Allora $f$ è Riemann integrabile in $[a,b]$ e
> $$\int_a^bf(x)\,dx=\int_a^{r_1}f_1\,dx+\int_{r_1}^{r_2}f_2\,dx+\dots+\int_{r_N}^bf_{N+1}\,dx=\sum_{k=1}^{N+1}\int_{r_{k-1}}^{r_k}f_k(x)\,dx$$

> [!note] Osservazione (non presente negli appunti)
> Segue da [[202_Classi_di_Funzioni_Integrabili]] (modifica in un numero finito di punti) e da [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann|additività sul dominio]].

## Note collegate
- [[202_Classi_di_Funzioni_Integrabili]]
- [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]]
- [[182_Funzione_a_Salto_senza_Primitive]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
