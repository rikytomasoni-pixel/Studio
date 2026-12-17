---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 19-21)"
---

# Integrale di Riemann generalizzato (o improprio) in $[a,b)$

Vogliamo definire l'integrale di Riemann anche per funzioni $f:I\subseteq\mathbb{R}\to\mathbb{R}$, con $I$ intervallo che possa essere **non chiuso o non limitato**, e dove $f$ possa essere **illimitata** in $I$.

> [!abstract] Definizione (estremo destro "problematico")
> Sia $f:[a,b)\to\mathbb{R}$ con $a\in\mathbb{R}$, $b\in\mathbb{R}\cup\{+\infty\}$, $a<b$, $f$ possibilmente illimitata in $[a,b)$ (per $x\to b^-$). Sia $f$ Riemann integrabile in $[a,k]$ per ogni $k\in(a,b)$. Definiamo
> $$\int_a^bf(x)\,dx=\lim_{k\to b^-}\int_a^kf(x)\,dx\quad\text{se tale limite esiste in }\overline{\mathbb{R}}$$

![[ImpropriEstremoDestro.png]]

- Se tale limite esiste **finito**: $f$ è Riemann integrabile in $[a,b)$ **in senso improprio o generalizzato** e l'integrale $\int_a^bf(x)\,dx$ **converge**.
- Se tale limite esiste **infinito**: $f$ **non** è Riemann integrabile in $[a,b)$ in senso improprio e l'integrale **diverge**.
- Se tale limite **non esiste** in $\overline{\mathbb{R}}$: $f$ non è Riemann integrabile in senso improprio in $[a,b)$ e $\int_a^bf(x)\,dx$ **non esiste**.

## Con una primitiva
Se $f:[a,b)\to\mathbb{R}$ è Riemann integrabile in $[a,k]$ per ogni $k\in(a,b)$ e ammette primitiva $F:[a,b)\to\mathbb{R}$ in $[a,b)$, allora per il [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I|teorema fondamentale del calcolo I]]
$$\int_a^kf(x)\,dx=F(k)-F(a)\quad\forall k\in(a,b)$$
Quindi
$$\int_a^bf(x)\,dx=\lim_{k\to b^-}\int_a^kf(x)\,dx=\lim_{k\to b^-}F(k)-F(a)=\big[F(x)\big]_a^{b^-}=F(b^-)-F(a)$$
se tale limite esiste.

Caso simmetrico in [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]].

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[201_Funzioni_non_Integrabili_secondo_Riemann]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]
- [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
