---
tags:
  - AM1
  - integrali
  - riemann
  - teorema
  - teorema-fondamentale
  - primitive
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 15-16)"
---

# Teorema fondamentale del calcolo integrale I (formula fondamentale)

> [!abstract] Teorema (TFCI, formula fondamentale del calcolo integrale)
> Sia $f:[a,b]\to\mathbb{R}$ Riemann integrabile in $[a,b]$. Supponiamo inoltre che $f$ ammetta una [[181_Primitiva_di_una_Funzione|primitiva]] $F:[a,b]\to\mathbb{R}$ in $[a,b]$. Allora
> $$\int_a^bf(x)\,dx=F(b)-F(a)=\big[F(x)\big]_a^b$$

Senza dimostrazione: la si vedrà solo nel caso in cui $f$ sia continua in $[a,b]$, nel teorema fondamentale del calcolo integrale II.

## Osservazione: integrabilità e primitive sono indipendenti
Esistono funzioni:
- **non** Riemann integrabili in $[a,b]$ che **non** ammettono primitive in $[a,b]$;
- **non** Riemann integrabili in $[a,b]$ che ammettono primitive in $[a,b]$;
- Riemann integrabili in $[a,b]$ che **non** ammettono primitive in $[a,b]$;
- Riemann integrabili in $[a,b]$ che ammettono primitive in $[a,b]$.

In particolare **tutte le funzioni continue** in $[a,b]$ sono Riemann integrabili in $[a,b]$ e ammettono primitive in $[a,b]$ (conseguenza del teorema fondamentale del calcolo integrale II).

> [!note] Osservazione (non presente negli appunti)
> Un esempio di funzione Riemann integrabile in $[a,b]$ che non ammette primitive in $[a,b]$ è la funzione a salto di [[182_Funzione_a_Salto_senza_Primitive]] (integrabile per [[210_Integrale_di_Funzioni_Continue_a_Tratti]]).

## Note collegate
- [[181_Primitiva_di_una_Funzione]]
- [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo#Dimostrazione|Dimostrazione: struttura dell'insieme delle primitive (D25)]]
- [[202_Classi_di_Funzioni_Integrabili]]
- [[208_Integrale_per_Parti_per_l_Integrale_Definito]]
- [[209_Integrale_per_Sostituzione_per_l_Integrale_Definito]]
- [[211_Integrali_Impropri_Funzioni_Illimitate_in_a_b]]
- [[212_Integrali_Impropri_Funzioni_Illimitate_in_a_b_Estremo_Sinistro]]
- [[233_Teorema_Fondamentale_del_Calcolo_Integrale_per_Funzioni_Continue]]
- [[234_Corollario_Primitive_delle_Funzioni_Continue_e_Formula_Fondamentale]]
- [[235_Teorema_Fondamentale_del_Calcolo_Integrale_II]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/teorema-fondamentale
