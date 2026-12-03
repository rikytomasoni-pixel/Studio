---
tags: [GAL, spazi-euclidei, esempi, pitagora, funzioni, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 227)"
---

# Esempio: $\sin x$ e $\cos x$ sono linearmente indipendenti in $\mathcal{C}^0([0,2\pi])$

Sia $V=\mathcal{C}^0([0,2\pi])$ con $\langle f,g\rangle=\int_0^{2\pi}f(t)g(t)\,dt$ ([[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]). Le funzioni $\sin(x),\cos(x)\in V$.

> [!question] Domanda
> $\{\sin(x),\cos(x)\}$ sono linearmente indipendenti?

Utilizzando il [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato|teorema 29.1]], posso rispondere calcolando il prodotto scalare: $\{\sin x,\cos x\}$ è linearmente indipendente se $\langle\sin x,\cos x\rangle=0$ (e le funzioni sono non nulle).
$$\langle\sin(x),\cos(x)\rangle=\int_0^{2\pi}\sin(x)\cos(x)\,dx\overset{t=\sin x,\ dt=\cos x\,dx}=\int_0^0t\,dt=0$$
(estremi: $x=0\Rightarrow t=\sin0=0$; $x=2\pi\Rightarrow t=\sin2\pi=0$).

**Alternativa.** $\sin x\cos x=\frac12\sin(2x)$:
$$\int_0^{2\pi}\frac12\sin(2x)\,dx=\frac12\left[-\frac{\cos2x}2\right]_0^{2\pi}=0$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 227: grafico di $\sin x$ (rosso) e $\cos x$ (blu) su $[0,2\pi]$, con $0$, $\pi$, $2\pi$ segnati sull'asse $x$. Da inserire in questa nota.

## Note collegate
- [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]]
- [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]]
- [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei
