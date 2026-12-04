---
tags:
  - AM1
  - integrali
  - esempi
  - linearita
  - per-parti
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 11-12)"
---

# Esempi: integrali con linearità e per parti

## Esempio 1: linearità
$$\int\left(x^2+2e^{-3x}-\cos x\right)dx\overset{\text{linearità}}=\int x^2dx+2\int e^{-3x}dx-\int\cos x\,dx=\frac{x^3}3-\frac23e^{-3x}-\sin x+c$$
per ogni $x\in\mathbb{R}$, con $c\in\mathbb{R}$. Si usano [[188_Linearita_dell_Integrale_Indefinito]] e la tabella [[186_Primitive_delle_Funzioni_Elementari]].

## Esempio 2: per parti (due volte)
$$\int x^2e^x\,dx$$
Per parti, con $g(x)=x^2$, $g'(x)=2x$, $f'(x)=e^x$, $f(x)=e^x$:
$$\int x^2e^x\,dx=x^2e^x-2\int xe^x\,dx$$
Ancora per parti, con $g(x)=x$, $g'(x)=1$, $f'(x)=e^x$, $f(x)=e^x$:
$$\int xe^x\,dx=xe^x-\int e^x\,dx$$
Quindi
$$\int x^2e^x\,dx=x^2e^x-2\left[xe^x-\int e^xdx\right]=x^2e^x-2xe^x+2e^x+c\qquad\forall x\in\mathbb{R},\ c\in\mathbb{R}$$

## Note collegate
- [[188_Linearita_dell_Integrale_Indefinito]]
- [[189_Integrazione_per_Parti]]
- [[192_Esempi_di_Integrazione_per_Sostituzione]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/esempi
