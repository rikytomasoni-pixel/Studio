---
tags:
  - AM1
  - integrali
  - riemann
  - linearita
  - additivita
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 10-11)"
---

# Linearità e additività sul dominio

> [!abstract] Teorema (linearità dell'integrale)
> Siano $f,g:[a,b]\to\mathbb{R}$ Riemann integrabili in $[a,b]$ e $\alpha,\beta\in\mathbb{R}$. Allora $\alpha f+\beta g:[a,b]\to\mathbb{R}$ è Riemann integrabile in $[a,b]$ e
> $$\int_a^b\left(\alpha f(x)+\beta g(x)\right)dx=\alpha\int_a^bf(x)\,dx+\beta\int_a^bg(x)\,dx$$

> [!abstract] Teorema (additività sul dominio)
> Data $f:[a,b]\to\mathbb{R}$, $c\in(a,b)$. Allora $f$ è Riemann integrabile in $[a,b]$ **se e solo se** lo è in $[a,c]$ e in $[c,b]$. Inoltre
> $$\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx\qquad(*)$$

> [!info] Convenzione
> Se $a<b$ si pone $\displaystyle\int_b^af(x)\,dx=-\int_a^bf(x)\,dx$. Con questa convenzione la formula $(*)$ vale **qualunque sia l'ordinamento** di $a,b,c\in\mathbb{R}$ ($f$ integrabile).

*(Enunciato; la dimostrazione non è stata svolta negli appunti.)*

> [!note] Osservazione (non presente negli appunti)
> Non va confusa con la [[188_Linearita_dell_Integrale_Indefinito|linearità dell'integrale indefinito]] (primitive).

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[188_Linearita_dell_Integrale_Indefinito]]
- [[204_Composizione_e_Prodotto_di_Funzioni_Integrabili]]
- [[210_Integrale_di_Funzioni_Continue_a_Tratti]]
- [[221_Proprieta_degli_Integrali_Impropri]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
