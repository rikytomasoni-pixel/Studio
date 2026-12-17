---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - esempi
  - convergenza-assoluta
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 8-10)"
---

# Esempio: $\int_0^\infty\frac{\sin x\,\arctan(x^{152}-97x^{43}+e)}{1+x^2}\,dx$ (convergenza assoluta)

$$\int_0^\infty\frac{\sin x\,\arctan(x^{152}-97x^{43}+e)}{1+x^2}\,dx\qquad f(x)=\frac{\sin x\,\arctan(x^{152}-97x^{43}+e)}{1+x^2}$$

$f:[0,\infty)\to\mathbb{R}$ continua, quindi integrabile in $[0,k]$ $\forall k>0$ in senso proprio. Poiché
$$|f(x)|\le\frac{1\cdot\frac\pi2}{1+x^2}\qquad\forall x\in[0,\infty)$$
e
$$\int_0^\infty\frac1{1+x^2}\,dx=\arctan x\Big|_0^\infty=\frac\pi2\qquad\text{converge}$$
(alternativamente, $\frac1{1+x^2}$ è continua in $[0,\infty)$, positiva e asintotica a $\frac1{x^2}$ e $\int_1^\infty\frac1{x^2}\,dx$ converge. Quindi per [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri|confronto asintotico]] converge anche $\int_0^\infty\frac1{1+x^2}\,dx$).

Per [[223_Teorema_del_Confronto_per_Integrali_Impropri|confronto]], converge anche
$$\int_0^\infty|f(x)|\,dx$$
Per [[228_Assoluta_Integrabilita_e_Criterio_di_Convergenza_Assoluta|criterio di convergenza assoluta]], converge anche
$$\int_0^\infty f(x)\,dx$$
e inoltre
$$\Big|\int_0^\infty f(x)\,dx\Big|\le\int_0^\infty|f(x)|\,dx\le\int_0^\infty\frac{\frac\pi2}{1+x^2}\,dx=\frac{\pi^2}4$$

> [!note] Osservazione (non presente negli appunti)
> La stima usa $|\sin x|\le1$ e $|\arctan y|<\frac\pi2$ per ogni $y$. $f$ cambia segno, quindi il confronto non si può applicare direttamente a $f$: si passa a $|f|$.


## Note collegate
- [[228_Assoluta_Integrabilita_e_Criterio_di_Convergenza_Assoluta]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[226_Teorema_del_Confronto_Asintotico_per_Integrali_Impropri]]
- [[217_Esempi_di_Integrali_Impropri_su_R]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
