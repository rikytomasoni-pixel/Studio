// Teoremi AM1 (D15-D27) — contenuti ricavati dalle note del vault
window.TEOREMI = (window.TEOREMI || []).concat([
{
 id:"am-zeri", mat:"AM1", code:"D15", titolo:"Teorema degli zeri", nota:"111_Teorema_degli_Zeri", lez:"L15", data:"2026-11-04", ord:17,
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
 id:"am-valint", mat:"AM1", code:"D16", titolo:"Teorema dei valori intermedi", nota:"113_Teorema_dei_Valori_Intermedi", lez:"L16", data:"2026-11-06", ord:21,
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
 id:"am-weier", mat:"AM1", code:"D17", titolo:"Teorema di Weierstrass", nota:"112_Teorema_di_Weierstrass", lez:"L15-L16", data:"2026-11-04", ord:18,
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
 id:"am-derivcont", mat:"AM1", code:"D18", titolo:"Derivabile ⇒ continua", nota:"129_Derivabilita_e_Continuita", lez:"L17", data:"2026-11-11", ord:27,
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
 id:"am-diffbl", mat:"AM1", code:"D19", titolo:"Derivabile ⇔ differenziabile", nota:"127_Differenziabilita_e_Approssimazione_Lineare", lez:"L17", data:"2026-11-11", ord:24,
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
 id:"am-fermat", mat:"AM1", code:"D20", titolo:"Teorema di Fermat", nota:"137_Teorema_di_Fermat", lez:"L18", data:"2026-11-13", ord:33,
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
 id:"am-rolle", mat:"AM1", code:"D21", titolo:"Teorema di Rolle", nota:"141_Teorema_di_Rolle", lez:"L18", data:"2026-11-13", ord:34,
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
 id:"am-lagrange", mat:"AM1", code:"D22", titolo:"Teorema del valor medio di Lagrange", nota:"142_Teorema_di_Lagrange", lez:"L18", data:"2026-11-13", ord:35,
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
 id:"am-costanti", mat:"AM1", code:"D23", titolo:"Caratterizzazione delle funzioni costanti", nota:"143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo", lez:"L18", data:"2026-11-13", ord:36,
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
 id:"am-monot", mat:"AM1", code:"D23", titolo:"Test di monotonia", nota:"140_Test_di_Monotonia", lez:"L18-L19", data:"2026-11-13", ord:37,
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
 id:"am-peano", mat:"AM1", code:"D24", titolo:"Taylor con resto di Peano", nota:"168_Teorema_di_Taylor_con_Resto_di_Peano", lez:"L20-L21", data:"2026-11-20", ord:42,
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
 id:"am-primitive", mat:"AM1", code:"D25", titolo:"Struttura dell'integrale indefinito", nota:"184_Caratterizzazione_delle_Primitive_su_un_Intervallo", lez:"L22", data:"2026-11-27", ord:47,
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
 id:"am-media", mat:"AM1", code:"D26", titolo:"Teorema della media integrale", nota:"206_Teorema_della_Media_Integrale", lez:"L23", data:"2026-12-02", ord:51,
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
 id:"am-tfc1", mat:"AM1", code:"D27·I", titolo:"Teorema fondamentale del calcolo integrale I", nota:"207_Teorema_Fondamentale_del_Calcolo_Integrale_I", lez:"L23", data:"2026-12-02", ord:52,
 deps:["am-primitive"],
 noProof:true,
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ Riemann integrabile e dotata di una primitiva $F:[a,b]\to\mathbb{R}$. Allora $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`,
 trap:String.raw`Integrabilità ed esistenza di primitive sono indipendenti: la funzione a salto è integrabile ma non ha primitive. A lezione la dimostrazione è stata data per $f$ continua: vedi il TFC per funzioni continue (L25).`,
 passi:[]
},
{
 id:"am-tfccont", mat:"AM1", code:"D27", titolo:"Teorema fondamentale del calcolo integrale (funzioni continue)", nota:"233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue", lez:"L25", data:"2026-12-09", ord:61,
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
 id:"am-tfcprim", mat:"AM1", code:"Cor", titolo:"Primitive delle funzioni continue e G(b)−G(a)", nota:"234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale", lez:"L25", data:"2026-12-09", ord:62,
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
 id:"am-estremivar", mat:"AM1", code:"Cor", titolo:"Derivata di ∫ da α(x) a β(x)", nota:"236_Derivata_di_una_Funzione_Integrale_con_Estremi_Variabili", lez:"L25", data:"2026-12-09", ord:63,
 deps:["am-tfccont"],
 enun:String.raw`Se $f:\mathbb{R}\to\mathbb{R}$ è continua e $\alpha,\beta$ derivabili, $G(x)=\int_{\alpha(x)}^{\beta(x)}f(t)\,dt$ è derivabile e $G'(x)=\beta'(x)f(\beta(x))-\alpha'(x)f(\alpha(x))$.`,
 trap:String.raw`Si spezza l'integrale in un punto fisso $x_0$ e si usa la regola della catena.`,
 passi:[
  {s:"F(x)=∫_{x₀}^x f è derivabile con F′=f (TFC)",
   f:String.raw`Fissato $x_0$, $F(x)=\int_{x_0}^xf(t)\,dt$ è derivabile con $F'=f$.`},
  {s:"G(x)=F(β(x))−F(α(x)) (additività)",
   f:String.raw`$G(x)=\int_{x_0}^{\beta(x)}f-\int_{x_0}^{\alpha(x)}f=F(\beta(x))-F(\alpha(x))$.`},
  {s:"Regola della catena",
   f:String.raw`$G'(x)=\beta'(x)F'(\beta(x))-\alpha'(x)F'(\alpha(x))=\beta'(x)f(\beta(x))-\alpha'(x)f(\alpha(x))$. $\square$`}
 ]
},
{
 id:"am-confrimpr", mat:"AM1", code:"D28", titolo:"Teorema del confronto per integrali impropri", nota:"223_Teorema_del_Confronto_per_Integrali_Impropri", lez:"L24", data:"2026-12-04", ord:60,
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
},
{
 id:"am-unicita", mat:"AM1", code:"Teo", titolo:"Unicità del limite (funzioni)", nota:"85_Teorema_di_Unicita_del_Limite", lez:"L13", data:"2026-10-23", ord:9,
 deps:[],
 enun:String.raw`Data $f:I\subseteq\mathbb{R}\to\mathbb{R}$ e $x_0\in\overline{\mathbb{R}}$ punto di accumulazione per $I$, se esiste $\lim_{x\to x_0}f(x)=\ell\in\overline{\mathbb{R}}$ allora tale limite è unico.`,
 trap:String.raw`Si passa dalla definizione successionale: tutto si riduce all'unicità del limite per successioni.`,
 passi:[
  {s:"Per assurdo: due limiti ℓ₁≠ℓ₂",
   f:String.raw`Per assurdo esistono $\ell_1\ne\ell_2$ in $\overline{\mathbb{R}}$ con $\lim_{x\to x_0}f(x)=\ell_1$ e $\lim_{x\to x_0}f(x)=\ell_2$.`},
  {s:"Definizione successionale: per ogni xₙ→x₀ (xₙ≠x₀) f(xₙ)→ℓ₁ e f(xₙ)→ℓ₂",
   f:String.raw`Per ogni successione $\{x_n\}\subset I$ con $x_n\ne x_0$ e $x_n\to x_0$ deve essere contemporaneamente $\lim f(x_n)=\ell_1$ e $\lim f(x_n)=\ell_2$.`},
  {s:"Assurdo per l'unicità del limite delle successioni",
   f:String.raw`Ciò contraddice l'unicità del limite per successioni. $\square$`}
 ]
},
{
 id:"am-algcont", mat:"AM1", code:"Teo", titolo:"Algebra delle funzioni continue", nota:"103_Algebra_delle_Funzioni_Continue", lez:"L15", data:"2026-11-04", ord:13,
 deps:[],
 enun:String.raw`Se $f,g$ sono continue in $x_0$, allora sono continue in $x_0$ anche $f\pm g$, $f\cdot g$, $f/g$ (se $g(x_0)\ne0$) e $f^\alpha$ (se ben definita in un intorno di $x_0$).`,
 trap:String.raw`Non c'è nulla di nuovo da dimostrare: i limiti esistono e sono finiti, quindi si applica l'algebra dei limiti.`,
 passi:[
  {s:"Continuità ⇒ i limiti esistono finiti: ℓ₁=f(x₀), ℓ₂=g(x₀)",
   f:String.raw`$\ell_1=\lim_{x\to x_0}f(x)=f(x_0)\in\mathbb{R}$ e $\ell_2=\lim_{x\to x_0}g(x)=g(x_0)\in\mathbb{R}$.`},
  {s:"Algebra dei limiti ⇒ tesi",
   f:String.raw`Per l'algebra dei limiti $\lim(f\pm g)=\ell_1\pm\ell_2=f(x_0)\pm g(x_0)$, e così per prodotto, quoziente ($g(x_0)\ne0$) e potenza. $\square$`}
 ]
},
{
 id:"am-compcont", mat:"AM1", code:"Cor", titolo:"Continuità della funzione composta", nota:"105_Continuita_della_Funzione_Composta", lez:"L15", data:"2026-11-04", ord:14,
 deps:[],
 enun:String.raw`Se $g$ è continua in $x_0$ e $f$ è continua in $t_0=g(x_0)$, allora $f\circ g$ è definita in un intorno di $x_0$ ed è continua in $x_0$: $\lim_{x\to x_0}f(g(x))=f(g(x_0))$.`,
 trap:String.raw`Serve la continuità di $f$ in $t_0$: è quella che permette di "portare il limite dentro" $f$.`,
 passi:[
  {s:"Cambio di variabile t=g(x), con t→t₀=g(x₀)",
   f:String.raw`Per il teorema di cambio di variabile, poiché $g(x)\to g(x_0)=t_0$: $\lim_{x\to x_0}f(g(x))\overset{t=g(x)}{=}\lim_{t\to t_0}f(t)$.`},
  {s:"f continua in t₀ ⇒ il limite vale f(t₀)=f(g(x₀))",
   f:String.raw`$\lim_{t\to t_0}f(t)=f(t_0)=f(g(x_0))$. $\square$`}
 ]
},
{
 id:"am-asint", mat:"AM1", code:"Prop", titolo:"Proprietà dell'asintotico (funzioni)", nota:"107_Proprieta_degli_Asintotici_per_Funzioni", lez:"L15", data:"2026-11-04", ord:15,
 deps:[],
 enun:String.raw`1) Se $f_1\sim f_2$ e $g_1\sim g_2$ per $x\to x_0$, allora $f_1g_1\sim f_2g_2$, $\frac{f_1}{g_1}\sim\frac{f_2}{g_2}$, $f_1^\alpha\sim f_2^\alpha$. 2) Se $f\sim g$, allora $\lim f$ esiste in $\overline{\mathbb{R}}$ se e solo se esiste $\lim g$, e in tal caso sono uguali.`,
 trap:String.raw`L'asintotico NON passa a somme, differenze, logaritmi ed esponenziali.`,
 passi:[
  {s:"Prodotto: (f₁g₁)/(f₂g₂)=(f₁/f₂)(g₁/g₂)→1·1",
   f:String.raw`$\dfrac{f_1g_1}{f_2g_2}=\Big(\dfrac{f_1}{f_2}\Big)\Big(\dfrac{g_1}{g_2}\Big)\to1\cdot1=1$, quindi $f_1g_1\sim f_2g_2$.`},
  {s:"Quoziente e potenza allo stesso modo",
   f:String.raw`$\dfrac{f_1/g_1}{f_2/g_2}=\Big(\dfrac{f_1}{f_2}\Big)\Big(\dfrac{g_1}{g_2}\Big)^{-1}\to1$ e $\dfrac{f_1^\alpha}{f_2^\alpha}=\Big(\dfrac{f_1}{f_2}\Big)^\alpha\to1$.`},
  {s:"Punto 2: f=(f/g)·g, con f/g→1",
   f:String.raw`Scrivo $f(x)=\dfrac{f(x)}{g(x)}\cdot g(x)$. Se $g\to\ell\in\overline{\mathbb{R}}$, per l'algebra dei limiti $f\to1\cdot\ell=\ell$.`},
  {s:"Scambio i ruoli di f e g ⇒ «se e solo se»",
   f:String.raw`Invertendo $f$ e $g$: se $f\to\ell$ allora $g\to\ell$. $\square$`}
 ]
},
{
 id:"am-sinx", mat:"AM1", code:"Lim", titolo:"Limite notevole sin x / x", nota:"108_Limiti_Notevoli_di_Funzioni", lez:"L17", data:"2026-11-11", ord:25,
 deps:[],
 enun:String.raw`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$.`,
 trap:String.raw`La disuguaglianza $\sin x\le x\le\tan x$ vale per $x\in[0,\pi/2)$: per $x<0$ si usa che $\frac{\sin x}{x}$ è pari.`,
 passi:[
  {s:"Dalla figura: 0≤sin x≤x≤tan x per x∈[0,π/2)",
   f:String.raw`Con $\overline{OP}=1$, $\overline{PH}=\sin x$, $\overline{TA}=\tan x$, $\widehat{PA}=x$: $0\le\sin x\le x\le\tan x$ per $x\in[0,\frac\pi2)$.`},
  {s:"Divido per sin x>0: cos x ≤ sin x/x ≤ 1",
   f:String.raw`Dividendo per $\sin x>0$ e usando $\tan x=\frac{\sin x}{\cos x}$: $\cos x\le\dfrac{\sin x}{x}\le1$ per $x\in(0,\frac\pi2)$.`},
  {s:"Parità ⇒ la stessa stima vale in (−π/2,π/2)∖{0}",
   f:String.raw`$\frac{\sin x}{x}$ è pari, quindi $\cos x\le\frac{\sin x}{x}\le1$ in $(-\frac\pi2,\frac\pi2)\setminus\{0\}$.`},
  {s:"Carabinieri con cos x→1",
   f:String.raw`Poiché $\cos x\to1$ per $x\to0$, per il teorema del confronto $\lim_{x\to0}\frac{\sin x}{x}=1$. $\square$`}
 ]
},
{
 id:"am-cosx", mat:"AM1", code:"Lim", titolo:"Limite notevole (1 − cos x) / x²", nota:"108_Limiti_Notevoli_di_Funzioni", lez:"L17", data:"2026-11-11", ord:26,
 deps:["am-sinx"],
 enun:String.raw`$\displaystyle\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$.`,
 trap:String.raw`Si riconduce a $\frac{\sin t}{t}\to1$ con il cambio di variabile $t=\frac x2$ (oppure moltiplicando per il coniugato).`,
 passi:[
  {s:"Bisezione: cos x = 1 − 2 sin²(x/2)",
   f:String.raw`$\dfrac{1-\cos x}{x^2}=\dfrac{2\sin^2\frac x2}{x^2}=2\cdot\dfrac{\sin\frac x2}{\frac x2}\cdot\dfrac{\sin\frac x2}{\frac x2}\cdot\dfrac14$.`},
  {s:"sin(x/2)/(x/2)→1 (cambio di variabile t=x/2) ⇒ 2·1·1·¼=½",
   f:String.raw`Con $t=\frac x2\to0$, $\frac{\sin t}{t}\to1$, quindi il limite vale $2\cdot1\cdot1\cdot\frac14=\frac12$. $\square$`}
 ]
},
{
 id:"am-limlog", mat:"AM1", code:"Lim", titolo:"Limiti notevoli di log, esponenziale e potenza", nota:"108_Limiti_Notevoli_di_Funzioni", lez:"L16", data:"2026-11-06", ord:23,
 deps:[],
 enun:String.raw`$\displaystyle\lim_{x\to0}\frac{\log(1+x)}{x}=1,\quad\lim_{x\to0}\frac{e^x-1}{x}=1,\quad\lim_{x\to0}\frac{(1+x)^\alpha-1}{x}=\alpha\ \ (\alpha\in\mathbb{R})$.`,
 trap:String.raw`Tutto discende dal limite di Nepero $\lim_{x\to\pm\infty}(1+\frac1x)^x=e$, enunciato ma non dimostrato, più cambi di variabile.`,
 passi:[
  {s:"Nepero: (1+1/t)ᵗ→e per t→±∞",
   f:String.raw`Per la definizione successionale, $\lim_{x\to\pm\infty}(1+\frac1x)^x=e$ equivale a $(1+\frac1{c_n})^{c_n}\to e$ per ogni $c_n\to\pm\infty$ (risultato enunciato con la definizione di $e$).`},
  {s:"log continuo ⇒ t·log(1+1/t)→1; con x=1/t: log(1+x)/x→1",
   f:String.raw`$\log$ è continua, quindi $t\log(1+\frac1t)\to\log e=1$. Con $x=\frac1t$: $\lim_{x\to0^\pm}\frac{\log(1+x)}{x}=1$.`},
  {s:"t=eˣ−1 ⇒ (eˣ−1)/x = t/log(1+t)→1",
   f:String.raw`Con $e^x-1=t$, $x=\log(1+t)$: $\lim_{x\to0}\frac{e^x-1}{x}=\lim_{t\to0}\Big(\frac{\log(1+t)}{t}\Big)^{-1}=1$.`},
  {s:"(1+x)^α−1 = e^{α log(1+x)}−1: spezzo e uso i due limiti precedenti",
   f:String.raw`Per $\alpha\ne0$: $\dfrac{(1+x)^\alpha-1}{x}=\dfrac{e^{\alpha\log(1+x)}-1}{\alpha\log(1+x)}\cdot\dfrac{\alpha\log(1+x)}{x}\to1\cdot\alpha\cdot1=\alpha$ (con $t=\alpha\log(1+x)\to0$). Ovvio se $\alpha=0$. $\square$`}
 ]
},
{
 id:"am-gerarchia", mat:"AM1", code:"Teo", titolo:"Gerarchia degli infiniti (funzioni)", nota:"109_Gerarchia_degli_Infiniti_per_Funzioni", lez:"L15-L19", data:"2026-11-04", ord:16,
 deps:[],
 enun:String.raw`Siano $a>1$, $\alpha,\beta>0$. Allora per $x\to+\infty$: $(\log_ax)^\alpha=o(x^\beta)$ e $x^\beta=o(a^x)$.`,
 trap:String.raw`De l'Hôpital si usa solo sui casi base $x/e^{\beta x}$ e $\log_ax/x^\beta$; le potenze si gestiscono con la continuità di $t\mapsto t^\alpha$.`,
 passi:[
  {s:"Passo 1: x/e^{βx}→0 (de l'Hôpital una volta)",
   f:String.raw`$\lim_{x\to+\infty}\frac{x}{e^{\beta x}}\overset{H}{=}\lim\frac{1}{\beta e^{\beta x}}=0$ per ogni $\beta>0$.`},
  {s:"Passo 2: x^α/aˣ = (x/e^{(log a/α)x})^α → 0^α = 0",
   f:String.raw`$\dfrac{x^\alpha}{a^x}=\Big(\dfrac{x}{e^{\frac{\log a}{\alpha}x}}\Big)^\alpha$; per il passo 1 con $\beta=\frac{\log a}\alpha>0$ e la continuità di $t^\alpha$, tende a $0^\alpha=0$.`},
  {s:"Passo 3: log_a x / x^β → 0 (de l'Hôpital)",
   f:String.raw`$\lim\frac{\log_ax}{x^\beta}\overset{H}{=}\lim\frac{\log_ae\cdot\frac1x}{\beta x^{\beta-1}}=\lim\frac{\log_ae}{\beta}\cdot\frac1{x^\beta}=0$.`},
  {s:"Passo 4: (log_a x)^α / x^γ = (log_a x / x^{γ/α})^α → 0",
   f:String.raw`$\dfrac{(\log_ax)^\alpha}{x^\gamma}=\Big(\dfrac{\log_ax}{x^{\gamma/\alpha}}\Big)^\alpha\to0^\alpha=0$ per il passo 3 con $\beta=\frac\gamma\alpha$. $\square$`}
 ]
},
{
 id:"am-immagine", mat:"AM1", code:"Cor", titolo:"Immagine di una funzione continua su [a,b]", nota:"114_Immagine_di_una_Funzione_Continua_su_un_Intervallo_Chiuso", lez:"L16", data:"2026-11-06", ord:22,
 deps:["am-weier","am-valint"],
 enun:String.raw`Se $f:[a,b]\to\mathbb{R}$ è continua, allora $\operatorname{Im}f=[m,M]$ con $m=\min_{[a,b]}f$ e $M=\max_{[a,b]}f$.`,
 trap:String.raw`Weierstrass dà gli estremi (assunti), i valori intermedi danno tutto ciò che sta in mezzo.`,
 passi:[
  {s:"Weierstrass: esistono m=f(x_m) e M=f(x_M)",
   f:String.raw`Per Weierstrass esistono $m=\min f=f(x_m)$ e $M=\max f=f(x_M)$ con $x_m,x_M\in[a,b]$: in particolare $m,M\in\operatorname{Im}f$ e $m=\inf f$, $M=\sup f$, quindi $\operatorname{Im}f\subseteq[m,M]$.`},
  {s:"Valori intermedi: ogni y∈[m,M] è assunto ⇒ Im f=[m,M]",
   f:String.raw`Per il teorema dei valori intermedi ogni valore tra $m$ e $M$ è assunto, quindi $[m,M]=\operatorname{Im}f$. $\square$`}
 ]
},
{
 id:"am-prolung", mat:"AM1", code:"Teo", titolo:"Prolungamento della derivata prima", nota:"148_Teorema_di_Prolungamento_della_Derivata_Prima", lez:"L19", data:"2026-11-18", ord:38,
 deps:["am-lagrange"],
 enun:String.raw`Sia $f:[a,b)\to\mathbb{R}$ continua in $[a,b)$ e derivabile in $(a,b)$, e supponiamo esista $m=\lim_{x\to a^+}f'(x)\in\overline{\mathbb{R}}$. Allora esiste $f'_+(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}h=m$.`,
 trap:String.raw`Serve la continuità di $f$ in $a$ (per applicare Lagrange su $[a,a+h]$); il punto $c_h$ dipende da $h$.`,
 passi:[
  {s:"h>0 piccolo: f continua in [a,a+h], derivabile in (a,a+h)",
   f:String.raw`Per $h>0$ con $a+h\in(a,b)$, $f$ è continua in $[a,a+h]\subset[a,b)$ e derivabile in $(a,a+h)$.`},
  {s:"Lagrange: ∃c_h∈(a,a+h) con rapporto incrementale = f′(c_h)",
   f:String.raw`Per Lagrange esiste $c_h\in(a,a+h)$ con $\dfrac{f(a+h)-f(a)}{h}=f'(c_h)$.`},
  {s:"a<c_h<a+h ⇒ c_h→a⁺ (carabinieri)",
   f:String.raw`Per il teorema dei due carabinieri $c_h\to a^+$ per $h\to0^+$.`},
  {s:"Cambio di variabile t=c_h ⇒ il limite è m",
   f:String.raw`$\lim_{h\to0^+}\frac{f(a+h)-f(a)}h=\lim_{h\to0^+}f'(c_h)\overset{t=c_h}{=}\lim_{t\to a^+}f'(t)=m$. $\square$`}
 ]
},
{
 id:"am-discder", mat:"AM1", code:"Cor", titolo:"Discontinuità della funzione derivata", nota:"151_Discontinuita_della_Funzione_Derivata", lez:"L19", data:"2026-11-18", ord:39,
 deps:["am-prolung"],
 enun:String.raw`Sia $I$ intervallo e $f$ derivabile in ogni punto di $I$. Allora $f':I\to\mathbb{R}$ può avere solo discontinuità di II specie (niente discontinuità eliminabili né a salto).`,
 trap:String.raw`Esempio di discontinuità di II specie: $x^2\sin\frac1x$, dove $f'$ contiene $\cos\frac1x$ che non ha limite.`,
 passi:[
  {s:"Se esistono i limiti destro/sinistro di f′, per il prolungamento valgono f′₊(x₀), f′₋(x₀)",
   f:String.raw`Se esistono $\lim_{x\to x_0^\pm}f'(x)$, per il teorema di prolungamento coincidono con $f'_\pm(x_0)$; se $x_0$ è interno, con $f'(x_0)$.`},
  {s:"Quindi niente eliminabili (limiti uguali ma ≠f′(x₀))",
   f:String.raw`Non può accadere che i limiti esistano finiti e uguali ma diversi da $f'(x_0)$.`},
  {s:"E niente salti (limiti finiti diversi)",
   f:String.raw`Né che esistano finiti ma diversi tra loro. Restano solo discontinuità di II specie. $\square$`}
 ]
},
{
 id:"am-eulero", mat:"AM1", code:"Teo", titolo:"Formula di Eulero", nota:"180_Esponenziale_Complesso_e_Formula_di_Eulero", lez:"L21", data:"2026-11-25", ord:43,
 deps:[],
 enun:String.raw`Con $e^z=\sum_{k=0}^\infty\frac{z^k}{k!}$ (serie assolutamente convergente in $\mathbb{C}$): $e^{i\theta}=\cos\theta+i\sin\theta$ per ogni $\theta\in\mathbb{R}$.`,
 trap:String.raw`Separare termini pari e dispari è lecito solo perché la serie converge assolutamente.`,
 passi:[
  {s:"Scrivo e^{iθ} come serie",
   f:String.raw`$e^{i\theta}=\sum_{k=0}^\infty\frac{(i\theta)^k}{k!}=\sum_{k=0}^\infty\frac{i^k\theta^k}{k!}$.`},
  {s:"Convergenza assoluta ⇒ separo indici pari (k=2j) e dispari (k=2j+1)",
   f:String.raw`Poiché la serie converge assolutamente: $e^{i\theta}=\sum_j\frac{i^{2j}\theta^{2j}}{(2j)!}+\sum_j\frac{i^{2j+1}\theta^{2j+1}}{(2j+1)!}$.`},
  {s:"i^{2j}=(−1)ʲ, i^{2j+1}=i(−1)ʲ ⇒ serie di cos e sin",
   f:String.raw`$e^{i\theta}=\sum_j(-1)^j\frac{\theta^{2j}}{(2j)!}+i\sum_j(-1)^j\frac{\theta^{2j+1}}{(2j+1)!}=\cos\theta+i\sin\theta$. $\square$`}
 ]
},
{
 id:"am-parti", mat:"AM1", code:"Prop", titolo:"Integrazione per parti", nota:"189_Integrazione_per_Parti", lez:"L22", data:"2026-11-27", ord:49,
 deps:["am-primitive"],
 enun:String.raw`Siano $f,g$ derivabili nell'intervallo $I$. Allora $\int f'g\,dx=fg-\int fg'\,dx$: se $H$ è primitiva di $fg'$ in $I$, allora $fg-H$ è primitiva di $f'g$.`,
 trap:String.raw`È solo la regola del prodotto letta al contrario.`,
 passi:[
  {s:"fg−H è derivabile; derivo con la regola del prodotto",
   f:String.raw`$(fg-H)'(x)=f'(x)g(x)+f(x)g'(x)-H'(x)$.`},
  {s:"H′=fg′ ⇒ resta f′g ⇒ fg−H è primitiva di f′g",
   f:String.raw`Poiché $H'=fg'$: $(fg-H)'=f'g$ in $I$, quindi per definizione $fg-H$ è primitiva di $f'g$. $\square$`}
 ]
},
{
 id:"am-sostit", mat:"AM1", code:"Prop", titolo:"Integrazione per sostituzione", nota:"190_Integrazione_per_Sostituzione", lez:"L22", data:"2026-11-27", ord:50,
 deps:["am-primitive"],
 enun:String.raw`Sia $f:I\to\mathbb{R}$ e $\psi:J\to I$ derivabile ($I,J$ intervalli). Se $F$ è primitiva di $f$ in $I$, allora $F\circ\psi$ è primitiva di $(f\circ\psi)\psi'$ in $J$: $\int f(\psi(t))\psi'(t)\,dt=\int f(x)\,dx$ con $x=\psi(t)$.`,
 trap:String.raw`Per tornare indietro (sostituzione "inversa") serve $\psi$ invertibile con $\psi'\ne0$.`,
 passi:[
  {s:"F∘ψ è derivabile; regola della catena",
   f:String.raw`$(F\circ\psi)'(t)=F'(\psi(t))\,\psi'(t)$ per ogni $t\in J$.`},
  {s:"F′=f ⇒ (F∘ψ)′=(f∘ψ)ψ′ ⇒ primitiva",
   f:String.raw`Poiché $F'=f$: $(F\circ\psi)'(t)=f(\psi(t))\psi'(t)$, quindi $F\circ\psi$ è primitiva di $(f\circ\psi)\psi'$ in $J$. $\square$`}
 ]
},
{
 id:"am-dirichlet", mat:"AM1", code:"Prop", titolo:"Funzione di Dirichlet: nessun limite", nota:"95_Funzione_di_Dirichlet", lez:"L14", data:"2026-10-28", ord:10,
 deps:["am-unicita"],
 enun:String.raw`Sia $f(x)=1$ se $x\in\mathbb{Q}$ e $f(x)=0$ se $x\in\mathbb{R}\setminus\mathbb{Q}$. Allora per ogni $x_0\in\overline{\mathbb{R}}$ non esiste $\lim_{x\to x_0}f(x)$; in particolare $f$ è discontinua in ogni punto di $\mathbb{R}$.`,
 trap:String.raw`Il trucco è la definizione successionale: basta trovare due successioni che tendono a $x_0$ lungo le quali $f$ ha limiti diversi.`,
 passi:[
  {s:"Uso la definizione successionale di limite",
   f:String.raw`Per mostrare che il limite non esiste basta esibire due successioni $x_n\to x_0$, $z_n\to x_0$ (con $x_n,z_n\ne x_0$) per cui $f(x_n)$ e $f(z_n)$ hanno limiti diversi.`},
  {s:"Densità: xₙ razionali e zₙ irrazionali che tendono a x₀",
   f:String.raw`Poiché $\mathbb{Q}$ e $\mathbb{R}\setminus\mathbb{Q}$ sono densi in $\mathbb{R}$, esistono $x_n\in\mathbb{Q}$ e $z_n\in\mathbb{R}\setminus\mathbb{Q}$, diversi da $x_0$, con $\lim x_n=\lim z_n=x_0$.`},
  {s:"f(xₙ)=1 e f(zₙ)=0 per ogni n",
   f:String.raw`Per definizione di $f$: $f(x_n)=1$ e $f(z_n)=0$ per ogni $n\ge1$.`},
  {s:"Limiti diversi lungo le due successioni ⇒ il limite non esiste",
   f:String.raw`$\lim f(x_n)=1\ne0=\lim f(z_n)$, quindi $\nexists\lim_{x\to x_0}f(x)$ per ogni $x_0\in\overline{\mathbb{R}}$. In particolare $f$ non è continua in nessun punto. $\square$`}
 ]
},
{
 id:"am-linind", mat:"AM1", code:"Prop", titolo:"Linearità dell'integrale indefinito", nota:"188_Linearita_dell_Integrale_Indefinito", lez:"L22", data:"2026-11-27", ord:48,
 deps:["am-primitive"],
 enun:String.raw`Se $F,G$ sono primitive di $f,g$ in $I$ e $\alpha,\beta\in\mathbb{R}$, allora $\alpha F+\beta G$ è primitiva di $\alpha f+\beta g$ in $I$, cioè
$$\int(\alpha f+\beta g)\,dx=\alpha\int f\,dx+\beta\int g\,dx.$$`,
 trap:String.raw`È una conseguenza diretta della linearità della derivata.`,
 passi:[
  {s:"Prendo F, G primitive di f, g e α, β reali",
   f:String.raw`Siano $F,G$ primitive di $f,g$ in $I$ e $\alpha,\beta\in\mathbb{R}$. Allora $\alpha F+\beta G$ è derivabile in $I$.`},
  {s:"Linearità della derivata: (αF+βG)′=αf+βg",
   f:String.raw`$(\alpha F+\beta G)'(x)=\alpha F'(x)+\beta G'(x)=\alpha f(x)+\beta g(x)$ per ogni $x\in I$.`},
  {s:"Per definizione αF+βG è primitiva di αf+βg",
   f:String.raw`Per definizione di primitiva, $\alpha F+\beta G$ è primitiva di $\alpha f+\beta g$ in $I$. $\square$`}
 ]
}
]);
