---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - teorema
  - confronto
  - D28
  - dimostrazione
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 17-18); dimostrazione: AM1 L24 26-27.pdf (pag. 19-22)"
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

![[ConfrontoImpropriFeG.png]]

Dimostrazione: [[#Dimostrazione|Dimostrazione del teorema del confronto per integrali impropri (D28)]]. Integrali di riferimento ed esempi: [[225_Integrali_Impropri_di_Riferimento]].

> [!note] Osservazione (non presente negli appunti)
> Il caso $x_0>a$ si riduce a quello $a=x_0$ per additività ([[221_Proprieta_degli_Integrali_Impropri]]): $\int_a^{x_0}$ è un integrale proprio (finito), quindi non cambia il carattere di $\int_a^b$. Il teorema vale in modo analogo per funzioni definite in $(a,b]$ ([[222_Integrale_Improprio_di_Funzioni_Positive]]).

## Dimostrazione

*Fonte: AM1 L24 26-27.pdf (pag. 19-22).*

Per semplicità supponiamo $a=x_0$, cioè
$$0\le f(x)\le g(x)\quad\text{in }[a,b)$$
Allora
$$F(k)=\int_a^kf(x)\,dx\qquad G(k)=\int_a^kg(x)\,dx$$
sono funzioni **monotone crescenti** per $k\in(a,b)$. Inoltre, per [[205_Positivita_e_Monotonia_dell_Integrale|monotonia e positività]] dell'integrale di Riemann,
$$0\le\int_a^kf(x)\,dx\le\int_a^kg(x)\,dx\qquad\forall k\in(a,b)$$
Per il [[115_Teorema_sui_Limiti_di_Funzioni_Monotone|teorema di esistenza del limite per funzioni monotone in intervalli]]:
$$\exists\int_a^bf(x)\,dx=\lim_{k\to b^-}\int_a^kf(x)\,dx\qquad\exists\int_a^bg(x)\,dx=\lim_{k\to b^-}\int_a^kg(x)\,dx$$

**2)** Se $\int_a^bf(x)\,dx$ diverge, per il [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni|teorema del confronto per limiti di funzioni divergenti]] deve divergere anche $\int_a^bg(x)\,dx$.

**1)** Se $\int_a^bg(x)\,dx$ converge, allora
$$\int_a^bg(x)\,dx=\lim_{k\to b^-}\int_a^kg(x)\,dx=\sup_{k\in(a,b)}\int_a^kg(x)\,dx\in\mathbb{R}$$
Dunque
$$0\le\int_a^kf(x)\,dx\le\int_a^kg(x)\,dx\le\int_a^bg(x)\,dx\in\mathbb{R}\qquad\forall k\in(a,b)$$
cioè $\int_a^kf(x)\,dx$ è una funzione **monotona e limitata** per $k\in(a,b)$, quindi il limite
$$\int_a^bf(x)\,dx=\lim_{k\to b^-}\int_a^kf(x)\,dx$$
che esiste, è **finito**: $\int_a^bf(x)\,dx\in\mathbb{R}$ converge.

> [!note] Osservazione (non presente negli appunti)
> Tre giustificazioni sottintese negli appunti: $F$ e $G$ sono crescenti perché $f,g\ge0$; il confronto nel punto 2 usa $F(k)\le G(k)$; nel punto 1, il limite di una funzione crescente è il suo estremo superiore.

**Disuguaglianza finale.** Poiché $\int_a^bf(x)\,dx$ e $\int_a^bg(x)\,dx$ esistono e poiché $0\le\int_a^kf(x)\,dx\le\int_a^kg(x)\,dx$ per ogni $k\in(a,b)$, per [[101_Teorema_di_Permanenza_del_Segno_per_Funzioni|permanenza del segno]]
$$0\le\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx\qquad\square$$

## Note collegate
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[58_Criterio_del_Confronto_per_Serie]]
- [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]
- [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri]]
- [[00_MOC_Analisi_1]]
- [[115_Teorema_sui_Limiti_di_Funzioni_Monotone]]
- [[101_Teorema_di_Permanenza_del_Segno_per_Funzioni]]

#AM1/integrali/impropri #AM1/dimostrazioni
