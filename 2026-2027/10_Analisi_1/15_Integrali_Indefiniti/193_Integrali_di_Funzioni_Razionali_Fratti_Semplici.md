---
tags:
  - AM1
  - integrali
  - funzioni-razionali
  - fratti-semplici
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 14-16)"
---

# Funzioni razionali: scomposizione in fratti semplici ($\Delta>0$)

> [!question] Domanda
> Esiste un algoritmo per calcolare $\displaystyle\int\frac{P(x)}{Q(x)}\,dx$, con $P(x),Q(x)$ polinomi di grado qualsiasi? Sì: la **scomposizione in fratti semplici**. Tre casi per un denominatore di secondo grado: $\Delta>0$ (questa nota), [[194_Fratti_Semplici_Radice_Doppia|$\Delta=0$]], [[195_Fratti_Semplici_Denominatore_Irriducibile|$\Delta<0$]].

## Esempio: $\displaystyle\int\frac{x+1}{x^2-3x+2}\,dx$
Cerchiamo le soluzioni di $x^2-3x+2=0$: $\Delta>0$ e $x^2-3x+2=(x-2)(x-1)$. Cerchiamo $A,B$ tali che
$$\frac{x+1}{(x-2)(x-1)}=\frac A{x-2}+\frac B{x-1}=\frac{Ax-A+Bx-2B}{(x-2)(x-1)}=\frac{(A+B)x+(-A-2B)}{(x-2)(x-1)}$$
Uguagliando i coefficienti:
$$\begin{cases}A+B=1\\-A-2B=1\end{cases}\iff\begin{cases}A=1-B\\-1+B-2B=1\end{cases}\iff\begin{cases}B=-2\\A=3\end{cases}$$
Quindi
$$\int\frac{x+1}{x^2-3x+2}\,dx=\int\left(\frac3{x-2}-\frac2{x-1}\right)dx=3\int\frac1{x-2}dx-2\int\frac1{x-1}dx=3\log\lvert x-2\rvert-2\log\lvert x-1\rvert+c$$
per ogni $x\neq1,2$.

> [!warning] Attenzione alla costante
> La costante $c$ **può essere diversa** in $(-\infty,1)$, in $(1,2)$ e in $(2,\infty)$: il dominio non è un intervallo ([[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]]).

## Note collegate
- [[194_Fratti_Semplici_Radice_Doppia]]
- [[195_Fratti_Semplici_Denominatore_Irriducibile]]
- [[190_Integrazione_per_Sostituzione]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/razionali
