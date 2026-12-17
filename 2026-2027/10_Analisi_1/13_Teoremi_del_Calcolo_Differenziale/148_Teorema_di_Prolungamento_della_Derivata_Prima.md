---
tags:
  - AM1
  - derivate
  - teorema
  - prolungamento-derivata
  - dimostrazione
data: 2026-11-18
lezione: 19
fonte: "AM1 L19 26-27.pdf (pag. 20); dimostrazione: AM1 L19 26-27.pdf (pag. 23-24)"
---

# Teorema di prolungamento della derivata prima

> [!abstract] Teorema (di prolungamento della derivata prima)
> Sia $f:[a,b)\to\mathbb{R}$ continua in $[a,b)$ e derivabile in $(a,b)$. Supponiamo esista
> $$m=\lim_{x\to a^+}f'(x)\in\overline{\mathbb{R}}$$
> Allora esiste anche
> $$f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}=m\in\overline{\mathbb{R}}$$

> [!note] Osservazione (non presente negli appunti)
> In parole: se $f$ è continua in $a$ e la derivata ha limite per $x\to a^+$, quel limite è la derivata destra in $a$.

Dimostrazione: [[#Dimostrazione|Dimostrazione del teorema di prolungamento della derivata prima]]. Varianti, controesempi: [[150_Osservazioni_sul_Prolungamento_della_Derivata]].

## Esempio: $f(x)=|x|^5$
$$f'(x)=5x^4\operatorname{sgn}x=5|x|x^3\qquad x\ne0$$
(si usa $x\cdot\operatorname{sgn}x=|x|$ per ogni $x\in\mathbb{R}$, vedi [[133_Derivate_con_Valore_Assoluto_e_Segno]]).

Poiché $\displaystyle\lim_{x\to0}f'(x)=0$, per il teorema (nella versione per $f'(x_0)$ di [[150_Osservazioni_sul_Prolungamento_della_Derivata]]) si ha $f'(0)=0$, quindi
$$f'(x)=5|x|x^3\qquad\forall x\in\mathbb{R}$$

## Dimostrazione

*Fonte: AM1 L19 26-27.pdf (pag. 23-24).*

Teorema enunciato sopra. Si applica il [[142_Teorema_di_Lagrange|teorema del valor medio di Lagrange]].

**Dimostrazione.** Sia $h>0$ piccolo in modo che $a+h\in(a,b)$. Applichiamo il teorema di Lagrange alla funzione $f$ in $[a,a+h]$.

Osserviamo che $[a,a+h]\subset[a,b)$ e $f$ è continua in $[a,b)$, derivabile in $(a,b)$ $\Rightarrow$ $f$ è continua in $[a,a+h]$, derivabile in $(a,a+h)$.

Per Lagrange esiste $c_h\in(a,a+h)$ tale che
$$\frac{f(a+h)-f(a)}{h}=f'(c_h)$$
Poiché $a<c_h<a+h$, per il teorema dei due carabinieri ([[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]) vale
$$\lim_{h\to0^+}c_h=a^+$$
Pertanto
$$\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}=\lim_{h\to0^+}f'(c_h)\overset{t=c_h}{=}\lim_{t\to a^+}f'(t)=m\in\overline{\mathbb{R}}$$
dove si è usato il [[104_Cambio_di_Variabile_nei_Limiti|teorema di cambio di variabile nei limiti]] con $t=c_h$. Quindi
$$\exists\ f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}=m\in\overline{\mathbb{R}}\qquad\square$$

## Note collegate
- [[150_Osservazioni_sul_Prolungamento_della_Derivata]]
- [[151_Discontinuita_della_Funzione_Derivata]]
- [[142_Teorema_di_Lagrange]]
- [[122_Rapporto_Incrementale_e_Derivata_in_un_Punto]]
- [[165_Flessi_e_Derivata_Seconda]]
- [[00_MOC_Analisi_1]]
- [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]
- [[104_Cambio_di_Variabile_nei_Limiti]]

#AM1/derivate/prolungamento-derivata #AM1/derivate/prolungamento-derivata-dimostrazione
