---
tags:
  - AM1
  - integrali
  - riemann
  - sostituzione
  - teorema
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 17)"
---

# Integrale per sostituzione per l'integrale definito

> [!abstract] Teorema (integrale per sostituzione per l'integrale definito)
> Siano $f:[a,b]\to\mathbb{R}$ **continua**, $\psi:[\alpha,\beta]\to[a,b]$ **derivabile e suriettiva** con $\psi':[\alpha,\beta]\to\mathbb{R}$ Riemann integrabile in $[\alpha,\beta]$. Allora
> $$\int_a^bf(x)\,dx=\int_A^Bf(\psi(t))\,\psi'(t)\,dt\qquad\text{con }x=\psi(t),\ dx=\psi'(t)\,dt$$
> dove $A,B\in[\alpha,\beta]$ sono tali che $\psi(A)=a$, $\psi(B)=b$.

> [!info] Osservazione
> **Non si richiede** che $\psi:[\alpha,\beta]\to[a,b]$ sia invertibile. Se lo è, $A=\psi^{-1}(a)$ e $B=\psi^{-1}(b)$.

```mermaid
flowchart LR
    J["[α, β]"] -- "ψ" --> I["[a, b]"]
    I -- "f" --> R["ℝ"]
    J -- "(f∘ψ)·ψ'" --> R
```

*(Enunciato; la dimostrazione non è stata svolta negli appunti.)*

> [!note] Osservazione (non presente negli appunti)
> Versione definita di [[190_Integrazione_per_Sostituzione]]: gli estremi di integrazione cambiano insieme alla variabile.

## Note collegate
- [[190_Integrazione_per_Sostituzione]]
- [[207_Teorema_Fondamentale_del_Calcolo_Integrale_I]]
- [[208_Integrale_per_Parti_per_l_Integrale_Definito]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/sostituzione
