---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - serie
  - teorema
  - confronto-integrale
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 11-14)"
---

# Serie e integrali impropri: criterio del confronto integrale

> [!note] Osservazione
> C'è un collegamento tra serie e integrali di Riemann impropri (idea...)
> $$\sum_{n=0}^\infty a_n\ \longleftrightarrow\ \int_0^\infty g(x)\,dx$$

![[FunzioneAScalaSerie.png]]

Data la serie $\sum_{n=0}^\infty a_n$, si definisce la funzione "a scala"
$$g(x)=a_n\qquad\text{se }x\in[n,n+1),\ \forall n\in\mathbb{N}$$
Si dimostra che $\sum_{n=0}^\infty a_n$ converge/diverge se e solo se $\int_0^\infty g(x)\,dx$ converge/diverge.

> [!abstract] Teorema (criterio del confronto integrale per serie)
> Siano $M\in\mathbb{N}$, $f:[M,\infty)\to\mathbb{R}$, $f$ decrescente e $f\ge0$ in $[M,\infty)$. Allora
> $$\sum_{n=M}^\infty f(n)\quad\text{converge/diverge}$$
> se e solo se
> $$\int_M^\infty f(x)\,dx\quad\text{converge/diverge}$$
> Inoltre
> $$\int_M^\infty f(x)\,dx\ \overset{①}{\le}\ \sum_{n=M}^\infty f(n)\ \overset{②}{\le}\ f(M)+\int_M^\infty f(x)\,dx$$


![[RettangoliSopraConfrontoIntegrale.png]]
Serve per dimostrare ①: la somma delle aree dei rettangoli è più grande dell'area sottesa al grafico di $f$.

![[RettangoliSottoConfrontoIntegrale.png]]
Serve per verificare ②: la somma delle aree dei rettangoli è più piccola dell'area sottesa al grafico di $f$.

> [!note] Osservazione
> Nelle ipotesi del teorema $\sum_{n=M}^\infty f(n)$ è serie a termini positivi, quindi converge o diverge ([[57_Serie_a_Termini_Positivi]]). Essendo $f$ monotona e non negativa, anche $\int_M^\infty f(x)\,dx$ è ben definito e converge o diverge ([[222_Integrale_Improprio_di_Funzioni_Positive]]).

Esempio: [[231_Serie_Armonica_Generalizzata_con_il_Confronto_Integrale]].

> [!note] Osservazione (non presente negli appunti)
> In formule, i due disegni dicono: $\int_n^{n+1}f(x)\,dx\le f(n)$ (rettangoli sopra) e $f(n+1)\le\int_n^{n+1}f(x)\,dx$ (rettangoli sotto), per la monotonia di $f$; sommando su $n$ si ottengono ① e ②. A lezione la dimostrazione non è stata scritta per esteso.


## Note collegate
- [[231_Serie_Armonica_Generalizzata_con_il_Confronto_Integrale]]
- [[57_Serie_a_Termini_Positivi]]
- [[58_Criterio_del_Confronto_per_Serie]]
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[220_Integrale_Improprio_di_1_su_x_alla_alpha_in_1_Infinito]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri #AM1/serie/confronto-integrale
