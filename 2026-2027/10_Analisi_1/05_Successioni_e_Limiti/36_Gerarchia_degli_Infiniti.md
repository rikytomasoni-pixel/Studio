---
tags:
  - AM1
  - successioni
  - gerarchia-degli-infiniti
  - limiti
data: 2026-10-02 e 2026-10-07
fonte: Lezione 7 e Lezione 8
---

# Gerarchia degli infiniti

> [!abstract] Teorema — Gerarchia degli infiniti (L7)
> 1. $\displaystyle\lim_{n\to\infty} \dfrac{\log_a n}{n^\alpha} = 0 \qquad \forall\, \alpha>0,\ a>1$
> 2. $\displaystyle\lim_{n\to\infty} \dfrac{n^\alpha}{a^n} = 0 \qquad \forall\, \alpha>0,\ a>1$
> 3. $\displaystyle\lim_{n\to\infty} \dfrac{a^n}{n!} = 0 \qquad \forall\, a>1$
> 4. $\displaystyle\lim_{n\to\infty} \dfrac{n!}{n^n} = 0$

> [!abstract] Gerarchia degli infiniti (riquadro di L8)
> $$(\log_a n)^\beta \;\ll\; n^\alpha \;\ll\; a^n \;\ll\; n! \;\ll\; n^n \qquad \forall\, \beta>0,\ \forall\, \alpha>0,\ \forall\, a>1$$

**Osservazione.** Il punto 4 segue da $\displaystyle\lim_{n\to\infty} \dfrac{n^n}{n!} = +\infty$ (vedi [[39_Criterio_del_Rapporto]]):
$$\lim_{n\to\infty} \dfrac{n!}{n^n} = \lim_{n\to\infty} \left(\dfrac{n^n}{n!}\right)^{-1} = 0$$

> [!note] Osservazione (non presente negli appunti)
> **Esempio.** $a_n = \dfrac{n}{n!}$
> $$\lim_{n\to\infty} \dfrac{n}{n!} = 0 \qquad \text{per gerarchia degli infiniti}$$

### Note collegate
- [[109_Gerarchia_degli_Infiniti_per_Funzioni]] (versione per funzioni, L15)
- [[00_MOC_Analisi_1]]
- [[35_Teoremi_del_Confronto]]
- [[32_Successione_Convergente_e_Limitata]] — esempio progressione geometrica $q^n$
- [[30_Limiti_di_Successioni]]
- [[39_Criterio_del_Rapporto]] — usa la gerarchia degli infiniti negli esempi
- [[40_Confronti_Asintotici]] — ordine di infinito tra successioni
- [[109_Gerarchia_degli_Infiniti_per_Funzioni#Dimostrazione (con de l Hopital)|Dimostrazione della gerarchia degli infiniti per funzioni (con de l'Hôpital)]]

#AM1/successioni-e-limiti/gerarchia-degli-infiniti
