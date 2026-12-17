// Teoremi AM1 (D15-D27) — contenuti ricavati dalle note del vault
window.TEOREMI = (window.TEOREMI || []).concat([
{
 id:"am-sqrt2", mat:"AM1", code:"D1", titolo:"Irrazionalità di √2", nota:"04_Dimostrazione_per_Assurdo", lez:"L1", data:"2026-09-14", ord:1, fatto:true,
 deps:[],
 enun:String.raw`Non esiste $r\in\mathbb{Q}$ tale che $r^2=2$.`,
 trap:String.raw`Si usa il fatto (contronominale) che se $m^2$ è pari allora $m$ è pari, e la scelta di $m,n$ primi tra loro.`,
 passi:[
  {s:"Per assurdo: r=m/n con m, n primi tra loro e r²=2",
   f:String.raw`Supponiamo $\exists\,r\in\mathbb{Q}$ con $r^2=2$. Allora $r=\frac mn$ con $m,n\in\mathbb{N}$, $n\ne0$, e possiamo sceglierli relativamente primi.`},
  {s:"2n²=m² ⇒ m² pari ⇒ m pari, m=2k",
   f:String.raw`$2=\frac{m^2}{n^2}\Rightarrow 2n^2=m^2$: $m^2$ è pari, quindi $m$ è pari, $m=2k$ con $k\in\mathbb{N}$.`},
  {s:"Sostituisco: n²=2k² ⇒ n pari",
   f:String.raw`$2n^2=4k^2\Rightarrow n^2=2k^2$: $n^2$ è pari, quindi $n$ è pari, $n=2h$.`},
  {s:"m e n entrambi pari: assurdo",
   f:String.raw`$m$ e $n$ sono divisibili per $2$, contro la scelta di $m,n$ senza fattori comuni. Quindi $\nexists\,r\in\mathbb{Q}:r^2=2$. $\blacksquare$`}
 ]
},
{
 id:"am-bernoulli", mat:"AM1", code:"D2", titolo:"Disuguaglianza di Bernoulli", nota:"05_Dimostrazione_per_Induzione", lez:"L1", data:"2026-09-14", ord:2, fatto:true,
 deps:[],
 enun:String.raw`Per ogni $n\in\mathbb{N}$ e ogni $x\in\mathbb{R}$ con $x>-1$: $(1+x)^n\ge1+nx$.`,
 trap:String.raw`Serve $x>-1$ perché nel passo induttivo si moltiplica per $1+x>0$ senza cambiare il verso.`,
 passi:[
  {s:"Induzione su n: P(n) è (1+x)ⁿ ≥ 1+nx per ogni x>−1",
   f:String.raw`Sia $P(n)$: $\forall x>-1$, $(1+x)^n\ge1+nx$.`},
  {s:"Base n=0: 1 ≥ 1",
   f:String.raw`$(1+x)^0\ge1+0\cdot x\iff1\ge1$: vera.`},
  {s:"Passo: (1+x)ⁿ⁺¹=(1+x)ⁿ(1+x) ≥ (1+nx)(1+x) perché 1+x>0",
   f:String.raw`Assumendo $P(n)$: $(1+x)^{n+1}=(1+x)^n(1+x)\ge(1+nx)(1+x)$, perché $1+x>0$.`},
  {s:"Sviluppo: =1+(n+1)x+nx² ≥ 1+(n+1)x",
   f:String.raw`$(1+nx)(1+x)=1+(n+1)x+\underbrace{nx^2}_{\ge0}\ge1+(n+1)x$. Quindi $P(n+1)$ è vera e, per induzione, $P(n)$ vale per ogni $n$. $\blacksquare$`}
 ]
},
{
 id:"am-demoivre", mat:"AM1", code:"D3", titolo:"Formule di De Moivre", nota:"16_Formule_di_De_Moivre", lez:"L4", data:"2026-09-23", ord:3, fatto:true,
 deps:[],
 enun:String.raw`Se $z=re^{i\theta}$ e $w=Re^{i\varphi}$, allora $zw=rR\,e^{i(\theta+\varphi)}$ e, se $w\ne0$, $\frac zw=\frac rR\,e^{i(\theta-\varphi)}$. In particolare $z^n=r^ne^{in\theta}$.`,
 trap:String.raw`Moltiplicare per $w$ significa ruotare di $\arg w$ e dilatare di $|w|$ (roto-omotetia).`,
 passi:[
  {s:"Scrivo il prodotto in forma trigonometrica",
   f:String.raw`$zw=r(\cos\theta+i\sin\theta)\cdot R(\cos\varphi+i\sin\varphi)$.`},
  {s:"Sviluppo e separo parte reale e immaginaria",
   f:String.raw`$=rR\big[(\cos\theta\cos\varphi-\sin\theta\sin\varphi)+i(\sin\theta\cos\varphi+\cos\theta\sin\varphi)\big]$.`},
  {s:"Formule di addizione: cos(θ+φ)+i sin(θ+φ)",
   f:String.raw`Per le identità trigonometriche $=rR\big[\cos(\theta+\varphi)+i\sin(\theta+\varphi)\big]=rR\,e^{i(\theta+\varphi)}$. $\blacksquare$`},
  {s:"Quoziente analogo; potenze iterando il prodotto",
   f:String.raw`Per il quoziente si procede allo stesso modo ($\frac zw=\frac{z\overline w}{|w|^2}$); applicando ripetutamente il prodotto si ottiene $z^n=r^ne^{in\theta}$.`}
 ]
},
{
 id:"am-radici", mat:"AM1", code:"D4", titolo:"Radici n-esime di un numero complesso", nota:"17_Radici_Complesse", lez:"L4", data:"2026-09-23", ord:4, fatto:true,
 deps:["am-demoivre"],
 enun:String.raw`Se $w=re^{i\varphi}\ne0$ e $n\ge1$, esistono esattamente $n$ radici $n$-esime distinte di $w$: $z_k=r^{1/n}e^{i\theta_k}$, $\theta_k=\frac{\varphi}n+\frac{2k\pi}n$, $k=0,\dots,n-1$.`,
 trap:String.raw`Le radici stanno sui vertici di un poligono regolare di $n$ lati inscritto nella circonferenza di raggio $r^{1/n}$.`,
 passi:[
  {s:"Cerco z=ρe^{iθ} con zⁿ=w; De Moivre: ρⁿe^{inθ}=re^{iφ}",
   f:String.raw`Per De Moivre $z^n=\rho^ne^{in\theta}$, e voglio $\rho^ne^{in\theta}=re^{i\varphi}$.`},
  {s:"Uguaglio moduli e argomenti (a meno di 2hπ)",
   f:String.raw`$\rho^n=r$ e $n\theta=\varphi+2h\pi$, $h\in\mathbb{Z}$, cioè $\rho=r^{1/n}$ e $\theta=\frac\varphi n+\frac{2h\pi}n$: tutte e sole le radici, ma non distinte.`},
  {s:"Divido h per n: h=qn+k, l'argomento cambia di 2πq",
   f:String.raw`Scrivo $h=qn+k$ con $k\in\{0,\dots,n-1\}$: $\frac{2\pi h}n=2\pi q+\frac{2\pi k}n$. Valori di $h$ con lo stesso resto $k$ danno lo stesso numero complesso.`},
  {s:"Le radici distinte sono tante quanti i resti: n",
   f:String.raw`Le radici distinte corrispondono ai resti $k=0,\dots,n-1$: $z_k=r^{1/n}e^{i\left(\frac\varphi n+\frac{2k\pi}n\right)}$. $\blacksquare$`}
 ]
},
{
 id:"am-unicsucc", mat:"AM1", code:"D5", titolo:"Unicità del limite", nota:"30_Limiti_di_Successioni", lez:"L6", data:"2026-09-30", ord:5, fatto:true,
 deps:[],
 enun:String.raw`Se una successione $a_n$ ammette limite $\ell\in\mathbb{R}$, esso è unico.`,
 trap:String.raw`La scelta chiave è $\varepsilon=\frac{\ell_1-\ell_2}3$, che rende disgiunti i due intorni.`,
 passi:[
  {s:"Per assurdo: due limiti ℓ₁>ℓ₂",
   f:String.raw`Supponiamo $\lim a_n=\ell_1$ e $\lim a_n=\ell_2$ con $\ell_1>\ell_2$.`},
  {s:"Scelgo ε=(ℓ₁−ℓ₂)/3: gli intorni sono disgiunti",
   f:String.raw`Con $\varepsilon=\frac{\ell_1-\ell_2}3>0$ si ha $\ell_1-\varepsilon>\ell_2+\varepsilon$, quindi $(\ell_1-\varepsilon,\ell_1+\varepsilon)\cap(\ell_2-\varepsilon,\ell_2+\varepsilon)=\emptyset$.`},
  {s:"Definizione di limite: definitivamente aₙ in entrambi gli intorni",
   f:String.raw`Esistono $N_1,N_2$ tali che $a_n\in(\ell_1-\varepsilon,\ell_1+\varepsilon)$ per $n\ge N_1$ e $a_n\in(\ell_2-\varepsilon,\ell_2+\varepsilon)$ per $n\ge N_2$.`},
  {s:"Per n ≥ max{N₁,N₂} aₙ starebbe nell'insieme vuoto: assurdo",
   f:String.raw`Per $n\ge\max\{N_1,N_2\}$ sarebbe $a_n\in\emptyset$: assurdo. Il limite è unico. $\blacksquare$`}
 ]
},
{
 id:"am-limitata", mat:"AM1", code:"D6", titolo:"Convergente ⇒ limitata", nota:"32_Successione_Convergente_e_Limitata", lez:"L7", data:"2026-10-02", ord:7, fatto:true,
 deps:[],
 enun:String.raw`Se $a_n$ converge, cioè $\exists\lim a_n=\ell\in\mathbb{R}$, allora $a_n$ è limitata.`,
 trap:String.raw`Il viceversa è falso: $(-1)^n$ è limitata ma non ha limite.`,
 passi:[
  {s:"Definizione di limite con ε=1",
   f:String.raw`Esiste $N$ tale che per ogni $n\ge N$: $\ell-1<a_n<\ell+1$.`},
  {s:"I primi termini sono un insieme finito: hanno max M e min m",
   f:String.raw`$M=\max\{a_0,\dots,a_N\}$ e $m=\min\{a_0,\dots,a_N\}$ esistono perché l'insieme è finito e non vuoto.`},
  {s:"L=max{M, ℓ+1}, P=min{m, ℓ−1} ⇒ P ≤ aₙ ≤ L per ogni n",
   f:String.raw`Con $L=\max\{M,\ell+1\}$ e $P=\min\{m,\ell-1\}$ vale $P\le a_n\le L$ per ogni $n$: $a_n$ è limitata. $\blacksquare$`}
 ]
},
{
 id:"am-permsegno", mat:"AM1", code:"D7", titolo:"Permanenza del segno", nota:"33_Teorema_Permanenza_del_Segno", lez:"L7", data:"2026-10-02", ord:8, fatto:true,
 deps:[],
 enun:String.raw`(1) Se $\lim a_n=\ell>0$ (anche $+\infty$), allora $a_n>0$ definitivamente. (2) Se $a_n\ge0$ definitivamente ed esiste $\lim a_n=\ell$, allora $\ell\ge0$. (Analogamente con i segni opposti.)`,
 trap:String.raw`Nel punto (2) la disuguaglianza diventa larga: $a_n=\frac1n>0$ ma $\ell=0$.`,
 passi:[
  {s:"(1) Caso ℓ=+∞: aₙ>M>0 definitivamente",
   f:String.raw`Se $\ell=+\infty$, per definizione $a_n>M>0$ per $n\ge N$.`},
  {s:"(1) Caso ℓ∈(0,+∞): scelgo ε=ℓ/2",
   f:String.raw`Con $\varepsilon=\frac\ell2$ esiste $N$ tale che per $n\ge N$: $a_n>\ell-\frac\ell2=\frac\ell2>0$.`},
  {s:"(2) Per assurdo ℓ<0",
   f:String.raw`Sia $a_n\ge0$ definitivamente e supponiamo per assurdo $\ell<0$.`},
  {s:"Per (1) aₙ<0 definitivamente: contraddizione",
   f:String.raw`Per la parte (1) sarebbe $a_n<0$ definitivamente, contro $a_n\ge0$. Quindi $\ell\ge0$. $\blacksquare$`}
 ]
},
{
 id:"am-carabinieri", mat:"AM1", code:"D8", titolo:"Teorema dei due carabinieri", nota:"35_Teoremi_del_Confronto", lez:"L7", data:"2026-10-02", ord:9, fatto:true,
 deps:[],
 enun:String.raw`Se $a_n\le b_n\le c_n$ definitivamente e $\lim a_n=\lim c_n=\ell\in\mathbb{R}$, allora $\lim b_n=\ell$.`,
 trap:String.raw`Si prende $N$ come massimo dei tre indici: due dalle definizioni di limite e uno dalla disuguaglianza.`,
 passi:[
  {s:"Fisso ε>0: l−ε<aₙ per n≥N₁",
   f:String.raw`Per definizione di limite esiste $N_1$ con $\ell-\varepsilon<a_n$ per $n\ge N_1$.`},
  {s:"cₙ<l+ε per n≥N₂",
   f:String.raw`Esiste $N_2$ con $c_n<\ell+\varepsilon$ per $n\ge N_2$.`},
  {s:"aₙ ≤ bₙ ≤ cₙ per n≥N₃",
   f:String.raw`Esiste $N_3$ con $a_n\le b_n\le c_n$ per $n\ge N_3$.`},
  {s:"Per n ≥ max{N₁,N₂,N₃}: l−ε<bₙ<l+ε",
   f:String.raw`Per $n\ge N=\max\{N_1,N_2,N_3\}$: $\ell-\varepsilon<a_n\le b_n\le c_n<\ell+\varepsilon$, quindi $\lim b_n=\ell$. $\blacksquare$`}
 ]
},
{
 id:"am-monotone", mat:"AM1", code:"D9", titolo:"Regolarità delle successioni monotone", nota:"31_Successioni_Monotone", lez:"L6-L7", data:"2026-09-30", ord:6, fatto:true,
 deps:[],
 enun:String.raw`Ogni successione monotona ammette limite in $\overline{\mathbb{R}}$. Se $a_n$ è crescente, $\lim a_n=\sup_na_n$; se è decrescente, $\lim a_n=\inf_na_n$. Se è anche limitata, il limite è finito.`,
 trap:String.raw`Il teorema si basa sull'assioma dell'estremo superiore: in $\mathbb{Q}$ è falso.`,
 passi:[
  {s:"Caso crescente e limitata: l=sup aₙ ∈ ℝ esiste (assioma)",
   f:String.raw`Per l'assioma dell'estremo superiore esiste $\ell=\sup_na_n$, finito perché $a_n$ è limitata dall'alto.`},
  {s:"Proprietà del sup: aₙ≤l e per ogni ε c'è a_{N₀}>l−ε",
   f:String.raw`$a_n\le\ell$ per ogni $n$, e per ogni $\varepsilon>0$ esiste $N_0$ con $\ell-\varepsilon<a_{N_0}\le\ell$.`},
  {s:"Crescenza: per n≥N₀, l−ε<a_{N₀}≤aₙ≤l ⇒ aₙ→l",
   f:String.raw`Per $n\ge N_0$: $\ell-\varepsilon<a_{N_0}\le a_n\le\ell$, quindi $\lim a_n=\ell^-$.`},
  {s:"Caso crescente illimitata: sup=+∞ ⇒ aₙ→+∞",
   f:String.raw`Se $a_n$ è illimitata dall'alto, per ogni $M>0$ esiste $n_0$ con $a_{n_0}>M$, e per $n\ge n_0$ $a_n\ge a_{n_0}>M$: $\lim a_n=+\infty$. Il caso decrescente è analogo. $\blacksquare$`}
 ]
},
{
 id:"am-condnec", mat:"AM1", code:"D10", titolo:"Condizione necessaria di convergenza di una serie", nota:"54_Condizione_Necessaria_di_Convergenza", lez:"L10", data:"2026-10-14", ord:11, fatto:true,
 deps:[],
 enun:String.raw`Se $\sum_{n=0}^\infty a_n$ converge, allora $\lim_{n\to\infty}a_n=0$.`,
 trap:String.raw`Non è sufficiente: la serie armonica ha $\frac1n\to0$ ma diverge.`,
 passi:[
  {s:"Somme parziali Sₙ → S ∈ ℝ",
   f:String.raw`Sia $S_N=\sum_{n=0}^Na_n$; per ipotesi $\lim S_N=S\in\mathbb{R}$.`},
  {s:"a_N = S_N − S_{N−1}",
   f:String.raw`$S_N=S_{N-1}+a_N$, quindi $a_N=S_N-S_{N-1}$ per $N\ge1$.`},
  {s:"Algebra dei limiti: a_N → S−S=0",
   f:String.raw`$\lim a_N=\lim S_N-\lim S_{N-1}=S-S=0$. $\square$`}
 ]
},
{
 id:"am-confrserie", mat:"AM1", code:"D11", titolo:"Criterio del confronto (serie)", nota:"58_Criterio_del_Confronto_per_Serie", lez:"L11", data:"2026-10-16", ord:15, fatto:true,
 deps:["am-monotone","am-permsegno"],
 enun:String.raw`Se $0\le a_n\le b_n$ (definitivamente): se $\sum a_n$ diverge allora $\sum b_n$ diverge; se $\sum b_n$ converge allora $\sum a_n$ converge. Inoltre $\sum a_n\le\sum b_n$.`,
 trap:String.raw`Funziona perché le somme parziali di serie a termini non negativi sono crescenti, quindi hanno sempre limite.`,
 passi:[
  {s:"Somme parziali S_N ≤ σ_N, entrambe crescenti ⇒ hanno limite",
   f:String.raw`Con $S_N=\sum_{n=1}^Na_n$, $\sigma_N=\sum_{n=1}^Nb_n$ vale $0\le S_N\le\sigma_N$; sono crescenti, quindi esistono $S,\sigma\in\mathbb{R}\cup\{+\infty\}$.`},
  {s:"Se Σaₙ diverge: S_N→+∞ ⇒ σ_N→+∞ (confronto)",
   f:String.raw`Se $S=+\infty$, poiché $\sigma_N\ge S_N$, per il confronto per successioni divergenti $\sigma=+\infty$.`},
  {s:"Se Σbₙ converge: S_N ≤ σ_N ≤ σ ⇒ S_N limitata ⇒ converge",
   f:String.raw`Se $\sigma\in\mathbb{R}$, $\sigma=\sup\sigma_N$, quindi $S_N\le\sigma_N\le\sigma$: $S_N$ è crescente e limitata, quindi converge.`},
  {s:"Permanenza del segno: S ≤ σ",
   f:String.raw`Da $\sigma_N-S_N\ge0$, passando al limite per permanenza del segno, $\sum a_n=S\le\sigma=\sum b_n$. $\square$`}
 ]
},
{
 id:"am-confrasint", mat:"AM1", code:"D12", titolo:"Criterio del confronto asintotico", nota:"62_Criterio_del_Confronto_Asintotico_per_Serie", lez:"L11", data:"2026-10-16", ord:16, fatto:true,
 deps:["am-confrserie"],
 enun:String.raw`Se $a_n,b_n$ sono definitivamente positive e $a_n\sim b_n$ ($\frac{a_n}{b_n}\to1$), allora $\sum a_n$ e $\sum b_n$ hanno lo stesso carattere.`,
 trap:String.raw`Se entrambe convergono, le somme sono in generale diverse.`,
 passi:[
  {s:"Definizione di limite con ε=1/2",
   f:String.raw`Esiste $N_1$ tale che per $n\ge N_1$: $\frac12<\frac{a_n}{b_n}<\frac32$.`},
  {s:"Positività definitiva ⇒ 0<aₙ<(3/2)bₙ e 0<bₙ<2aₙ",
   f:String.raw`Per $n\ge N=\max\{N_1,N_2\}$ (con $a_n,b_n>0$ per $n\ge N_2$): $0<a_n<\frac32b_n$ e $0<b_n<2a_n$.`},
  {s:"Criterio del confronto in entrambe le direzioni",
   f:String.raw`Dalla prima: se $\sum b_n$ converge converge $\sum a_n$, e se $\sum a_n$ diverge diverge $\sum b_n$. Dalla seconda il viceversa.`},
  {s:"Quindi stesso carattere",
   f:String.raw`Le due serie convergono entrambe oppure divergono entrambe a $+\infty$. $\square$`}
 ]
},
{
 id:"am-rapporto", mat:"AM1", code:"D13", titolo:"Criterio del rapporto per le serie", nota:"64_Criterio_del_Rapporto_per_Serie", lez:"L11-L12", data:"2026-10-16", ord:17, fatto:true,
 deps:["am-confrserie"],
 enun:String.raw`Sia $a_n>0$ (definitivamente) ed esista $\ell=\lim\frac{a_{n+1}}{a_n}$. Se $\ell>1$ la serie diverge e $a_n\to+\infty$; se $0\le\ell<1$ la serie converge e $a_n\to0$.`,
 trap:String.raw`Con $\ell=1$ non si conclude nulla (serie armonica generalizzata).`,
 passi:[
  {s:"Caso ℓ>1 finito: ε=(ℓ−1)/2 ⇒ a_{n+1}>q·aₙ con q=(ℓ+1)/2>1",
   f:String.raw`Con $\varepsilon=\frac{\ell-1}2$ esiste $N$ con $\frac{a_{n+1}}{a_n}>\frac{\ell+1}2=q>1$ per $n\ge N$. (Se $\ell=+\infty$ si prende $q=2$.)`},
  {s:"Itero: aₙ > (a_N/q^N)·qⁿ",
   f:String.raw`$a_{n+1}>qa_n>q^2a_{n-1}>\dots>q^{n+1-N}a_N$, cioè $a_n>\frac{a_N}{q^N}q^n$ definitivamente.`},
  {s:"Confronto con la geometrica di ragione q>1 ⇒ diverge, aₙ→+∞",
   f:String.raw`$\sum q^n$ diverge, quindi per il confronto diverge $\sum a_n$; inoltre $q^n\to+\infty$ dà $a_n\to+\infty$.`},
  {s:"Caso ℓ<1: ε=(1−ℓ)/2 ⇒ 0<a_{n+1}<q·aₙ con q=(1+ℓ)/2<1",
   f:String.raw`Con $\varepsilon=\frac{1-\ell}2$: $0<a_{n+1}<qa_n$ per $n\ge N$, con $q=\frac{1+\ell}2\in(0,1)$, e iterando $0<a_n<\frac{a_N}{q^N}q^n$.`},
  {s:"Confronto con la geometrica convergente ⇒ converge, aₙ→0",
   f:String.raw`$\sum q^n$ converge, quindi converge $\sum a_n$; per i due carabinieri $a_n\to0$. $\blacksquare$`}
 ]
},
{
 id:"am-assoluta", mat:"AM1", code:"D14", titolo:"Convergenza assoluta ⇒ semplice", nota:"74_Criterio_di_Convergenza_Assoluta", lez:"L12", data:"2026-10-21", ord:19, fatto:true,
 deps:["am-confrserie"],
 enun:String.raw`Se $\sum|a_n|$ converge, allora $\sum a_n$ converge e $\left|\sum a_n\right|\le\sum|a_n|$.`,
 trap:String.raw`Il viceversa è falso (ad esempio le serie a segno alterno di Leibniz).`,
 passi:[
  {s:"0 ≤ aₙ+|aₙ| ≤ 2|aₙ|",
   f:String.raw`Per ogni $n$: $0\le a_n+|a_n|\le2|a_n|$.`},
  {s:"Confronto: Σ(aₙ+|aₙ|) converge",
   f:String.raw`$\sum2|a_n|$ converge, quindi per il criterio del confronto converge $\sum(a_n+|a_n|)$.`},
  {s:"Linearità: Σaₙ = Σ(aₙ+|aₙ|) − Σ|aₙ| converge",
   f:String.raw`$\sum a_n=\sum(a_n+|a_n|)-\sum|a_n|$, differenza di due serie convergenti.`},
  {s:"Disuguaglianza triangolare sulle somme parziali e passaggio al limite",
   f:String.raw`$\left|\sum_{n=0}^Na_n\right|\le\sum_{n=0}^N|a_n|$ per ogni $N$; passando al limite (permanenza del segno) $\left|\sum a_n\right|\le\sum|a_n|$. $\blacksquare$`}
 ]
},
{
 id:"am-zeri", mat:"AM1", code:"D15", titolo:"Teorema degli zeri", nota:"111_Teorema_degli_Zeri", lez:"L15", data:"2026-11-04", ord:22, fatto:true,
 deps:[],
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ continua con $f(a)\cdot f(b)<0$. Allora $\exists x_0\in(a,b)$ tale che $f(x_0)=0$. Se inoltre $f$ è strettamente monotona, $x_0$ è unico.`,
 trap:String.raw`Servono: continuità <b>e</b> intervallo chiuso e limitato <b>e</b> segni discordi. Senza continuità (es. funzione a salto) lo zero può non esistere.`,
 passi:[
  {s:"Unicità: se f è strettamente monotona, f(x)≠0 fuori da x₀",
   f:String.raw`Se $f$ è strettamente crescente: $f(x)>f(x_0)=0$ per $x>x_0$ e $f(x)<0$ per $x<x_0$. Se decrescente, le disuguaglianze si invertono. In ogni caso $f(x)\neq0$ per $x\ne x_0$: $x_0$ è l'unico zero.`},
  {s:"Bisezione: costruisco [aₙ,bₙ] con f(aₙ)f(bₙ)<0",
   f:String.raw`Pongo $a_0=a,\ b_0=b,\ c_0=\frac{a_0+b_0}2$. Se $f(c_0)=0$ ho finito. Altrimenti $f(a_0)f(c_0)<0$ oppure $f(c_0)f(b_0)<0$ (non entrambe): scelgo la metà in cui i segni sono discordi e ripeto. Se l'algoritmo non si ferma ottengo due successioni.`},
  {s:"Proprietà: aₙ cresce, bₙ decresce, bₙ−aₙ=(b−a)/2ⁿ",
   f:String.raw`$a_n$ cresce, $b_n$ decresce, $a_n,b_n\in[a,b]$, $\ b_n-a_n=\dfrac{b-a}{2^n}$ e $f(a_n)f(b_n)<0$ per ogni $n$.`},
  {s:"Monotone e limitate ⇒ convergono, e allo stesso limite x₀",
   f:String.raw`Per il teorema di regolarità delle monotone esistono $\bar a=\lim a_n$ e $\bar b=\lim b_n$ in $[a,b]$ (permanenza del segno). Da $\bar b-\bar a=\lim\frac{b-a}{2^n}=0$ segue $\bar a=\bar b=:x_0$.`},
  {s:"Continuità + permanenza del segno ⇒ f(x₀)²≤0 ⇒ f(x₀)=0",
   f:String.raw`Per continuità $f(a_n)\to f(x_0)$ e $f(b_n)\to f(x_0)$. Da $f(a_n)f(b_n)<0$ per permanenza del segno
$$0\ge\lim f(b_n)f(a_n)=\big(f(x_0)\big)^2\ge0\ \Rightarrow\ f(x_0)=0.$$`},
  {s:"x₀ è interno ad (a,b)",
   f:String.raw`$f(a)f(b)<0$ implica $f(a)\ne0$ e $f(b)\ne0$: lo zero non può essere un estremo, quindi $x_0\in(a,b)$. $\square$`}
 ]
},
{
 id:"am-valint", mat:"AM1", code:"D16", titolo:"Teorema dei valori intermedi", nota:"113_Teorema_dei_Valori_Intermedi", lez:"L16", data:"2026-11-06", ord:25, fatto:true,
 deps:["am-zeri"],
 enun:String.raw`Sia $f:I\to\mathbb{R}$ continua, $I$ intervallo. Se $y_1,y_2\in\operatorname{Im}f$, per ogni $\lambda$ compreso tra $y_1$ e $y_2$ esiste $x_0\in I$ con $f(x_0)=\lambda$. In particolare $\operatorname{Im}f$ è un intervallo.`,
 trap:String.raw`Serve che il dominio sia un <b>intervallo</b> (altrimenti l'immagine può avere buchi).`,
 passi:[
  {s:"Prendo x₁,x₂ con f(x₁)=y₁, f(x₂)=y₂; tratto i casi λ=y₁ o y₂",
   f:String.raw`Sia $y_1\le y_2$ e $x_1,x_2\in I$ con $f(x_i)=y_i$. Se $\lambda=y_1$ o $\lambda=y_2$ basta $x_0=x_1$ o $x_2$. Sia ora $\lambda\in(y_1,y_2)$; supponiamo $x_1<x_2$ (l'altro caso è simile).`},
  {s:"Riduco a [x₁,x₂]⊆I, dove f è continua",
   f:String.raw`Poiché $I$ è un intervallo, $[x_1,x_2]\subseteq I$ e $f$ ristretta a $[x_1,x_2]$ è continua.`},
  {s:"Funzione ausiliaria g(x)=f(x)−λ",
   f:String.raw`$g:[x_1,x_2]\to\mathbb{R}$, $g(x)=f(x)-\lambda$, è continua e $g(x_1)=y_1-\lambda<0$, $g(x_2)=y_2-\lambda>0$.`},
  {s:"Teorema degli zeri su g ⇒ f(x₀)=λ",
   f:String.raw`Per il teorema degli zeri $\exists x_0\in[x_1,x_2]\subseteq I$ con $0=g(x_0)=f(x_0)-\lambda$, cioè $f(x_0)=\lambda$.`},
  {s:"Im f contiene [y₁,y₂] per ogni y₁,y₂ ⇒ è un intervallo",
   f:String.raw`Abbiamo mostrato $[y_1,y_2]\subseteq\operatorname{Im}f$ per ogni $y_1,y_2\in\operatorname{Im}f$: l'immagine è un intervallo. $\square$`}
 ]
},
{
 id:"am-weier", mat:"AM1", code:"D17", titolo:"Teorema di Weierstrass", nota:"112_Teorema_di_Weierstrass", lez:"L15-L16", data:"2026-11-04", ord:23, fatto:true,
 deps:[],
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ continua. Allora $f$ ammette massimo e minimo assoluti: $\exists x_m,x_M\in[a,b]$ con $f(x_m)\le f(x)\le f(x_M)$ per ogni $x\in[a,b]$.`,
 trap:String.raw`Cade se manca una ipotesi: $f$ non continua, intervallo non limitato o non chiuso (es. $f(x)=x$ su $(0,1)$ non ha massimo).`,
 passi:[
  {s:"Pongo Λ=sup f e osservo sup su unione = max dei sup",
   f:String.raw`Se $I=I_1\cup I_2$ allora $\sup_I f=\max\{\sup_{I_1}f,\sup_{I_2}f\}$. Sia $\Lambda=\sup_{[a,b]}f\in\overline{\mathbb{R}}$.`},
  {s:"Bisezione: scelgo la metà in cui sup = Λ",
   f:String.raw`Con $c_0=\frac{a_0+b_0}2$ vale $\sup_{[a_0,c_0]}f=\Lambda$ oppure $\sup_{[c_0,b_0]}f=\Lambda$: scelgo quella e itero. Ottengo $a_n\nearrow$, $b_n\searrow$, $a\le a_n\le b_n\le b$, $b_n-a_n=\frac{b-a}{2^n}$ e $\sup_{[a_n,b_n]}f=\Lambda$.`},
  {s:"aₙ,bₙ convergono allo stesso punto x_M∈[a,b]",
   f:String.raw`Monotone e limitate: $\bar a=\lim a_n$, $\bar b=\lim b_n\in[a,b]$, e $\bar b-\bar a=0$. Pongo $x_M=\bar a=\bar b$.`},
  {s:"Λ=+∞ è assurdo",
   f:String.raw`Se $\Lambda=+\infty$, per ogni $n$ esiste $x_n\in[a_n,b_n]$ con $f(x_n)>n$, quindi $f(x_n)\to+\infty$. Ma $x_n\to x_M$ (due carabinieri) e per continuità $f(x_n)\to f(x_M)\in\mathbb{R}$: assurdo. Quindi $\Lambda\in\mathbb{R}$.`},
  {s:"Λ∈ℝ: scelgo xₙ con Λ−1/n<f(xₙ)≤Λ",
   f:String.raw`Per ogni $n\ge1$ esiste $x_n\in[a_n,b_n]$ con $\Lambda-\frac1n<f(x_n)\le\Lambda$, dunque $f(x_n)\to\Lambda$. Per i due carabinieri $x_n\to x_M$.`},
  {s:"Continuità + unicità del limite ⇒ f(x_M)=Λ, quindi è un massimo",
   f:String.raw`Per continuità $f(x_n)\to f(x_M)$; per unicità del limite $f(x_M)=\Lambda=\sup f$, cioè $f(x_M)=\max_{[a,b]}f$. Il minimo si dimostra in modo analogo. $\square$`}
 ]
},
{
 id:"am-derivcont", mat:"AM1", code:"D18", titolo:"Derivabile ⇒ continua", nota:"129_Derivabilita_e_Continuita", lez:"L17", data:"2026-11-11", ord:26, fatto:true,
 deps:[],
 enun:String.raw`Se $f$ è derivabile in $x_0$, allora $f$ è continua in $x_0$.`,
 trap:String.raw`Il viceversa è falso: $f(x)=|x|$ è continua in $0$ ma $f'_+(0)=1\ne-1=f'_-(0)$.`,
 passi:[
  {s:"Voglio mostrare lim (f(x)−f(x₀))=0",
   f:String.raw`Basta provare $\lim_{x\to x_0}\big(f(x)-f(x_0)\big)=0$.`},
  {s:"Moltiplico e divido per (x−x₀)",
   f:String.raw`$f(x)-f(x_0)=\dfrac{f(x)-f(x_0)}{x-x_0}\cdot(x-x_0)$ per $x\ne x_0$.`},
  {s:"Il rapporto incrementale → f′(x₀)∈ℝ, l'altro fattore → 0",
   f:String.raw`$\dfrac{f(x)-f(x_0)}{x-x_0}\to f'(x_0)\in\mathbb{R}$ e $(x-x_0)\to0$: per l'algebra dei limiti il prodotto tende a $0$.`},
  {s:"Concludo lim f(x)=f(x₀)",
   f:String.raw`Quindi $\lim_{x\to x_0}f(x)=f(x_0)$. $\square$`}
 ]
},
{
 id:"am-diffbl", mat:"AM1", code:"D19", titolo:"Derivabile ⇔ differenziabile", nota:"127_Differenziabilita_e_Approssimazione_Lineare", lez:"L17", data:"2026-11-11", ord:27, fatto:true,
 deps:[],
 enun:String.raw`$f$ è derivabile in $x_0$ se e solo se è differenziabile in $x_0$, cioè $\exists m$: $f(x)=f(x_0)+m(x-x_0)+o(x-x_0)$ per $x\to x_0$. In tal caso $m=f'(x_0)$.`,
 trap:String.raw`Per funzioni di <b>più</b> variabili le due nozioni non sono equivalenti.`,
 passi:[
  {s:"(⇒) Riscrivo la derivabilità con l'o piccolo",
   f:String.raw`Se $f$ è derivabile, $\lim\frac{f(x)-f(x_0)}{x-x_0}=f'(x_0)$, cioè $\lim\frac{f(x)-f(x_0)-f'(x_0)(x-x_0)}{x-x_0}=0$, ovvero
$$f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0).$$ Quindi $f$ è differenziabile con $m=f'(x_0)$.`},
  {s:"(⇐) Parto da f(x)=f(x₀)+m(x−x₀)+o(x−x₀)",
   f:String.raw`Se $f$ è differenziabile esiste $m$ con $f(x)=f(x_0)+m(x-x_0)+o(x-x_0)$ per $x\to x_0$.`},
  {s:"Divido per (x−x₀)",
   f:String.raw`$\dfrac{f(x)-f(x_0)}{x-x_0}=m+\dfrac{o(x-x_0)}{x-x_0}$.`},
  {s:"Il limite esiste finito e vale m",
   f:String.raw`Poiché $\frac{o(x-x_0)}{x-x_0}\to0$, il limite esiste finito e vale $m$: $f$ è derivabile in $x_0$ e $f'(x_0)=m$. $\square$`}
 ]
},
{
 id:"am-fermat", mat:"AM1", code:"D20", titolo:"Teorema di Fermat", nota:"137_Teorema_di_Fermat", lez:"L18", data:"2026-11-13", ord:31,
 deps:[],
 enun:String.raw`Sia $f:(a,b)\to\mathbb{R}$, $x_0\in(a,b)$. Se $x_0$ è un punto di estremo (locale) per $f$ e $f$ è derivabile in $x_0$, allora $f'(x_0)=0$.`,
 trap:String.raw`Il punto deve essere <b>interno</b>, e serve la derivabilità. Il viceversa è falso: $x^3$ ha $f'(0)=0$ ma non è un estremo.`,
 passi:[
  {s:"Mi limito al massimo (il minimo è simile)",
   f:String.raw`Sia $x_0$ punto di massimo. Per $|h|$ piccolo vale $f(x_0+h)\le f(x_0)$.`},
  {s:"Segno del rapporto incrementale: ≤0 se h>0, ≥0 se h<0",
   f:String.raw`Per $h>0$: $\frac{f(x_0+h)-f(x_0)}{h}\le0$ (numeratore $\le0$, denominatore $>0$). Per $h<0$: $\frac{f(x_0+h)-f(x_0)}{h}\ge0$ (numeratore $\le0$, denominatore $<0$).`},
  {s:"Derivabile ⇒ f′₊(x₀)=f′₋(x₀)=f′(x₀)",
   f:String.raw`Essendo $f$ derivabile in $x_0$, entrambi i limiti (destro e sinistro) esistono finiti e valgono $f'(x_0)$.`},
  {s:"Permanenza del segno: f′(x₀)≤0 e f′(x₀)≥0",
   f:String.raw`Per permanenza del segno $f'_+(x_0)\le0$ e $f'_-(x_0)\ge0$. Poiché coincidono, $f'(x_0)=0$. $\square$`}
 ]
},
{
 id:"am-rolle", mat:"AM1", code:"D21", titolo:"Teorema di Rolle", nota:"141_Teorema_di_Rolle", lez:"L18", data:"2026-11-13", ord:32,
 deps:["am-weier","am-fermat"],
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ continua in $[a,b]$, derivabile in $(a,b)$ e con $f(a)=f(b)$. Allora $\exists c\in(a,b)$ con $f'(c)=0$.`,
 trap:String.raw`Tutte e tre le ipotesi servono: $f(x)=|x|$ su $[-1,1]$ non è derivabile in $0$ e non c'è nessun punto a tangente orizzontale.`,
 passi:[
  {s:"Weierstrass: esistono M=max f e m=min f",
   f:String.raw`$f$ è continua su $[a,b]$, quindi per Weierstrass ha massimo $M$ e minimo $m$.`},
  {s:"Caso M=m: f è costante, quindi f′≡0",
   f:String.raw`Se $M=m$, $f$ è costante e $f'(x)=\lim\frac{0}{h}=0$ per ogni $x\in(a,b)$.`},
  {s:"Caso m<M: f(a)=f(b) ⇒ un estremo è assunto in un punto interno c",
   f:String.raw`Se $m<M$, poiché $f(a)=f(b)$, almeno uno tra $m$ e $M$ è assunto in un punto $c\in(a,b)$ (non può essere assunto solo agli estremi, dove i valori sono uguali).`},
  {s:"Fermat in c ⇒ f′(c)=0",
   f:String.raw`$c$ è un punto di estremo interno e $f$ è derivabile in $c$: per Fermat $f'(c)=0$. $\square$`}
 ]
},
{
 id:"am-lagrange", mat:"AM1", code:"D22", titolo:"Teorema del valor medio di Lagrange", nota:"142_Teorema_di_Lagrange", lez:"L18", data:"2026-11-13", ord:33,
 deps:["am-rolle"],
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ continua in $[a,b]$ e derivabile in $(a,b)$. Allora $\exists c\in(a,b)$ tale che $f'(c)=\dfrac{f(b)-f(a)}{b-a}$.`,
 trap:String.raw`Geometricamente: esiste un punto in cui la tangente è parallela alla corda per $(a,f(a))$ e $(b,f(b))$. Con $f(a)=f(b)$ si ritrova Rolle.`,
 passi:[
  {s:"Idea: tolgo a f la retta per gli estremi e uso Rolle",
   f:String.raw`Voglio ricondurmi a Rolle, quindi sottraggo a $f$ la retta passante per $(a,f(a))$ e $(b,f(b))$.`},
  {s:"Definisco g(x)=f(x)−[ (f(b)−f(a))/(b−a)·(x−a)+f(a) ]",
   f:String.raw`$$g(x)=f(x)-\Big(\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\Big)$$`},
  {s:"g continua su [a,b], derivabile su (a,b), g(a)=g(b)=0",
   f:String.raw`$g$ è continua perché lo è $f$, derivabile perché lo è $f$ (la retta è un polinomio di grado $\le1$), e $g(a)=0=g(b)$.`},
  {s:"Rolle su g ⇒ g′(c)=0 ⇒ f′(c)=(f(b)−f(a))/(b−a)",
   f:String.raw`Per Rolle $\exists c\in(a,b)$ con $g'(c)=0$, cioè $0=f'(c)-\frac{f(b)-f(a)}{b-a}$, da cui $f'(c)=\frac{f(b)-f(a)}{b-a}$. $\square$`}
 ]
},
{
 id:"am-costanti", mat:"AM1", code:"D23", titolo:"Caratterizzazione delle funzioni costanti", nota:"143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo", lez:"L18", data:"2026-11-13", ord:34,
 deps:["am-lagrange"],
 enun:String.raw`Sia $f:I\to\mathbb{R}$, $I$ intervallo. Allora $f$ è costante in $I$ se e solo se $f$ è derivabile in $I$ con $f'(x)=0$ per ogni $x\in I$.`,
 trap:String.raw`L'ipotesi "intervallo" è necessaria: $f=1$ su $(0,\infty)$ e $f=-1$ su $(-\infty,0)$ ha $f'\equiv0$ ma non è costante.`,
 passi:[
  {s:"(⇒) f costante ⇒ rapporto incrementale 0 ⇒ f′≡0",
   f:String.raw`Se $f\equiv\lambda$, $f'(x)=\lim_{h\to0}\frac{\lambda-\lambda}{h}=0$ per ogni $x\in I$.`},
  {s:"(⇐) Prendo x₁<x₂ in I: f è continua e derivabile su [x₁,x₂]",
   f:String.raw`Voglio $f(x_1)=f(x_2)$ per ogni $x_1<x_2$ in $I$. Poiché $[x_1,x_2]\subseteq I$ ($I$ intervallo) e $f$ è derivabile, quindi continua, su $[x_1,x_2]$, posso applicare Lagrange.`},
  {s:"Lagrange: f(x₂)−f(x₁)=f′(c)(x₂−x₁)",
   f:String.raw`Esiste $c\in(x_1,x_2)$ con $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$.`},
  {s:"f′(c)=0 ⇒ f(x₁)=f(x₂): f è costante",
   f:String.raw`Poiché $f'\equiv0$, $f(x_2)-f(x_1)=0$. Quindi $f$ è costante. $\square$`}
 ]
},
{
 id:"am-monot", mat:"AM1", code:"D23", titolo:"Test di monotonia", nota:"140_Test_di_Monotonia", lez:"L18-L19", data:"2026-11-13", ord:35,
 deps:["am-lagrange","am-derivcont"],
 enun:String.raw`Sia $f:(a,b)\to\mathbb{R}$ derivabile. Allora $f$ è crescente $\iff f'(x)\ge0$ per ogni $x$. Inoltre $f'(x)>0$ per ogni $x\Rightarrow f$ strettamente crescente.`,
 trap:String.raw`L'ultima implicazione non si inverte: $x^3$ è strettamente crescente ma $f'(0)=0$.`,
 passi:[
  {s:"Passo 1: f crescente ⇒ f′≥0 (segno del rapporto incrementale)",
   f:String.raw`Per $h>0$, $f(x+h)\ge f(x)$; per $h<0$, $f(x+h)\le f(x)$. In entrambi i casi $\frac{f(x+h)-f(x)}{h}\ge0$. Per permanenza del segno $f'(x)\ge0$.`},
  {s:"Passo 2: f′≥0 ⇒ Lagrange su [x₁,x₂]",
   f:String.raw`Siano $x_1<x_2$ in $(a,b)$. $f$ è derivabile, quindi continua, su $[x_1,x_2]$: per Lagrange $\exists c\in(x_1,x_2)$ con $f(x_2)-f(x_1)=f'(c)(x_2-x_1)$.`},
  {s:"f′(c)≥0 e x₂−x₁>0 ⇒ f(x₂)≥f(x₁): f crescente",
   f:String.raw`$f(x_2)-f(x_1)=\underbrace{f'(c)}_{\ge0}\underbrace{(x_2-x_1)}_{>0}\ge0$, quindi $f$ è crescente.`},
  {s:"Passo 3: f′>0 ⇒ stessa catena con disuguaglianza stretta",
   f:String.raw`Se $f'>0$ ovunque, nella stessa relazione $f'(c)>0$ e quindi $f(x_2)-f(x_1)>0$: $f$ è strettamente crescente. $\square$`}
 ]
},
{
 id:"am-peano", mat:"AM1", code:"D24", titolo:"Taylor con resto di Peano", nota:"168_Teorema_di_Taylor_con_Resto_di_Peano", lez:"L20-L21", data:"2026-11-20", ord:37,
 deps:["am-diffbl"],
 enun:String.raw`Sia $f$ derivabile $n$ volte in $x_0$, $n\ge1$. Allora per $x\to x_0$
$$f(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\big((x-x_0)^n\big).$$`,
 trap:String.raw`Il resto di Peano è un risultato <b>locale</b>: dice com'è $f-P_n$ vicino a $x_0$, non fornisce una stima esplicita dell'errore (per quella serve Lagrange).`,
 passi:[
  {s:"Induzione su n≥1. Base n=1: è la differenziabilità",
   f:String.raw`Per $n=1$ la tesi è $f(x)=f(x_0)+f'(x_0)(x-x_0)+o(x-x_0)$, cioè derivabile $\iff$ differenziabile (D19).`},
  {s:"Passo induttivo: assumo P(n−1) per ogni funzione derivabile n−1 volte",
   f:String.raw`Ipotesi: per ogni $g$ derivabile $n-1$ volte in $x_0$, $\displaystyle\lim_{x\to x_0}\frac{g(x)-\sum_{k=0}^{n-1}\frac{g^{(k)}(x_0)}{k!}(x-x_0)^k}{(x-x_0)^{n-1}}=0$. Sia $f$ derivabile $n$ volte, $n\ge2$.`},
  {s:"Il limite è 0/0: applico de l'Hôpital",
   f:String.raw`$\lim\frac{f(x)-P_n(x)}{(x-x_0)^n}$ è una forma $\frac00$. Per de l'Hôpital è uguale a $\lim\frac{f'(x)-P_n'(x)}{n(x-x_0)^{n-1}}$.`},
  {s:"P′ₙ è il polinomio di Taylor di f′ di ordine n−1",
   f:String.raw`Derivando termine a termine si ha $P_n'(x)=\sum_{j=0}^{n-1}\frac{(f')^{(j)}(x_0)}{j!}(x-x_0)^j$, il polinomio di Taylor di $f'$ di ordine $n-1$.`},
  {s:"Ipotesi induttiva su g=f′ ⇒ il limite vale 0/n=0",
   f:String.raw`$f'$ è derivabile $n-1$ volte in $x_0$: per $P(n-1)$ con $g=f'$ il limite è $0$, quindi $\lim\frac{f(x)-P_n(x)}{(x-x_0)^n}=\frac0n=0$. Per induzione la tesi vale per ogni $n\ge1$. $\square$`}
 ]
},
{
 id:"am-primitive", mat:"AM1", code:"D25", titolo:"Struttura dell'integrale indefinito", nota:"184_Caratterizzazione_delle_Primitive_su_un_Intervallo", lez:"L22", data:"2026-11-27", ord:40,
 deps:["am-costanti"],
 enun:String.raw`Sia $f:I\to\mathbb{R}$, $I$ intervallo. (1) Se $F$ è una primitiva di $f$ allora $F+c$ lo è, per ogni $c\in\mathbb{R}$. (2) Se $F_1,F_2$ sono primitive di $f$ in $I$, esiste $c\in\mathbb{R}$ con $F_1=F_2+c$ su $I$.`,
 trap:String.raw`Su un dominio che <b>non</b> è un intervallo (es. $1/x$ su $\mathbb{R}\setminus\{0\}$) le costanti possono essere diverse sulle due semirette.`,
 passi:[
  {s:"(1) (F+c)′=F′+0=f",
   f:String.raw`Per linearità della derivata $(F+c)'(x)=F'(x)+0=f(x)$ per ogni $x\in I$: $F+c$ è una primitiva.`},
  {s:"(2) Pongo G=F₁−F₂",
   f:String.raw`Siano $F_1,F_2$ primitive di $f$ in $I$ e definisco $G(x)=F_1(x)-F_2(x)$ su $I$.`},
  {s:"G′=f−f=0 su tutto l'intervallo I",
   f:String.raw`$G$ è derivabile e $G'(x)=F_1'(x)-F_2'(x)=f(x)-f(x)=0$ per ogni $x\in I$.`},
  {s:"Caratterizzazione delle costanti ⇒ G≡c ⇒ F₁=F₂+c",
   f:String.raw`$G$ è definita su un <b>intervallo</b> e ha derivata nulla: per il teorema di caratterizzazione delle funzioni costanti $G\equiv c$, cioè $F_1(x)=F_2(x)+c$ per ogni $x\in I$. $\square$`}
 ]
},
{
 id:"am-media", mat:"AM1", code:"D26", titolo:"Teorema della media integrale", nota:"206_Teorema_della_Media_Integrale", lez:"L23", data:"2026-12-02", ord:41,
 deps:["am-weier","am-valint"],
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ continua. Allora $\exists x_0\in[a,b]$ tale che $f(x_0)=\dfrac1{b-a}\displaystyle\int_a^bf(x)\,dx$.`,
 trap:String.raw`Il numero $\frac1{b-a}\int_a^bf$ è il <i>valor medio</i> di $f$ su $[a,b]$: il teorema dice che una funzione continua lo assume davvero.`,
 passi:[
  {s:"f continua ⇒ integrabile; Weierstrass: m=min f, M=max f",
   f:String.raw`$f$ continua è Riemann integrabile e per Weierstrass ha $m=\min_{[a,b]}f$, $M=\max_{[a,b]}f$, con $m\le f(x)\le M$.`},
  {s:"Monotonia dell'integrale: m(b−a)≤∫f≤M(b−a)",
   f:String.raw`Le costanti sono integrabili, quindi per la monotonia dell'integrale
$$m(b-a)=\int_a^bm\,dx\le\int_a^bf(x)\,dx\le\int_a^bM\,dx=M(b-a).$$`},
  {s:"Divido per b−a: la media sta in [m,M]",
   f:String.raw`Dividendo per $b-a>0$: $m\le\dfrac1{b-a}\int_a^bf(x)\,dx\le M$.`},
  {s:"Valori intermedi: Im f=[m,M] ⇒ la media è assunta",
   f:String.raw`Per il teorema dei valori intermedi $\operatorname{Im}f=[m,M]$, quindi esiste $x_0\in[a,b]$ con $f(x_0)=\frac1{b-a}\int_a^bf(x)\,dx$. $\square$`}
 ]
},
{
 id:"am-tfc1", mat:"AM1", code:"D27·I", titolo:"Teorema fondamentale del calcolo integrale I", nota:"207_Teorema_Fondamentale_del_Calcolo_Integrale_I", lez:"L23", data:"2026-12-02", ord:42,
 deps:["am-primitive"],
 noProof:true,
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ Riemann integrabile e dotata di una primitiva $F:[a,b]\to\mathbb{R}$. Allora $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`,
 trap:String.raw`Integrabilità ed esistenza di primitive sono indipendenti: la funzione a salto è integrabile ma non ha primitive. A lezione la dimostrazione è stata data per $f$ continua: vedi il TFC per funzioni continue (L25).`,
 passi:[]
},
{
 id:"am-tfccont", mat:"AM1", code:"D27", titolo:"Teorema fondamentale del calcolo integrale (funzioni continue)", nota:"233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue", lez:"L25", data:"2026-12-09", ord:48,
 deps:["am-media"],
 enun:String.raw`Se $f:[a,b]\to\mathbb{R}$ è continua e $x_0\in[a,b]$, allora $F(x)=\int_{x_0}^xf(t)\,dt$ è derivabile in ogni $x\in[a,b]$ e $F'(x)=f(x)$: $F$ è primitiva di $f$.`,
 trap:String.raw`Il cuore è la media integrale applicata su $[x,x+h]$: il punto $x_h$ dipende da $h$ e tende a $x$ per i carabinieri.`,
 passi:[
  {s:"Additività: rapporto incrementale = (1/h)∫ₓ^{x+h} f",
   f:String.raw`$\dfrac{F(x+h)-F(x)}h=\dfrac1h\Big(\int_{x_0}^{x+h}f-\int_{x_0}^xf\Big)=\dfrac1h\int_x^{x+h}f(t)\,dt$ (1), per l'additività sul dominio.`},
  {s:"h>0: media integrale ⇒ ∃xₕ∈[x,x+h] con f(xₕ)=(1/h)∫ₓ^{x+h} f",
   f:String.raw`$f$ continua: per il teorema della media integrale esiste $x_h\in[x,x+h]$ con $f(x_h)=\frac1h\int_x^{x+h}f(t)\,dt$ (2).`},
  {s:"x≤xₕ≤x+h ⇒ xₕ→x; f continua ⇒ f(xₕ)→f(x)",
   f:String.raw`Per i due carabinieri $x_h\to x$ per $h\to0^+$; per la continuità di $f$, $f(x_h)\to f(x)$ (3).`},
  {s:"Limite destro = f(x); analogamente il sinistro ⇒ F′(x)=f(x)",
   f:String.raw`$\lim_{h\to0^+}\frac{F(x+h)-F(x)}h\overset{(1),(2),(3)}{=}f(x)$; similmente da sinistra, quindi $F'(x)=f(x)\in\mathbb{R}$. $\square$`}
 ]
},
{
 id:"am-tfcprim", mat:"AM1", code:"Cor", titolo:"Primitive delle funzioni continue e G(b)−G(a)", nota:"234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale", lez:"L25", data:"2026-12-09", ord:49,
 deps:["am-tfccont","am-primitive"],
 enun:String.raw`Se $f:[a,b]\to\mathbb{R}$ è continua, ammette primitive, tutte e sole della forma $F(x)=\int_a^xf(t)\,dt+c$, e per ogni primitiva $G$ vale $\int_a^bf(t)\,dt=G(b)-G(a)$.`,
 trap:String.raw`È il TFC I per le funzioni continue: unisce TFC (esistenza di una primitiva) e la struttura dell'insieme delle primitive (D25).`,
 passi:[
  {s:"TFC: ∫ₐˣ f è una primitiva; D25: tutte le altre differiscono per una costante",
   f:String.raw`Per il TFC $x\mapsto\int_a^xf(t)\,dt$ è primitiva di $f$; per la caratterizzazione delle primitive su un intervallo, le primitive sono tutte e sole $\int_a^xf(t)\,dt+c$.`},
  {s:"G(x)=∫ₐˣ f + c ⇒ G(b)−G(a)=∫ₐᵇ f",
   f:String.raw`Se $G$ è primitiva, $G(x)=\int_a^xf+c$, quindi $G(b)-G(a)=\int_a^bf+c-(0+c)=\int_a^bf(t)\,dt$. $\square$`}
 ]
},
{
 id:"am-confrimpr", mat:"AM1", code:"D28", titolo:"Teorema del confronto per integrali impropri", nota:"223_Teorema_del_Confronto_per_Integrali_Impropri", lez:"L24", data:"2026-12-04", ord:47,
 deps:[],
 enun:String.raw`Siano $f,g:[a,b)\to\mathbb{R}$ ($b\in\mathbb{R}\cup\{+\infty\}$) integrabili in $[a,k]$ per ogni $k\in(a,b)$, con $0\le f(x)\le g(x)$ per $x\in[x_0,b)$. Allora $\int_a^bf$ e $\int_a^bg$ esistono in $\overline{\mathbb{R}}$ e: 1) se $\int_a^bg$ converge, converge $\int_a^bf$; 2) se $\int_a^bf$ diverge, diverge $\int_a^bg$. Se $a=x_0$: $0\le\int_a^bf\le\int_a^bg$.`,
 trap:String.raw`Serve il segno: $0\le f\le g$. Senza positività le funzioni integrali non sono monotone e il limite potrebbe non esistere.`,
 passi:[
  {s:"Riduco al caso a=x₀ e introduco F(k), G(k)",
   f:String.raw`Supponiamo $a=x_0$, cioè $0\le f\le g$ in $[a,b)$, e poniamo $F(k)=\int_a^kf(x)\,dx$, $G(k)=\int_a^kg(x)\,dx$ per $k\in(a,b)$.`},
  {s:"f,g≥0 ⇒ F, G crescenti; monotonia ⇒ 0≤F(k)≤G(k)",
   f:String.raw`Poiché $f,g\ge0$, $F$ e $G$ sono crescenti; per monotonia e positività dell'integrale di Riemann $0\le F(k)\le G(k)$ per ogni $k\in(a,b)$.`},
  {s:"Limiti di funzioni monotone ⇒ esistono ∫f e ∫g in R̄",
   f:String.raw`Per il teorema sui limiti di funzioni monotone esistono $\int_a^bf=\lim_{k\to b^-}F(k)$ e $\int_a^bg=\lim_{k\to b^-}G(k)$ in $\overline{\mathbb{R}}$.`},
  {s:"Punto 2: ∫f diverge e F≤G ⇒ confronto ⇒ ∫g diverge",
   f:String.raw`Se $\int_a^bf=+\infty$, essendo $F(k)\le G(k)$, per il teorema del confronto per limiti divergenti anche $\int_a^bg=+\infty$.`},
  {s:"Punto 1: ∫g converge ⇒ ∫g = sup G ⇒ F limitata ⇒ ∫f finito",
   f:String.raw`Se $\int_a^bg$ converge, $\int_a^bg=\sup_kG(k)\in\mathbb{R}$, quindi $0\le F(k)\le G(k)\le\int_a^bg$: $F$ è monotona e limitata, dunque $\int_a^bf=\lim_{k\to b^-}F(k)\in\mathbb{R}$.`},
  {s:"Permanenza del segno ⇒ 0≤∫f≤∫g",
   f:String.raw`Passando al limite in $0\le F(k)\le G(k)$ (permanenza del segno): $0\le\int_a^bf(x)\,dx\le\int_a^bg(x)\,dx$. $\square$`}
 ]
}
]);
