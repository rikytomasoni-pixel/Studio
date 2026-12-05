---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 5-7)"
---

# Divergenza e non esistenza dell'integrale improprio in $(a,b)$

Sia $f:(a,b)\to\mathbb{R}$, $a,b\in\overline{\mathbb{R}}$, $a<b$, Riemann integrabile in $[h,k]$ per ogni $[h,k]\subset(a,b)$ (stesse ipotesi di [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]).

> [!abstract] Definizione (divergenza e non esistenza)
> Fissato $c\in(a,b)$, se esistono in $\overline{\mathbb{R}}$ i limiti
> $$\lim_{h\to a^+}\int_h^cf(x)\,dx\qquad\lim_{k\to b^-}\int_c^kf(x)\,dx$$
> - se **almeno uno è infinito** e **non sono infiniti discordi in segno**, diremo che $\int_a^bf(x)\,dx$ **diverge** e
> $$\int_a^bf(x)\,dx=\lim_{h\to a^+}\int_h^cf(x)\,dx+\lim_{k\to b^-}\int_c^kf(x)\,dx$$
> - se uno dei due limiti **non esiste**, oppure se uno vale $+\infty$ e l'altro $-\infty$, diciamo che $\int_a^bf(x)\,dx$ **non esiste**.

La classificazione **non dipende da $c$**.

## Riassunto
> [!summary] I tre casi
> - Se **entrambi** i limiti esistono **finiti**, $\int_a^bf(x)\,dx$ **converge** (alla somma dei due).
> - Se entrambi i limiti esistono, uno finito e l'altro infinito, oppure entrambi infiniti e **concordi** in segno, $\int_a^bf(x)\,dx$ **diverge**.
> - Se almeno uno dei due limiti non esiste, oppure se divergono entrambi e sono **discordi** in segno, $\int_a^bf(x)\,dx$ **non esiste**.

Esempi dei tre casi in [[217_Esempi_di_Integrali_Impropri_su_R]].

## Note collegate
- [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]
- [[217_Esempi_di_Integrali_Impropri_su_R]]
- [[218_Integrali_Impropri_con_piu_Punti_Singolari]]
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
