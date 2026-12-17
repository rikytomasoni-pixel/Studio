---
tags:
  - AM1
  - integrali
  - riemann
  - teorema-fondamentale
  - primitive
  - dimostrazione
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 21-23)"
---

# Corollario: primitive delle funzioni continue e formula fondamentale

> [!abstract] Corollario
> Se $f:[a,b]\to\mathbb{R}$ è continua in $[a,b]$, essa è Riemann integrabile in $[a,b]$ ed ammette primitive in $[a,b]$, tutte e sole della forma
> $$F(x)=\int_a^xf(t)\,dt+c$$
> $c\in\mathbb{R}$ arbitrario. Inoltre per qualunque primitiva $G$ di $f$ in $[a,b]$ vale
> $$\int_a^bf(t)\,dt=G(b)-G(a)\qquad(\ast)$$

## Dimostrazione
Applicazione del precedente [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue|teorema fondamentale del calcolo integrale per funzioni continue]] e del teorema di [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo|caratterizzazione dell'insieme delle primitive di una funzione $f$ su un intervallo]].

Inoltre se $G$ è primitiva di $f$ in $[a,b]$ allora $\exists\,c\in\mathbb{R}$ tale che
$$G(x)=\int_a^xf(t)\,dt+c$$
e vale
$$G(b)-G(a)=\int_a^bf(t)\,dt+c-(0+c)=\int_a^bf(t)\,dt\qquad\square$$

> [!note] Osservazione
> $(\ast)$ è il [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I|teorema fondamentale del calcolo integrale I]] per funzioni $f:[a,b]\to\mathbb{R}$ continue.

> [!note] Osservazione (non presente negli appunti)
> L'integrabilità di $f$ continua è in [[202_Classi_di_Funzioni_Integrabili]]; $G(a)=\int_a^af(t)\,dt+c=0+c$.


## Note collegate
- [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]]
- [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[187_Integrale_Indefinito]]
- [[202_Classi_di_Funzioni_Integrabili]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/teorema-fondamentale
