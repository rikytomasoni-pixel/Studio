---
tags:
  - AM1
  - taylor
  - resto-di-peano
  - teorema
  - dimostrazione-richiesta
  - dimostrazione
  - induzione
data: 2026-11-20
lezione: 20
fonte: "AM1 L20 26-27.pdf (pag. 20-21); dimostrazione: AM1 L21 26-27.pdf (pag. 4-7)"
---

# Teorema di Taylor con resto in forma di Peano

> [!abstract] Teorema (di Taylor, con resto in forma di Peano) — **D24**
> Sia $f:(a,b)\to\mathbb{R}$, $x_0\in(a,b)$, $f$ derivabile $n$ volte in $x_0$, $n\ge1$. Allora per $x\to x_0$
> $$f(x)=P_n(x)+o\big((x-x_0)^n\big)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\big((x-x_0)^n\big)$$
> cioè
> $$\lim_{x\to x_0}\frac{f(x)-P_n(x)}{(x-x_0)^n}=0$$

con $P_n$ [[167_Polinomio_di_Taylor|polinomio di Taylor]] di $f$ centrato in $x_0$ di ordine $n$.

> [!success] Dimostrazione
> Svolta a L21 (induzione su $n$ con de l'Hôpital): [[#Dimostrazione|Dimostrazione del teorema di Taylor con resto di Peano (D24)]] (osservazione preliminare in [[169_Derivata_del_Polinomio_di_Taylor]]).

## Osservazioni

- $P_n(x)$ ha grado **al più** $n$, ma potrebbe avere grado inferiore, se $f^{(n)}(x_0)=0$.
- Se $n=1$
  $$P_1(x)=\sum_{k=0}^1\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k=f(x_0)+f'(x_0)(x-x_0)$$
  che è l'espressione analitica della **retta tangente** in $(x_0,f(x_0))$ al grafico di $f$.

> [!note] Osservazione (non presente negli appunti)
> Per $n=1$ il teorema ridà la [[127_Differenziabilita_e_Approssimazione_Lineare|differenziabilità]].
>
> **Esempio.** Con $f=\sin$, $x_0=0$, $n=3$: $\sin x=x-\frac{x^3}{6}+o(x^3)$ per $x\to0$ ([[166_Approssimazioni_Polinomiali_e_Sviluppo_del_Seno]], [[167_Polinomio_di_Taylor]]).

## Dimostrazione

*Fonte: AM1 L21 26-27.pdf (pag. 4-7).*

> [!abstract] Tesi
> Se $f:(a,b)\to\mathbb{R}$ è derivabile $n$ volte in $x_0\in(a,b)$, $n\ge1$, allora
> $$\lim_{x\to x_0}\frac{f(x)-P_n(x)}{(x-x_0)^n}=0\qquad\text{cioè}\qquad f(x)=P_n(x)+o\big((x-x_0)^n\big)\ \ (x\to x_0)$$

**Dimostrazione.** Per induzione su $n\in\mathbb{N}$, $n\ge1$.

### Base: $P(1)$
Se $f$ è derivabile una volta in $x_0$ allora
$$f(x)=P_1(x)+o(x-x_0)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)\qquad x\to x_0\quad(*)$$
cioè $f$ è differenziabile in $x_0$ e vale $(*)$. Ciò è vero perché abbiamo già visto che
$$f\text{ derivabile in }x_0\iff f\text{ differenziabile in }x_0$$
e in tal caso vale $(*)$ ([[127_Differenziabilita_e_Approssimazione_Lineare]]). Quindi $P(1)$ è vera.

### Passo induttivo: $P(n-1)\Rightarrow P(n)$, $\forall n\ge2$
**Ipotesi** $P(n-1)$: per ogni funzione $g$ derivabile $(n-1)$ volte in $x_0\in(a,b)$ vale
$$\lim_{x\to x_0}\frac{g(x)-\sum_{k=0}^{n-1}\frac{g^{(k)}(x_0)}{k!}(x-x_0)^k}{(x-x_0)^{n-1}}=0$$

Sia $f$ derivabile $n$ volte in $x_0$, $n\ge2$. Essa è derivabile una volta in un intorno di $x_0$, quindi (con $P_n(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k$) il limite
$$\lim_{x\to x_0}\frac{f(x)-P_n(x)}{(x-x_0)^n}\ \ \Big[\tfrac00\Big]$$
è una forma indeterminata $\frac00$ a cui si può applicare [[152_Teorema_di_de_l_Hopital|de l'Hôpital]]:
$$\lim_{x\to x_0}\frac{f(x)-P_n(x)}{(x-x_0)^n}\overset{H}{=}\lim_{x\to x_0}\frac{f'(x)-P_n'(x)}{n(x-x_0)^{n-1}}=\lim_{x\to x_0}\frac{f'(x)-\sum_{j=0}^{n-1}\frac{(f')^{(j)}(x_0)}{j!}(x-x_0)^j}{n(x-x_0)^{n-1}}$$
per l'osservazione su $P_n'$ ([[169_Derivata_del_Polinomio_di_Taylor]]).

Poiché $f'$ è derivabile $(n-1)$ volte in $x_0$, per l'ipotesi induttiva $P(n-1)$ applicata a $g=f'$
$$\lim_{x\to x_0}\frac{f'(x)-\sum_{j=0}^{n-1}\frac{(f')^{(j)}(x_0)}{j!}(x-x_0)^j}{(x-x_0)^{n-1}}=0$$
Per algebra dei limiti e per il teorema di de l'Hôpital
$$\lim_{x\to x_0}\frac{f(x)-P_n(x)}{(x-x_0)^n}=\frac{0}{n}=0$$
Quindi $P(n-1)\Rightarrow P(n)$ vale $\forall n\ge2$ e per induzione $P(n)$ è vera $\forall n\ge1$. $\square$

## Note collegate
- [[171_Corollario_Taylor_Punti_Stazionari_di_Ordine_Superiore]]
- [[173_Taylor_Peano_Unicita_e_Controesempio_senza_Derivate_Successive]]
- [[174_Teorema_di_Taylor_con_Resto_di_Lagrange]]
- [[172_Sviluppi_di_Maclaurin_di_e_alla_x_sin_cos]]
- [[167_Polinomio_di_Taylor]]
- [[166_Approssimazioni_Polinomiali_e_Sviluppo_del_Seno]]
- [[127_Differenziabilita_e_Approssimazione_Lineare]]
- [[106_Asintotico_e_o_piccolo_per_Funzioni]]
- [[00_MOC_Analisi_1]]
- [[169_Derivata_del_Polinomio_di_Taylor]]
- [[152_Teorema_di_de_l_Hopital]]

#AM1/taylor/peano
