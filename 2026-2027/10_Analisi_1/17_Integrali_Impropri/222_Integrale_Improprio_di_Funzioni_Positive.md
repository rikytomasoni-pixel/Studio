---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - teorema
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 16-17)"
---

# Integrale improprio di una funzione positiva: il limite esiste sempre

> [!abstract] Osservazione
> Se $f:[a,b)\to\mathbb{R}$ è Riemann integrabile in senso proprio in $[a,k]$ per ogni $k\in(a,b)$ e $f(x)\ge0$ per ogni $x\in[a,b)$ (con $b\in\mathbb{R}$ oppure $b=+\infty$), allora
> $$k\longmapsto\int_a^kf(x)\,dx\quad\text{è una funzione **crescente** di }k,\ k\in(a,b)$$
> e quindi, per il [[115_Teorema_sui_Limiti_di_Funzioni_Monotone|teorema sul limite di funzioni monotone in un intervallo]],
> $$\exists\int_a^bf(x)\,dx=\lim_{k\to b^-}\int_a^kf(x)\,dx\in\mathbb{R}\cup\{+\infty\}$$

![[FunzionePositivaLimiteIntegrale.png]]

## Caso simmetrico
Stessa cosa per $f:(a,b]\to\mathbb{R}$ con $f(x)\ge0$ in $(a,b]$ e $f$ Riemann integrabile in senso proprio in $[h,b]$ per ogni $h\in(a,b)$:
$$\exists\int_a^bf(x)\,dx=\lim_{h\to a^+}\int_h^bf(x)\,dx$$

> [!note] Osservazione (non presente negli appunti)
> Per una funzione positiva l'integrale improprio quindi **converge oppure diverge a $+\infty$**: non può "non esistere" (questo fatto è la base del [[223_Teorema_del_Confronto_per_Integrali_Impropri|teorema del confronto]]).

## Note collegate
- [[115_Teorema_sui_Limiti_di_Funzioni_Monotone]]
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[230_Criterio_del_Confronto_Integrale_per_Serie]]
- [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
