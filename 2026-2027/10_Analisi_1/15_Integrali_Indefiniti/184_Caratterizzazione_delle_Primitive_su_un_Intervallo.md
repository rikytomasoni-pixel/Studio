---
tags:
  - AM1
  - integrali
  - primitive
  - teorema
  - dimostrazione
  - D25
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 2-4); dimostrazione: AM1 L22 26-27.pdf (pag. 3-4)"
---

# Caratterizzazione delle primitive su un intervallo

> [!abstract] Proposizione (caratterizzazione delle primitive in un intervallo)
> 1. Se $F:I\subseteq\mathbb{R}\to\mathbb{R}$ è una primitiva di $f:I\subseteq\mathbb{R}\to\mathbb{R}$ in $I$, allora anche
>    $$F(x)+c\qquad x\in I$$
>    è una primitiva di $f$ in $I$, per ogni $c\in\mathbb{R}$.
> 2. Se $F_1,F_2:I\subseteq\mathbb{R}\to\mathbb{R}$ sono primitive di $f:I\subseteq\mathbb{R}\to\mathbb{R}$, con **$I$ intervallo**, allora esiste $c\in\mathbb{R}$ tale che
>    $$F_1(x)=F_2(x)+c\qquad\forall x\in I$$

Quindi, se $f$ ammette una primitiva in un intervallo $I$, ne ammette **infinite**, e **tutte e sole** della forma $F(x)+c$ con $c\in\mathbb{R}$ arbitrario. La dimostrazione (D25) è in [[#Dimostrazione|Dimostrazione: struttura dell'insieme delle primitive (D25)]].

> [!warning] Non è detto che esistano
> Data $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo, $f$ può **non ammettere primitive** in $I$ (vedere l'esempio in [[182_Funzione_a_Salto_senza_Primitive]]).

> [!info] L'ipotesi "intervallo" non si può togliere
> Nel punto 2 l'ipotesi che $I$ sia un intervallo non può essere rimossa: si veda l'osservazione su $\frac1x$ in [[186_Primitive_delle_Funzioni_Elementari]] e il controesempio in [[140_Test_di_Monotonia_e_Funzioni_Costanti#Caratterizzazione delle funzioni costanti su un intervallo|Caratterizzazione delle funzioni costanti su un intervallo]].

## Dimostrazione

*Fonte: AM1 L22 26-27.pdf (pag. 3-4).*

Dimostrazione della proposizione enunciata sopra.

**1)** Siano $F$ una primitiva di $f$ in $I$ e $c\in\mathbb{R}$. Per la linearità della derivata, per ogni $x\in I$
$$(F+c)'(x)=F'(x)+0=f(x)$$
Per definizione, $F+c:I\subseteq\mathbb{R}\to\mathbb{R}$ è una primitiva di $f$ in $I$.

**2)** Siano $F_1,F_2:I\subseteq\mathbb{R}\to\mathbb{R}$ primitive di $f$ in $I$, con $I$ intervallo. Definiamo $G:I\subseteq\mathbb{R}\to\mathbb{R}$,
$$G(x)=F_1(x)-F_2(x)\qquad\forall x\in I$$
Allora $G$ è derivabile in $I$ e per ogni $x\in I$ vale (linearità della derivata)
$$G'(x)=(F_1-F_2)'(x)=F_1'(x)-F_2'(x)=f(x)-f(x)=0$$
Poiché $G$ è definita su un **intervallo** e ha derivata nulla, per il [[140_Test_di_Monotonia_e_Funzioni_Costanti#Caratterizzazione delle funzioni costanti su un intervallo|teorema di caratterizzazione delle funzioni costanti su un intervallo]] deve essere
$$G(x)=c=\text{costante}\quad\forall x\in I$$
cioè $F_1(x)-F_2(x)=c$ per ogni $x\in I$, ovvero
$$F_1(x)=F_2(x)+c\qquad\forall x\in I\qquad\square$$

> [!info] Osservazione
> L'ipotesi che $I$ sia un intervallo nel punto 2) **non può essere rimossa**: il teorema di caratterizzazione delle costanti la richiede (controesempio in [[140_Test_di_Monotonia_e_Funzioni_Costanti#Caratterizzazione delle funzioni costanti su un intervallo|Caratterizzazione delle funzioni costanti su un intervallo]]).

## Note collegate
- [[181_Primitiva_di_una_Funzione]]
- [[187_Integrale_Indefinito]]
- [[140_Test_di_Monotonia_e_Funzioni_Costanti#Caratterizzazione delle funzioni costanti su un intervallo|Caratterizzazione delle funzioni costanti su un intervallo]]
- [[234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/primitive #AM1/dimostrazioni
