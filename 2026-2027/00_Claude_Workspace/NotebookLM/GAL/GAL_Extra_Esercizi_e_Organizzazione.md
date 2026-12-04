# GAL - Esercizi svolti (5.4) e organizzazione del corso

Esercizi e osservazioni redatti da Claude (non dagli appunti) e informazioni sull'organizzazione del corso.

**Contenuto di questo file:**
- Organizzazione del corso
- Esercizio 5.4: sistemi con parametro
- Esercizio 5.4 (i): determinante sempre nullo
- Esercizio 5.4 (ii): Cramer e caso singolare
- Esercizio 5.4 (iii): quattro equazioni in tre incognite
- Strategia: determinante per sistemi quadrati con parametro

---

## Organizzazione del corso

_data: 2026-09-16 · fonte: GAL_2026-2027_-_20260916_-_LEZIONE_0.pdf (slide 2-5) · tag: GAL, organizzazione, esame, lezione-0_

> **Osservazione**
> Contenuti organizzativi (slide 2-5): nessun contenuto matematico. Il voto con pesi 70% / 30% ritorna come esempio in Prodotto cartesiano e in Matrici come rappresentazione di funzioni.

### Team di istruttori
- Paolo Lella — paolo.lella@polimi.it — teoria / organizzazione
- Luca Mauri — luca.mauri@polimi.it — esercizi

### Orario delle lezioni
- Mercoledì (teoria) — aula T.2.3 — 15:15 - 17:15 (inizio 15:30)
- Giovedì (teoria) — aula T.1.1 — 8:15 - 10:15 (inizio 8:30)
- Venerdì (esercizi) — aula T.2.3 — 15:15 - 18:15

### Informazioni del corso
Pagina WeBeep del corso: https://webeep.polimi.it/course/view.php?id=22687

### Materiali a disposizione (WeBeep)
- Note PDF (teoria / esercizi)
- Esercizi di autovalutazione / consolidamento
- Registrazioni video (teoria / esercizi)

### Libri (consigliati)
- Dulio, Pecco: *Algebra lineare e geometria analitica* (volumi 1 e 2)
- Mauri, Schlesinger: *Esercizi di algebra lineare e geometria*

### Esame
**Esercizi**
- 10 quesiti a risposta chiusa
- 2 esercizi a risposta aperta
- Voto: max 32

**Teoria**
- Quesiti vari di carattere teorico (definizioni, teoremi, ...)
- Voto: max 32

> **Def. Voto finale**
> Voto finale $= [\,70\%\ \text{esercizi},\ 30\%\ \text{teoria}\,]$

### Prova in itinere
- Data: 30 ottobre 2026
- 5 quesiti, 1 esercizio (no teoria)
- **Obiettivo:** valutazione formativa (non esonera i contenuti della prima parte del corso)
- **Effetto:** la valutazione può avere unicamente un effetto premiale sul voto dell'esame finale (valido per il primo appello invernale a cui si partecipa)

> **Def. Voto della parte di esercizi con prova in itinere**
> $V$ = voto prova in itinere; $W$ = voto esercizi esame completo.
> - Se $W \geq V$, il voto per la parte di esercizi è $W$.
> - Se $W < V$, il voto per la parte di esercizi è $\frac{1}{3}V + \frac{2}{3}W$.

> **Esempio**
> 1. Prova in itinere 23, esercizi gennaio 27 $\Rightarrow$ 27.
> 2. Prova in itinere 23, esercizi febbraio 21 (a gennaio non ho partecipato) $\Rightarrow \frac{1}{3}\,23 + \frac{2}{3}\,21 = 21.67$.

---

## Esercizio 5.4: sistemi con parametro

_data: 2026-10-27 · fonte: Esercizio 5.4 (testo fornito in chat); svolgimento redatto da Claude, non presente negli appunti · tag: GAL, sistemi-lineari, esercizio, parametri, rouche-capelli_

> **Testo (Esercizio 5.4)**
> Determina per quali valori del parametro $a\in\mathbb{R}$ i seguenti sistemi hanno *almeno* una soluzione.
>
> **(i)** $\begin{cases}y+az=1\\ ax-y=a-1\\ x+y+(1+a)z=1\end{cases}$
>
> **(ii)** $\begin{cases}(a+5)x+y=1\\ 2x+2ay+az=a^2\\ -x+2y+z=a\end{cases}$
>
> **(iii)** $\begin{cases}x_1+x_2+ax_3=1\\ x_1+x_2+a^3x_3=3\\ 2x_1+x_2+2x_3=0\\ x_1+x_2+x_3=0\end{cases}$

> **Osservazione (non presente negli appunti)**
> Lo svolgimento di tutte le note di questo esercizio è mio: gli appunti non contengono questo esercizio. Metodo: Teorema di Rouché-Capelli (almeno una soluzione $\iff r(A)=r(A|\underline{b})$) e, per i sistemi quadrati, Strategia: determinante per sistemi quadrati con parametro.

### Risultati

| Sistema | Valori di $a$ con almeno una soluzione | Soluzioni | Nota |
|---|---|---|---|
| (i) | $a=0$ | $\infty^1$ | Esercizio 5.4 (i): determinante sempre nullo |
| (ii) | $\forall a\in\mathbb{R}$ | unica se $a\neq-2$, $\infty^1$ se $a=-2$ | Esercizio 5.4 (ii): Cramer e caso singolare |
| (iii) | $a=-2$ | unica: $\left(\tfrac13,0,-\tfrac13\right)$ | Esercizio 5.4 (iii): quattro equazioni in tre incognite |

---

## Esercizio 5.4 (i): determinante sempre nullo

_data: 2026-10-27 · fonte: Esercizio 5.4 (i); svolgimento redatto da Claude, non presente negli appunti · tag: GAL, sistemi-lineari, esercizio, parametri, rouche-capelli, determinante_

> **Sistema**
> $$\begin{cases}y+az=1\\ ax-y=a-1\\ x+y+(1+a)z=1\end{cases}\qquad A=\begin{pmatrix}0&1&a\\ a&-1&0\\ 1&1&1+a\end{pmatrix}$$

### 1. Determinante
Sviluppo lungo la prima riga (Determinante: sviluppo di Laplace):
$$\det A=-1\cdot\big(a(1+a)\big)+a\cdot\big(a+1\big)=0\qquad\forall a$$
Per Teorema sull'invertibilità della matrice $r(A)<3$ sempre: non c'è mai soluzione unica. Se esistono soluzioni sono infinite, e bisogna controllare la compatibilità.

### 2. Dipendenza tra le righe
Cerco $\lambda_1R_1+\lambda_2R_2+\lambda_3R_3=\underline{0}$, colonna per colonna:
- colonna $x$: $a\lambda_2+\lambda_3=0\Rightarrow\lambda_3=-a\lambda_2$
- colonna $y$: $\lambda_1-\lambda_2+\lambda_3=0\Rightarrow\lambda_1=(1+a)\lambda_2$
- colonna $z$: $a\lambda_1+(1+a)\lambda_3=0$, verificata.

Con $\lambda_2=1$:
$$(1+a)R_1+R_2-aR_3=\underline{0}$$
Lo spazio delle relazioni ha dimensione 1, quindi $r(A)=2$ per ogni $a$ (anche per $a=0$, dove $R_1\parallel R_2$ ma $R_3$ è indipendente).

### 3. Compatibilità
Per Teorema di Rouché-Capelli serve $r(A|\underline{b})=2$: la stessa combinazione deve annullare i termini noti:
$$(1+a)\cdot1+1\cdot(a-1)-a\cdot1=a\overset{!}{=}0\ \Rightarrow\ a=0.$$

### 4. Verifica
- $a=0$: $y=1$, $-y=-1$, $x+y+z=1$ $\Rightarrow$ $y=1$, $x+z=0$: soluzioni $(x,y,z)=(-t,1,t)$, $\infty^1$ (parametri liberi $=3-2=1$).
- $a=1$: $x=y$, $z=1-y$, la terza equazione dà $2=1$: assurdo.

> **Risultato**
> Il sistema ha soluzioni $\iff a=0$.

---

## Esercizio 5.4 (ii): Cramer e caso singolare

_data: 2026-10-27 · fonte: Esercizio 5.4 (ii); svolgimento redatto da Claude, non presente negli appunti · tag: GAL, sistemi-lineari, esercizio, parametri, cramer, determinante_

> **Sistema**
> $$\begin{cases}(a+5)x+y=1\\ 2x+2ay+az=a^2\\ -x+2y+z=a\end{cases}\qquad A=\begin{pmatrix}a+5&1&0\\ 2&2a&a\\ -1&2&1\end{pmatrix}$$

### 1. Determinante
Sviluppo lungo la prima riga:
$$\det A=(a+5)(2a-2a)-1\cdot(2+a)=-(a+2)$$

### 2. Caso $a\neq-2$
$\det A\neq0\Rightarrow r(A)=3$ (Teorema sull'invertibilità della matrice) $\Rightarrow$ per il Teorema di Cramer esiste **un'unica** soluzione per ogni termine noto.

### 3. Caso $a=-2$
$$\begin{cases}3x+y=1\\ 2x-4y-2z=4\\ -x+2y+z=-2\end{cases}$$
La seconda equazione è $-2$ volte la terza: $-2(-x+2y+z)=2x-4y-2z$ e $-2\cdot(-2)=4$. I termini noti sono coerenti, quindi l'equazione è ridondante. Restano $3x+y=1$ e $-x+2y+z=-2$ (indipendenti): $r(A)=r(A|\underline{b})=2$, con $3-2=1$ parametro libero (Teorema di Rouché-Capelli): $\infty^1$ soluzioni.

> **Risultato**
> Soluzioni per **ogni** $a\in\mathbb{R}$: unica se $a\neq-2$, $\infty^1$ se $a=-2$.

> **Osservazione (non presente negli appunti)**
> $\det A=0$ non implica sistema impossibile: se la riga dipendente ha anche il termine noto coerente, il sistema resta compatibile.

---

## Esercizio 5.4 (iii): quattro equazioni in tre incognite

_data: 2026-10-27 · fonte: Esercizio 5.4 (iii); svolgimento redatto da Claude, non presente negli appunti · tag: GAL, sistemi-lineari, esercizio, parametri, eliminazione_

> **Sistema**
> $$\begin{cases}x_1+x_2+ax_3=1\\ x_1+x_2+a^3x_3=3\\ 2x_1+x_2+2x_3=0\\ x_1+x_2+x_3=0\end{cases}$$

La matrice dei coefficienti è $4\times3$: non è quadrata, quindi non ha senso il determinante. Si procede per eliminazione, usando l'equazione 4 (senza parametro) come riferimento.

### 1. Sottraggo l'equazione 4 dalle altre
- eq.1 $-$ eq.4: $(a-1)x_3=1$
- eq.2 $-$ eq.4: $(a^3-1)x_3=3$
- eq.3 $-$ eq.4: $x_1+x_3=0\Rightarrow x_1=-x_3$

Dall'equazione 4: $x_2=-x_1-x_3=0$.

### 2. Discussione
- $a=1$: la prima diventa $0=1$, **nessuna soluzione**.
- $a\neq1$: $x_3=\dfrac{1}{a-1}$. Dalla seconda, con $a^3-1=(a-1)(a^2+a+1)$:
$$a^2+a+1=3\Rightarrow a^2+a-2=0\Rightarrow(a+2)(a-1)=0$$
$a=1$ è già escluso, resta $a=-2$.

### 3. Verifica con $a=-2$
$x_3=-\tfrac13$, $x_1=\tfrac13$, $x_2=0$:
- eq.1: $\tfrac13+\tfrac23=1$ ✓
- eq.2: $\tfrac13+\tfrac83=3$ ✓
- eq.3: $\tfrac23-\tfrac23=0$ ✓
- eq.4: $\tfrac13-\tfrac13=0$ ✓

> **Risultato**
> Soluzioni $\iff a=-2$, e in tal caso la soluzione è **unica**: $(x_1,x_2,x_3)=\left(\tfrac13,\,0,\,-\tfrac13\right)$ ($r(A)=3$, nessun parametro libero: Teorema di Rouché-Capelli).

---

## Strategia: determinante per sistemi quadrati con parametro

_data: 2026-10-27 · fonte: Osservazione redatta da Claude, non presente negli appunti (collega le note 86 e 88) · tag: GAL, sistemi-lineari, determinante, parametri, cramer, strategia_

> **Osservazione (non presente negli appunti)**
> Negli appunti il Teorema di Cramer è formulato col **rango** ($r(A)=n$), e il Teorema sull'invertibilità della matrice dice $r(A)=n\iff\det(A)\neq0$. Dalla loro combinazione ricavo una strategia, che **non è scritta** negli appunti come regola a sé.

### Catena di implicazioni
$$\det(A)\neq0\ \overset{88}{\Longrightarrow}\ r(A)=n\ \overset{86}{\Longrightarrow}\ \text{soluzione esiste ed è unica }\forall\underline{b}$$

### Procedura per $A\underline{x}=\underline{b}$ con $A$ quadrata $n\times n$ dipendente da un parametro
1. Calcolo $\det(A)$ in funzione del parametro.
2. Per i valori con $\det(A)\neq0$: soluzione unica, nulla da fare.
3. Per ciascun valore con $\det(A)=0$ sostituisco e studio il sistema a parte con Teorema di Rouché-Capelli (confronto $r(A)$ e $r(A|\underline{b})$, ad es. col MEG: MEG e rango).

### Cautele
- $\det(A)=0$ **non** significa sistema impossibile: può essere impossibile (Esercizio 5.4 (i): determinante sempre nullo, $a\neq0$) o indeterminato (Esercizio 5.4 (ii): Cramer e caso singolare, $a=-2$).
- Se la matrice non è quadrata (Esercizio 5.4 (iii): quattro equazioni in tre incognite) il determinante non si applica: si usa l'eliminazione o il confronto dei ranghi.
- La formula esplicita $x_i=\det(A_i)/\det(A)$ **non** compare negli appunti.

---
