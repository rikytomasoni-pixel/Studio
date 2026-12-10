---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - proprieta
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 14-15)"
---

# Proprietà degli integrali impropri

Valgono per gli integrali impropri secondo Riemann le seguenti proprietà.

> [!note] Osservazione (non presente negli appunti)
> Sono analoghe a quelle di [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]] e [[205_Positivita_e_Monotonia_dell_Integrale]] per l'integrale di Riemann.

1. **Linearità.** Se $f,g$ sono integrabili in $(a,b)$ e $\alpha,\beta\in\mathbb{R}$, allora esiste finito
$$\int_a^b(\alpha f(x)+\beta g(x))\,dx=\alpha\int_a^bf(x)\,dx+\beta\int_a^bg(x)\,dx$$
2. **Additività sul dominio.** Sia $f$ Riemann integrabile in senso improprio in $(a,c)$ e in $(c,b)$, con $a<c<b$, $a,b\in\overline{\mathbb{R}}$. Allora $f$ è Riemann integrabile in senso improprio in $(a,b)$ e vale
$$\int_a^bf(x)\,dx=\int_a^cf(x)\,dx+\int_c^bf(x)\,dx$$
3. **Monotonia.** Se esistono $\int_a^bf(x)\,dx$, $\int_a^bg(x)\,dx$ in $\overline{\mathbb{R}}$ e se $f\le g$ in $(a,b)$, allora
$$\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx$$
4. **Positività.** Se esiste $\int_a^bf(x)\,dx$ in $\overline{\mathbb{R}}$ e se $f\ge0$ in $(a,b)$, allora
$$\int_a^bf(x)\,dx\ge0$$
5. **Formula di integrazione per parti.**
6. **Formula di integrazione per sostituzione.**

> [!note] Osservazione (non presente negli appunti)
> Negli appunti i punti 5 e 6 sono solo elencati, senza enunciato né formula. Per il caso proprio vedi [[208_Integrale_per_Parti_per_l_Integrale_Definito]] e [[209_Integrale_per_Sostituzione_per_l_Integrale_Definito]].

## Note collegate
- [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]
- [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]]
- [[205_Positivita_e_Monotonia_dell_Integrale]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
