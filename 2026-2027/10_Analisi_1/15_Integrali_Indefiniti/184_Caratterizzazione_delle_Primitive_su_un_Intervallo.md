---
tags:
  - AM1
  - integrali
  - primitive
  - teorema
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 2-4)"
---

# Caratterizzazione delle primitive su un intervallo

> [!abstract] Proposizione (caratterizzazione delle primitive in un intervallo)
> 1. Se $F:I\subseteq\mathbb{R}\to\mathbb{R}$ è una primitiva di $f:I\subseteq\mathbb{R}\to\mathbb{R}$ in $I$, allora anche
>    $$F(x)+c\qquad x\in I$$
>    è una primitiva di $f$ in $I$, per ogni $c\in\mathbb{R}$.
> 2. Se $F_1,F_2:I\subseteq\mathbb{R}\to\mathbb{R}$ sono primitive di $f:I\subseteq\mathbb{R}\to\mathbb{R}$, con **$I$ intervallo**, allora esiste $c\in\mathbb{R}$ tale che
>    $$F_1(x)=F_2(x)+c\qquad\forall x\in I$$

Quindi, se $f$ ammette una primitiva in un intervallo $I$, ne ammette **infinite**, e **tutte e sole** della forma $F(x)+c$ con $c\in\mathbb{R}$ arbitrario. La dimostrazione (D25) è in [[185_Dimostrazione_Struttura_dell_Integrale_Indefinito]].

> [!warning] Non è detto che esistano
> Data $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo, $f$ può **non ammettere primitive** in $I$ (vedere l'esempio in [[182_Funzione_a_Salto_senza_Primitive]]).

> [!info] L'ipotesi "intervallo" non si può togliere
> Nel punto 2 l'ipotesi che $I$ sia un intervallo non può essere rimossa: si veda l'osservazione su $\frac1x$ in [[186_Primitive_delle_Funzioni_Elementari]] e il controesempio in [[143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo]].

## Note collegate
- [[181_Primitiva_di_una_Funzione]]
- [[185_Dimostrazione_Struttura_dell_Integrale_Indefinito]]
- [[187_Integrale_Indefinito]]
- [[143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/primitive
