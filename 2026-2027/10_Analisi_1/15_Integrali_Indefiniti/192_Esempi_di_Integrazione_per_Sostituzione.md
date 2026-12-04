---
tags:
  - AM1
  - integrali
  - esempi
  - sostituzione
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 12-14)"
---

# Esempi: integrazione per sostituzione

## Esempio 1: $\displaystyle\int\frac{t}{1+t^2}\,dt$
$$\int\frac t{1+t^2}\,dt=\frac12\int\frac{2t}{1+t^2}\,dt=\frac12\int\frac{\psi'(t)}{\psi(t)}\,dt\qquad\text{con }x=\psi(t)=t^2+1\ (>0)$$
Poiché $\int\frac1x\,dx=\log x+c$ per $x>0$ ([[186_Primitive_delle_Funzioni_Elementari]]), per sostituzione ([[190_Integrazione_per_Sostituzione]]) concludiamo che
$$\int\frac t{1+t^2}\,dt=\frac12\log\psi(t)+c=\frac12\log(1+t^2)+c$$

## Esempio 2: $\displaystyle\int\frac1{e^x+e^{-x}}\,dx$
Poniamo $t=e^x$, cioè $x=\log t$ ($t>0$). Allora
$$dt=e^x\,dx=t\,dx\ \Rightarrow\ dx=\frac1t\,dt\qquad\left(\frac{dt}{dx}=e^x,\ \frac{dx}{dt}=\frac1t\right)$$
$$\int\frac1{e^x+e^{-x}}\,dx=\int\frac1{t+\frac1t}\cdot\frac1t\,dt=\int\frac1{1+t^2}\,dt=\arctan t+c=\arctan e^x+c$$
per ogni $x\in\mathbb{R}$, con $c\in\mathbb{R}$.

## Note collegate
- [[190_Integrazione_per_Sostituzione]]
- [[191_Esempi_Integrali_con_Linearità_e_per_Parti]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/esempi
