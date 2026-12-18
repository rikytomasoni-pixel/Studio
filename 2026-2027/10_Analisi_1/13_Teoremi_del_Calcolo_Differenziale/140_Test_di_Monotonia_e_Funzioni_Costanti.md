---
tags:
  - AM1
  - derivate
  - monotonia
  - funzioni-costanti
  - teorema
  - dimostrazione
data: 2026-11-13
lezione: 18
fonte: "AM1 L18 26-27.pdf (pag. 16, 20-22); dimostrazione del test di monotonia: AM1 L19 26-27.pdf (pag. 5-8)"
---

# Test di monotonia e funzioni costanti

Per dimostrare questi due teoremi (**D23**) servono i teoremi di [[141_Teorema_di_Rolle|Rolle]] e di [[142_Teorema_di_Lagrange|Lagrange]]. Entrambi dicono che il segno (o l'annullarsi) della derivata su un intervallo determina il comportamento di $f$: prima il caso $f'=0$ (funzioni costanti), poi $f'\ge0$, $f'>0$ (monotonia).

## Caratterizzazione delle funzioni costanti su un intervallo

> [!abstract] Teorema (caratterizzazione delle funzioni costanti su un intervallo)
> Sia $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo. Allora $f$ è costante in $I$ se e solo se $f$ è derivabile in $I$ con $f'(x)=0$ per ogni $x\in I$.

### Dimostrazione della caratterizzazione delle funzioni costanti

($\Rightarrow$) Se $f$ è costante in $I$, $f(x)=\lambda$ per ogni $x\in I$, con $\lambda\in\mathbb{R}$ fissato. Segue che
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h=\lim_{h\to0}\frac{\lambda-\lambda}h=\lim_{h\to0}\frac0h=0$$
cioè $f$ è derivabile in $I$ e $f'(x)=0$ per ogni $x\in I$.

($\Leftarrow$) Vogliamo mostrare che $f$ è costante in $I$, cioè che per ogni $x_1,x_2\in I$ vale $f(x_1)=f(x_2)$. Siano $x_1,x_2\in I$ con $x_1<x_2$. Allora $f:[x_1,x_2]\to\mathbb{R}$ è derivabile e quindi anche continua in $[x_1,x_2]\subseteq I$. Per il [[142_Teorema_di_Lagrange|teorema di Lagrange]] esiste $c\in(x_1,x_2)\subseteq I$ tale che
$$f(x_2)-f(x_1)=f'(c)(x_2-x_1)$$
Poiché $f'(x)=0$ per ogni $x\in I$, avremo $f'(c)=0$ e
$$f(x_2)-f(x_1)=f'(c)(x_2-x_1)=0\ \Rightarrow\ f(x_2)=f(x_1)\ \Rightarrow\ f\text{ è costante}\qquad\square$$

### Osservazione: l'ipotesi "intervallo" è necessaria
Se $f:\mathcal{D}(f)\subseteq\mathbb{R}\to\mathbb{R}$ e $\mathcal{D}(f)$ **non** è un intervallo, può accadere che $f'(x)=0$ per ogni $x\in\mathcal{D}(f)$ ma che $f$ non sia costante in $\mathcal{D}(f)$.

**Esempio.**
$$f(x)=\begin{cases}1&\text{se }x>0\\-1&\text{se }x<0\end{cases}\qquad f:\underbrace{(-\infty,0)\cup(0,\infty)}_{\mathcal{D}(f)}\to\mathbb{R}$$
$f'(x)=0$ per ogni $x\in\mathcal{D}(f)$, $\mathcal{D}(f)$ non è un intervallo e $f$ non è costante.

## Test di monotonia

> [!abstract] Teorema (test di monotonia)
> Sia $f:(a,b)\to\mathbb{R}$ derivabile in $(a,b)$. Allora
> 1. $f$ crescente in $(a,b)$ $\iff f'(x)\ge0\ \ \forall x\in(a,b)$
> 2. $f$ decrescente in $(a,b)$ $\iff f'(x)\le0\ \ \forall x\in(a,b)$
> 3. se $f'(x)>0\ \ \forall x\in(a,b)\ \Rightarrow\ f$ strettamente crescente in $(a,b)$
> 4. se $f'(x)<0\ \ \forall x\in(a,b)\ \Rightarrow\ f$ strettamente decrescente in $(a,b)$

La dimostrazione è stata data a L19: [[#Dimostrazione|Dimostrazione del test di monotonia]]; controesempi e osservazioni in [[145_Test_di_Monotonia_Controesempi_e_Osservazioni]].

> [!note] Osservazione (non presente negli appunti)
> Le implicazioni 3 e 4 non si invertono: $f(x)=x^3$ è strettamente crescente in $\mathbb{R}$ ma $f'(0)=0$ (vedi [[138_Punti_Stazionari_e_Punti_Critici]]).

## Dimostrazione

*Fonte: AM1 L19 26-27.pdf (pag. 5-8).*

Dimostrazione del teorema (test di monotonia) (**D23**, insieme alla [[#Dimostrazione della caratterizzazione delle funzioni costanti|caratterizzazione delle funzioni costanti]]).

> [!info] Solo il caso crescente
> Per semplicità si considerano solo i casi in cui $f$ è crescente (se $f$ è decrescente la dimostrazione è analoga).

### Passo 1: $f$ crescente e derivabile $\Rightarrow f'(x)\ge0$

Sia $f:(a,b)\to\mathbb{R}$ derivabile e crescente in $(a,b)$. Vogliamo mostrare che $f'(x)\ge0$ per ogni $x\in(a,b)$ (sarà conseguenza del [[101_Teorema_di_Permanenza_del_Segno_per_Funzioni|teorema di permanenza del segno]]).

Sia $x\in(a,b)$ e sia $h\in\mathbb{R}$ con $|h|\ne0$ abbastanza piccolo in modo che $x+h\in(a,b)$.
- $h>0\ \Rightarrow\ x+h>x\ \Rightarrow\ f(x+h)\ge f(x)$
- $h<0\ \Rightarrow\ x+h<x\ \Rightarrow\ f(x+h)\le f(x)$

Allora, per ogni $h\ne0$,
$$\frac{f(x+h)-f(x)}{h}\ge0\tag{$*$}$$
Poiché $f$ è derivabile esiste finito
$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}$$
e per permanenza del segno da $(*)$ segue che $f'(x)\ge0$ per ogni $x\in(a,b)$.

### Passo 2: $f'(x)\ge0$ in $(a,b)\Rightarrow f$ crescente

Se $f:(a,b)\to\mathbb{R}$ è derivabile in $(a,b)$ con $f'(x)\ge0$ per ogni $x\in(a,b)$, allora $f$ è crescente in $(a,b)$ (segue dal [[142_Teorema_di_Lagrange|teorema di Lagrange]]).

Siano $x_1,x_2\in(a,b)$ con $x_1<x_2$. Vogliamo mostrare che $f(x_1)\le f(x_2)$. Poiché $[x_1,x_2]\subset(a,b)$ ed essendo $f$ derivabile (e quindi continua, [[129_Derivabilita_e_Continuita]]) in $(a,b)$, avremo che $f$ è continua e derivabile in $[x_1,x_2]$.

Per il teorema del valor medio di Lagrange applicato a $f:[x_1,x_2]\to\mathbb{R}$ esiste $c\in(x_1,x_2)$ tale che
$$\frac{f(x_2)-f(x_1)}{x_2-x_1}=f'(c)\ge0$$
perché $f'(x)\ge0$ per ogni $x\in(a,b)$ per ipotesi. Quindi, poiché $x_2>x_1$,
$$f(x_2)-f(x_1)=\underbrace{f'(c)}_{\ge0}\underbrace{(x_2-x_1)}_{\ge0}\ge0\ \Rightarrow\ f(x_2)\ge f(x_1)$$
Poiché ciò è vero per ogni $x_1,x_2\in(a,b)$ con $x_1<x_2$, per definizione $f$ è crescente in $(a,b)$.

### Passo 3: $f'(x)>0$ in $(a,b)\Rightarrow f$ strettamente crescente

Se $f:(a,b)\to\mathbb{R}$ è derivabile e $f'(x)>0$ per ogni $x\in(a,b)$, vogliamo mostrare che $f$ è strettamente crescente in $(a,b)$.

Come prima, se $x_1,x_2\in(a,b)$ con $x_1<x_2$, per il teorema del valor medio di Lagrange esiste $c\in(x_1,x_2)\subset(a,b)$ tale che
$$\frac{f(x_2)-f(x_1)}{x_2-x_1}=f'(c)>0\ \Rightarrow\ f(x_2)-f(x_1)=\underbrace{f'(c)}_{>0}\underbrace{(x_2-x_1)}_{>0}>0\ \Rightarrow\ f(x_2)>f(x_1)$$
Poiché ciò è vero per ogni $x_1,x_2\in(a,b)$ con $x_1<x_2$, per definizione $f$ è strettamente crescente in $(a,b)$. $\square$

### Conseguenza: invertibilità

> [!note] Osservazione
> Se $f:(a,b)\to\mathbb{R}$ è derivabile in $(a,b)$ allora
> $$\begin{aligned}f'(x)>0\ \text{in }(a,b)\ \ \big(f'(x)<0\ \text{in }(a,b)\big)\ &\Rightarrow\ f\text{ è strettamente crescente (decrescente) in }(a,b)\\&\Rightarrow\ f\text{ è invertibile in }(a,b)\end{aligned}$$
> L'ultima implicazione è il teorema sulle [[27_Teorema_Monotone_Invertibili|funzioni strettamente monotone]].

## Note collegate
- [[141_Teorema_di_Rolle]]
- [[142_Teorema_di_Lagrange]]
- [[23_Monotonia]]
- [[138_Punti_Stazionari_e_Punti_Critici]]
- [[162_Test_di_Convessita]]
- [[00_MOC_Analisi_1]]
- [[146_Test_di_Monotonia_e_Estremi_Locali]]
- [[147_Monotonia_di_Successioni_tramite_Funzioni_Derivabili]]
- [[157_Studio_del_Grafico_di_una_Funzione]]
- [[145_Test_di_Monotonia_Controesempi_e_Osservazioni]]
- [[101_Teorema_di_Permanenza_del_Segno_per_Funzioni]]
- [[129_Derivabilita_e_Continuita]]
- [[27_Teorema_Monotone_Invertibili]]

#AM1/derivate/monotonia #AM1/derivate/test-monotonia-dimostrazione #AM1/derivate/funzioni-costanti
