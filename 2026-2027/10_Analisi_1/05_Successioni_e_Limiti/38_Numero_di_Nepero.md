---
tags:
  - AM1
  - successioni
  - numero-di-nepero
  - teorema
data: 2026-10-07
fonte: Lezione 8
---

# Numero di Nepero

> [!abstract] Teorema
> La successione
> $$a_n = \left(1+\dfrac{1}{n}\right)^n, \qquad n\geq 1$$
> è monotona crescente e limitata.
>
> In particolare essa ammette limite in $\mathbb{R}$.
>
> (Dimostrazione omessa.)

> [!note] Definizione — Numero di Nepero
> $$e = \lim_{n\to\infty} \left(1+\dfrac{1}{n}\right)^n = 2{,}71828\ldots$$

**Osservazione.**
$$e = \sup_{n\geq 1} \left(1+\dfrac{1}{n}\right)^n$$
$$e > \left(1+\dfrac{1}{n}\right)^n \qquad \forall\, n\geq 1$$

**Idea della dimostrazione.** [Si sfrutta la disuguaglianza di Bernoulli (vedi [[05_Dimostrazione_per_Induzione]]): si dimostra che
$$\dfrac{a_n}{a_{n-1}} \geq 1 \qquad \forall\, n\geq 2$$
$$\Rightarrow \quad a_n \geq a_{n-1} \quad \forall\, n\geq 2 \quad\Rightarrow\quad a_n \text{ crescente}$$

Un'altra applicazione della disuguaglianza di Bernoulli dimostra che $a_n$ è limitata.]

**Osservazione.** $e = \displaystyle\sum_{n=0}^{\infty} \dfrac{1}{n!}$ (vedremo in seguito).

## Teorema — limite notevole generalizzato

> [!abstract] Teorema
> Sia $c_n$ una successione tale che
> $$\lim_{n\to\infty} c_n = \pm\infty$$
> Allora
> $$\lim_{n\to\infty} \left(1+\dfrac{1}{c_n}\right)^{c_n} = e$$

**Corollario.** $\forall\, a\in\mathbb{R}$:
$$\lim_{n\to\infty} \left(1+\dfrac{a}{n}\right)^n = e^a$$

**Dimostrazione.** Per $n$ grande $\left(1+\dfrac{a}{n}\right)>0$ e, se $a\neq 0$, vale
$$\left(1+\dfrac{a}{n}\right)^n = \left[\left(1+\dfrac{a}{n}\right)^{n/a}\right]^a = \left[\left(1+\dfrac{1}{\left(\frac{n}{a}\right)}\right)^{n/a}\right]^a = \left[\left(1+\dfrac{1}{c_n}\right)^{c_n}\right]^a \ \longrightarrow\ e^a \qquad c_n=\dfrac{n}{a}$$

Se $a=0$: $\left(1+\dfrac{0}{n}\right)^n = 1 \to 1 = e^0$. $\blacksquare$

### Note collegate
- [[179_Serie_di_Taylor]]
- [[174_Teorema_di_Taylor_con_Resto_di_Lagrange]]
- [[108_Limiti_Notevoli_di_Funzioni#Dimostrazione dei limiti notevoli di logaritmo, esponenziale e potenza|Dimostrazione dei limiti notevoli (logaritmo, esponenziale, potenza)]] (limite di Nepero con $x\to\pm\infty$, L16)
- [[00_MOC_Analisi_1]]
- [[31_Successioni_Monotone]] — teorema sul limite di successioni monotone e limitate (usato qui)
- [[37_Algebra_Limiti_Infiniti]] — forma indeterminata $1^\infty$
- [[05_Dimostrazione_per_Induzione]] — disuguaglianza di Bernoulli
- [[39_Criterio_del_Rapporto]]

#AM1/successioni-e-limiti/numero-di-nepero
