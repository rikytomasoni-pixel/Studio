---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
  - confronto-asintotico
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 4-7)"
---

# Esempio: $\int_0^\infty\frac{e^x\sin(e^{-2x})}{\sqrt[3]{(x-1)^2}}\,dx$ (confronto asintotico)

$$\int_0^\infty\frac{e^x\sin(e^{-2x})}{\sqrt[3]{(x-1)^2}}\,dx\qquad f(x)=\frac{e^x\sin(e^{-2x})}{\sqrt[3]{(x-1)^2}}$$

$f:[0,1)\cup(1,\infty)\to\mathbb{R}$ continua, Riemann integrabile in $[h,k]$, purché tale intervallo non contenga $1$.

![[AsintotoVerticaleInUnoEsempioL25.png]]

Si spezza l'integrale nei punti singolari ($1$ e $+\infty$), usando un punto intermedio ($18$):
$$\int_0^\infty f(x)\,dx=\underbrace{\int_0^1f(x)\,dx}_{\lim_{k\to1^-}\int_0^kf(x)\,dx}+\underbrace{\int_1^{18}f(x)\,dx}_{\lim_{h\to1^+}\int_h^{18}f(x)\,dx}+\underbrace{\int_{18}^{+\infty}f(x)\,dx}_{\lim_{k\to\infty}\int_{18}^kf(x)\,dx}$$
se esiste in $\overline{\mathbb{R}}$. Essendo $f\ge0$ sul suo dominio e continua, tale integrale esiste sicuramente in $\overline{\mathbb{R}}$ ([[222_Integrale_Improprio_di_Funzioni_Positive]]).

**Per $x\to1^-$:**
$$f(x)\sim\frac{e\,\sin(e^{-2})}{(x-1)^{2/3}}=g(x)$$
Poiché $\int_0^1\frac{1}{(x-1)^{2/3}}\,dx$ converge (ha lo stesso carattere di $\int_{-1}^0\frac1{t^{2/3}}\,dt$, che converge), per il [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri|criterio del confronto asintotico]] converge anche $\int_0^1f(x)\,dx$.

**Per $x\to1^+$:**
$$f(x)\sim\frac{e\,\sin(e^{-2})}{(x-1)^{2/3}}=g(x)$$
Poiché $\int_1^{18}\frac{1}{(x-1)^{2/3}}\,dx$ converge (ha lo stesso carattere di $\int_0^{17}\frac1{t^{2/3}}\,dt$, che converge), per criterio del confronto asintotico converge anche $\int_1^{18}f(x)\,dx$.

**Per $x\to+\infty$:**
$$f(x)\sim\frac{e^x\cdot e^{-2x}}{x^{2/3}}=\frac{e^{-x}}{x^{2/3}}=g(x)$$
Poiché $\frac1{x^{2/3}}\to0$ per $x\to+\infty$, definitivamente avremo
$$0<\frac1{x^{2/3}}\le1\qquad\text{per }x\to+\infty$$
e quindi
$$0<\frac{e^{-x}}{x^{2/3}}\le e^{-x}$$
definitivamente per $x\to+\infty$. Poiché $\int_{18}^{+\infty}e^{-x}\,dx$ esiste finito, per [[223_Teorema_del_Confronto_per_Integrali_Impropri|confronto]] esiste finito anche $\int_{18}^\infty\frac{e^{-x}}{x^{2/3}}\,dx$. Per confronto asintotico converge anche $\int_{18}^\infty f(x)\,dx$.

**Pertanto**
$$\int_0^\infty f(x)\,dx=\underbrace{\int_0^1f(x)\,dx}_{\in\mathbb{R}}+\underbrace{\int_1^{18}f(x)\,dx}_{\in\mathbb{R}}+\underbrace{\int_{18}^\infty f(x)\,dx}_{\in\mathbb{R}}$$
converge.

> [!note] Osservazione (non presente negli appunti)
> Gli asintotici usano $\sin(e^{-2x})\sim e^{-2x}$ per $x\to+\infty$ (perché $e^{-2x}\to0$) e la continuità del numeratore in $x=1$; $\sqrt[3]{(x-1)^2}=(x-1)^{2/3}$ va inteso come $|x-1|^{2/3}>0$. Gli integrali di confronto sono quelli di [[214_Integrale_Improprio_di_1_su_x_alla_alpha_in_0_1]] ($\alpha=\frac23<1$) e [[225_Integrali_Impropri_di_Riferimento]].


## Note collegate
- [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[218_Integrali_Impropri_con_piu_Punti_Singolari]]
- [[222_Integrale_Improprio_di_Funzioni_Positive]]
- [[225_Integrali_Impropri_di_Riferimento]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
