---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 24)"
---

# Esempio: $\int_0^{\infty}\sin x\,dx$ non esiste

Sia $f:[0,\infty)\to\mathbb{R}$, $f(x)=\sin x$. $f$ è continua in $[0,\infty)$, quindi è Riemann integrabile in senso proprio in $[0,k]$ per ogni $k\in(0,\infty)$. Vale
$$\int_0^k\sin x\,dx=\big[-\cos x\big]_0^k=1-\cos k$$
Poiché $\nexists\lim_{k\to\infty}\cos k$, non esiste $\lim_{k\to\infty}\int_0^k\sin x\,dx$. Segue che
$$\nexists\int_0^\infty\sin x\,dx$$
(caso "il limite non esiste" della definizione in [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]).

## Note collegate
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]
- [[217_Esempi_di_Integrali_Impropri_su_R]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
