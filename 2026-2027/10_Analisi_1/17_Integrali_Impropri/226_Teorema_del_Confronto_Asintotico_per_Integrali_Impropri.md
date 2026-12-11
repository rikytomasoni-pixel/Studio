---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - teorema
  - confronto-asintotico
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 2-3)"
---

# Teorema del confronto asintotico per integrali impropri

> [!abstract] Teorema (del confronto asintotico per integrali impropri)
> Siano $f,g:[a,b)\to\mathbb{R}$, con $a\in\mathbb{R}$, $b\in\mathbb{R}\cup\{+\infty\}$, $a<b$, integrabili secondo Riemann in senso proprio in $[a,k]$ $\forall k\in(a,b)$. Se $\exists\,x_0\in[a,b)$ tale che
> $$f(x)>0,\quad g(x)>0\qquad\text{in }[x_0,b)$$
> e se
> $$f\sim g\quad\text{per }x\to b^-\qquad\Big(\lim_{x\to b^-}\frac{f(x)}{g(x)}=1\Big)$$
> allora $\int_a^bf(x)\,dx$, $\int_a^bg(x)\,dx$ esistono in $\overline{\mathbb{R}}$ e divergono entrambi a $+\infty$ oppure esistono entrambi finiti
> (cioè $\int_a^bf(x)\,dx$, $\int_a^bg(x)\,dx$ hanno lo **stesso carattere**).

![[ConfrontoAsintoticoImpropriFeG.png]]

> [!note] Osservazione
> I criteri del confronto ([[223_Teorema_del_Confronto_per_Integrali_Impropri]]) e del confronto asintotico valgono anche per funzioni $f,g:(a,b]\to\mathbb{R}$ con $b\in\mathbb{R}$, $a\in\mathbb{R}\cup\{-\infty\}$, $a<b$ e $f,g$ integrabili secondo Riemann in senso proprio in $[h,b]$ $\forall h\in(a,b)$, quando si considerano gli integrali impropri
> $$\int_a^bf(x)\,dx=\lim_{h\to a^+}\int_h^bf(x)\,dx\qquad\int_a^bg(x)\,dx=\lim_{h\to a^+}\int_h^bg(x)\,dx$$

Esempio: [[227_Esempio_Confronto_Asintotico_con_Tre_Integrali_Impropri]]. Integrali di riferimento per il confronto: [[225_Integrali_Impropri_di_Riferimento]].

> [!note] Osservazione (non presente negli appunti)
> È l'analogo per gli integrali del [[62_Criterio_del_Confronto_Asintotico_per_Serie|criterio del confronto asintotico per serie]]. La dimostrazione non è stata svolta.


## Note collegate
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[106_Asintotico_e_o_piccolo_per_Funzioni]]
- [[62_Criterio_del_Confronto_Asintotico_per_Serie]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
