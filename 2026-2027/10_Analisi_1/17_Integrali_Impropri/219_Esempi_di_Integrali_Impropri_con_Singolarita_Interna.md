---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
data: 2026-12-04
lezione: 24
fonte: "AM1 L24 26-27.pdf (pag. 12-13)"
---

# Esempi con singolarità interna: $x^{-2/3}$ e $\frac1x$ su $[-1,1]$

## 1. $\int_{-1}^1\frac1{x^{2/3}}\,dx$ converge
$f:[-1,0)\cup(0,1]\to\mathbb{R}$, $f(x)=x^{-2/3}$; $f$ è continua sul suo dominio.
$$\int_{-1}^0f(x)\,dx=\int_{-1}^0x^{-2/3}\,dx=\big[3x^{1/3}\big]_{-1}^0=0+3=3$$
$$\int_0^1f(x)\,dx=\int_0^1x^{-2/3}\,dx=\big[3x^{1/3}\big]_0^1=3-0=3$$
$$\Rightarrow\ \int_{-1}^1x^{-2/3}\,dx=\int_{-1}^0x^{-2/3}\,dx+\int_0^1x^{-2/3}\,dx=3+3=6$$
Lo stesso risultato si ottiene direttamente: $\big[3x^{1/3}\big]_{-1}^1=3-(-3)=6$ ✓.

> [!note] Osservazione (non presente negli appunti)
> In questo caso la primitiva $3x^{1/3}$ è continua anche in $0$.

## 2. $\int_{-1}^1\frac1x\,dx$ non esiste
> [!danger] Errore da evitare
> $\big[\log|x|\big]_{-1}^1=0-0=0$ — **NO…**

> [!note] Osservazione (non presente negli appunti)
> Il calcolo è sbagliato perché $\log|x|$ non è definita né continua in $0$, e $0$ è interno all'intervallo.

$f:[-1,0)\cup(0,1]\to\mathbb{R}$, $f(x)=\dfrac1x$; $f$ è continua sul suo dominio.
$$\int_{-1}^0f(x)\,dx=\int_{-1}^0\frac1x\,dx=\big[\log|x|\big]_{-1}^0=-\infty\qquad\int_0^1f(x)\,dx=\int_0^1\frac1x\,dx=\big[\log x\big]_0^1=+\infty$$
I due integrali sono infiniti e discordi, quindi
$$\nexists\int_{-1}^1f(x)\,dx$$

## Note collegate
- [[218_Integrali_Impropri_con_piu_Punti_Singolari]]
- [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]]
- [[201_Funzioni_non_Integrabili_secondo_Riemann]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
