---
tags:
  - AM1
  - limiti-di-funzioni
  - limiti-notevoli
  - asintotico
  - cambio-di-variabile
  - dimostrazione
  - trigonometria
data: 2026-11-04
lezione: 15
fonte: "AM1 L15 26-27.pdf (pag. 11-15); dimostrazione: AM1 L16 26-27.pdf (pag. 18-20) + AM1 L17 26-27.pdf (pag. 2-3); Dimostrazioni primi limiti notevoli.pdf (pag. 1) + AM1 L17 26-27.pdf (pag. 3); Dimostrazioni primi limiti notevoli.pdf (pag. 1)"
---

# Limiti notevoli di funzioni

*(dimostrazioni in seguito)*

> [!note] Osservazione (non presente negli appunti)
> Dimostrazioni: [[#Dimostrazione del limite notevole di sin x su x|Dimostrazione del limite notevole di sin x su x]] e [[#Dimostrazione del limite notevole di 1 - cos x su x quadro|Dimostrazione del limite notevole di 1 - cos x su x quadro]] per $\sin x/x$ e $(1-\cos x)/x^2$; [[#Dimostrazione dei limiti notevoli di logaritmo, esponenziale e potenza|Dimostrazione dei limiti notevoli (logaritmo, esponenziale, potenza)]] per logaritmo, esponenziale, potenza. Non ancora date: $\tan x/x$, $\arctan x/x$.

Per $x\to0$:

1. $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$ $\qquad\sin x\sim x\qquad\sin x=x+o(x)$
2. $\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$ $\qquad1-\cos x\sim\tfrac12x^2\qquad1-\cos x=\tfrac12x^2+o(x^2)\qquad\cos x=1-\tfrac12x^2+o(x^2)$
3. $\displaystyle\lim_{x\to\pm\infty}\Big(1+\frac1x\Big)^x=e$
4. $\displaystyle\lim_{x\to0}\frac{\log(1+x)}{x}=1$ $\qquad\log(1+x)\sim x\qquad\log(1+x)=x+o(x)$
5. $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1$ $\qquad e^x-1\sim x\qquad e^x-1=x+o(x)\qquad e^x=1+x+o(x)$
6. $\displaystyle\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha\quad\forall\alpha\in\mathbb{R}$ $\qquad(\alpha\neq0)$: $(1+x)^\alpha-1\sim\alpha x\qquad(1+x)^\alpha-1=\alpha x+o(x)\qquad(1+x)^\alpha=1+\alpha x+o(x)$
7. $\displaystyle\lim_{x\to0}\frac{\tan x}{x}=1$ $\qquad\tan x\sim x\qquad\tan x=x+o(x)$
8. $\displaystyle\lim_{x\to0}\frac{\arctan x}{x}=1$ $\qquad\arctan x\sim x\qquad\arctan x=x+o(x)$

$\dots$

## Versione con funzione infinitesima $\varepsilon(x)$
> [!note] Osservazione
> Dalle formule precedenti e dal [[104_Cambio_di_Variabile_nei_Limiti|teorema di cambio di variabile nei limiti]] segue che se $\varepsilon(x)$ è una funzione tale che
> $$\lim_{x\to x_0}\varepsilon(x)=0\qquad x_0\in\overline{\mathbb{R}}\quad(\text{con }\varepsilon(x)\neq0\text{ definitivamente per }x\to x_0)$$
> allora per $x\to x_0$
> $$\begin{gathered}\lim\frac{\sin\varepsilon(x)}{\varepsilon(x)}\overset{t=\varepsilon(x)}{=}\lim_{t\to0}\frac{\sin t}{t}=1\ \Rightarrow\\ \ \sin\varepsilon(x)\sim\varepsilon(x),\quad\sin\varepsilon(x)=\varepsilon(x)+o(\varepsilon(x))\end{gathered}$$
> Similmente per gli altri limiti notevoli:
> $$\begin{gathered}1-\cos\varepsilon(x)\sim\tfrac12\varepsilon(x)^2,\quad\log(1+\varepsilon(x))\sim\varepsilon(x),\\ e^{\varepsilon(x)}-1\sim\varepsilon(x),\quad(1+\varepsilon(x))^\alpha-1\sim\alpha\varepsilon(x)\ (\alpha\neq0)\end{gathered}$$

In particolare se $\varepsilon_n$ è una **successione infinitesima**, cioè $\displaystyle\lim_{n\to\infty}\varepsilon_n=0$ (con $\varepsilon_n\neq0$ definitivamente in $n\in\mathbb{N}$), si ritrovano gli asintotici notevoli per successioni già visti ([[46_Asintotici_Notevoli_e_Limiti_Notevoli]]):
$$\sin\varepsilon_n\sim\varepsilon_n,\quad1-\cos\varepsilon_n\sim\tfrac12\varepsilon_n^2,\quad\log(1+\varepsilon_n)\sim\varepsilon_n,\quad e^{\varepsilon_n}-1\sim\varepsilon_n,\quad(1+\varepsilon_n)^\alpha-1\sim\alpha\varepsilon_n\ (\alpha\neq0)\qquad\dots\quad\text{per }n\to\infty$$

## Dimostrazione dei limiti notevoli di logaritmo, esponenziale e potenza

*Fonte: AM1 L16 26-27.pdf (pag. 18-20).*

Dimostrazioni dei limiti notevoli elencati sopra che si ottengono dal limite di Nepero con il [[104_Cambio_di_Variabile_nei_Limiti|cambio di variabile]].

### Il limite di Nepero
$$\lim_{x\to\pm\infty}\Big(1+\frac1x\Big)^x=e\qquad(*)$$
Per la [[84_Definizione_Successionale_di_Limite|definizione successionale di limite]], questo equivale a
$$\lim_{n\to+\infty}\Big(1+\frac1{c_n}\Big)^{c_n}=e$$
per ogni successione $c_n$ tale che $\displaystyle\lim_{n\to\infty}c_n=\pm\infty$. Questo risultato è stato enunciato (ma non dimostrato) quando abbiamo definito $e$ come
$$e=\lim_{n\to\infty}\Big(1+\frac1n\Big)^n$$
([[38_Numero_di_Nepero]]). Quindi vale $(*)$.

### $\displaystyle\lim_{x\to0}\frac{\log(1+x)}{x}=1$
Poiché $\log t$ è funzione continua, per $(*)$
$$\lim_{t\to\pm\infty}\log\Big(\Big(1+\frac1t\Big)^t\Big)=\log(e)=1\ \Rightarrow\ \lim_{t\to\pm\infty}t\log\Big(1+\frac1t\Big)=1$$
Per cambio di variabile $x=\frac1t$
$$1=\lim_{t\to\pm\infty}t\log\Big(1+\frac1t\Big)=\lim_{x\to0^{\pm}}\frac1x\log(1+x)\ \Rightarrow\ \lim_{x\to0}\frac{\log(1+x)}{x}=1$$

### $\displaystyle\lim_{x\to0}\frac{e^x-1}{x}=1$
Per cambio di variabile
$$e^x-1=t\iff e^x=t+1\iff x=\log(t+1)$$
$$\lim_{x\to0}\frac{e^x-1}{x}=\lim_{t\to0}\frac{t}{\log(t+1)}=\lim_{t\to0}\Big(\frac{\log(t+1)}{t}\Big)^{-1}=1$$

### $\displaystyle\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha$, $\alpha\in\mathbb{R}$
Ovvio se $\alpha=0$. Altrimenti $\alpha\neq0$:
$$(1+x)^\alpha-1=e^{\log(1+x)^\alpha}-1=e^{\alpha\log(1+x)}-1$$
$$\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\lim_{x\to0}\frac{e^{\alpha\log(1+x)}-1}{x}=\lim_{x\to0}\frac{e^{\alpha\log(1+x)}-1}{\alpha\log(1+x)}\cdot\frac{\alpha\log(1+x)}{x}$$
Posto $t=\alpha\log(1+x)$:
$$=\Big(\lim_{t\to0}\frac{e^t-1}{t}\Big)\cdot\alpha\cdot\Big(\lim_{x\to0}\frac{\log(1+x)}{x}\Big)=1\cdot\alpha\cdot1=\alpha$$

> [!note] Osservazione (non presente negli appunti)
> In L16 non compaiono le dimostrazioni di $\frac{\sin x}{x}\to1$ e $\frac{1-\cos x}{x^2}\to\frac12$: sono state date in L17 ([[#Dimostrazione del limite notevole di sin x su x|Dimostrazione del limite notevole di sin x su x]], [[#Dimostrazione del limite notevole di 1 - cos x su x quadro|Dimostrazione del limite notevole di 1 - cos x su x quadro]]). Restano non dimostrati $\frac{\tan x}{x}\to1$ e $\frac{\arctan x}{x}\to1$.

## Dimostrazione del limite notevole di sin x su x

*Fonte: AM1 L17 26-27.pdf (pag. 2-3); Dimostrazioni primi limiti notevoli.pdf (pag. 1).*

Dimostrazione del primo limite notevole elencato sopra (viste a esercitazioni e riprese a lezione). Sono riportate due versioni: quella a lezione (confronto tra lunghezze) e quella dei fogli di esercitazione (confronto tra aree).

### Versione di lezione (confronto tra lunghezze)

![[tangenteGoniometrica.png]]

Dalla figura: $\overline{OP}=1$, $\overline{PH}=\sin x$, $\overline{TA}=\tan x$, $\widehat{PA}=x$ (lunghezza dell'arco). Quindi
$$0\le\sin x\le x\le\tan x\qquad x\in\Big[0,\frac\pi2\Big)$$
dove $(1)$ è $\sin x\le x$ e $(2)$ è $x\le\tan x$. Dividendo per $\sin x>0$ (usando ${2}$ con $\tan x=\frac{\sin x}{\cos x}$ e ${1}$):
$$\cos x\ \overset{(2)}{\le}\ \frac{\sin x}{x}\ \overset{(1)}{\le}\ 1\qquad x\in\Big(0,\frac\pi2\Big)$$
Per simmetria ($\frac{\sin x}{x}$ è pari)
$$\cos x\le\frac{\sin x}{x}\le1\qquad x\in\Big(-\frac\pi2,\frac\pi2\Big)\setminus\{0\}$$
Per confronto (teorema dei due carabinieri, [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]), essendo $\cos x\to1$ per $x\to0$:
$$\lim_{x\to0}\frac{\sin x}{x}=1\qquad\square$$

### Versione delle esercitazioni (confronto tra aree)

**1) Parità.** $f(x)=\dfrac{\sin x}{x}$ è pari:
$$f(-x)=\frac{\sin(-x)}{-x}=\frac{-\sin x}{-x}=\frac{\sin x}{x}=f(x)$$
quindi $\displaystyle\lim_{x\to0^+}f(x)=\lim_{x\to0^-}f(x)$ ed è sufficiente studiare il limite destro.

**2) Confronto tra aree.**

![[dimostrazioneLimNotB.png]]

$$A(\text{triangolo }OAB)<A(\text{settore }OAB)<A(\text{triangolo }OBC)$$
$$\tfrac12\,\overline{OA}\cdot\overline{OB}\cdot\sin x<\tfrac12\,\overline{OA}^{\,2}\cdot x<\tfrac12\,\overline{OB}\tan x\cdot\overline{OA}$$
Con $\overline{OA}=\overline{OB}=1$:
$$\sin x<x<\tan x\ \Rightarrow\ \sin x<x<\frac{\sin x}{\cos x}\ \Rightarrow\ 1<\frac{x}{\sin x}<\frac1{\cos x}\ \Rightarrow\ \cos x<\frac{\sin x}{x}<1$$
Passando al limite per $x\to0^+$ e per il teorema del confronto
$$\lim_{x\to0}\frac{\sin x}{x}=1$$

> [!note] Osservazione (non presente negli appunti)
> **Conseguenza:** $\sin x\sim x$ e $\sin x=x+o(x)$ per $x\to0$ ([[106_Asintotico_e_o_piccolo_per_Funzioni]]).

## Dimostrazione del limite notevole di 1 - cos x su x quadro

*Fonte: AM1 L17 26-27.pdf (pag. 3); Dimostrazioni primi limiti notevoli.pdf (pag. 1).*

Dimostrazione del secondo limite notevole elencato sopra, che si deduce da $\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$ ([[#Dimostrazione del limite notevole di sin x su x|Dimostrazione del limite notevole di sin x su x]]).

### Versione di lezione (formula di bisezione)
Poiché $\cos x=1-2\sin^2\frac x2$:
$$\frac{1-\cos x}{x^2}=\frac{1-\big(1-2\sin^2\frac x2\big)}{x^2}=\frac{2\sin\frac x2\ \sin\frac x2}{\frac x2\ \cdot\ \frac x2}\cdot\frac14\ \longrightarrow\ 2\cdot1\cdot1\cdot\frac14=\frac12\qquad(x\to0)$$
perché $\dfrac{\sin\frac x2}{\frac x2}\to1$ (cambio di variabile $t=\frac x2$, [[104_Cambio_di_Variabile_nei_Limiti]]).

### Versione delle esercitazioni (moltiplicando per il coniugato)
Moltiplicando e dividendo per $1+\cos x$:
$$\frac{1-\cos x}{x^2}\cdot\frac{1+\cos x}{1+\cos x}=\frac{1-\cos^2x}{x^2}\cdot\frac1{1+\cos x}=\underbrace{\frac{\sin^2x}{x^2}}_{\to\,1^2=1}\cdot\underbrace{\frac1{1+\cos x}}_{\to\,\frac12}\ \longrightarrow\ \frac12$$

> [!note] Osservazione (non presente negli appunti)
> **Conseguenza:** $1-\cos x\sim\frac12x^2$ e $\cos x=1-\frac12x^2+o(x^2)$ per $x\to0$.

## Note collegate
- [[46_Asintotici_Notevoli_e_Limiti_Notevoli]] (versione per successioni)
- [[106_Asintotico_e_o_piccolo_per_Funzioni]]
- [[107_Proprieta_degli_Asintotici_per_Funzioni]]
- [[38_Numero_di_Nepero]]
- [[166_Approssimazioni_Polinomiali_e_Sviluppo_del_Seno]]
- [[00_MOC_Analisi_1]]
- [[128_Derivate_delle_Funzioni_Elementari]] (uso dei limiti notevoli)
- [[154_Esempi_di_Applicazione_de_l_Hopital]]
- [[104_Cambio_di_Variabile_nei_Limiti]]
- [[117_Continuita_delle_Funzioni_Elementari]]
- [[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]
- [[128_Derivate_delle_Funzioni_Elementari]] (derivata del seno)
- [[128_Derivate_delle_Funzioni_Elementari]] (serve per la derivata del seno)

#AM1/limiti-di-funzioni/limiti-notevoli #AM1/limiti-di-funzioni/dimostrazione-limiti-notevoli #AM1/limiti-di-funzioni/dimostrazione-sin-x-su-x #AM1/limiti-di-funzioni/dimostrazione-1-meno-cos-x
