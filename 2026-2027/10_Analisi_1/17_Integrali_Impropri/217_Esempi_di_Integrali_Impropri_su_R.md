---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 7-9)"
---

# Esempi di integrali impropri su $\mathbb{R}$

I tre esempi realizzano i tre casi di [[216_Divergenza_e_Non_Esistenza_dell_Integrale_Improprio]]: convergenza, divergenza, non esistenza.

## 1. $\int_{-\infty}^{\infty}\frac1{1+x^2}\,dx$ converge
$f:\mathbb{R}\to\mathbb{R}$, $f(x)=\dfrac1{1+x^2}$ per ogni $x\in\mathbb{R}$. $f$ è continua, quindi integrabile in $[h,k]$ per ogni $h,k\in\mathbb{R}$, $h<k$. Fissato $c\in\mathbb{R}$:
$$\int_{-\infty}^{\infty}\frac1{1+x^2}\,dx=\int_{-\infty}^c\frac1{1+x^2}\,dx+\int_c^{\infty}\frac1{1+x^2}\,dx=\lim_{h\to-\infty}\int_h^c\frac1{1+x^2}\,dx+\lim_{k\to\infty}\int_c^k\frac1{1+x^2}\,dx$$
Poiché $\displaystyle\int\frac1{1+x^2}\,dx=\arctan x+\lambda$ per ogni $x\in\mathbb{R}$, $\lambda\in\mathbb{R}$:
$$\int_{-\infty}^{\infty}\frac1{1+x^2}\,dx=\lim_{h\to-\infty}\big[\arctan x\big]_h^c+\lim_{k\to+\infty}\big[\arctan x\big]_c^k=\arctan c-\left(-\frac\pi2\right)+\frac\pi2-\arctan c=\pi$$

## 2. $\int_{-\infty}^{\infty}e^x\,dx$ diverge
$f:\mathbb{R}\to\mathbb{R}$, $f(x)=e^x$ per ogni $x\in\mathbb{R}$.
$$\int_{-\infty}^{\infty}e^x\,dx=\big[e^x\big]_{-\infty}^{\infty}=+\infty-0=+\infty$$

## 3. $\int_{-\infty}^{\infty}\frac{2x}{1+x^2}\,dx$ non esiste
$f:\mathbb{R}\to\mathbb{R}$, $f(x)=\dfrac{2x}{1+x^2}$ per ogni $x\in\mathbb{R}$; $f$ è continua in $\mathbb{R}$ e **dispari**.

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 8 del PDF: grafico di $\frac{2x}{1+x^2}$ (funzione dispari): negativa per $x<0$ con area tratteggiata in rosso sotto l'asse, positiva per $x>0$ con area tratteggiata in rosso sopra l'asse, che tende a $0$ per $x\to\pm\infty$. Inserire il disegno qui.

$$\int_{-\infty}^{\infty}f(x)\,dx=\int_{-\infty}^0f(x)\,dx+\int_0^{\infty}f(x)\,dx\quad\text{se esiste in }\overline{\mathbb{R}}$$
$$\int_0^{\infty}\frac{2x}{1+x^2}\,dx=\big[\log(1+x^2)\big]_0^{\infty}=+\infty\qquad\int_{-\infty}^0f(x)\,dx=\dots=\big[\log(1+x^2)\big]_{-\infty}^0=-\infty$$
I due limiti sono infiniti e discordi, quindi
$$\nexists\int_{-\infty}^{\infty}f(x)\,dx$$

## Note collegate
- [[216_Divergenza_e_Non_Esistenza_dell_Integrale_Improprio]]
- [[215_Integrale_Improprio_in_a_b_Doppio_Limite]]
- [[213_Esempio_Integrale_Improprio_di_sin_x_su_0_Infinito]]
- [[186_Primitive_delle_Funzioni_Elementari]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
