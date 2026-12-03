---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 21-23)"
---

# Integrale improprio in $(a,b]$

> [!abstract] Definizione (estremo sinistro "problematico")
> Sia $f:(a,b]\to\mathbb{R}$ con $a\in\mathbb{R}\cup\{-\infty\}$, $b\in\mathbb{R}$, $a<b$, $f$ possibilmente illimitata (per $x\to a^+$). Sia $f$ Riemann integrabile in $[h,b]$ per ogni $h\in(a,b)$. Definiamo
> $$\int_a^bf(x)\,dx=\lim_{h\to a^+}\int_h^bf(x)\,dx\quad\text{se tale limite esiste in }\overline{\mathbb{R}}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 22: due grafici. Primo, $a\in\mathbb{R}$: funzione illimitata vicino ad $a$ (asintoto verticale tratteggiato), con oscillazioni fino a $b$, regione rossa tra $h$ (linea verticale blu, $h\to a^+$) e $b$. Secondo, $a=-\infty$: funzione che parte da sinistra, scende e poi risale verso $b$ (asintoto in $x=b$), con regione rossa tra $h$ (blu, $h\to-\infty$) e $b$. Da inserire in questa nota.

- Limite **finito**: $f$ è Riemann integrabile in senso improprio in $(a,b]$ e l'integrale **converge**.
- Limite **infinito**: $f$ non è integrabile in senso improprio in $(a,b]$ e l'integrale **diverge**.
- Limite che **non esiste** in $\overline{\mathbb{R}}$: $f$ non è integrabile in senso improprio in $(a,b]$ e l'integrale **non esiste**.

## Con una primitiva
Se $f:(a,b]\to\mathbb{R}$ è Riemann integrabile in $[h,b]$ per ogni $h\in(a,b)$ ed esiste una primitiva $F:(a,b]\to\mathbb{R}$ di $f$ in $(a,b]$, allora $\int_h^bf(x)\,dx=F(b)-F(h)$ per ogni $h\in(a,b)$ ([[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]). Dunque
$$\int_a^bf(x)\,dx=\lim_{h\to a^+}\big(F(b)-F(h)\big)=F(b)-\lim_{h\to a^+}F(h)=\big[F(x)\big]_{a^+}^b=F(b)-F(a^+)$$
se tali limiti esistono in $\overline{\mathbb{R}}$.

## Note collegate
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[213_Esempio_Integrale_Improprio_di_sin_x_su_0_Infinito]]
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
