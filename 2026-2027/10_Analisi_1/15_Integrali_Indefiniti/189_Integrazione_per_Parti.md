---
tags:
  - AM1
  - integrali
  - integrale-indefinito
  - per-parti
  - dimostrazione
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 7, 9-10)"
---

# Integrazione per parti

> [!abstract] Proposizione (integrale per parti)
> Siano $f,g:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo, derivabili in $I$. Allora
> $$\int f'g\,dx=f\cdot g-\int f\cdot g'\,dx$$
> cioè: se $H:I\subseteq\mathbb{R}\to\mathbb{R}$ è primitiva di $f\cdot g'$ in $I$, allora $f\cdot g-H$ è primitiva di $f'g$ in $I$.

**Dimostrazione.** Vogliamo mostrare che se $H$ è primitiva di $fg'$ in $I$, con $I$ intervallo e $f,g$ derivabili in $I$, allora $f\cdot g-H$ è primitiva di $f'g$ in $I$. Infatti $f\cdot g-H:I\subseteq\mathbb{R}\to\mathbb{R}$ è derivabile e, per la regola di derivazione del prodotto,
$$(f\cdot g-H)'(x)=f'(x)g(x)+f(x)g'(x)-f(x)g'(x)=f'(x)g(x)\qquad\forall x\in I$$
Per definizione $f\cdot g-H$ è primitiva di $f'g$ in $I$. $\square$

> [!note] Osservazione (non presente negli appunti)
> Come si usa: si individua nell'integrando un fattore $f'$ (di cui si conosce la primitiva $f$) e un fattore $g$ (di cui si calcola $g'$): si annota $g,\ g',\ f',\ f$. Esempi in [[191_Esempi_Integrali_con_Linearita_e_per_Parti]].

## Note collegate
- [[131_Algebra_delle_Derivate]]
- [[188_Linearita_dell_Integrale_Indefinito]]
- [[190_Integrazione_per_Sostituzione]]
- [[191_Esempi_Integrali_con_Linearita_e_per_Parti]]
- [[00_MOC_Analisi_1]]
- [[208_Integrale_per_Parti_per_l_Integrale_Definito]]

#AM1/integrali/per-parti
