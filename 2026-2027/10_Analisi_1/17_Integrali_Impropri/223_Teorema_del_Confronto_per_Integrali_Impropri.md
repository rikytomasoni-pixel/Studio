---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - teorema
  - confronto
  - D28
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 17-18)"
---

# Teorema del confronto per integrali impropri (D28)

> [!abstract] Teorema (criterio del confronto)
> Siano $f,g:[a,b)\to\mathbb{R}$ con $a\in\mathbb{R}$, $b\in\mathbb{R}\cup\{+\infty\}$, $a<b$. Siano $f,g$ Riemann integrabili in senso proprio in $[a,k]$ per ogni $k\in(a,b)$. Supponiamo che esista $x_0\in(a,b)$ tale che
> $$0\le f(x)\le g(x)\qquad\forall x\in[x_0,b)$$
> Allora $\int_a^bf(x)\,dx$ e $\int_a^bg(x)\,dx$ esistono in $\overline{\mathbb{R}}$ e:
> 1. se $\int_a^bg(x)\,dx$ **converge**, converge anche $\int_a^bf(x)\,dx$;
> 2. se $\int_a^bf(x)\,dx$ **diverge** (a $+\infty$), diverge anche $\int_a^bg(x)\,dx$.
>
> Inoltre, se $a=x_0$,
> $$0\le\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 18 del PDF: due coppie di grafici. Primo caso ($b\in\mathbb{R}$): $f$ in verde, $g$ in rosso, entrambe divergenti verso $+\infty$ vicino a $b$ con $g$ che sta sopra $f$ da $x_0$ in poi ($x_0$ segnato in azzurro sull'asse; prima di $x_0$ le due curve si incrociano e $g$ può scendere sotto lo zero). Secondo caso ($b=+\infty$): $f$ verde decrescente verso $0$, $g$ rossa che parte più in alto, scende sotto l'asse e poi risale sopra $f$; $x_0$ in azzurro. Inserire i disegni qui.

Dimostrazione: [[224_Dimostrazione_del_Teorema_del_Confronto_per_Integrali_Impropri]]. Integrali di riferimento ed esempi: [[225_Integrali_Impropri_di_Riferimento]].

> [!note] Osservazione (non presente negli appunti)
> Il caso $x_0>a$ si riduce a quello $a=x_0$ per additività ([[221_Proprieta_degli_Integrali_Impropri]]): $\int_a^{x_0}$ è un integrale proprio (finito), quindi non cambia il carattere di $\int_a^b$. Il teorema vale in modo analogo per funzioni definite in $(a,b]$ ([[222_Integrale_Improprio_di_Funzioni_Positive]]).

## Note collegate
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[224_Dimostrazione_del_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[58_Criterio_del_Confronto_per_Serie]]
- [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri #AM1/dimostrazioni
