// Teoremi GAL — contenuti ricavati dalle note del vault
window.TEOREMI = (window.TEOREMI || []).concat([
{
 id:"gal-rc", mat:"GAL", code:"Teo 9.1", titolo:"Teorema di Rouché-Capelli", nota:"82_Teorema_di_Rouche_Capelli", lez:"L9", data:"2026-10-12", ord:6,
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
 id:"gal-lemma", mat:"GAL", code:"Teo 15.1", titolo:"Lemma fondamentale", nota:"117_Lemma_Fondamentale_Teorema_15_1", lez:"L15", data:"2026-10-28", ord:11,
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
 id:"gal-dim", mat:"GAL", code:"Teo 15.2", titolo:"Teorema della dimensione", nota:"118_Teorema_della_Dimensione_Teorema_15_2", lez:"L15", data:"2026-10-28", ord:12,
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
 id:"gal-grass", mat:"GAL", code:"Teo 16.3", titolo:"Formula di Grassmann", nota:"135_Formula_di_Grassmann_Teorema_16_3", lez:"L16", data:"2026-11-04", ord:19,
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
 id:"gal-inj", mat:"GAL", code:"Teo 20.1", titolo:"Criterio di iniettività", nota:"152_Teorema_20_1_Criterio_di_Iniettivita", lez:"L20", data:"2026-11-12", ord:29,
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
 id:"gal-fibra", mat:"GAL", code:"Teo 20.3", titolo:"Teorema della fibra", nota:"155_Teorema_20_3_Teorema_della_Fibra", lez:"L20", data:"2026-11-12", ord:31,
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
 id:"gal-nullrango", mat:"GAL", code:"Teo 22.2", titolo:"Teorema di nullità più rango", nota:"164_Teorema_22_2_Teorema_di_Nullita_piu_Rango", lez:"L22", data:"2026-11-18", ord:40,
 deps:["gal-rc","gal-fibra"],
 enun:String.raw`Sia $L:V\to W$ lineare con $V,W$ finitamente generati. Allora $\dim V=\dim\ker(L)+\dim\operatorname{im}(L)$.`,
 trap:String.raw`Si passa dalle coordinate: le mappe delle coordinate sono isomorfismi e conservano le dimensioni.`,
 passi:[
  {s:"Porto tutto in 𝕂ⁿ, 𝕂ᵐ con A=M(L) rispetto alle basi B e C",
   f:String.raw`Sia $A=M_{\mathcal B}^{\mathcal C}(L)$. Le mappe delle coordinate sono invertibili e conservano le basi: portano $\ker(L)$ in $\ker(L_A)$ e $\operatorname{im}(L)$ in $\operatorname{im}(L_A)=\operatorname{col}(A)$.`},
  {s:"dim ker(A) = n − r(A) = #parametri liberi (Rouché-Capelli)",
   f:String.raw`$\dim\ker(A)$ è il numero di parametri liberi delle soluzioni di $A\underline x=\underline 0$, che per Rouché-Capelli è $n-r(A)=\dim\mathbb{K}^n-\dim\operatorname{col}(A)$.`},
  {s:"Quindi dim 𝕂ⁿ = dim ker(L_A) + dim im(L_A)",
   f:String.raw`Riscrivo: $\dim\mathbb{K}^n=\dim\ker(L_A)+\dim\operatorname{im}(L_A)$.`},
  {s:"Riporto su V e W: le coordinate conservano le dimensioni",
   f:String.raw`Con $\mathcal X_{\mathcal B}$ e $\mathcal X_{\mathcal C}$ (che conservano le dimensioni) si ottiene $\dim V=\dim\ker(L)+\dim\operatorname{im}(L)$. $\blacksquare$`}
 ]
},
{
 id:"gal-primo", mat:"GAL", code:"Teo 25.2", titolo:"Primo criterio di diagonalizzabilità", nota:"178_Teorema_25_2_Primo_Criterio_di_Diagonalizzabilita", lez:"L25", data:"2026-11-25", ord:44,
 deps:[],
 enun:String.raw`Sia $A\in M_{\mathbb{K}}(n,n)$. Sono equivalenti: (I) $A$ è diagonalizzabile su $\mathbb{K}$; (II) esiste una base di $\mathbb{K}^n$ formata da autovettori di $A$.`,
 trap:String.raw`Il campo conta: una matrice può essere diagonalizzabile su $\mathbb{C}$ e non su $\mathbb{R}$ (es. rotazione).`,
 passi:[
  {s:"(I⇒II) P⁻¹AP=D: le colonne di P sono una base 𝓑",
   f:String.raw`Se $P^{-1}AP=D$ diagonale, sia $\mathcal B=\{\underline v_1,\dots,\underline v_n\}$ la base data dalle colonne di $P$, con $P=M_{\mathcal B}^{\mathcal E}(\mathrm{id})$.`},
  {s:"(I⇒II) A vᵢ = D·eᵢ = dᵢᵢ vᵢ ⇒ base di autovettori",
   f:String.raw`$A\underline v_i=L_A(\underline v_i)=D\,\mathcal X_{\mathcal B}(\underline v_i)=D\underline e_i=d_{ii}\underline v_i$. Quindi $\mathcal B$ è una base di autovettori con autovalori $d_{ii}$.`},
  {s:"(II⇒I) Base 𝓑 di autovettori: L_A(vᵢ)=λᵢvᵢ",
   f:String.raw`Sia $\mathcal B$ una base di autovettori: $A\underline v_i=\lambda_i\underline v_i$.`},
  {s:"Le colonne di M_𝓑^𝓑(L_A) sono (0,…,λᵢ,…,0): matrice diagonale",
   f:String.raw`Le colonne di $M_{\mathcal B}^{\mathcal B}(L_A)$ sono le coordinate di $L_A(\underline v_i)=0\underline v_1+\dots+\lambda_i\underline v_i+\dots+0\underline v_n$:
$$M_{\mathcal B}^{\mathcal B}(L_A)=\operatorname{diag}(\lambda_1,\dots,\lambda_n).$$ $L_A$ ha una rappresentazione diagonale. $\square$`}
 ]
},
{
 id:"gal-autospazi", mat:"GAL", code:"Prop", titolo:"Autospazi di autovalori distinti", nota:"187_Autospazi_di_Autovalori_Distinti_e_Somma_Diretta", lez:"L26", data:"2026-11-26", ord:45,
 deps:["gal-grass"],
 enun:String.raw`Se $\lambda\ne\mu$ sono autovalori di $A$, allora $V_\lambda\cap V_\mu=\{\underline 0\}$ e quindi la somma $V_\lambda+V_\mu$ è diretta.`,
 trap:String.raw`È ciò che garantisce che basi di autospazi diversi, messe insieme, restino linearmente indipendenti.`,
 passi:[
  {s:"v∈V_λ∩V_μ ⇒ Av=λv e Av=μv",
   f:String.raw`Se $\underline v\in V_\lambda\cap V_\mu$ allora $A\underline v=\lambda\underline v$ e $A\underline v=\mu\underline v$.`},
  {s:"Sottraggo: (λ−μ)v=0",
   f:String.raw`Quindi $\lambda\underline v=\mu\underline v$, cioè $(\lambda-\mu)\underline v=\underline 0$.`},
  {s:"λ−μ≠0 ⇒ v=0 ⇒ intersezione nulla",
   f:String.raw`Poiché $\lambda-\mu\ne0$, $\underline v=\underline 0$: $V_\lambda\cap V_\mu=\{\underline 0\}$. $\square$`},
  {s:"Grassmann: dim(V_λ+V_μ)=dim V_λ+dim V_μ ⇒ somma diretta",
   f:String.raw`Per Grassmann $\dim(V_\lambda+V_\mu)=\dim V_\lambda+\dim V_\mu-0$: la somma è diretta e l'unione di due basi degli autospazi è un insieme di vettori linearmente indipendenti.`}
 ]
},
{
 id:"gal-secondo", mat:"GAL", code:"Teo 26.3", titolo:"Secondo criterio di diagonalizzabilità", nota:"188_Teorema_26_3_Secondo_Criterio_di_Diagonalizzabilita", lez:"L26", data:"2026-11-26", ord:46,
 deps:["gal-primo","gal-autospazi"],
 enun:String.raw`$A\in M_{\mathbb{K}}(n,n)$ è diagonalizzabile su $\mathbb{K}$ $\iff$ (i) $a_{\lambda_1}+\dots+a_{\lambda_s}=n$ ($\chi_A$ ha $n$ radici in $\mathbb{K}$ contate con molteplicità) e (ii) $g_{\lambda_i}=a_{\lambda_i}$ per ogni autovalore.`,
 trap:String.raw`In pratica: (1) $\chi_A$ si spezza in fattori lineari su $\mathbb{K}$? (2) per ogni autovalore confronta $g_\lambda$ e $a_\lambda$.`,
 passi:[
  {s:"Autovettori indipendenti trovabili: g_{λ₁}+…+g_{λₛ}",
   f:String.raw`Mettendo insieme basi degli autospazi trovo $g_{\lambda_1}+\dots+g_{\lambda_s}$ autovettori linearmente indipendenti (per la proposizione sugli autospazi distinti).`},
  {s:"Catena: Σg ≤ Σa ≤ n",
   f:String.raw`$g_{\lambda_1}+\dots+g_{\lambda_s}\overset{(\star)}{\le}a_{\lambda_1}+\dots+a_{\lambda_s}\overset{(\star\star)}{\le}n$, dove $(\star)$ vale perché $g_\lambda\le a_\lambda$ e $(\star\star)$ perché $\chi_A$ ha grado $n$.`},
  {s:"Primo criterio: diagonalizzabile ⇔ Σg = n",
   f:String.raw`Per il primo criterio $A$ è diagonalizzabile $\iff g_{\lambda_1}+\dots+g_{\lambda_s}=n$.`},
  {s:"Σg=n ⇔ uguaglianza in entrambi i passi: (i) e (ii)",
   f:String.raw`L'uguaglianza in $(\star\star)$ è la condizione (i); quella in $(\star)$ è la condizione (ii) $g_{\lambda_i}=a_{\lambda_i}$ per ogni $i$. Quindi (II) $\iff\sum g=n\iff$ (I). $\square$`}
 ]
},
{
 id:"gal-cs", mat:"GAL", code:"Teo 28.3", titolo:"Disuguaglianza di Cauchy-Schwarz", nota:"195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz", lez:"L28", data:"2026-12-02", ord:53,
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
 id:"gal-pitagora", mat:"GAL", code:"Teo 29.1", titolo:"Pitagora generalizzato", nota:"199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato", lez:"L29", data:"2026-12-03", ord:55,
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
 id:"gal-simm", mat:"GAL", code:"Prop", titolo:"Ortogonalmente diagonalizzabile ⇒ simmetrica", nota:"205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche", lez:"L29", data:"2026-12-03", ord:57,
 deps:[],
 enun:String.raw`Se $A\in M_{\mathbb{R}}(n,n)$ è ortogonalmente diagonalizzabile, $A=PDP^T$ con $P$ ortogonale e $D$ diagonale, allora $A=A^T$.`,
 trap:String.raw`Il viceversa è il teorema spettrale (enunciato a lezione senza dimostrazione).`,
 passi:[
  {s:"Parto da A=PDPᵀ e trasposta",
   f:String.raw`$A^T=(PDP^T)^T$.`},
  {s:"Trasposta del prodotto: (Pᵀ)ᵀ Dᵀ Pᵀ",
   f:String.raw`$(PDP^T)^T=(P^T)^TD^TP^T=PD^TP^T$.`},
  {s:"D diagonale ⇒ Dᵀ=D ⇒ Aᵀ=PDPᵀ=A",
   f:String.raw`Una matrice diagonale coincide con la sua trasposta: $PD^TP^T=PDP^T=A$. Quindi $A^T=A$ ($A$ simmetrica). $\square$`}
 ]
},
{
 id:"gal-ortog", mat:"GAL", code:"Prop", titolo:"Autovettori di simmetriche sono ortogonali", nota:"207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali", lez:"L29", data:"2026-12-03", ord:58,
 deps:[],
 enun:String.raw`Sia $A=A^T\in M_{\mathbb{R}}(n,n)$ e $\underline v,\underline w$ autovettori di autovalori distinti $\lambda\ne\mu$. Allora $\langle\underline v,\underline w\rangle=0$.`,
 trap:String.raw`Garantisce l'ortogonalità solo tra autospazi diversi; dentro un singolo autospazio serve Gram-Schmidt.`,
 passi:[
  {s:"Calcolo ⟨Av,w⟩ = λ⟨v,w⟩ e ⟨v,Aw⟩ = μ⟨v,w⟩",
   f:String.raw`$\langle A\underline v,\underline w\rangle=\lambda\langle\underline v,\underline w\rangle$ e $\langle\underline v,A\underline w\rangle=\mu\langle\underline v,\underline w\rangle$.`},
  {s:"Aᵀ=A ⇒ ⟨Av,w⟩=vᵀAᵀw=vᵀ(Aw)=⟨v,Aw⟩",
   f:String.raw`$\langle A\underline v,\underline w\rangle=(A\underline v)^T\underline w=\underline v^TA^T\underline w=\underline v^T(A\underline w)=\langle\underline v,A\underline w\rangle$.`},
  {s:"Quindi (λ−μ)⟨v,w⟩=0",
   f:String.raw`Uguagliando: $\lambda\langle\underline v,\underline w\rangle=\mu\langle\underline v,\underline w\rangle$, cioè $(\lambda-\mu)\langle\underline v,\underline w\rangle=0$.`},
  {s:"λ≠μ ⇒ ⟨v,w⟩=0",
   f:String.raw`Poiché $\lambda-\mu\ne0$, $\langle\underline v,\underline w\rangle=0$. $\blacksquare$`}
 ]
},
{
 id:"gal-spettrale", mat:"GAL", code:"Teo 29.6", titolo:"Teorema spettrale", nota:"206_Teorema_29_6_Teorema_Spettrale", lez:"L29", data:"2026-12-03", ord:59,
 deps:["gal-simm","gal-ortog","gal-secondo"],
 noProof:true,
 enun:String.raw`Per $A\in M_{\mathbb{R}}(n,n)$ sono equivalenti: (I) $A$ è ortogonalmente diagonalizzabile; (II) $A=A^T$.`,
 trap:String.raw`A lezione è dimostrata solo (I)⇒(II) (vedi la proposizione collegata). Il viceversa è stato enunciato senza dimostrazione: per ottenere una base ortonormale serve anche Gram-Schmidt.`,
 passi:[]
},
{
 id:"gal-proiez", mat:"GAL", code:"Teo 31.2", titolo:"Teorema della proiezione ortogonale", nota:"212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale", lez:"L31", data:"2026-12-09", ord:64,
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
 id:"gal-prodint", mat:"GAL", code:"Prop", titolo:"Prodotto interno in coordinate", nota:"26_Prodotto_Interno_in_Coordinate", lez:"L2", data:"2026-09-18", ord:1,
 deps:[],
 enun:String.raw`Fissato un riferimento cartesiano, se $u=(x_1,x_2,x_3)^T$ e $v=(y_1,y_2,y_3)^T$, allora $u\cdot v=x_1y_1+x_2y_2+x_3y_3$.`,
 trap:String.raw`Si usa che la base $e_1,e_2,e_3$ è ortonormale: $e_i\cdot e_j=0$ se $i\ne j$ e $e_i\cdot e_i=1$.`,
 passi:[
  {s:"Scrivo u=Σxᵢeᵢ e v=Σyⱼeⱼ",
   f:String.raw`$u=x_1e_1+x_2e_2+x_3e_3$, $v=y_1e_1+y_2e_2+y_3e_3$.`},
  {s:"Bilinearità: u·v=Σᵢⱼ xᵢyⱼ(eᵢ·eⱼ)",
   f:String.raw`$u\cdot v=\Big(\sum_ix_ie_i\Big)\cdot\Big(\sum_jy_je_j\Big)=\sum_{i,j}x_iy_j\,(e_i\cdot e_j)$.`},
  {s:"eᵢ·eⱼ=0 (i≠j), eᵢ·eᵢ=1 ⇒ Σxᵢyᵢ",
   f:String.raw`Restano solo i termini con $i=j$, con $e_i\cdot e_i=1$: $u\cdot v=\sum_{i=1}^3x_iy_i$. $\blacksquare$`}
 ]
},
{
 id:"gal-invunica", mat:"GAL", code:"Prop 6.2", titolo:"Unicità e bilateralità dell'inversa", nota:"61_Unicita_e_Bilateralita_dell_Inversa", lez:"L6", data:"2026-10-07", ord:2,
 deps:[],
 enun:String.raw`Sia $A$ invertibile. (TH1) L'inverso destro è uguale all'inverso sinistro. (TH2) L'inverso è unico.`,
 trap:String.raw`Vale per matrici invertibili da entrambi i lati: con il solo inverso destro (matrici non quadrate) l'inverso non è unico.`,
 passi:[
  {s:"A invertibile: ∃B con AB=Id e ∃C con CA=Id",
   f:String.raw`Per definizione esistono $B$ con $AB=\mathrm{Id}_m$ (1) e $C$ con $CA=\mathrm{Id}_n$ (2).`},
  {s:"TH1: B=Id·B=(CA)B=C(AB)=C·Id=C",
   f:String.raw`$B=\mathrm{Id}_nB\overset{(2)}{=}(CA)B\overset{\text{ass.}}{=}C(AB)\overset{(1)}{=}C\,\mathrm{Id}_m=C$.`},
  {s:"TH2: due inverse B, C: una come destra, l'altra come sinistra ⇒ B=C",
   f:String.raw`Se $B$ e $C$ sono entrambe inverse, interpreto $B$ come inverso destro e $C$ come sinistro e ripeto l'argomento: $B=C$. $\blacksquare$`}
 ]
},
{
 id:"gal-dettriang", mat:"GAL", code:"Teo", titolo:"Determinante di una matrice triangolare", nota:"66_Matrici_Triangolari", lez:"L6", data:"2026-10-07", ord:3,
 deps:[],
 enun:String.raw`Se $T$ è triangolare superiore, $\det(T)=t_{11}t_{22}\cdots t_{nn}$.`,
 trap:String.raw`Si sviluppa lungo la prima colonna, dove c'è un solo elemento non nullo; la sottomatrice resta triangolare.`,
 passi:[
  {s:"Laplace lungo la colonna j=1: sopravvive solo t₁₁",
   f:String.raw`$\det(T)\overset{j=1}{=}\sum_i(-1)^{i+1}t_{i1}\det(\hat T_{i1})=t_{11}\det(\hat T_{11})+0+\dots+0$.`},
  {s:"T̂₁₁ è ancora triangolare superiore ⇒ ripeto",
   f:String.raw`$\hat T_{11}$ (righe/colonne $2..n$) è triangolare superiore: ripetendo, $\det(T)=t_{11}t_{22}\cdots t_{nn}$.`}
 ]
},
{
 id:"gal-esinv", mat:"GAL", code:"Teo", titolo:"Esistenza della matrice inversa (MEG)", nota:"72_Esistenza_della_Matrice_Inversa", lez:"L7", data:"2026-10-08", ord:4,
 deps:[],
 enun:String.raw`Se $A\overset{T}{\leadsto}U\overset{Z}{\leadsto}A$ (MEG codificato con prodotti a sinistra e reversibile), allora $ZT=TZ=\mathrm{Id}_m$, cioè $Z=T^{-1}$ e $T=Z^{-1}$: le matrici invertibili esistono.`,
 trap:String.raw`L'uguaglianza $(ZT)A=A$ vale per ogni $A$: è questo che permette di concludere $ZT=\mathrm{Id}_m$.`,
 passi:[
  {s:"U=TA e A=ZU (MEG reversibile e codificato)",
   f:String.raw`$U=TA$, $A=ZU$ con $T,Z\in M_{\mathbb K}(m,m)$.`},
  {s:"A=Z(TA)=(ZT)A per ogni A ⇒ ZT=Id",
   f:String.raw`$A=Z(TA)=(ZT)A$ per ogni $A$, quindi $ZT=\mathrm{Id}_m$: $Z$ è inverso sinistro di $T$.`},
  {s:"U=T(ZU)=(TZ)U ⇒ TZ=Id",
   f:String.raw`$U=TA=T(ZU)=(TZ)U$, quindi $TZ=\mathrm{Id}_m$: $Z$ è anche inverso destro di $T$.`},
  {s:"Conclusione: Z=T⁻¹, T=Z⁻¹",
   f:String.raw`$T$ è l'inverso di $Z$ e viceversa: $Z=T^{-1}$, $T=Z^{-1}$. $\blacksquare$`}
 ]
},
{
 id:"gal-righeuguali", mat:"GAL", code:"Prop", titolo:"Determinante con due righe uguali", nota:"79_Determinante_con_Righe_Uguali", lez:"L7", data:"2026-10-08", ord:5,
 deps:[],
 enun:String.raw`Se una matrice ha due righe (o due colonne) uguali, il determinante è $0$.`,
 trap:String.raw`Si usa l'alternanza: scambiare due righe cambia segno al determinante.`,
 passi:[
  {s:"Scambio le due righe uguali: la matrice non cambia (B′=B)",
   f:String.raw`Scambiando le due righe uguali si ottiene $B'=B$.`},
  {s:"Alternanza: det B′=−det B",
   f:String.raw`Per l'alternanza $\det(B')=-\det(B)$.`},
  {s:"det B=−det B ⇒ 2 det B=0 ⇒ det B=0",
   f:String.raw`Quindi $\det(B)=-\det(B)$, $2\det(B)=0$, $\det(B)=0$. $\blacksquare$`}
 ]
},
{
 id:"gal-invertib", mat:"GAL", code:"Teo 10.3", titolo:"Teorema sull'invertibilità della matrice", nota:"88_Teorema_sull_Invertibilita_della_Matrice", lez:"L10", data:"2026-10-14", ord:7,
 deps:["gal-invunica","gal-dettriang"],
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
 id:"gal-unicrap", mat:"GAL", code:"Teo 13.5", titolo:"Unicità della rappresentazione rispetto a una base", nota:"101_Teorema_di_Unicita_della_Rappresentazione_rispetto_a_una_Base", lez:"L13", data:"2026-10-19", ord:8,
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
 id:"gal-defL", mat:"GAL", code:"Prop 17.2", titolo:"Come definire un'applicazione lineare", nota:"142_Come_Definire_una_Applicazione_Lineare_Proposizione_17_2", lez:"L17", data:"2026-11-05", ord:20,
 deps:["gal-unicrap"],
 enun:String.raw`Siano $V,W$ finitamente generati, $\{\underline v_1,\dots,\underline v_n\}$ base di $V$ e $\underline w_1,\dots,\underline w_n\in W$. Esiste un'unica applicazione lineare $L:V\to W$ con $L(\underline v_i)=\underline w_i$ per ogni $i$.`,
 trap:String.raw`L'ordine conta. Basta controllare un numero finito di vettori: l'immagine di ogni $\underline v$ è forzata dalla linearità.`,
 passi:[
  {s:"(I) v=Σλᵢvᵢ in modo unico (base)",
   f:String.raw`$\underline v=\lambda_1\underline v_1+\dots+\lambda_n\underline v_n$, rappresentazione unica.`},
  {s:"(II) additività e omogeneità: L(v)=ΣλᵢL(vᵢ)",
   f:String.raw`$L(\underline v)\overset{\text{ADD}}{=}\sum L(\lambda_i\underline v_i)\overset{\text{OMO}}{=}\sum\lambda_iL(\underline v_i)$.`},
  {s:"(III) uso L(vᵢ)=wᵢ: L(v)=Σλᵢwᵢ",
   f:String.raw`$L(\underline v)=\lambda_1\underline w_1+\dots+\lambda_n\underline w_n$: l'immagine è determinata (unicità) e questa formula definisce $L$. $\blacksquare$`}
 ]
},
{
 id:"gal-imgen", mat:"GAL", code:"Prop 19.1", titolo:"Immagine di un insieme di generatori", nota:"148_Proposizione_19_1_Immagine_dei_Generatori", lez:"L19", data:"2026-11-11", ord:28,
 deps:[],
 enun:String.raw`Se $L:V\to W$ è lineare e $\{\underline v_1,\dots,\underline v_n\}$ genera $V$, allora $\{L(\underline v_1),\dots,L(\underline v_n)\}$ genera $\mathrm{im}(L)$.`,
 trap:String.raw`Si dimostrano le due inclusioni $\mathrm{im}(L)\supseteq\mathrm{Span}$ e $\mathrm{im}(L)\subseteq\mathrm{Span}$.`,
 passi:[
  {s:"⊇: ogni L(vᵢ) sta in im L, che è un sottospazio",
   f:String.raw`$L(\underline v_i)\in\mathrm{im}(L)$ per ogni $i$, quindi $\mathrm{Span}(L(\underline v_1),\dots,L(\underline v_n))\subseteq\mathrm{im}(L)$.`},
  {s:"⊆: w=L(v), v=Σλᵢvᵢ ⇒ w=ΣλᵢL(vᵢ)",
   f:String.raw`Se $\underline w=L(\underline v)$, scrivo $\underline v=\sum\lambda_i\underline v_i$: $\underline w=\sum\lambda_iL(\underline v_i)\in\mathrm{Span}(L(\underline v_1),\dots,L(\underline v_n))$. $\blacksquare$`}
 ]
},
{
 id:"gal-injind", mat:"GAL", code:"Cor 20.2", titolo:"Iniettività e indipendenza lineare", nota:"154_Corollario_20_2_Iniettivita_e_Indipendenza_Lineare", lez:"L20", data:"2026-11-12", ord:30,
 deps:["gal-inj"],
 enun:String.raw`Se $L:V\to W$ è lineare e iniettiva e $\underline v_1,\dots,\underline v_n$ sono linearmente indipendenti, allora $L(\underline v_1),\dots,L(\underline v_n)$ sono linearmente indipendenti.`,
 trap:String.raw`Si usa il criterio di iniettività: $\ker(L)=\{\underline 0\}$.`,
 passi:[
  {s:"ΣλᵢL(vᵢ)=0 ⇔ L(Σλᵢvᵢ)=0 ⇔ Σλᵢvᵢ∈ker L",
   f:String.raw`$\sum\lambda_iL(\underline v_i)=\underline 0_W\iff L(\sum\lambda_i\underline v_i)=\underline 0_W\iff\sum\lambda_i\underline v_i\in\ker(L)$.`},
  {s:"L iniettiva ⇒ Σλᵢvᵢ=0 ⇒ λᵢ=0 (ind. lin.)",
   f:String.raw`$\ker(L)=\{\underline 0_V\}$, quindi $\sum\lambda_i\underline v_i=\underline 0_V$ e per l'indipendenza $\lambda_1=\dots=\lambda_n=0$. $\blacksquare$`}
 ]
},
{
 id:"gal-isomorf", mat:"GAL", code:"Teo 20.5", titolo:"Teorema di isomorfismo (spazi fin. generati)", nota:"157_Teorema_20_5_Teorema_di_Isomorfismo_tra_Spazi_Finitamente_Generati", lez:"L20", data:"2026-11-12", ord:32,
 deps:["gal-defL"],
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
 id:"gal-triang", mat:"GAL", code:"Cor", titolo:"Disuguaglianza triangolare", nota:"196_Corollario_Disuguaglianza_Triangolare", lez:"L28", data:"2026-12-02", ord:54,
 deps:["gal-cs"],
 enun:String.raw`In uno spazio euclideo, per ogni $\underline v,\underline w$: $\|\underline v+\underline w\|\le\|\underline v\|+\|\underline w\|$.`,
 trap:String.raw`Si lavora con i quadrati e alla fine si passa alla radice (entrambi i membri sono $\ge0$).`,
 passi:[
  {s:"Sviluppo ‖v+w‖² con la bilinearità",
   f:String.raw`$\|\underline v+\underline w\|^2=\langle\underline v+\underline w,\underline v+\underline w\rangle=\|\underline v\|^2+2\langle\underline v,\underline w\rangle+\|\underline w\|^2$.`},
  {s:"⟨v,w⟩≤|⟨v,w⟩|≤‖v‖‖w‖ (Cauchy-Schwarz)",
   f:String.raw`$\le\|\underline v\|^2+2|\langle\underline v,\underline w\rangle|+\|\underline w\|^2\le\|\underline v\|^2+2\|\underline v\|\|\underline w\|+\|\underline w\|^2=(\|\underline v\|+\|\underline w\|)^2$.`},
  {s:"Radice quadrata ⇒ tesi",
   f:String.raw`$\|\underline v+\underline w\|^2\le(\|\underline v\|+\|\underline w\|)^2$ e passando alla radice $\|\underline v+\underline w\|\le\|\underline v\|+\|\underline w\|$. $\blacksquare$`}
 ]
},
{
 id:"gal-fourier", mat:"GAL", code:"Teo 29.3", titolo:"Decomposizione rispetto a una base ortogonale", nota:"202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale", lez:"L29", data:"2026-12-03", ord:56,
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
 id:"gal-hperp", mat:"GAL", code:"Prop", titolo:"H ∩ H⊥ = {0}: la somma è diretta", nota:"211_Complemento_Ortogonale_e_Somma_Diretta", lez:"L31", data:"2026-12-09", ord:65,
 deps:[],
 enun:String.raw`Per ogni sottospazio $H$ di uno spazio euclideo $V$: $H\cap H^\perp=\{\underline 0\}$, quindi $H+H^\perp=H\oplus H^\perp$ e $\dim(H+H^\perp)=\dim H+\dim H^\perp$.`,
 trap:String.raw`Che $H\oplus H^\perp$ sia tutto $V$ lo dice solo il teorema della proiezione ortogonale.`,
 passi:[
  {s:"v∈H∩H⊥ ⇒ ⟨v,v⟩=0",
   f:String.raw`Se $\underline v\in H$ e $\underline v\in H^\perp$, posso prendere $\underline v$ stesso nella definizione di $H^\perp$: $\langle\underline v,\underline v\rangle=0$.`},
  {s:"‖v‖²=0 ⇒ v=0 (positività)",
   f:String.raw`$\|\underline v\|^2=0\Rightarrow\underline v=\underline 0$.`},
  {s:"Grassmann con intersezione nulla ⇒ somma diretta",
   f:String.raw`Per Grassmann $\dim(H+H^\perp)=\dim H+\dim H^\perp$: la somma è diretta, $H\oplus H^\perp$. $\blacksquare$`}
 ]
},
{
 id:"gal-gs", mat:"GAL", code:"Alg", titolo:"Algoritmo di Gram-Schmidt", nota:"216_Algoritmo_di_Gram_Schmidt", lez:"L31", data:"2026-12-09", ord:67,
 deps:["gal-proiez"],
 enun:String.raw`Da una base $\{\underline v_1,\dots,\underline v_k\}$ si ottiene una base ortogonale dello stesso spazio: $\underline b_1=\underline v_1$, $\underline b_2=\underline v_2-\frac{\langle\underline v_2,\underline b_1\rangle}{\|\underline b_1\|^2}\underline b_1$, $\underline b_3=\underline v_3-\frac{\langle\underline v_3,\underline b_1\rangle}{\|\underline b_1\|^2}\underline b_1-\frac{\langle\underline v_3,\underline b_2\rangle}{\|\underline b_2\|^2}\underline b_2$, $\dots$ Ogni termine sottratto è la proiezione ortogonale di $\underline v_j$ su $\mathrm{Span}(\underline b_1,\dots,\underline b_{j-1})$.`,
 trap:String.raw`Gli $\underline b_i$ non sono normalizzati: per una base ortonormale si divide ciascuno per la sua norma. A lezione l'algoritmo non è stato dimostrato.`,
 noProof:true,
 passi:[]
},
{
 id:"gal-stimaq", mat:"GAL", code:"Prop", titolo:"λ_min‖x‖² ≤ q_A(x) ≤ λ_max‖x‖²", nota:"229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi", lez:"L32", data:"2026-12-10", ord:68,
 deps:["gal-spettrale"],
 enun:String.raw`Sia $A$ simmetrica con autovalori $\lambda_{\min}\le\dots\le\lambda_{\max}$. Allora $\lambda_{\min}\|\underline x\|^2\le q_A(\underline x)\le\lambda_{\max}\|\underline x\|^2$; per $\underline x\ne\underline 0$, $\frac{q_A(\underline x)}{\|\underline x\|^2}\in[\lambda_{\min},\lambda_{\max}]$.`,
 trap:String.raw`Il passaggio chiave è che $Q$ ortogonale conserva le norme ($Q$ è un'isometria): $\|\underline y\|=\|\underline x\|$.`,
 passi:[
  {s:"Base ortonormale di autovettori: x=Qy, q_A(x)=q_D(y)=Σλᵢyᵢ²",
   f:String.raw`Con $D=Q^TAQ$ e $\underline x=Q\underline y$: $q_A(\underline x)=q_D(\underline y)=\lambda_1y_1^2+\dots+\lambda_ny_n^2$.`},
  {s:"λ_min≤λᵢ≤λ_max e yᵢ²≥0 ⇒ λ_min‖y‖²≤q_D(y)≤λ_max‖y‖²",
   f:String.raw`$\lambda_{\min}\sum y_i^2\le\sum\lambda_iy_i^2\le\lambda_{\max}\sum y_i^2$, cioè $\lambda_{\min}\|\underline y\|^2\le q_D(\underline y)\le\lambda_{\max}\|\underline y\|^2$.`},
  {s:"Q conserva le norme: ‖y‖²=xᵀQQᵀx=‖x‖²",
   f:String.raw`$\|\underline y\|^2=\|Q^T\underline x\|^2=\underline x^TQQ^T\underline x=\underline x^T\underline x=\|\underline x\|^2$.`},
  {s:"Sostituisco e divido per ‖x‖²≠0",
   f:String.raw`$\lambda_{\min}\|\underline x\|^2\le q_A(\underline x)\le\lambda_{\max}\|\underline x\|^2$ e per $\underline x\ne\underline 0$: $\lambda_{\min}\le\frac{q_A(\underline x)}{\|\underline x\|^2}\le\lambda_{\max}$. $\blacksquare$`}
 ]
},
{
 id:"gal-classq", mat:"GAL", code:"Prop", titolo:"Classificazione delle forme quadratiche con gli autovalori", nota:"230_Classificazione_delle_Forme_Quadratiche_tramite_gli_Autovalori", lez:"L32", data:"2026-12-10", ord:69,
 deps:["gal-stimaq"],
 enun:String.raw`$q_A$ è definita positiva $\iff$ tutti gli autovalori sono $>0$; definita negativa $\iff$ tutti $<0$; semidefinita positiva $\iff$ tutti $\ge0$ (almeno uno $=0$); semidefinita negativa $\iff$ tutti $\le0$ (almeno uno $=0$); indefinita $\iff\lambda_{\min}<0<\lambda_{\max}$.`,
 trap:String.raw`Il segno di $q_A(\underline x)$ è il segno del quoziente $q_A(\underline x)/\|\underline x\|^2$, che varia in $[\lambda_{\min},\lambda_{\max}]$ e assume gli estremi sugli autovettori.`,
 passi:[
  {s:"Per x≠0 il segno di q_A(x) è quello di q_A(x)/‖x‖² ∈ [λ_min,λ_max]",
   f:String.raw`Per $\underline x\ne\underline 0$: $q_A(\underline x)\gtrless0\iff\frac{q_A(\underline x)}{\|\underline x\|^2}\gtrless0$, e il quoziente sta in $[\lambda_{\min},\lambda_{\max}]$.`},
  {s:"Definita positiva/negativa: intervallo tutto a destra/sinistra di 0",
   f:String.raw`Definita positiva $\iff\lambda_{\min}>0$ (tutti gli autovalori positivi); definita negativa $\iff\lambda_{\max}<0$.`},
  {s:"Semidefinite: un estremo dell'intervallo in 0",
   f:String.raw`Semidefinita positiva $\iff\lambda_{\min}=0$; semidefinita negativa $\iff\lambda_{\max}=0$.`},
  {s:"Indefinita: 0 interno all'intervallo",
   f:String.raw`Indefinita $\iff\lambda_{\min}<0$ e $\lambda_{\max}>0$. $\blacksquare$`}
 ]
},
{
 id:"gal-ellisse", mat:"GAL", code:"Calcolo", titolo:"Equazione canonica dell'ellisse", nota:"235_Equazione_Canonica_dell_Ellisse", lez:"L34", data:"2026-12-17", ord:70,
 deps:[],
 enun:String.raw`Sia $\mathcal{E}=\{P\in\mathbb{R}^2\mid\|\overrightarrow{F_1P}\|+\|\overrightarrow{F_2P}\|=2a\}$ con $d(F_1,F_2)<2a$. Scegliendo l'origine nel punto medio dei fuochi e l'asse $x$ sulla retta dei fuochi ($F_1=(-p,0)$, $F_2=(p,0)$) e ponendo $b^2=a^2-p^2$, si ha $\mathcal{E}=\left\{\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\right\}$.`,
 trap:String.raw`Si eleva al quadrato due volte: prima si isola una radice, poi si semplifica e si divide per $4$. $b^2=a^2-p^2>0$ perché $p<a$.`,
 passi:[
  {s:"Sistema di riferimento adatto: F₁=(−p,0), F₂=(p,0)",
   f:String.raw`Origine nel punto medio di $F_1F_2$, asse $x$ sulla retta dei fuochi: $\|\overrightarrow{F_1P}\|=\sqrt{(x+p)^2+y^2}$, $\|\overrightarrow{F_2P}\|=\sqrt{(x-p)^2+y^2}$.`},
  {s:"Isolo una radice ed elevo al quadrato",
   f:String.raw`$\sqrt{(x+p)^2+y^2}=2a-\sqrt{(x-p)^2+y^2}\Rightarrow(x+p)^2+y^2=4a^2+(x-p)^2+y^2-4a\sqrt{(x-p)^2+y^2}$.`},
  {s:"Semplifico e divido per 4: a√((x−p)²+y²) = a² − px",
   f:String.raw`Si cancellano $x^2,p^2,y^2$: $4a\sqrt{(x-p)^2+y^2}=4a^2-4px$, cioè $a\sqrt{(x-p)^2+y^2}=a^2-px$.`},
  {s:"Elevo di nuovo al quadrato e semplifico −2a²px",
   f:String.raw`$a^2(x^2+p^2-2px+y^2)=a^4+p^2x^2-2a^2px\Rightarrow(a^2-p^2)x^2+a^2y^2=a^2(a^2-p^2)$.`},
  {s:"Pongo b²=a²−p² e divido per a²b²",
   f:String.raw`$b^2x^2+a^2y^2=a^2b^2\Rightarrow\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$. $\blacksquare$`}
 ]
},
{
 id:"gal-termmisto", mat:"GAL", code:"Metodo", titolo:"Eliminazione del termine misto di una conica", nota:"240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale", lez:"L34", data:"2026-12-17", ord:71,
 deps:["gal-spettrale"],
 enun:String.raw`Data la conica $\begin{bmatrix}x&y\end{bmatrix}A\begin{bmatrix}x\\y\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\end{bmatrix}+c=0$ con $A=A^T$, se $P$ è la matrice di una base ortonormale di autovettori di $A$ e $\begin{bmatrix}x\\y\end{bmatrix}=P\begin{bmatrix}X\\Y\end{bmatrix}$, l'equazione diventa $\lambda_1X^2+\lambda_2Y^2+(\underline b^TP)\begin{bmatrix}X\\Y\end{bmatrix}+c=0$: senza termine misto.`,
 trap:String.raw`Serve una base **ortonormale** ($P^{-1}=P^T$): così $P^TAP=P^{-1}AP$ è diagonale. La parte lineare non resta uguale: diventa $\underline b^TP$. L'ordine degli autovalori segue le colonne di $P$.`,
 passi:[
  {s:"A simmetrica ⇒ base ortonormale di autovettori, P ortogonale (teorema spettrale)",
   f:String.raw`Esiste $P$ con $P^TP=\mathrm{Id}$ e $P^TAP=\mathrm{diag}(\lambda_1,\lambda_2)$.`},
  {s:"Cambio di coordinate (x,y)ᵀ = P(X,Y)ᵀ",
   f:String.raw`$\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)^TA\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)+\underline b^T\left(P\begin{bmatrix}X\\Y\end{bmatrix}\right)+c=0$.`},
  {s:"Raccolgo: [X Y](PᵀAP)(X,Y)ᵀ + (bᵀP)(X,Y)ᵀ + c = 0",
   f:String.raw`$(P\underline X)^T=\underline X^TP^T$, quindi $\begin{bmatrix}X&Y\end{bmatrix}(P^TAP)\begin{bmatrix}X\\Y\end{bmatrix}+(\underline b^TP)\begin{bmatrix}X\\Y\end{bmatrix}+c=0$.`},
  {s:"PᵀAP diagonale ⇒ λ₁X² + λ₂Y² + parte lineare: niente XY",
   f:String.raw`Esempio: $x^2-2xy+y^2-8x-8y=0$, $\lambda_1=0,\lambda_2=2$, $\underline b^TP=\begin{bmatrix}-\frac{16}{\sqrt2}&0\end{bmatrix}$: $2Y^2-\frac{16}{\sqrt2}X=0$, cioè $X=\frac{\sqrt2}{8}Y^2$ (parabola). $\blacksquare$`}
 ]
},
{
 id:"gal-simil", mat:"GAL", code:"Prop", titolo:"La similitudine è una relazione di equivalenza", nota:"173_La_Similitudine_tra_Matrici_e_una_Relazione_di_Equivalenza", lez:"L23", data:"2026-11-19", ord:41,
 deps:[],
 enun:String.raw`La relazione "$A$ è simile a $B$" (esiste $P$ invertibile con $A=PBP^{-1}$) è una relazione di equivalenza su $M_{\mathbb{K}}(n,n)$.`,
 trap:String.raw`Per la transitività la matrice di passaggio è il prodotto $PS$, e $(PS)^{-1}=S^{-1}P^{-1}$.`,
 passi:[
  {s:"Riflessività: P = Id",
   f:String.raw`Con $P=\mathrm{Id}$: $A=\mathrm{Id}\,A\,\mathrm{Id}^{-1}$, quindi ogni matrice è simile a se stessa.`},
  {s:"Simmetria: da A=PBP⁻¹ ricavo B=QAQ⁻¹ con Q=P⁻¹",
   f:String.raw`Se $A=PBP^{-1}$ allora $B=P^{-1}AP$. Ponendo $Q=P^{-1}$ si ha $B=QAQ^{-1}$: $B$ è simile ad $A$.`},
  {s:"Transitività: A=PBP⁻¹ e B=SCS⁻¹",
   f:String.raw`Siano $A=PBP^{-1}$ e $B=SCS^{-1}$.`},
  {s:"Sostituisco: A=(PS)C(PS)⁻¹ ⇒ A e C simili",
   f:String.raw`$A=P(SCS^{-1})P^{-1}=(PS)\,C\,(S^{-1}P^{-1})=(PS)\,C\,(PS)^{-1}$: $A$ e $C$ sono simili. $\square$`}
 ]
},
{
 id:"gal-hperpV", mat:"GAL", code:"Cor", titolo:"H ⊕ H⊥ = V e dim H⊥", nota:"215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale", lez:"L31", data:"2026-12-09", ord:66,
 deps:["gal-proiez","gal-hperp"],
 enun:String.raw`Sia $(V,\langle\cdot,\cdot\rangle)$ euclideo finitamente generato e $H\subseteq V$ sottospazio. Allora $H\oplus H^\perp=V$ e $\dim H^\perp=\dim V-\dim H$.`,
 trap:String.raw`Segue dal teorema della proiezione ortogonale insieme al fatto che $H\cap H^\perp=\{\underline 0\}$.`,
 passi:[
  {s:"La somma H+H⊥ è diretta (H∩H⊥={0})",
   f:String.raw`Era già noto che $H\cap H^\perp=\{\underline 0\}$, quindi la somma $H\oplus H^\perp$ è diretta.`},
  {s:"Proiezione ortogonale: v = v_H + (v − v_H)",
   f:String.raw`Per il teorema della proiezione ortogonale ogni $\underline v\in V$ si scrive come $\underline v=\underline v_H+(\underline v-\underline v_H)$ con $\underline v_H\in H$ e $\underline v-\underline v_H\in H^\perp$.`},
  {s:"Quindi H ⊕ H⊥ = V",
   f:String.raw`Ogni vettore di $V$ sta in $H\oplus H^\perp$: $H\oplus H^\perp=V$.`},
  {s:"Dimensioni: dim V = dim H + dim H⊥",
   f:String.raw`Essendo la somma diretta, $\dim V=\dim(H\oplus H^\perp)=\dim H+\dim H^\perp$, da cui $\dim H^\perp=\dim V-\dim H$. $\square$`}
 ]
}
]);
