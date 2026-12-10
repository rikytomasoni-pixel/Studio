---
tags:
  - AM1
  - integrali
  - riemann
  - teorema
  - teorema-fondamentale
  - funzione-integrale
  - dimostrazione
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 18-21)"
---

# Teorema fondamentale del calcolo integrale (per funzioni continue) (D27)

> [!abstract] Teorema fondamentale del calcolo integrale (per funzioni continue)
> Se $f:[a,b]\to\mathbb{R}$ è continua in $[a,b]$ e $x_0\in[a,b]$, allora $F:[a,b]\to\mathbb{R}$
> $$F(x)=\int_{x_0}^xf(t)\,dt$$
> è derivabile in $x$, $\forall x\in[a,b]$, e vale
> $$F'(x)=f(x)\qquad\forall x\in[a,b]$$
> (cioè $F$ è primitiva di $f$ in $[a,b]$).

Conseguenze: [[234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale]]. Versione generale: [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II]].

## Dimostrazione
Se $x\in[a,b]$, $h\in\mathbb{R}$ è tale che $x+h\in[a,b]$, $h\neq0$, allora
$$\frac{F(x+h)-F(x)}h=\frac1h\Big(\int_{x_0}^{x+h}f(t)\,dt-\int_{x_0}^xf(t)\,dt\Big)=\frac1h\int_x^{x+h}f(t)\,dt\qquad(1)$$
(additività dell'integrale sul dominio, [[203_Linearita_e_Additivita_dell_Integrale_di_Riemann]]).

Se $h>0$, $\frac1h\int_x^{x+h}f(t)\,dt$ è il valor medio di $f$ nell'intervallo $[x,x+h]$. Poiché $f$ è continua, per il [[206_Teorema_della_Media_Integrale|teorema della media integrale]] $\exists\,x_h\in[x,x+h]$ tale che
$$f(x_h)=\frac1h\int_x^{x+h}f(t)\,dt\qquad(2)$$
Per il teorema dei due carabinieri ([[100_Teorema_del_Confronto_per_Limiti_di_Funzioni]]), essendo
$$x\le x_h\le x+h$$
vale $\lim_{h\to0^+}x_h=x$. Essendo $f$ continua
$$\lim_{h\to0^+}f(x_h)=f(x)\qquad(3)$$
Pertanto
$$\lim_{h\to0^+}\frac{F(x+h)-F(x)}h\overset{(1)}{=}\lim_{h\to0^+}\frac1h\int_x^{x+h}f(t)\,dt\overset{(2)}{=}\lim_{h\to0^+}f(x_h)\overset{(3)}{=}f(x)\in\mathbb{R}$$
Similmente si può dimostrare che
$$\lim_{h\to0^-}\frac{F(x+h)-F(x)}h=f(x)$$
$\Rightarrow\exists$ finito
$$F'(x)=\lim_{h\to0}\frac{F(x+h)-F(x)}h=f(x)\qquad\square$$

> [!note] Osservazione (non presente negli appunti)
> Nei punti $x=a$ e $x=b$ si considera solo il rapporto incrementale da destra o da sinistra (derivata unilatera). È la dimostrazione **D27** del programma, insieme a [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]].


## Note collegate
- [[232_Funzione_Integrale]]
- [[234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale]]
- [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II]]
- [[206_Teorema_della_Media_Integrale]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[122_Rapporto_Incrementale_e_Derivata_in_un_Punto]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/teorema-fondamentale
