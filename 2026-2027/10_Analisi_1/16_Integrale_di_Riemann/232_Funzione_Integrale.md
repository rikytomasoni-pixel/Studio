---
tags:
  - AM1
  - integrali
  - riemann
  - funzione-integrale
  - definizione
  - esempi
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 16-18)"
---

# Funzione integrale

> [!warning] Definizione
> Data $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo, $f$ Riemann integrabile in senso proprio o improprio in $I$, $x_0\in I$. Sia $F:I\subseteq\mathbb{R}\to\mathbb{R}$
> $$F(x)=\int_{x_0}^xf(t)\,dt\qquad\forall x\in I$$
> $F$ si dice **funzione integrale** di $f$ (in generale $F$ non è primitiva).

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 16: grafico di $f$ su $I=[a,b]$ ($a,b\in\mathbb{R}$) con i punti $x_0$ e $x$ sull'asse; l'area tratteggiata in verde tra $x_0$ e $x$ (in parte sotto e in parte sopra l'asse) è il valore $F(x)$.

## Esempi
**1.** $f(x)=x^2$, $x_0=0$:
$$F(x)=\int_0^xt^2\,dt=\frac{x^3}3\qquad\forall x\in\mathbb{R}\qquad f,F:\mathbb{R}\to\mathbb{R}$$

**2.** $f(x)=\operatorname{sign}x=\begin{cases}1 & x>0\\0 & x=0\\-1 & x<0\end{cases}$, $x_0=0$:
$$F(x)=\int_0^x\operatorname{sign}t\,dt=\begin{cases}x>0 & x\\x=0 & 0\\x<0 & -x\end{cases}=|x|\qquad\forall x\in\mathbb{R}\qquad f,F:\mathbb{R}\to\mathbb{R}$$

**3.** $f(x)=\begin{cases}\dfrac1{x^{1/3}} & x\neq0\\0 & x=0\end{cases}$

continua in $[h,k]$, $\forall[h,k]$ non contenente $0$, quindi integrabile. Inoltre $f$ è integrabile in senso improprio in $[-1,1]$. Se $x_0=0$
$$F(x)=\int_0^xf(t)\,dt=\int_0^x\frac1{t^{1/3}}\,dt=\begin{cases}x>0 & \frac32x^{2/3}\\x=0 & 0\\x<0 & \frac32x^{2/3}\end{cases}=\frac32x^{2/3}\qquad\forall x\in\mathbb{R}$$

> [!note] Osservazione (non presente negli appunti)
> Nell'esempio 2, $F(x)=|x|$ non è derivabile in $0$: $F$ non è una primitiva di $\operatorname{sign}x$ (che non ha primitive, [[182_Funzione_a_Salto_senza_Primitive]]). Nell'esempio 3, $x^{2/3}=\sqrt[3]{x^2}\ge0$ anche per $x<0$; $F$ non è derivabile in $0$, dove $f$ non è continua. Quando $f$ è continua, invece, $F$ è una primitiva: [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]].


## Note collegate
- [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]]
- [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II]]
- [[181_Primitiva_di_una_Funzione]]
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[219_Esempi_di_Integrali_Impropri_con_Singolarita_Interna]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/funzione-integrale
