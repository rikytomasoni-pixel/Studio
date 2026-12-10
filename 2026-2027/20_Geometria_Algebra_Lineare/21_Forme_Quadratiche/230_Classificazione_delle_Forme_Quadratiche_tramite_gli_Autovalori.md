---
tags: [GAL, forme-quadratiche, classificazione, autovalori, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 255-256)"
---

# Classificazione delle forme quadratiche tramite gli autovalori

Ci si concentra sul caso $\underline x\neq\underline 0$. Per [[229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi]] il quoziente $\dfrac{q_A(\underline x)}{\|\underline x\|^2}$ varia in $[\lambda_{\min},\lambda_{\max}]$, e il segno del quoziente è il segno di $q_A(\underline x)$.



## Definita positiva
![[IntervalloAutovaloriDefinitaPositiva.png]]
$q_A(\underline x)>0\ \forall\underline x\neq\underline 0\iff\dfrac{q_A(\underline x)}{\|\underline x\|^2}>0\ \forall\underline x\neq\underline 0$: l'intervallo $[\lambda_{\min},\lambda_{\max}]$ sta tutto a destra di $0$.
$$\lambda_{\min}>0\iff\text{tutti gli autovalori sono positivi}$$

## Definita negativa
![[IntervalloAutovaloriDefinitaNegativa.png]]
$q_A(\underline x)<0\ \forall\underline x\neq\underline 0$: l'intervallo sta tutto a sinistra di $0$.
$$\lambda_{\max}<0\iff\text{tutti gli autovalori sono negativi}$$

## Semidefinita positiva
![[IntervalloAutovaloriSemidefinitaPositiva.png]]
$q_A(\underline x)\ge0$: l'intervallo sta a destra di $0$, con estremo sinistro in $0$.
$$\lambda_{\min}=0\iff\text{autovalori}\ \ge0\ \text{(almeno uno }=0\text{)}$$
> [!note] Osservazione (non presente negli appunti)
> Sulla slide la parentesi accanto a «autovalori $\ge0$» è scritta «(almeno uno $=0$)» per la semidefinita negativa e «(dimensione $=0$)» per la positiva, che ho letto allo stesso modo: $0$ è un autovalore, cioè $\mathrm{Ker}\,A\neq\{\underline 0\}$. Da verificare sull'originale.

## Semidefinita negativa
![[IntervalloAutovaloriSemidefinitaNegativa.png]]
$q_A(\underline x)\le0$: l'intervallo sta a sinistra di $0$, con estremo destro in $0$.
$$\lambda_{\max}=0\iff\text{autovalori}\ \le0\ \text{(almeno uno }=0\text{)}$$

## Indefinita
![[IntervalloAutovaloriIndefinita.png]]
L'intervallo contiene $0$ all'interno.
$$\lambda_{\min}<0\quad\text{e}\quad\lambda_{\max}>0$$

La definizione di segnatura e la tabella riassuntiva: [[231_Definizione_32_3_Segnatura]], [[232_Tabella_di_Classificazione_delle_Forme_Quadratiche]].

## Note collegate
- [[226_Definizione_32_2_Forme_Quadratiche_Definite_Positive_e_Negative]]
- [[227_Definizione_32_2_Forme_Quadratiche_Semidefinite_e_Indefinite]]
- [[229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi]]
- [[232_Tabella_di_Classificazione_delle_Forme_Quadratiche]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/classificazione
