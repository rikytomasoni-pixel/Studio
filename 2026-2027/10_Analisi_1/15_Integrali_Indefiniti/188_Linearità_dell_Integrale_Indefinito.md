---
tags:
  - AM1
  - integrali
  - integrale-indefinito
  - linearità
  - dimostrazione
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 6-9)"
---

# Linearità dell'integrale indefinito

> [!abstract] Proposizione (linearità dell'integrale)
> Date $f,g:I\subseteq\mathbb{R}\to\mathbb{R}$ e $\alpha,\beta\in\mathbb{R}$, allora
> $$\int(\alpha f+\beta g)\,dx=\alpha\int f\,dx+\beta\int g\,dx$$
> cioè: se $F,G:I\subseteq\mathbb{R}\to\mathbb{R}$ sono primitive di $f,g$ in $I$ rispettivamente, allora $\alpha F+\beta G$ è primitiva di $\alpha f+\beta g$ in $I$.

**Dimostrazione.** Siano $F,G$ primitive di $f,g$ in $I$ rispettivamente e $\alpha,\beta\in\mathbb{R}$. Allora $\alpha F+\beta G:I\subseteq\mathbb{R}\to\mathbb{R}$ è derivabile e, per la linearità della derivata,
$$(\alpha F+\beta G)'(x)=\alpha F'(x)+\beta G'(x)=\alpha f(x)+\beta g(x)\qquad\forall x\in I$$
Per definizione $\alpha F+\beta G$ è primitiva di $\alpha f+\beta g$ in $I$. $\square$

Esempio svolto in [[191_Esempi_Integrali_con_Linearità_e_per_Parti]].

## Note collegate
- [[187_Integrale_Indefinito]]
- [[189_Integrazione_per_Parti]]
- [[190_Integrazione_per_Sostituzione]]
- [[131_Algebra_delle_Derivate]]
- [[00_MOC_Analisi_1]]
- [[203_Linearità_e_Additività_dell_Integrale_di_Riemann]]

#AM1/integrali/linearità
