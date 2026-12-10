---
tags:
  - AM1
  - integrali
  - funzioni-razionali
  - fratti-semplici
  - arcotangente
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 17-18)"
---

# Fratti semplici con denominatore irriducibile ($\Delta<0$)

## Esempio: $\displaystyle\int\frac{x+3}{x^2+4x+5}\,dx$
$x^2+4x+5\neq0$ per ogni $x\in\mathbb{R}$ ($\Delta<0$). Si scrive il numeratore usando la derivata del denominatore:
$$\frac{x+3}{x^2+4x+5}=\frac{A(x^2+4x+5)'}{x^2+4x+5}+\frac B{x^2+4x+5}=\frac{2Ax+4A+B}{x^2+4x+5}$$
$$\begin{cases}2A=1\\4A+B=3\end{cases}\iff\begin{cases}A=\frac12\\B=1\end{cases}$$
Quindi
$$\int\frac{x+3}{x^2+4x+5}\,dx=\frac12\int\frac{2x+4}{x^2+4x+5}\,dx+\int\frac1{x^2+4x+5}\,dx=\frac12\log(x^2+4x+5)+\int\frac1{x^2+4x+5}\,dx$$

> [!note] Osservazione (non presente negli appunti)
> Il primo integrale è del tipo $\int\frac{\psi'}{\psi}$, con $\psi>0$, come in [[192_Esempi_di_Integrazione_per_Sostituzione]].

Per il secondo, completando il quadrato $x^2+4x+5=(x+2)^2+1$:
$$\int\frac1{x^2+4x+5}\,dx=\int\frac1{(x+2)^2+1}\,dx=\arctan(x+2)+c$$
In conclusione
$$\int\frac{x+3}{x^2+4x+5}\,dx=\frac12\log(x^2+4x+5)+\arctan(x+2)+c\qquad\forall x\in\mathbb{R},\ c\in\mathbb{R}$$

## Note collegate
- [[193_Integrali_di_Funzioni_Razionali_Fratti_Semplici]]
- [[194_Fratti_Semplici_Radice_Doppia]]
- [[190_Integrazione_per_Sostituzione]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/razionali
