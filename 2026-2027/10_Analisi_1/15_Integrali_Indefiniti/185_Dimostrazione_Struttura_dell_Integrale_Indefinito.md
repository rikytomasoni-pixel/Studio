---
tags:
  - AM1
  - integrali
  - primitive
  - dimostrazione
  - D25
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 3-4)"
---

# Dimostrazione: struttura dell'insieme delle primitive (D25)

Dimostrazione della proposizione in [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]].

**1)** Siano $F$ una primitiva di $f$ in $I$ e $c\in\mathbb{R}$. Per la linearità della derivata, per ogni $x\in I$
$$(F+c)'(x)=F'(x)+0=f(x)$$
Per definizione, $F+c:I\subseteq\mathbb{R}\to\mathbb{R}$ è una primitiva di $f$ in $I$.

**2)** Siano $F_1,F_2:I\subseteq\mathbb{R}\to\mathbb{R}$ primitive di $f$ in $I$, con $I$ intervallo. Definiamo $G:I\subseteq\mathbb{R}\to\mathbb{R}$,
$$G(x)=F_1(x)-F_2(x)\qquad\forall x\in I$$
Allora $G$ è derivabile in $I$ e per ogni $x\in I$ vale (linearità della derivata)
$$G'(x)=(F_1-F_2)'(x)=F_1'(x)-F_2'(x)=f(x)-f(x)=0$$
Poiché $G$ è definita su un **intervallo** e ha derivata nulla, per il [[143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo|teorema di caratterizzazione delle funzioni costanti su un intervallo]] deve essere
$$G(x)=c=\text{costante}\quad\forall x\in I$$
cioè $F_1(x)-F_2(x)=c$ per ogni $x\in I$, ovvero
$$F_1(x)=F_2(x)+c\qquad\forall x\in I\qquad\square$$

> [!info] Osservazione
> L'ipotesi che $I$ sia un intervallo nel punto 2) **non può essere rimossa**: il teorema di caratterizzazione delle costanti la richiede (controesempio in [[143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo]]).

## Note collegate
- [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]]
- [[143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo]]
- [[187_Integrale_Indefinito]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/primitive #AM1/dimostrazioni
