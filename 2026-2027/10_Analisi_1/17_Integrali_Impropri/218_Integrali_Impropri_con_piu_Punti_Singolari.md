---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 10-12)"
---

# Integrali impropri con più punti singolari

> [!abstract] Definizione
> Sia $f:(a,b)\setminus\{z_1,\dots,z_N\}\to\mathbb{R}$, definita in $(a,b)$ tranne che nei punti
> $$z_0=a<z_1<\dots<z_N<z_{N+1}=b\qquad N\in\mathbb{N},\ a,b\in\overline{\mathbb{R}},\ a<b$$
> Supponiamo che $f$ sia Riemann integrabile in $[h,k]$ per ogni intervallo $[h,k]\subset(a,b)$ non contenente alcuno dei punti $z_1,\dots,z_N$.
> Allora diciamo che $f$ è **Riemann integrabile in senso improprio o generalizzato** in $(a,b)$ se lo è in ciascuno degli intervalli
> $$(z_{j-1},z_j)\qquad j=1,\dots,N+1$$
> e
> $$\int_a^bf(x)\,dx=\int_a^{z_1}f(x)\,dx+\int_{z_1}^{z_2}f(x)\,dx+\dots+\int_{z_N}^bf(x)\,dx=\sum_{j=1}^{N+1}\int_{z_{j-1}}^{z_j}f(x)\,dx\ \in\mathbb{R}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 10 del PDF: retta reale con i punti $a=z_0$, $z_1$, $z_2$, $z_N$, $b=z_{N+1}$ (nel disegno $a,b\in\mathbb{R}$), con l'intervallo da $a$ a $b$ evidenziato in rosso. Inserire il disegno qui.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 11 del PDF: grafico (con $a\in\mathbb{R}$, $b=+\infty$) di una funzione con asintoti verticali nei punti $z_1,z_2,z_3,\dots,z_N$ (tratteggiati), che in vari tratti diverge a $+\infty$ o a $-\infty$; evidenziata con tratteggio rosso l'area tra due rette azzurre $x=h$ e $x=k$ contenute in uno degli intervalli $(z_{j-1},z_j)$. Inserire il disegno qui.

## Osservazioni
> [!summary] Quando l'integrale non esiste, diverge o converge
> - Se **almeno uno** tra gli integrali $\int_{z_{j-1}}^{z_j}f(x)\,dx$, $j=1,\dots,N+1$, **non esiste**, oppure se **almeno due** di essi sono infiniti e discordi in segno, allora $\int_a^bf(x)\,dx$ **non esiste**.
> - Se almeno uno tra gli integrali diverge a $\pm\infty$, tutti gli integrali esistono in $\overline{\mathbb{R}}$ e quelli divergenti sono concordi in segno, allora $\int_a^bf(x)\,dx$ **diverge**. In questi casi $f$ **non** è Riemann integrabile in senso improprio in $(a,b)$.

Esempi in [[219_Esempi_di_Integrali_Impropri_con_Singolarita_Interna]].

## Note collegate
- [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]
- [[216_Divergenza_e_Non_Esistenza_dell_Integrale_Improprio]]
- [[219_Esempi_di_Integrali_Impropri_con_Singolarita_Interna]]
- [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
