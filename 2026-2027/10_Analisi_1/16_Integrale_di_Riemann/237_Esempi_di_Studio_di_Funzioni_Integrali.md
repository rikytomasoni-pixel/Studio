---
tags:
  - AM1
  - integrali
  - riemann
  - funzione-integrale
  - esempi
  - monotonia
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 26-27)"
---

# Esempi di studio di funzioni integrali

## Esempio 1: $F(x)=\int_7^x(\sin t)^2\,dt$
- $F$ definita $\forall x\in\mathbb{R}$
- $F$ derivabile $\forall x\in\mathbb{R}$
- $F'(x)=(\sin x)^2\ge0\quad\forall x\in\mathbb{R}$
- $F$ crescente in $\mathbb{R}$ ([[140_Test_di_Monotonia]])
- dove $\sin x=0$, cioè $x=k\pi$ per $k\in\mathbb{Z}$, $F$ ha flessi a tangente orizzontale.

## Esempio 2: $F(x)=\int_{-3}^{x^3}e^t(\cos t)^5\,dt$
- $F$ definita $\forall x\in\mathbb{R}$
- $F$ derivabile in $\mathbb{R}$ ([[236_Derivata_di_una_Funzione_Integrale_con_Estremi_Variabili]]):
$$F'(x)=3\,e^{x^3}(\cos x^3)^5\cdot x^2$$

$F'(x)\ge0$ se e solo se
$$\cos x^3\ge0$$
$$-\frac\pi2+2k\pi\le x^3\le\frac\pi2+2k\pi\qquad k\in\mathbb{Z}$$
$$\Big(-\frac\pi2+2k\pi\Big)^{1/3}\le x\le\Big(\frac\pi2+2k\pi\Big)^{1/3}\qquad k\in\mathbb{Z}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 27: schema del segno di $F'$ su una retta: tratto continuo ($F'\ge0$, $F$ crescente) tra $(-\frac\pi2+2k\pi)^{1/3}$ e $(\frac\pi2+2k\pi)^{1/3}$, tratteggiato fuori; con "$\vee$" sotto il primo punto (minimo) e "$\wedge$" sotto il secondo (massimo).

$\forall k\in\mathbb{Z}$:
- $\big(\frac\pi2+2k\pi\big)^{1/3}$ massimi locali
- $\big(-\frac\pi2+2k\pi\big)^{1/3}$ minimi locali

Inoltre $F'(0)=0$ con $F'(x)\ge0$ in $\big[-(\frac\pi2)^{1/3},(\frac\pi2)^{1/3}\big]$, quindi $0$ è flesso a tangente orizzontale.

> [!note] Osservazione (non presente negli appunti)
> Nell'esempio 1, $F$ è anche strettamente crescente (la derivata si annulla solo in punti isolati); in $x=k\pi$ la derivata seconda $F''(x)=2\sin x\cos x$ cambia segno. Nell'esempio 2, $e^{x^3}>0$ e $x^2\ge0$, quindi il segno di $F'$ è quello di $(\cos x^3)^5$, cioè di $\cos x^3$; in $x=0$ si annulla il fattore $x^2$.


## Note collegate
- [[236_Derivata_di_una_Funzione_Integrale_con_Estremi_Variabili]]
- [[232_Funzione_Integrale]]
- [[140_Test_di_Monotonia]]
- [[146_Test_di_Monotonia_e_Estremi_Locali]]
- [[163_Punti_di_Flesso]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/funzione-integrale
