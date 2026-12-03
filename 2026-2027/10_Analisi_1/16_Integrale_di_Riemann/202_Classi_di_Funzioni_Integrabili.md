---
tags:
  - AM1
  - integrali
  - riemann
  - teorema
  - monotone
  - continue
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 8-10)"
---

# Classi di funzioni integrabili

> [!abstract] Teorema (funzioni monotone)
> Se $f:[a,b]\to\mathbb{R}$ è **monotona**, allora è Riemann integrabile in $[a,b]$.

*Osservazione.* Sotto queste ipotesi $f$ è automaticamente **limitata** in $[a,b]$: se $f$ è crescente, $f(a)\le f(x)\le f(b)$ per ogni $x\in[a,b]$; se è decrescente, $f(b)\le f(x)\le f(a)$ (con $f(a),f(b)\in\mathbb{R}$).

> [!abstract] Teorema (funzioni continue)
> Se $f:[a,b]\to\mathbb{R}$ è **continua** in $[a,b]$, allora è Riemann integrabile in $[a,b]$.

*Osservazione.* Sotto queste ipotesi $f$ è automaticamente limitata in $[a,b]$ perché ammette massimo e minimo globali in $[a,b]$ per [[112_Teorema_di_Weierstrass|Weierstrass]].

> [!abstract] Teorema (modifica in un punto)
> Se $a,b,c\in\mathbb{R}$, $a<c<b$, e se $f_1:[a,c]\to\mathbb{R}$, $f_2:[c,b]\to\mathbb{R}$ sono funzioni Riemann integrabili in $[a,c]$ e in $[c,b]$ rispettivamente, allora per ogni $\alpha\in\mathbb{R}$
> $$f(x)=\begin{cases}f_1(x)&x\in[a,c)\\\alpha&x=c\\f_2(x)&x\in(c,b]\end{cases}$$
> è Riemann integrabile in $[a,b]$.

*Osservazione.* Vale un risultato analogo anche nel caso di un numero finito di punti $c_1,\dots,c_N\in(a,b)$, con $N\ge1$ (applicato in [[210_Integrale_di_Funzioni_Continue_a_Tratti]]).

*(Enunciato; la dimostrazione non è stata svolta negli appunti.)*

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[201_Funzioni_non_Integrabili_secondo_Riemann]]
- [[112_Teorema_di_Weierstrass]]
- [[115_Teorema_sui_Limiti_di_Funzioni_Monotone]]
- [[210_Integrale_di_Funzioni_Continue_a_Tratti]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
