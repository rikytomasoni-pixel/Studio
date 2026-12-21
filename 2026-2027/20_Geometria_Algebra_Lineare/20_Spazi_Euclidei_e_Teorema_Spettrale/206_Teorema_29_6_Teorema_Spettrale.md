---
tags: [GAL, spazi-euclidei, diagonalizzazione, teorema-spettrale, teorema, lezione-29]
data: 2026-12-03
lezione: 29
fonte: "GAL 2026-2027 - 20261203 - LEZIONE 29.pdf (slide 233-234)"
---

# Teorema 29.6: teorema spettrale

**Teorema 33.2** (numerazione del programma d'esame; negli appunti: Teorema 29.6) · teoria d'esame GAL

> [!abstract] Teorema 29.6 (teorema spettrale)
> Data una matrice $A\in M_{\mathbb{R}}(n,n)$, le seguenti affermazioni sono equivalenti:
> - **(I)** $A$ è ortogonalmente diagonalizzabile;
> - **(II)** $A=A^T$ ($A$ è simmetrica).

> [!note] Osservazione (non presente negli appunti)
> L'implicazione (I) $\Rightarrow$ (II) è in [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]; il viceversa non è dimostrato negli appunti.

## Cosa cambia rispetto alla diagonalizzazione classica?
**Input:** $A=A^T\in M_{\mathbb{R}}(n,n)$.

**Preliminare.** Il teorema spettrale garantisce la diagonalizzabilità (il [[188_Teorema_26_3_Secondo_Criterio_di_Diagonalizzabilita|secondo criterio]] è verificato):
- il polinomio caratteristico deve avere $n$ radici reali (con la loro molteplicità);
- gli autovalori devono essere tutti regolari.

**N.B.** Sono certo di arrivare alla fine, con autovalori $\lambda_1,\dots,\lambda_s$ e autospazi $V_{\lambda_1},\dots,V_{\lambda_s}$ con $g_{\lambda_i}=a_{\lambda_i}$ per ogni $i$. Ho una base di autovettori
$$\mathcal{B}=\mathcal{B}_{V_{\lambda_1}}\cup\mathcal{B}_{V_{\lambda_2}}\cup\dots\cup\mathcal{B}_{V_{\lambda_s}}$$

> [!warning] In generale $\mathcal{B}$ **non** sarà ortonormale!
> Per ottenere una base ortonormale serve altro: vedi [[207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali]] e l'algoritmo di Gram-Schmidt anticipato in [[208_Obiettivo_Algoritmo_di_Gram_Schmidt]].

## Note collegate
- [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]
- [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]]
- [[207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali]]
- [[188_Teorema_26_3_Secondo_Criterio_di_Diagonalizzabilita]]
- [[220_La_Proiezione_Ortogonale_e_Ortogonalmente_Diagonalizzabile]]
- [[228_Forma_Quadratica_in_Base_di_Autovettori]]
- [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]] (coniche, L34)
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/diagonalizzazione
