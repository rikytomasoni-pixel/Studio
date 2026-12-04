---
tags:
  - AM1
  - derivate
  - funzione-inversa
  - esercizi
data: 2026-12-04
fonte: "Esercizi creati da Claude (non provengono dagli appunti)"
---

# Esercizi sulla derivata della funzione inversa

Si usa il [[134_Teorema_della_Derivata_della_Funzione_Inversa]]: se $f$ è invertibile, continua e derivabile in $x_0$ con $f'(x_0)\neq0$, allora
$$g'(y_0)=\frac1{f'(x_0)},\qquad g=f^{-1},\ y_0=f(x_0).$$

**Metodo.** (1) Verificare che $f$ sia invertibile (di solito $f'$ di segno costante) e $f'(x_0)\ne0$. (2) Trovare $x_0$ tale che $f(x_0)=y_0$, spesso a occhio. (3) Calcolare $1/f'(x_0)$.

Gli esempi svolti in classe sono in [[135_Derivate_di_arctan_log_arcsin]].

## Livello base: derivata in un punto

### Esercizio 1
Sia $f(x)=x^3+x$ e $g=f^{-1}$. Mostrare che $f$ è invertibile su $\mathbb{R}$ e calcolare $g'(2)$.

> [!success]- Soluzione
> $f'(x)=3x^2+1>0$ per ogni $x$, quindi $f$ è strettamente crescente, dunque iniettiva e continua; $f:\mathbb{R}\to\mathbb{R}$ è invertibile.
> Si cerca $x_0$ con $f(x_0)=2$: $f(1)=1+1=2$, quindi $x_0=1$.
> $$g'(2)=\frac1{f'(1)}=\frac1{3+1}=\frac14$$

### Esercizio 2
Sia $f(x)=e^x+x$ e $g=f^{-1}$. Calcolare $g'(1)$.

> [!success]- Soluzione
> $f'(x)=e^x+1>0$, quindi $f$ è strettamente crescente e invertibile su $\mathbb{R}$.
> $f(0)=1+0=1$, quindi $x_0=0$.
> $$g'(1)=\frac1{f'(0)}=\frac1{e^0+1}=\frac12$$

### Esercizio 3
Sia $f(x)=x^5+x^3+x$ e $g=f^{-1}$. Calcolare $g'(3)$.

> [!success]- Soluzione
> $f'(x)=5x^4+3x^2+1\ge1>0$, quindi $f$ è invertibile.
> $f(1)=1+1+1=3$, quindi $x_0=1$.
> $$g'(3)=\frac1{f'(1)}=\frac1{5+3+1}=\frac19$$

### Esercizio 4
Sia $f(x)=2x+\sin x$ e $g=f^{-1}$. Calcolare $g'(0)$ e $g'(2\pi)$.

> [!success]- Soluzione
> $f'(x)=2+\cos x\ge1>0$, quindi $f$ è strettamente crescente su $\mathbb{R}$ e invertibile.
> - $f(0)=0$, quindi $x_0=0$ e $g'(0)=\dfrac1{f'(0)}=\dfrac1{2+1}=\dfrac13$.
> - $f(\pi)=2\pi+0=2\pi$, quindi $x_0=\pi$ e $g'(2\pi)=\dfrac1{f'(\pi)}=\dfrac1{2-1}=1$.

### Esercizio 5
Sia $f(x)=x e^x$ definita su $(-1,+\infty)$ e $g=f^{-1}$. Mostrare che $f$ è invertibile su $(-1,+\infty)$ e calcolare $g'(e)$.

> [!success]- Soluzione
> $f'(x)=e^x+xe^x=(1+x)e^x>0$ per $x>-1$, quindi $f$ è strettamente crescente su $(-1,+\infty)$ e invertibile sulla sua immagine.
> $f(1)=e$, quindi $x_0=1$.
> $$g'(e)=\frac1{f'(1)}=\frac1{2e}$$

### Esercizio 6
Sia $f(x)=x+\log x$ per $x>0$ e $g=f^{-1}$. Calcolare $g'(1)$.

> [!success]- Soluzione
> $f'(x)=1+\dfrac1x>0$ per $x>0$, quindi $f$ è invertibile.
> $f(1)=1+0=1$, quindi $x_0=1$.
> $$g'(1)=\frac1{f'(1)}=\frac1{1+1}=\frac12$$

## Livello intermedio

### Esercizio 7: derivata di $\arccos$
Usando il teorema, calcolare la derivata di $\arccos$ su $(-1,1)$ a partire da $f(x)=\cos x$, $x\in(0,\pi)$.

> [!success]- Soluzione
> Su $(0,\pi)$: $f(x)=\cos x$ è strettamente decrescente, con $f'(x)=-\sin x\neq0$, e ha immagine $(-1,1)$. Posto $y=\cos x$:
> $$(\arccos)'(y)=\frac1{-\sin x}=-\frac1{\sqrt{1-\cos^2x}}=-\frac1{\sqrt{1-y^2}}\qquad\forall y\in(-1,1)$$
> Si è usato $\sin x>0$ per $x\in(0,\pi)$, quindi $\sin x=+\sqrt{1-\cos^2x}$. Confrontare con [[135_Derivate_di_arctan_log_arcsin]].

### Esercizio 8: retta tangente al grafico dell'inversa
Sia $f(x)=x+e^x$ e $g=f^{-1}$. Scrivere l'equazione della retta tangente al grafico di $g$ nel punto di ascissa $y_0=1$.

> [!success]- Soluzione
> Come nell'Esercizio 2, $f(0)=1$, quindi $g(1)=0$ e $g'(1)=\dfrac1{f'(0)}=\dfrac12$.
> Retta tangente al grafico di $g$ (la variabile è $y$):
> $$t=g(1)+g'(1)(y-1)=\frac12(y-1)$$

### Esercizio 9: composizione con l'inversa
Sia $f(x)=x^3+x$, $g=f^{-1}$ e $F(y)=\big(g(y)\big)^2$. Calcolare $F'(2)$.

> [!success]- Soluzione
> Dall'Esercizio 1: $g(2)=1$ e $g'(2)=\dfrac14$.
> Per la regola della catena ([[132_Regola_della_Catena]]):
> $$F'(y)=2g(y)\,g'(y)\ \Rightarrow\ F'(2)=2\cdot1\cdot\frac14=\frac12$$

### Esercizio 10: derivata di $\sqrt[3]{y}$ e ipotesi del teorema
Sia $f(x)=x^3$ su $\mathbb{R}$ e $g(y)=\sqrt[3]{y}$ la sua inversa.
1. Calcolare $g'(y)$ per $y\neq0$.
2. Il teorema si applica in $y=0$? Che cosa succede alla derivata di $g$ in $0$?

> [!success]- Soluzione
> 1. Per $y\ne0$ si ha $x=\sqrt[3]{y}\ne0$ e $f'(x)=3x^2\neq0$:
> $$g'(y)=\frac1{3x^2}=\frac1{3\sqrt[3]{y^2}}$$
> 2. In $y_0=0$ si ha $x_0=0$ e $f'(0)=0$: l'ipotesi $f'(x_0)\neq0$ non è soddisfatta, quindi il teorema non si applica. Infatti
> $$\lim_{y\to0}\frac{\sqrt[3]{y}-0}{y}=\lim_{y\to0}\frac1{\sqrt[3]{y^2}}=+\infty$$
> quindi $g$ ha derivata infinita in $0$ (tangente verticale, vedi [[125_Derivata_Infinita_e_Tangente_Verticale]]) e non è derivabile in senso proprio.

## Livello teorico

### Esercizio 11
Per ciascuna delle seguenti funzioni dire se il teorema si può applicare nel punto indicato per calcolare la derivata dell'inversa.
1. $f(x)=x^3-3x$ in $x_0=0$, su $\mathbb{R}$.
2. $f(x)=x^3-3x$ in $x_0=2$, ristretta a $(1,+\infty)$.
3. $f(x)=|x|$ in $x_0=1$.

> [!success]- Soluzione
> 1. No: $f$ non è invertibile su $\mathbb{R}$ ($f(0)=f(\sqrt3)=f(-\sqrt3)=0$), e inoltre $f'(0)=-3\ne0$ non basta senza l'invertibilità: bisogna restringere $f$ a un intervallo in cui sia iniettiva, per esempio $(-1,1)$ (dove $f'(x)=3x^2-3<0$). Con questa restrizione $g'(0)=\dfrac1{f'(0)}=-\dfrac13$.
> 2. Sì: su $(1,+\infty)$ si ha $f'(x)=3(x^2-1)>0$, quindi $f$ è strettamente crescente e invertibile; $f'(2)=9\ne0$. Dato $y_0=f(2)=2$, si ha $g'(2)=\dfrac19$.
> 3. Il teorema si può applicare a una restrizione: $|x|$ non è invertibile su $\mathbb{R}$, ma su $(0,+\infty)$ è $f(x)=x$, con $g(y)=y$ e $g'(1)=1=\dfrac1{f'(1)}$.

## Note collegate
- [[134_Teorema_della_Derivata_della_Funzione_Inversa]]
- [[135_Derivate_di_arctan_log_arcsin]]
- [[128_Derivate_delle_Funzioni_Elementari]]
- [[132_Regola_della_Catena]]
- [[125_Derivata_Infinita_e_Tangente_Verticale]]
- [[00_MOC_Analisi_1]]

#AM1/derivate/funzione-inversa
