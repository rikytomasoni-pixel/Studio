// Teoremi AM1 (D15-D27) — contenuti ricavati dalle note del vault
window.TEOREMI = (window.TEOREMI || []).concat([
{
 id:"am-zeri", mat:"AM1", code:"D15", titolo:"Teorema degli zeri", nota:"111_Teorema_degli_Zeri", lez:"L15",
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
 id:"am-valint", mat:"AM1", code:"D16", titolo:"Teorema dei valori intermedi", nota:"113_Teorema_dei_Valori_Intermedi", lez:"L16",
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
 id:"am-weier", mat:"AM1", code:"D17", titolo:"Teorema di Weierstrass", nota:"112_Teorema_di_Weierstrass", lez:"L15-L16",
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
 id:"am-derivcont", mat:"AM1", code:"D18", titolo:"Derivabile ⇒ continua", nota:"129_Derivabilita_e_Continuita", lez:"L17",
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
 id:"am-diffbl", mat:"AM1", code:"D19", titolo:"Derivabile ⇔ differenziabile", nota:"127_Differenziabilita_e_Approssimazione_Lineare", lez:"L17",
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
 id:"am-fermat", mat:"AM1", code:"D20", titolo:"Teorema di Fermat", nota:"137_Teorema_di_Fermat", lez:"L18",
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
 id:"am-rolle", mat:"AM1", code:"D21", titolo:"Teorema di Rolle", nota:"141_Teorema_di_Rolle", lez:"L18",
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
 id:"am-lagrange", mat:"AM1", code:"D22", titolo:"Teorema del valor medio di Lagrange", nota:"142_Teorema_di_Lagrange", lez:"L18",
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
 id:"am-costanti", mat:"AM1", code:"D23", titolo:"Caratterizzazione delle funzioni costanti", nota:"143_Caratterizzazione_delle_Funzioni_Costanti_su_un_Intervallo", lez:"L18",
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
 id:"am-monot", mat:"AM1", code:"D23", titolo:"Test di monotonia", nota:"140_Test_di_Monotonia", lez:"L18-L19",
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
 id:"am-peano", mat:"AM1", code:"D24", titolo:"Taylor con resto di Peano", nota:"168_Teorema_di_Taylor_con_Resto_di_Peano", lez:"L20-L21",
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
 id:"am-primitive", mat:"AM1", code:"D25", titolo:"Struttura dell'integrale indefinito", nota:"184_Caratterizzazione_delle_Primitive_su_un_Intervallo", lez:"L22",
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
 id:"am-media", mat:"AM1", code:"D26", titolo:"Teorema della media integrale", nota:"206_Teorema_della_Media_Integrale", lez:"L23",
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
 id:"am-tfc1", mat:"AM1", code:"D27", titolo:"Teorema fondamentale del calcolo integrale I", nota:"207_Teorema_Fondamentale_del_Calcolo_Integrale_I", lez:"L23",
 deps:["am-primitive"],
 noProof:true,
 enun:String.raw`Sia $f:[a,b]\to\mathbb{R}$ Riemann integrabile e dotata di una primitiva $F:[a,b]\to\mathbb{R}$. Allora $\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`,
 trap:String.raw`Integrabilità ed esistenza di primitive sono indipendenti: la funzione a salto è integrabile ma non ha primitive. A lezione la dimostrazione è stata data solo per $f$ continua, nel TFCI II.`,
 passi:[]
},
{
 id:"am-confrimpr", mat:"AM1", code:"D28", titolo:"Teorema del confronto per integrali impropri", nota:"223_Teorema_del_Confronto_per_Integrali_Impropri", lez:"L24",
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
