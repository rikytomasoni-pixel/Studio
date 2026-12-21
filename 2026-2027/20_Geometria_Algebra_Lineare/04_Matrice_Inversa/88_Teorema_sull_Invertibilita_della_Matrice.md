---
tags: [GAL, matrice-inversa, teorema, invertibilita, determinante, rango, dimostrazione, lezione-10]
data: 2026-10-14
lezione: 10
fonte: "GAL_2026-2027_-_20261014_-_LEZIONE_10.pdf (slide 93-95)"
---

# Teorema sull'invertibilità della matrice

**Teorema 10.3** · teoria d'esame GAL

> [!abstract] Teorema 10.3 (Teorema sull'invertibilità della matrice)
> Per una matrice $A\in M_{\mathbb{K}}(n,n)$ le seguenti affermazioni sono **equivalenti**:
> - (I) $A$ invertibile
> - (II) $r(A)=n$
> - (III) $\det(A)\neq0$

## Dimostrazione
Dimostrare l'equivalenza di (I), (II), (III) equivale a dimostrare **3 implicazioni** in ciclo: $\mathrm{I}\Rightarrow\mathrm{III}$, $\ \mathrm{III}\Rightarrow\mathrm{II}$, $\ \mathrm{II}\Rightarrow\mathrm{I}$.

### [I ⇒ III]
**HP:** $A$ invertibile. **TH:** $\det(A)\neq0$.

$A$ invertibile significa che esiste $A^{-1}$ tale che $AA^{-1}=A^{-1}A=\mathrm{Id}_n$. Applico il [[74_Teorema_di_Binet]]:
$$A^{-1}A=\mathrm{Id}_n\ \Rightarrow\ \det(A^{-1}A)=\det(\mathrm{Id}_n)\ \Rightarrow\ \det(A^{-1})\det(A)=1$$
$\Rightarrow\det(A^{-1})$ è l'elemento inverso di $\det(A)$ in $\mathbb{K}$ $\Rightarrow\det(A)$ è un elemento invertibile in un campo $\Rightarrow\det(A)\neq0$. $\blacksquare$

### [III ⇒ II]
**HP:** $\det(A)\neq0$. **TH:** $r(A)=n$.

Proprietà/definizioni già discusse:
- $r(A)=r(U)=\#\text{pivot di }U$ (con $U$ matrice a scala ottenuta da $A$ con il MEG: [[73_MEG_e_Rango]]);
- $\det(A)\neq0\iff\det(U)\neq0$ ([[74_Teorema_di_Binet]]).

Devo dimostrare che $\det(U)\neq0\Rightarrow r(U)=n$ (più facile perché $U$ è a scala).

$U$ a scala $\Rightarrow$ $U$ triangolare superiore $\Rightarrow\det(U)=u_{11}u_{22}\cdots u_{nn}$ ([[66_Matrici_Triangolari]]).
$$\det(U)\neq0\Rightarrow u_{11}u_{22}\cdots u_{nn}\neq0\Rightarrow u_{ii}\neq0\ \ \forall i$$
Gli elementi $u_{ii}$ sono tutti **pivot** della matrice ([[69_Pivot_e_Matrice_a_Scala]]), quindi $r(U)=n\Rightarrow r(A)=n$. $\blacksquare$

### [II ⇒ I]
**HP:** $r(A)=n$. **TH:** $A$ invertibile.

Per invertire $A$ a destra devo risolvere $n$ sistemi lineari
$$A\underline{x}=\begin{bmatrix}1\\0\\ \vdots\\0\end{bmatrix},\quad A\underline{x}=\begin{bmatrix}0\\1\\ \vdots\\0\end{bmatrix},\ \dots,\ A\underline{x}=\begin{bmatrix}0\\ \vdots\\0\\1\end{bmatrix}$$
$r(A)=n$ è l'ipotesi chiave del [[86_Teorema_di_Cramer]]. Per il teorema sono sicuro di poter risolvere ogni sistema con $A$ come matrice dei coefficienti. In particolare posso risolvere gli $n$ sistemi che mi interessano (e la soluzione è unica).

Chiamo $B$ la matrice che inverte $A$ a destra, cioè $AB=\mathrm{Id}_n$. Devo giustificare che $B$ funziona anche a sinistra. Per Binet:
$$\det(AB)=\det(A)\det(B)=\det(\mathrm{Id}_n)=1\ \Rightarrow\ \det(B)\neq0\ \overset{\mathrm{III}\Rightarrow\mathrm{II}}{\Longrightarrow}\ r(B)=n$$
Calcolo l'inverso destro di $B$: per il teorema di Cramer ci riesco. Chiamo $C$ il suo inverso destro, cioè $BC=\mathrm{Id}_n$.
$$\begin{cases}AB=\mathrm{Id}_n\\BC=\mathrm{Id}_n\end{cases}\Rightarrow\ B\text{ ha sia l'inverso destro }(C)\text{ che l'inverso sinistro }(A)\Rightarrow A=C$$
(vedi [[61_Unicita_e_Bilateralita_dell_Inversa]]). Dunque
$$\begin{cases}AB=\mathrm{Id}_n\\BA=\mathrm{Id}_n\end{cases}\Rightarrow B=A^{-1}\qquad\blacksquare$$

> [!note] Osservazione (non presente negli appunti): risposta alla domanda aperta di [[87_Ricerca_della_Matrice_Inversa]]
> Il determinante non è comparso per caso nell'inversione $2\times2$: $\det(A)\neq0$ è equivalente all'invertibilità.

> [!note] Osservazione (non presente negli appunti): $\det(A)\neq0$ e invertibilità destra/sinistra
> - Il determinante è definito **solo per matrici quadrate**: l'equivalenza (I)$\iff$(III) vale per $A\in M_{\mathbb{K}}(n,n)$. Per $A\in M_{\mathbb{K}}(m,n)$ con $m\neq n$ non ha senso $\det(A)$ e l'invertibilità si legge dal rango ([[60_Matrice_Invertibile]]):
>   $$A\ \text{invertibile a destra}\iff r(A)=m,\qquad A\ \text{invertibile a sinistra}\iff r(A)=n$$
> - Nel caso quadrato $m=n$ le due condizioni sono la stessa condizione $r(A)=n$: per questo la (II) è il "ponte" del teorema e, per quadrate, invertibile a destra $\iff$ a sinistra $\iff$ invertibile $\iff r(A)=n\iff\det(A)\neq0$.
> - Nella dimostrazione [II $\Rightarrow$ I] il rango massimo dà **subito** l'inverso destro (Cramer: $n$ sistemi risolubili); il passaggio con Binet serve a dimostrare che $B$ funziona anche a sinistra, cosa che per matrici non quadrate è **falsa** (non esiste proprio un inverso sinistro quando $m<n$).
> - $\det(A)=0$ $\iff$ $r(A)<n$ $\iff$ $A$ non è invertibile né a destra né a sinistra.

## Note collegate
- [[181_Autovettori_come_Soluzioni_Non_Nulle_del_Sistema_Omogeneo_A_meno_lambda_Id]]
- [[141_Composizione_e_Inversione_di_Applicazioni_Lineari]] (matrice inversa e funzione inversa, L17)
- [[87_Ricerca_della_Matrice_Inversa]]
- [[86_Teorema_di_Cramer]]
- [[74_Teorema_di_Binet]]
- [[72_Esistenza_della_Matrice_Inversa]]
- [[116_Strategia_Determinante_per_Sistemi_con_Parametro]] — uso pratico *(osservazione mia)*
- [[60_Matrice_Invertibile]]
- [[63_Rango_di_una_Matrice]]
- [[65_Determinante_Sviluppo_di_Laplace]]
- Lezione: [[00_MOC_GAL#Lezione 10 · 14-10-2026|Lezione 10]] · [[00_MOC_GAL]]

#GAL/matrice-inversa/teorema-invertibilita
