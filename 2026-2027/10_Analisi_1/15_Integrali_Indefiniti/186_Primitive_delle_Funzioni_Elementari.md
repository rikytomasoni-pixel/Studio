---
tags:
  - AM1
  - integrali
  - primitive
  - funzioni-elementari
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 5)"
---

# Primitive delle funzioni elementari

> [!note] Osservazione (non presente negli appunti)
> Ogni riga si verifica derivando la primitiva (vedi [[128_Derivate_delle_Funzioni_Elementari]] e [[135_Derivate_di_arctan_log_arcsin]]).

| $f(x)$ | $F(x)$ | Condizioni |
|---|---|---|
| $k$ | $kx+c$ | $\forall k\in\mathbb{R}$ |
| $x^n$ | $\dfrac{x^{n+1}}{n+1}+c$ | $\forall n\in\mathbb{N}$ |
| $x^\alpha$ | $\dfrac{x^{\alpha+1}}{\alpha+1}+c$ | $\forall\alpha\neq-1$ |
| $\dfrac1x$ | $\log\lvert x\rvert+c$ | vedi osservazione |
| $\cos x$ | $\sin x+c$ | |
| $\sin x$ | $-\cos x+c$ | |
| $e^{\alpha x}$ | $\dfrac{e^{\alpha x}}{\alpha}+c$ | $\alpha\neq0$ |
| $\dfrac1{1+x^2}$ | $\arctan x+c$ | |
| $\dfrac1{\sqrt{1-x^2}}$ | $\arcsin x+c$ | |
| $\cosh x$ | $\sinh x+c$ | |
| $\sinh x$ | $\cosh x+c$ | |

> [!warning] Il caso di $\frac1x$
> $\log\lvert x\rvert+c$ è primitiva di $\frac1x$ **separatamente** in $(-\infty,0)$ e in $(0,\infty)$: la costante $c$ **può essere diversa** in $(-\infty,0)$ e in $(0,\infty)$, perché il dominio non è un intervallo (vedi [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]]).

## Note collegate
- [[181_Primitiva_di_una_Funzione]]
- [[187_Integrale_Indefinito]]
- [[128_Derivate_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]

#AM1/integrali/primitive
