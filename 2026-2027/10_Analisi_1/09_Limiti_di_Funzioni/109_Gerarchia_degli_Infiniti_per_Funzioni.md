---
tags:
  - AM1
  - limiti-di-funzioni
  - gerarchia-degli-infiniti
  - teorema
  - derivate
  - de-l-hopital
  - dimostrazione
data: 2026-11-04
lezione: 15
fonte: "AM1 L15 26-27.pdf (pag. 15-17); dimostrazione: AM1 L19 26-27.pdf (pag. 17-19)"
---

# Gerarchia degli infiniti (per funzioni)

> [!abstract] Teorema (gerarchia degli infiniti)
> Siano $a>1$, $\alpha,\beta>0$. Allora
> $$\lim_{x\to+\infty}\frac{(\log_ax)^\alpha}{x^\beta}=0\qquad\text{cioè}\qquad(\log_ax)^\alpha=o(x^\beta)\ \ \text{per }x\to+\infty$$
> $$\lim_{x\to+\infty}\frac{x^\beta}{a^x}=0\qquad\text{cioè}\qquad x^\beta=o(a^x)\ \ \text{per }x\to+\infty$$

*(dimostrazione con il teorema di de l'Hôpital: [[#Dimostrazione (con de l Hopital)|Dimostrazione della gerarchia degli infiniti per funzioni (con de l'Hôpital)]])*

> [!note] Osservazione — composizione con una funzione infinita
> Da quanto scritto sopra e dal [[104_Cambio_di_Variabile_nei_Limiti|teorema sul cambio di variabile nei limiti]] segue che se $f(x)$ è una funzione tale che $\displaystyle\lim_{x\to x_0}f(x)=+\infty$, $x_0\in\overline{\mathbb{R}}$, allora
> $$\begin{gathered}\lim_{x\to x_0}\frac{(\log_af(x))^\alpha}{(f(x))^\beta}\overset{t=f(x)}{=}\lim_{t\to+\infty}\frac{(\log_at)^\alpha}{t^\beta}=0\\ \lim_{x\to x_0}\frac{(f(x))^\beta}{a^{f(x)}}\overset{t=f(x)}{=}\lim_{t\to+\infty}\frac{t^\beta}{a^t}=0\end{gathered}$$
> Similmente, se $x_n$ è una successione divergente a $+\infty$:
> $$\lim_{n\to\infty}\frac{(\log_ax_n)^\alpha}{(x_n)^\beta}=0\qquad\lim_{n\to\infty}\frac{(x_n)^\beta}{a^{x_n}}=0$$
> (per $x_n=n$ ritroviamo la gerarchia degli infiniti vista per le successioni: [[36_Gerarchia_degli_Infiniti]]).

> [!example] Esempio
> $$\lim_{t\to0^+}t^\beta\,|\log_at|^\alpha=0\qquad\forall a>1,\ \forall\alpha,\beta>0\qquad[0\cdot\infty]$$
> Per cambio di variabile e gerarchia degli infiniti, infatti, posto $x=\frac1t$ (con $\displaystyle\lim_{t\to0^+}\frac1t=+\infty$, $\,x=x(t)$):
> $$\begin{gathered}\lim_{t\to0^+}t^\beta|\log_at|^\alpha=\lim_{x\to+\infty}\frac1{x^\beta}\Big|\log_a\frac1x\Big|^\alpha\\ =\lim_{x\to+\infty}\frac{(\log_ax)^\alpha}{x^\beta}=0\end{gathered}$$

## Dimostrazione (con de l Hopital)

*Fonte: AM1 L19 26-27.pdf (pag. 17-19).*

Completa l'enunciato sopra, dove l'enunciato era dato con "dimostrazione con il teorema di de l'Hôpital" ([[152_Teorema_di_de_l_Hopital]]).

> [!info] Notazione
> Nel quaderno gli esponenti sono indicati con lettere diverse rispetto all'enunciato sopra ($x^\alpha=o(a^x)$ e $(\log_ax)^\alpha=o(x^\gamma)$ invece di $x^\beta=o(a^x)$ e $(\log_ax)^\alpha=o(x^\beta)$). Gli enunciati sono gli stessi.

### Passo 1: $x/e^{\beta x}\to0$
$$\lim_{x\to+\infty}\frac{x}{e^{\beta x}}=0\qquad\forall\beta>0$$
vedi [[154_Esempi_di_Applicazione_de_l_Hopital]] (de l'Hôpital una volta).

### Passo 2: potenza contro esponenziale
$$\lim_{x\to+\infty}\frac{x^\alpha}{a^x}=0\qquad\forall\alpha>0,\ \forall a>1$$
$$\lim_{x\to+\infty}\frac{x^\alpha}{a^x}=\lim_{x\to+\infty}\left(\frac{x}{a^{x/\alpha}}\right)^\alpha=\lim_{x\to+\infty}\left(\frac{x}{e^{\frac{\log a}{\alpha}\,x}}\right)^\alpha$$
Poiché $\displaystyle\lim_{x\to+\infty}\frac{x}{e^{\frac{\log a}\alpha x}}=0$ per il passo 1 ($\beta=\frac{\log a}{\alpha}>0$), per algebra dei limiti (continuità di $t\mapsto t^\alpha$ per $\alpha>0$)
$$\lim_{x\to+\infty}\frac{x^\alpha}{a^x}=\left(\lim_{x\to+\infty}\frac{x}{e^{\frac{\log a}\alpha x}}\right)^\alpha=0^\alpha=0$$
Quindi $x^\alpha=o(a^x)$ per $x\to\infty$, $\forall\alpha>0$, $\forall a>1$.

### Passo 3: logaritmo contro potenza
$$\lim_{x\to+\infty}\frac{\log_ax}{x^\beta}=0\qquad\forall a>1,\ \forall\beta>0$$
$$\lim_{x\to+\infty}\frac{\log_ax}{x^\beta}\overset{H}{=}\lim_{x\to+\infty}\frac{\log_ae\cdot\frac1x}{\beta x^{\beta-1}}=\lim_{x\to+\infty}\frac{\log_ae}{\beta}\cdot\frac1{x^\beta}=0$$
(ultimo passaggio per algebra dei limiti).

### Passo 4: potenza del logaritmo contro potenza
$$\lim_{x\to+\infty}\frac{(\log_ax)^\alpha}{x^\gamma}=0\qquad\forall a>1,\ \forall\alpha,\gamma>0$$
$$\lim_{x\to+\infty}\frac{(\log_ax)^\alpha}{x^\gamma}=\lim_{x\to+\infty}\left(\frac{\log_ax}{x^{\gamma/\alpha}}\right)^\alpha=\left(\lim_{x\to+\infty}\frac{\log_ax}{x^{\gamma/\alpha}}\right)^\alpha=0^\alpha=0$$
dall'esempio precedente con $\beta=\frac\gamma\alpha>0$, grazie anche alla continuità di $t\mapsto t^\alpha$ per $\alpha>0$.

Quindi $(\log_ax)^\alpha=o(x^\gamma)$ per $x\to\infty$, $\forall\alpha,\gamma>0$, $\forall a>1$. $\square$

## Note collegate
- [[36_Gerarchia_degli_Infiniti]] (versione per successioni)
- [[104_Cambio_di_Variabile_nei_Limiti]]
- [[106_Asintotico_e_o_piccolo_per_Funzioni]]
- [[00_MOC_Analisi_1]]
- [[152_Teorema_di_de_l_Hopital]]
- [[154_Esempi_di_Applicazione_de_l_Hopital]]

#AM1/limiti-di-funzioni/gerarchia-infiniti #AM1/derivate/gerarchia-infiniti-dimostrazione
