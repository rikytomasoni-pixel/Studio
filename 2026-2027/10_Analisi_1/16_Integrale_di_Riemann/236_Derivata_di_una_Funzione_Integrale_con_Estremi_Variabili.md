---
tags:
  - AM1
  - integrali
  - riemann
  - teorema-fondamentale
  - funzione-integrale
  - dimostrazione
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 24-25)"
---

# Derivata di una funzione integrale con estremi variabili

> [!abstract] Corollario
> Sia $f:\mathbb{R}\to\mathbb{R}$ continua, siano $\alpha,\beta:\mathbb{R}\to\mathbb{R}$ derivabili. Consideriamo
> $$G(x)=\int_{\alpha(x)}^{\beta(x)}f(t)\,dt$$
> Allora $G$ è derivabile e vale
> $$G'(x)=\beta'(x)\,f(\beta(x))-\alpha'(x)\,f(\alpha(x))\qquad\forall x$$

## Dimostrazione
Segue dal teorema di derivazione di funzione composta ([[132_Regola_della_Catena]]).

Sia $x_0\in\mathbb{R}$ e sia
$$F(x)=\int_{x_0}^xf(t)\,dt$$
Allora $F$ derivabile e
$$F'(x)=f(x)\qquad\forall x$$
per il [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II|teorema fondamentale del calcolo integrale II]]. Inoltre
$$G(x)=\int_{\alpha(x)}^{\beta(x)}f(t)\,dt=\int_{x_0}^{\beta(x)}f(t)\,dt-\int_{x_0}^{\alpha(x)}f(t)\,dt=F(\beta(x))-F(\alpha(x))$$
$$\Rightarrow\ G'(x)=\beta'(x)\,F'(\beta(x))-\alpha'(x)\,F'(\alpha(x))=\beta'(x)\,f(\beta(x))-\alpha'(x)\,f(\alpha(x))\qquad\square$$

Esempi: [[237_Esempi_di_Studio_di_Funzioni_Integrali]].


## Note collegate
- [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II]]
- [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]]
- [[132_Regola_della_Catena]]
- [[237_Esempi_di_Studio_di_Funzioni_Integrali]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/funzione-integrale
