// Teoremi GAL — contenuti ricavati dalle note del vault
window.TEOREMI = (window.TEOREMI || []).concat([
{
 id:"gal-rc", mat:"GAL", code:"Teo 9.1", titolo:"Teorema di Rouché-Capelli", nota:"82_Teorema_di_Rouche_Capelli", lez:"L9", data:"2026-10-12", ord:10,
 deps:[],
 enun:String.raw`Sia $A\underline{x}=\underline{b}$ con $A\in M_{\mathbb{K}}(m,n)$. (TH1) Il sistema è risolubile $\iff r(A)=r(A\mid\underline b)$. (TH2) Se $r=r(A)=r(A\mid\underline b)$, le soluzioni sono tutte e sole $\underline x=\underline v_0+t_1\underline v_1+\dots+t_{n-r}\underline v_{n-r}$, $t_i\in\mathbb{K}$.`,
 trap:String.raw`Il rango si calcola con la MEG sulla matrice completa: un pivot nell'ultima colonna significa sistema impossibile.`,
 passi:[
  {s:"MEG su [A|b] → [U|b′]: il rango è il numero di pivot",
   f:String.raw`$[A\mid\underline b]\xrightarrow{\text{MEG}}[U\mid\underline b']$ e $r=r(A)=r(U)=\#\text{pivot di }U$.`},
  {s:"Guardo l'ultima colonna: ci sono due casi",
   f:String.raw`O non ci sono pivot nell'ultima colonna (le righe dalla $r+1$ in poi sono nulle, anche nei termini noti) e $r(A)=r(A\mid\underline b)$; oppure c'è un pivot sulla riga $r+1$ con $b'_{r+1}\ne0$ e $r(A\mid\underline b)=r(A)+1$.`},
  {s:"Pivot nell'ultima colonna ⇒ 0=b′≠0 ⇒ impossibile (TH1, ⇒)",
   f:String.raw`Nel secondo caso l'equazione sulla riga $r+1$ è $0=b'_{r+1}\neq0$: il sistema non è risolubile. Questo prova che risolubile $\Rightarrow r(A)=r(A\mid\underline b)$.`},
  {s:"Nessun pivot: variabili dipendenti (r) e indipendenti (n−r)",
   f:String.raw`Nel primo caso le variabili dipendenti corrispondono alle colonne con i pivot ($r$ variabili), le indipendenti a quelle senza pivot ($n-r$ variabili).`},
  {s:"Fisso le indipendenti come parametri t₁,…,t_{n−r}",
   f:String.raw`Pongo $x_{r+1}=t_1,\dots,x_n=t_{n-r}$ con $t_i\in\mathbb{K}$: ottengo un sistema $n\times n$.`},
  {s:"Sostituzione all'indietro ⇒ x=v₀+t₁v₁+…+t_{n−r}v_{n−r}",
   f:String.raw`Risolvo per sostituzione all'indietro (MEG fino a pivot $1$ e zeri sopra): ogni variabile dipendente è una costante più una combinazione lineare delle $t_j$. Raccogliendo rispetto ai parametri $\underline x=\underline v_0+t_1\underline v_1+\dots+t_{n-r}\underline v_{n-r}$ e il sistema è risolubile. $\blacksquare$`}
 ]
},
{
 id:"gal-lemma", mat:"GAL", code:"Teo 15.1", titolo:"Lemma fondamentale", nota:"117_Lemma_Fondamentale_Teorema_15_1", lez:"L15", data:"2026-10-28", ord:20,
 deps:["gal-rc"],
 enun:String.raw`Sia $T=\{\underline v_1,\dots,\underline v_m\}$ un insieme di generatori di $V$ e $S=\{\underline w_1,\dots,\underline w_n\}\subseteq V$ con $n>m$. Allora $S$ è linearmente dipendente.`,
 trap:String.raw`In parole: se $V$ è generato da $m$ vettori, ogni insieme con più di $m$ vettori è dipendente.`,
 passi:[
  {s:"Studio λ₁w₁+…+λₙwₙ=0: devo mostrare che la soluzione non è unica",
   f:String.raw`Considero $\lambda_1\underline w_1+\dots+\lambda_n\underline w_n=\underline 0\ (\bigstar)$. Per la dipendenza basta far vedere che $(\bigstar)$ ha soluzioni diverse da quella nulla.`},
  {s:"Ogni wⱼ è combinazione dei generatori vᵢ",
   f:String.raw`Poiché $T$ genera $V$, $\underline w_j=a_{1j}\underline v_1+\dots+a_{mj}\underline v_m$ per $j=1,\dots,n$.`},
  {s:"Sostituisco e raccolgo rispetto a v₁,…,v_m",
   f:String.raw`Sostituendo in $(\bigstar)$ e raccogliendo: $(a_{11}\lambda_1+\dots+a_{1n}\lambda_n)\underline v_1+\dots+(a_{m1}\lambda_1+\dots+a_{mn}\lambda_n)\underline v_m=\underline 0$.`},
  {s:"Se i coefficienti sono nulli ho una soluzione: sistema omogeneo (∗) m×n",
   f:String.raw`Se tutti i coefficienti tra parentesi sono nulli la combinazione è nulla. Considero il sistema omogeneo $(\ast)$ con $m$ equazioni e $n$ incognite $\lambda_j$: $\operatorname{Sol}(\ast)\subseteq\operatorname{Sol}(\bigstar)$.`},
  {s:"r(A)≤m<n ⇒ Rouché-Capelli: almeno n−m parametri liberi ⇒ dipendenti",
   f:String.raw`$r(A)\le\min(m,n)=m<n$, quindi per Rouché-Capelli ci sono almeno $n-m>0$ parametri liberi: $(\ast)$, e dunque $(\bigstar)$, ha soluzioni non nulle. I vettori di $S$ sono linearmente dipendenti. $\blacksquare$`}
 ]
},
{
 id:"gal-dim", mat:"GAL", code:"Teo 15.2", titolo:"Teorema della dimensione", nota:"118_Teorema_della_Dimensione_Teorema_15_2", lez:"L15", data:"2026-10-28", ord:21,
 deps:["gal-lemma"],
 enun:String.raw`Se $T=\{\underline v_1,\dots,\underline v_m\}$ e $S=\{\underline w_1,\dots,\underline w_n\}$ sono basi di $V$, allora $m=n$.`,
 trap:String.raw`È ciò che rende ben definita la dimensione di $V$ (numero di elementi di una base).`,
 passi:[
  {s:"m=n ⇔ n≤m e m≤n",
   f:String.raw`Basta provare le due disuguaglianze $n\le m$ e $m\le n$.`},
  {s:"Contronominale del lemma: S indipendente, T generatori ⇒ #S≤#T",
   f:String.raw`Il lemma dice: $T$ generatori e $\#S>\#T\Rightarrow S$ dipendente. Per contrapposizione, se $S$ è indipendente e $T$ genera, allora $\#S\le\#T$.`},
  {s:"Caso 1: T generatori, S indipendenti ⇒ n≤m",
   f:String.raw`$T$ è una base, quindi genera; $S$ è una base, quindi è indipendente: $n\le m$.`},
  {s:"Caso 2: ruoli scambiati ⇒ m≤n; quindi m=n",
   f:String.raw`$S$ genera e $T$ è indipendente: $m\le n$. Quindi $m=n$. $\blacksquare$`}
 ]
},
{
 id:"gal-grass", mat:"GAL", code:"Teo 16.3", titolo:"Formula di Grassmann", nota:"135_Formula_di_Grassmann_Teorema_16_3", lez:"L16", data:"2026-11-04", ord:24,
 deps:["gal-dim"],
 enun:String.raw`Siano $H_1,H_2$ sottospazi finitamente generati di $V$. Allora
$$\dim(H_1+H_2)=\dim H_1+\dim H_2-\dim(H_1\cap H_2).$$`,
 trap:String.raw`Se $H_1\cap H_2=\{\underline 0\}$ la somma è diretta e le dimensioni si sommano.`,
 passi:[
  {s:"Base di H₁∩H₂: v₁,…,vₙ",
   f:String.raw`Parto dal sottospazio più piccolo: sia $\{\underline v_1,\dots,\underline v_n\}$ una base di $H_1\cap H_2$, con $\dim(H_1\cap H_2)=n$.`},
  {s:"La completo a una base di H₁ (con w₁..w_p) e di H₂ (con u₁..u_q)",
   f:String.raw`Completando: $\mathcal B_1=\{\underline v_i\}\cup\{\underline w_1,\dots,\underline w_p\}$ base di $H_1$ ($\dim H_1=n+p$); $\mathcal B_2=\{\underline v_i\}\cup\{\underline u_1,\dots,\underline u_q\}$ base di $H_2$ ($\dim H_2=n+q$).`},
  {s:"Devo trovare una base di H₁+H₂ con n+p+q elementi",
   f:String.raw`La formula dà $(n+p)+(n+q)-n=n+p+q$: basta esibire una base di $H_1+H_2$ con $n+p+q$ elementi.`},
  {s:"I vettori v, w, u generano H₁+H₂",
   f:String.raw`$H_1+H_2=\operatorname{Span}(\mathcal B_1\cup\mathcal B_2)=\operatorname{Span}(\underline v_1..\underline v_n,\underline w_1..\underline w_p,\underline u_1..\underline u_q)$.`},
  {s:"Indipendenza: combinazione nulla; z=Σzⱼuⱼ sta in H₂ e in H₁",
   f:String.raw`Sia $\sum x_i\underline v_i+\sum y_j\underline w_j+\sum z_k\underline u_k=\underline 0\ (\bigstar)$ e $\underline z=\sum z_k\underline u_k$. Allora $\underline z\in H_2$ e, da $(\bigstar)$, $\underline z=-(\sum x_i\underline v_i+\sum y_j\underline w_j)\in H_1$: quindi $\underline z\in H_1\cap H_2$.`},
  {s:"z∈H₁∩H₂ ⇒ z=Σλᵢvᵢ ⇒ zₖ=0 (base B₂); poi xᵢ=yⱼ=0 (base B₁)",
   f:String.raw`Scrivo $\underline z=\sum\lambda_i\underline v_i$, quindi $\sum z_k\underline u_k-\sum\lambda_i\underline v_i=\underline 0$ e, essendo $\mathcal B_2$ una base, $z_k=0$. In $(\bigstar)$ resta $\sum x_i\underline v_i+\sum y_j\underline w_j=\underline 0$ e, essendo $\mathcal B_1$ una base, $x_i=y_j=0$. I $n+p+q$ vettori sono una base di $H_1+H_2$. $\blacksquare$`}
 ]
},
{
 id:"gal-inj", mat:"GAL", code:"Teo 20.1", titolo:"Criterio di iniettività", nota:"152_Teorema_20_1_Criterio_di_Iniettivita", lez:"L20", data:"2026-11-12", ord:28,
 deps:[],
 enun:String.raw`Data $L:V\to W$ lineare: $L$ è iniettiva $\iff\ker(L)=\{\underline 0_V\}$.`,
 trap:String.raw`Si usa la linearità: $L(\underline v_1)-L(\underline v_2)=L(\underline v_1-\underline v_2)$.`,
 passi:[
  {s:"(I⇒II) L iniettiva: 0 è nel nucleo",
   f:String.raw`Vale $\underline 0_V\in\ker(L)$ perché $L(\underline 0_V)=\underline 0_W$.`},
  {s:"(I⇒II) v≠0 ⇒ L(v)≠L(0)=0 ⇒ ker(L)={0}",
   f:String.raw`Per l'iniettività $\underline v\ne\underline 0_V\Rightarrow L(\underline v)\ne L(\underline 0_V)=\underline 0_W$, cioè $\underline v\notin\ker(L)$. Quindi $\ker(L)=\{\underline 0_V\}$.`},
  {s:"(II⇒I) L(v₁)=L(v₂) ⇔ L(v₁−v₂)=0",
   f:String.raw`Sia $\ker(L)=\{\underline 0_V\}$ e $L(\underline v_1)=L(\underline v_2)$. Per linearità $L(\underline v_1-\underline v_2)=\underline 0_W$.`},
  {s:"v₁−v₂∈ker(L)={0} ⇒ v₁=v₂",
   f:String.raw`Allora $\underline v_1-\underline v_2\in\ker(L)=\{\underline 0_V\}$, cioè $\underline v_1=\underline v_2$: $L$ è iniettiva. $\blacksquare$`}
 ]
},
{
 id:"gal-fibra", mat:"GAL", code:"Teo 20.3", titolo:"Teorema della fibra", nota:"155_Teorema_20_3_Teorema_della_Fibra", lez:"L20", data:"2026-11-12", ord:29,
 deps:["gal-inj"],
 enun:String.raw`Sia $L:V\to W$ lineare, $\underline w\in\operatorname{im}(L)$ e $\underline v_0$ con $L(\underline v_0)=\underline w$. Allora $L^{-1}(\underline w)=\underline v_0+\ker(L)=\{\underline v_0+\underline v_H\mid\underline v_H\in\ker(L)\}$.`,
 trap:String.raw`Con $L=L_A$ è il teorema di struttura delle soluzioni di $A\underline x=\underline b$: soluzione particolare + soluzioni dell'omogeneo.`,
 passi:[
  {s:"Devo provare due inclusioni",
   f:String.raw`Mostro $\{\underline v_0+\underline v_H\}\subseteq L^{-1}(\underline w)$ e $L^{-1}(\underline w)\subseteq\{\underline v_0+\underline v_H\}$.`},
  {s:"(⊇) L(v₀+v_H)=L(v₀)+L(v_H)=w+0=w",
   f:String.raw`Se $\underline v_H\in\ker(L)$: $L(\underline v_0+\underline v_H)=L(\underline v_0)+L(\underline v_H)=\underline w+\underline 0_W=\underline w$. Quindi $\underline v_0+\underline v_H\in L^{-1}(\underline w)$.`},
  {s:"(⊆) Prendo v₁ con L(v₁)=w: L(v₁−v₀)=w−w=0",
   f:String.raw`Sia $\underline v_1\in L^{-1}(\underline w)$. Allora $L(\underline v_1-\underline v_0)=L(\underline v_1)-L(\underline v_0)=\underline w-\underline w=\underline 0_W$.`},
  {s:"v_H:=v₁−v₀∈ker(L) ⇒ v₁=v₀+v_H",
   f:String.raw`Quindi $\underline v_H:=\underline v_1-\underline v_0\in\ker(L)$ e $\underline v_1=\underline v_0+\underline v_H$. $\blacksquare$`}
 ]
},
{
 id:"gal-nullrango", mat:"GAL", code:"Teo 22.2", titolo:"Teorema di nullità più rango", nota:"164_Teorema_22_2_Teorema_di_Nullita_piu_Rango", lez:"L22", data:"2026-11-18", ord:36,
 noProof:true, soloEnun:true,
 deps:["gal-rc","gal-fibra"],
 enun:String.raw`Sia $L:V\to W$ lineare con $V,W$ finitamente generati. Allora $\dim V=\dim\ker(L)+\dim\operatorname{im}(L)$.`,
 trap:String.raw`Si passa dalle coordinate: le mappe delle coordinate sono isomorfismi e conservano le dimensioni.`,
 passi:[]
},
{
 id:"gal-primo", mat:"GAL", code:"Teo 25.2", titolo:"Primo criterio di diagonalizzabilità", nota:"178_Teorema_25_2_Primo_Criterio_di_Diagonalizzabilita", lez:"L25", data:"2026-11-25", ord:38,
 noProof:true, soloEnun:true,
 deps:[],
 enun:String.raw`Sia $A\in M_{\mathbb{K}}(n,n)$. Sono equivalenti: (I) $A$ è diagonalizzabile su $\mathbb{K}$; (II) esiste una base di $\mathbb{K}^n$ formata da autovettori di $A$.`,
 trap:String.raw`Il campo conta: una matrice può essere diagonalizzabile su $\mathbb{C}$ e non su $\mathbb{R}$ (es. rotazione).`,
 passi:[]
},
{
 id:"gal-secondo", mat:"GAL", code:"Teo 26.3", titolo:"Secondo criterio di diagonalizzabilità", nota:"188_Teorema_26_3_Secondo_Criterio_di_Diagonalizzabilita", lez:"L26", data:"2026-11-26", ord:39,
 noProof:true, soloEnun:true,
 deps:["gal-primo"],
 enun:String.raw`$A\in M_{\mathbb{K}}(n,n)$ è diagonalizzabile su $\mathbb{K}$ $\iff$ (i) $a_{\lambda_1}+\dots+a_{\lambda_s}=n$ ($\chi_A$ ha $n$ radici in $\mathbb{K}$ contate con molteplicità) e (ii) $g_{\lambda_i}=a_{\lambda_i}$ per ogni autovalore.`,
 trap:String.raw`In pratica: (1) $\chi_A$ si spezza in fattori lineari su $\mathbb{K}$? (2) per ogni autovalore confronta $g_\lambda$ e $a_\lambda$.`,
 passi:[]
},
{
 id:"gal-cs", mat:"GAL", code:"Teo 28.3", titolo:"Disuguaglianza di Cauchy-Schwarz", nota:"195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz", lez:"L28", data:"2026-12-02", ord:43,
 deps:[],
 enun:String.raw`In uno spazio euclideo $(V,\langle\cdot,\cdot\rangle)$, per ogni $\underline v,\underline w$: $|\langle\underline v,\underline w\rangle|\le\|\underline v\|\cdot\|\underline w\|$.`,
 trap:String.raw`L'idea è studiare la norma al quadrato di $\underline v+x\underline w$ come polinomio di secondo grado in $x$.`,
 passi:[
  {s:"Caso w=0: entrambi i membri valgono 0",
   f:String.raw`$\langle\underline v,\underline 0\rangle=0$ e $\|\underline v\|\cdot\|\underline 0\|=0$: $0\le0$.`},
  {s:"Caso w≠0: considero ‖v+xw‖² per x∈ℝ",
   f:String.raw`Per bilinearità $\|\underline v+x\underline w\|^2=\|\underline w\|^2x^2+2\langle\underline v,\underline w\rangle x+\|\underline v\|^2=:f(x)$.`},
  {s:"f(x)≥0 per ogni x: parabola verso l'alto, coefficiente ‖w‖²≠0",
   f:String.raw`$f(x)\ge0$ per ogni $x$ e il coefficiente di $x^2$ è $\|\underline w\|^2\ne0$: è una parabola rivolta verso l'alto che non scende sotto l'asse $x$.`},
  {s:"Non può avere due zeri distinti ⇒ Δ≤0",
   f:String.raw`Allora il discriminante è $\Delta=4\langle\underline v,\underline w\rangle^2-4\|\underline w\|^2\|\underline v\|^2\le0$.`},
  {s:"Radice quadrata: |⟨v,w⟩|≤‖v‖‖w‖",
   f:String.raw`Da $\langle\underline v,\underline w\rangle^2\le\|\underline w\|^2\|\underline v\|^2$, estraendo la radice, $|\langle\underline v,\underline w\rangle|\le\|\underline v\|\,\|\underline w\|$. $\blacksquare$`}
 ]
},
{
 id:"gal-pitagora", mat:"GAL", code:"Teo 29.1", titolo:"Pitagora generalizzato", nota:"199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato", lez:"L29", data:"2026-12-03", ord:44,
 deps:[],
 enun:String.raw`Siano $\underline v_1,\dots,\underline v_k\ne\underline 0$ a due a due ortogonali. (TH1) $\|\sum\alpha_i\underline v_i\|^2=\sum\alpha_i^2\|\underline v_i\|^2$. (TH2) $\{\underline v_1,\dots,\underline v_k\}$ è linearmente indipendente.`,
 trap:String.raw`Un insieme di vettori non nulli e ortogonali a due a due è sempre indipendente.`,
 passi:[
  {s:"TH1: espando ‖Σαᵢvᵢ‖² con la bilinearità",
   f:String.raw`$\|\sum\alpha_i\underline v_i\|^2=\langle\sum\alpha_i\underline v_i,\sum\alpha_i\underline v_i\rangle=\sum\alpha_i^2\|\underline v_i\|^2+\sum_{i\ne j}\alpha_i\alpha_j\langle\underline v_i,\underline v_j\rangle$.`},
  {s:"I prodotti misti sono nulli per ipotesi ⇒ TH1",
   f:String.raw`Per ipotesi $\langle\underline v_i,\underline v_j\rangle=0$ se $i\ne j$: restano solo i termini $\alpha_i^2\|\underline v_i\|^2$.`},
  {s:"TH2: parto da λ₁v₁+…+λₖvₖ=0 e passo alla norma al quadrato",
   f:String.raw`Se $\sum\lambda_i\underline v_i=\underline 0$ allora $\|\sum\lambda_i\underline v_i\|^2=0$.`},
  {s:"TH1 ⇒ Σλᵢ²‖vᵢ‖²=0: somma di termini ≥0 ⇒ ciascuno nullo",
   f:String.raw`Per TH1 $\sum\lambda_i^2\|\underline v_i\|^2=0$; essendo una somma di termini non negativi, $\lambda_i^2\|\underline v_i\|^2=0$ per ogni $i$.`},
  {s:"vᵢ≠0 ⇒ ‖vᵢ‖≠0 ⇒ λᵢ=0 ⇒ indipendenti",
   f:String.raw`Poiché $\underline v_i\neq\underline 0$, $\|\underline v_i\|\ne0$, quindi $\lambda_i=0$ per ogni $i$. $\blacksquare$`}
 ]
},
{
 id:"gal-spettrale", mat:"GAL", code:"Teo 29.6", titolo:"Teorema spettrale", nota:"206_Teorema_29_6_Teorema_Spettrale", lez:"L29", data:"2026-12-03", ord:46,
 deps:["gal-secondo"],
 noProof:true, soloEnun:true,
 enun:String.raw`Per $A\in M_{\mathbb{R}}(n,n)$ sono equivalenti: (I) $A$ è ortogonalmente diagonalizzabile; (II) $A=A^T$.`,
 trap:String.raw`A lezione è dimostrata solo (I)⇒(II) (vedi la proposizione collegata). Il viceversa è stato enunciato senza dimostrazione: per ottenere una base ortonormale serve anche Gram-Schmidt.`,
 passi:[]
},
{
 id:"gal-proiez", mat:"GAL", code:"Teo 31.2", titolo:"Teorema della proiezione ortogonale", nota:"212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale", lez:"L31", data:"2026-12-09", ord:50,
 deps:["gal-pitagora"],
 enun:String.raw`Sia $(V,\langle\cdot,\cdot\rangle)$ spazio euclideo finitamente generato e $H\subseteq V$ sottospazio. (TH1) Per ogni $\underline v\in V$ esiste un unico $\underline v_H\in H$ con $\underline v-\underline v_H\in H^\perp$. (TH2) $\|\underline v-\underline v_H\|\le\|\underline v-\underline w\|$ per ogni $\underline w\in H$.`,
 trap:String.raw`Serve $V$ finitamente generato: si usa una base ortonormale (o ortogonale) di $H$. L'unicità passa da $H\cap H^\perp=\{\underline 0\}$.`,
 passi:[
  {s:"Base ortonormale {b₁,…,b_h} di H; v−v_H∈H⊥ ⇔ ⟨v−v_H,b_i⟩=0 ∀i",
   f:String.raw`Prendo una base ortonormale $\{\underline b_1,\dots,\underline b_h\}$ di $H$. Poiché $H^\perp=\{\underline b_1,\dots,\underline b_h\}^\perp$: $\underline v-\underline v_H\in H^\perp\iff\langle\underline v-\underline v_H,\underline b_i\rangle=0$ per ogni $i$.`},
  {s:"Scrivo v_H=Σx_j b_j e uso la bilinearità: x_i=⟨v,b_i⟩/⟨b_i,b_i⟩ (esistenza)",
   f:String.raw`Con $\underline v_H=x_1\underline b_1+\dots+x_h\underline b_h$, per bilinearità e ortogonalità $\langle\underline v,\underline b_i\rangle-x_i\langle\underline b_i,\underline b_i\rangle=0$, quindi $x_i=\dfrac{\langle\underline v,\underline b_i\rangle}{\langle\underline b_i,\underline b_i\rangle}$: $\underline v_H$ esiste.`},
  {s:"Unicità: v_H−v_H′ sta in H e in H⊥ ⇒ è 0",
   f:String.raw`Se $\underline v_H,\underline v_H'$ vanno bene, $\underline v_H-\underline v_H'=(\underline v-\underline v_H')-(\underline v-\underline v_H)$: il primo membro è in $H$, il secondo in $H^\perp$, quindi sono in $H\cap H^\perp=\{\underline 0\}$ e $\underline v_H=\underline v_H'$.`},
  {s:"TH2: v−w=(v−v_H)+(v_H−w) con addendi ortogonali",
   f:String.raw`Per $\underline w\in H$: $\underline v-\underline w=(\underline v-\underline v_H)+(\underline v_H-\underline w)$ con $\underline v-\underline v_H\in H^\perp$ e $\underline v_H-\underline w\in H$, quindi ortogonali.`},
  {s:"Pitagora ⇒ ‖v−w‖²≥‖v−v_H‖²",
   f:String.raw`Per Pitagora $\|\underline v-\underline w\|^2=\|\underline v-\underline v_H\|^2+\|\underline v_H-\underline w\|^2\ge\|\underline v-\underline v_H\|^2$, cioè $\|\underline v-\underline w\|\ge\|\underline v-\underline v_H\|$. $\blacksquare$`}
 ]
},
{
 id:"gal-invertib", mat:"GAL", code:"Teo 10.3", titolo:"Teorema sull'invertibilità della matrice", nota:"88_Teorema_sull_Invertibilita_della_Matrice", lez:"L10", data:"2026-10-14", ord:14,
 deps:[],
 enun:String.raw`Per $A\in M_{\mathbb K}(n,n)$ sono equivalenti: (I) $A$ invertibile; (II) $r(A)=n$; (III) $\det(A)\ne0$.`,
 trap:String.raw`Si dimostra il ciclo I⇒III⇒II⇒I. In II⇒I Cramer dà subito l'inverso destro; Binet serve a farlo funzionare anche a sinistra.`,
 passi:[
  {s:"I⇒III: Binet su A⁻¹A=Id ⇒ det(A⁻¹)det(A)=1 ⇒ det A≠0",
   f:String.raw`$\det(A^{-1}A)=\det(\mathrm{Id}_n)\Rightarrow\det(A^{-1})\det(A)=1$: $\det(A)$ è invertibile nel campo, quindi $\det(A)\ne0$.`},
  {s:"III⇒II: MEG → U a scala, det U≠0, U triangolare ⇒ uᵢᵢ≠0 tutti pivot",
   f:String.raw`$\det(A)\ne0\iff\det(U)\ne0$ e $U$ a scala è triangolare: $\det(U)=u_{11}\cdots u_{nn}\ne0\Rightarrow u_{ii}\ne0$ per ogni $i$, sono pivot: $r(A)=r(U)=n$.`},
  {s:"II⇒I: Cramer risolve gli n sistemi Ax=eᵢ ⇒ B con AB=Id",
   f:String.raw`$r(A)=n$ è l'ipotesi di Cramer: risolvo gli $n$ sistemi $A\underline x=\underline e_i$ e ottengo $B$ con $AB=\mathrm{Id}_n$.`},
  {s:"Binet: det B≠0 ⇒ r(B)=n ⇒ B ha inverso destro C",
   f:String.raw`$\det(A)\det(B)=1\Rightarrow\det(B)\ne0\overset{\mathrm{III}\Rightarrow\mathrm{II}}{\Longrightarrow}r(B)=n$; per Cramer esiste $C$ con $BC=\mathrm{Id}_n$.`},
  {s:"B ha inverso sinistro A e destro C ⇒ A=C ⇒ BA=Id",
   f:String.raw`$AB=\mathrm{Id}_n$ e $BC=\mathrm{Id}_n$: per la Prop. 6.2 $A=C$, quindi $BA=\mathrm{Id}_n$ e $B=A^{-1}$. $\blacksquare$`}
 ]
},
{
 id:"gal-unicrap", mat:"GAL", code:"Teo 13.5", titolo:"Unicità della rappresentazione rispetto a una base", nota:"101_Teorema_di_Unicita_della_Rappresentazione_rispetto_a_una_Base", lez:"L13", data:"2026-10-19", ord:18,
 deps:[],
 enun:String.raw`Se $\{\underline v_1,\dots,\underline v_n\}$ è una base di $V$, ogni $\underline v\in V$ si scrive in modo unico come combinazione lineare di $\underline v_1,\dots,\underline v_n$.`,
 trap:String.raw`Esistenza dai generatori, unicità dall'indipendenza lineare.`,
 passi:[
  {s:"Esistenza: i vettori generano V",
   f:String.raw`$V=\mathrm{Span}(\underline v_1,\dots,\underline v_n)$, quindi $\underline v=\lambda_1\underline v_1+\dots+\lambda_n\underline v_n$ per opportuni $\lambda_i$.`},
  {s:"Due rappresentazioni: la differenza dà 0=Σ(λᵢ−μᵢ)vᵢ",
   f:String.raw`Se anche $\underline v=\sum\mu_i\underline v_i$: $\underline 0=\underline v-\underline v=\sum(\lambda_i-\mu_i)\underline v_i$.`},
  {s:"Indipendenza lineare ⇒ λᵢ=μᵢ",
   f:String.raw`Per l'indipendenza lineare $\lambda_i-\mu_i=0$ per ogni $i$. $\blacksquare$`}
 ]
},
{
 id:"gal-isomorf", mat:"GAL", code:"Teo 20.5", titolo:"Teorema di isomorfismo (spazi fin. generati)", nota:"157_Teorema_20_5_Teorema_di_Isomorfismo_tra_Spazi_Finitamente_Generati", lez:"L20", data:"2026-11-12", ord:30,
 deps:[],
 enun:String.raw`Per $V,W$ finitamente generati sono equivalenti: (I) $V$ e $W$ sono isomorfi; (II) $\dim V=\dim W$.`,
 trap:String.raw`Ogni spazio di dimensione $n$ è isomorfo a $\mathbb K^n$.`,
 passi:[
  {s:"I⇒II: L invertibile manda una base di V in una base di W",
   f:String.raw`Se $L:V\to W$ è lineare invertibile e $\{\underline v_1,\dots,\underline v_n\}$ è base di $V$, $\{L(\underline v_1),\dots,L(\underline v_n)\}$ è base di $W$: $\dim W=n$.`},
  {s:"II⇒I: basi B di V e C di W con lo stesso numero di elementi",
   f:String.raw`Prendo basi $\{\underline v_1,\dots,\underline v_n\}$ di $V$ e $\{\underline w_1,\dots,\underline w_n\}$ di $W$.`},
  {s:"Prop. 17.2: definisco L(vᵢ)=wᵢ; manda base in base ⇒ invertibile",
   f:String.raw`Per la Prop. 17.2 esiste $L$ lineare con $L(\underline v_i)=\underline w_i$; trasforma una base in una base, quindi è invertibile: $V\cong W$. $\blacksquare$`}
 ]
},
{
 id:"gal-fourier", mat:"GAL", code:"Teo 29.3", titolo:"Decomposizione rispetto a una base ortogonale", nota:"202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale", lez:"L29", data:"2026-12-03", ord:45,
 deps:["gal-unicrap"],
 enun:String.raw`Se $\{\underline b_1,\dots,\underline b_h\}$ è una base ortogonale di $H$, per ogni $\underline v\in H$: $\underline v=\sum_{i=1}^h\dfrac{\langle\underline v,\underline b_i\rangle}{\|\underline b_i\|^2}\underline b_i$ (coefficienti di Fourier).`,
 trap:String.raw`Niente sistema lineare: l'ortogonalità fa sparire tutti i termini tranne uno.`,
 passi:[
  {s:"Esiste un'unica combinazione v=Σxⱼbⱼ",
   f:String.raw`Per l'unicità della rappresentazione $\underline v=x_1\underline b_1+\dots+x_h\underline b_h$.`},
  {s:"Faccio il prodotto scalare con bᵢ: restano solo xᵢ‖bᵢ‖²",
   f:String.raw`$\langle\underline b_i,\underline v\rangle=\sum_jx_j\langle\underline b_i,\underline b_j\rangle=x_i\|\underline b_i\|^2$ perché $\langle\underline b_i,\underline b_j\rangle=0$ per $j\ne i$.`},
  {s:"xᵢ=⟨bᵢ,v⟩/‖bᵢ‖²",
   f:String.raw`$x_i=\dfrac{\langle\underline b_i,\underline v\rangle}{\|\underline b_i\|^2}$. $\blacksquare$`}
 ]
},
{
 id:"gal-struttura", mat:"GAL", code:"Teo 10.1", titolo:"Teorema di struttura delle soluzioni", nota:"85_Teorema_di_Struttura_delle_Soluzioni", lez:"L10", data:"2026-10-14", ord:12, fatto:true,
 deps:["gal-rc"], noProof:true, soloEnun:true,
 enun:String.raw`Sia $A\underline x=\underline b$ un sistema lineare risolubile e $\underline v_0$ una sua soluzione. Allora tutte e sole le soluzioni sono $\underline x=\underline v_0+\underline v_H$ con $\underline v_H\in\ker(A)$.`,
 trap:String.raw`Soluzione particolare + soluzioni del sistema omogeneo associato. È il caso $L=L_A$ del teorema della fibra.`,
 passi:[]
},
{
 id:"gal-cramer", mat:"GAL", code:"Teo 10.2", titolo:"Teorema di Cramer", nota:"86_Teorema_di_Cramer", lez:"L10", data:"2026-10-14", ord:13, fatto:true,
 deps:["gal-rc"], noProof:true, soloEnun:true,
 enun:String.raw`Sia $A\underline x=\underline b$ un sistema di $n$ equazioni in $n$ incognite con $r(A)=n$. Allora per ogni $\underline b\in\mathbb{K}^n$ esiste un'unica soluzione.`,
 trap:String.raw`In Rouché-Capelli $r=n$ significa $n-r=0$ parametri liberi.`,
 passi:[]
},
{
 id:"gal-perron", mat:"GAL", code:"Teo 35.1", titolo:"Teorema di Perron-Frobenius", nota:"251_Teorema_35_1_Teorema_di_Perron_Frobenius", lez:"L35", data:"2026-12-18", ord:51,
 deps:[], noProof:true, soloEnun:true,
 enun:String.raw`Sia $A\in M_{\mathbb{R}}(n,n)$ con entrate strettamente positive e colonne di somma $1$. Allora: (1) $\lambda=1$ è un autovalore semplice; (2) per ogni autovalore $\lambda$ vale $|\lambda|\le1$; (3) le coordinate di un qualsiasi autovettore di autovalore $1$ sono concordi (tutte $\ge0$ o tutte $\le0$).`,
 trap:String.raw`Servono entrate strettamente positive e colonne di somma $1$. Semplice significa molteplicità algebrica $1$: l'autospazio $V_1$ ha dimensione $1$.`,
 passi:[]
}
]);
