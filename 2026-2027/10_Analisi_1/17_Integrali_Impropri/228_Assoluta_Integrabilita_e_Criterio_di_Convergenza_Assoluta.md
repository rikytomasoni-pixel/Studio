---
tags:
  - AM1
  - integrali
  - integrali-impropri
  - definizione
  - teorema
  - convergenza-assoluta
data: 2026-12-09
lezione: 25
fonte: "AM1 L25 26-27.pdf (pag. 7-8, 10-11)"
---

# Assoluta integrabilità e criterio di convergenza assoluta per integrali impropri

> [!warning] Definizione
> Sia $f:I\subseteq\mathbb{R}\to\mathbb{R}$, $I$ intervallo. Diremo che $f$ è **assolutamente integrabile in senso improprio** secondo Riemann in $I$ se $|f|$ è integrabile in senso improprio secondo Riemann in $I$.

> [!abstract] Teorema (criterio di convergenza assoluta per gli integrali impropri)
> Sia $I\subseteq\mathbb{R}$ un intervallo, $f:I\to\mathbb{R}$ integrabile in senso proprio secondo Riemann in $[h,k]$, per ogni intervallo $[h,k]\subset I$.
> Se $f$ è assolutamente integrabile in senso improprio secondo Riemann in $I$, allora $f$ è integrabile in senso improprio secondo Riemann in $I$. Inoltre si ha
> $$\Big|\underbrace{\int_If(x)\,dx}_{\in\mathbb{R}}\Big|\le\underbrace{\int_I|f(x)|\,dx}_{\in[0,\infty)}$$

Esempio: [[229_Esempio_Convergenza_Assoluta_sin_x_arctan_su_1_piu_x_quadro]].

> [!note] Osservazione
> - Se $f$ è integrabile in senso proprio in $[a,b]$ $\Rightarrow$ $|f|$ è integrabile in senso proprio in $[a,b]$. Il viceversa **in generale è falso**.
> - Se $|f|$ è integrabile in senso improprio in $(a,b)$ $\Rightarrow$ $f$ è integrabile in senso improprio in $(a,b)$ (serve però che $f$ sia Riemann integrabile in senso proprio in $[h,k]$, $\forall[h,k]\subset(a,b)$). Il viceversa **è falso in generale**.

> [!note] Osservazione (non presente negli appunti)
> È l'analogo del [[74_Criterio_di_Convergenza_Assoluta|criterio di convergenza assoluta per le serie]]; la dimostrazione non è stata svolta. Un controesempio al viceversa del primo punto è la funzione $f=1$ sui razionali e $-1$ sugli irrazionali (simile alla [[95_Funzione_di_Dirichlet|funzione di Dirichlet]]): $|f|=1$ è integrabile, $f$ no.


## Note collegate
- [[229_Esempio_Convergenza_Assoluta_sin_x_arctan_su_1_piu_x_quadro]]
- [[223_Teorema_del_Confronto_per_Integrali_Impropri]]
- [[221_Proprieta_degli_Integrali_Impropri]]
- [[74_Criterio_di_Convergenza_Assoluta]]
- [[201_Funzioni_non_Integrabili_secondo_Riemann]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/impropri
