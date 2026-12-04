---
tags:
  - AM1
  - integrali
  - integrale-indefinito
  - sostituzione
  - dimostrazione
data: 2026-11-27
lezione: 22
fonte: "AM1 L22 26-27.pdf (pag. 7-8, 10-11)"
---

# Integrazione per sostituzione

> [!abstract] Proposizione (integrale per sostituzione)
> Sia $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo, e sia $\psi:J\to I$, $J$ intervallo, $\psi$ derivabile in $J$. Allora
> $$\int f(\psi(t))\,\psi'(t)\,dt=\int f(x)\,dx\qquad\text{con }x=\psi(t)\quad(\psi'(t)\,dt=dx)$$
> cioè: se $F:I\subseteq\mathbb{R}\to\mathbb{R}$ è primitiva di $f$ in $I$, allora $F\circ\psi$ è primitiva di $(f\circ\psi)\cdot\psi'$ in $J$.

Schema delle funzioni coinvolte:

```mermaid
flowchart LR
    J["J"] -- "ψ" --> I["I"]
    I -- "f" --> R["ℝ"]
    I -- "F (primitiva di f)" --> R
    J -- "(f∘ψ)·ψ'" --> R
    J -- "F∘ψ" --> R
```

**Dimostrazione.** Sia $F$ primitiva di $f$ in $I$. La funzione $F\circ\psi:J\to\mathbb{R}$ è derivabile in $J$ e, per la [[132_Regola_della_Catena|regola della catena]],
$$(F\circ\psi)'(t)=F'(\psi(t))\,\psi'(t)=f(\psi(t))\,\psi'(t)\qquad\forall t\in J$$
Quindi, per definizione, $F\circ\psi$ è primitiva di $(f\circ\psi)\,\psi'$ in $J$. $\square$

> [!info] Osservazione: sostituzione "inversa"
> Dalla formula si verifica che se $H:J\subseteq\mathbb{R}\to\mathbb{R}$ è una primitiva di $(f\circ\psi)\psi'$ in $J$, allora $H\circ\psi^{-1}:I\to\mathbb{R}$ è una primitiva di $f$ in $I$, **se $\psi$ è invertibile con $\psi'\neq0$ in $J$** (si usa il [[134_Teorema_della_Derivata_della_Funzione_Inversa]]).

Esempi in [[192_Esempi_di_Integrazione_per_Sostituzione]].

## Note collegate
- [[132_Regola_della_Catena]]
- [[134_Teorema_della_Derivata_della_Funzione_Inversa]]
- [[188_Linearità_dell_Integrale_Indefinito]]
- [[189_Integrazione_per_Parti]]
- [[192_Esempi_di_Integrazione_per_Sostituzione]]
- [[00_MOC_Analisi_1]]
- [[209_Integrale_per_Sostituzione_per_l_Integrale_Definito]]

#AM1/integrali/sostituzione
