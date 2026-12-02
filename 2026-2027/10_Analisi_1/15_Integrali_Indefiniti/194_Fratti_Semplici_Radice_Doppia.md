---
tags:
  - AM1
  - integrali
  - funzioni-razionali
  - fratti-semplici
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 16-17)"
---

# Fratti semplici con radice doppia ($\Delta=0$)

## Esempio: $\displaystyle\int\frac{x+3}{x^2+2x+1}\,dx$
$x^2+2x+1=(x+1)^2$ ($\Delta=0$). Si cerca la decomposizione con **entrambe** le potenze del fattore:
$$\frac{x+3}{(x+1)^2}=\frac A{x+1}+\frac B{(x+1)^2}=\frac{Ax+A+B}{(x+1)^2}$$
$$\begin{cases}A=1\\A+B=3\end{cases}\iff\begin{cases}A=1\\B=2\end{cases}$$
Quindi
$$\int\frac{x+3}{x^2+2x+1}\,dx=\int\frac1{x+1}dx+2\int\frac1{(x+1)^2}dx=\log\lvert x+1\rvert-\frac2{x+1}+c\qquad x\neq-1$$

> [!warning] Attenzione alla costante
> $c\in\mathbb{R}$ può essere diversa per $x<-1$ e per $x>-1$.

> [!warning] Differenza rispetto al quaderno
> Nel quaderno (pag. 17) il secondo addendo è scritto $3\int\frac1{(x+1)^2}dx$ e il risultato $-\frac3{x+1}$. Dai coefficienti trovati ($A=1$, $B=2$) il coefficiente corretto è però **2**, quindi ho scritto $-\frac2{x+1}$. Verifica: $\left(\log\lvert x+1\rvert-\frac2{x+1}\right)'=\frac1{x+1}+\frac2{(x+1)^2}=\frac{x+3}{(x+1)^2}$ ✓.

## Note collegate
- [[193_Integrali_di_Funzioni_Razionali_Fratti_Semplici]]
- [[195_Fratti_Semplici_Denominatore_Irriducibile]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/razionali
