---
tags: [GAL, spazi-vettoriali, definizione, assiomi, lezione-11]
data: 2026-10-15
lezione: 11
fonte: "GAL_2026-2027_-_20261015_-_LEZIONE_11.pdf (slide 102)"
---

# Spazio vettoriale: definizione

**Definizione 11.2** · teoria d'esame GAL

> [!abstract] Definizione 11.2
> Uno **spazio vettoriale** su un campo $\mathbb{K}$ è un insieme $V$ dotato di due operazioni:
> - (operazione **interna**) $+:\ V\times V\to V$
> - (operazione **esterna**) $\cdot:\ \mathbb{K}\times V\to V$
>
> che soddisfano le seguenti proprietà:

| | Proprietà | Enunciato |
|---|---|---|
| (V1) | associativa della somma | $\forall\,\underline{v}_1,\underline{v}_2,\underline{v}_3\in V:\ (\underline{v}_1+\underline{v}_2)+\underline{v}_3=\underline{v}_1+(\underline{v}_2+\underline{v}_3)=\underline{v}_1+\underline{v}_2+\underline{v}_3$ |
| (V2) | commutativa della somma | $\forall\,\underline{v}_1,\underline{v}_2\in V:\ \underline{v}_1+\underline{v}_2=\underline{v}_2+\underline{v}_1$ |
| (V3) | esistenza dell'elemento neutro | $\exists\,\underline{0}\in V$ t.c. $\forall\,\underline{v}\in V:\ \underline{v}+\underline{0}=\underline{0}+\underline{v}=\underline{v}$ |
| (V4) | esistenza dell'elemento opposto | $\forall\,\underline{v}\in V\ \exists\,\underline{v}'\in V$ t.c. $\underline{v}+\underline{v}'=\underline{v}'+\underline{v}=\underline{0}$ |
| (V5) | distributiva a destra | $\forall\,\lambda\in\mathbb{K}\ \forall\,\underline{v}_1,\underline{v}_2\in V:\ \lambda(\underline{v}_1+\underline{v}_2)=\lambda\underline{v}_1+\lambda\underline{v}_2$ |
| (V6) | distributiva a sinistra | $\forall\,\lambda_1,\lambda_2\in\mathbb{K}\ \forall\,\underline{v}\in V:\ (\lambda_1+\lambda_2)\underline{v}=\lambda_1\underline{v}+\lambda_2\underline{v}$ |
| (V7) | associativa del prodotto | $\forall\,\lambda_1,\lambda_2\in\mathbb{K}\ \forall\,\underline{v}\in V:\ (\lambda_1\lambda_2)\underline{v}=\lambda_1(\lambda_2\underline{v})=\lambda_2(\lambda_1\underline{v})$ |
| (V8) | esistenza dell'elemento neutro del prodotto | $\forall\,\underline{v}\in V:\ 1\,\underline{v}=\underline{v}$ |

Esempi: [[92_Esempi_di_Spazi_Vettoriali]]. Conseguenze delle proprietà: [[93_Proprieta_Fondamentali_degli_Spazi_Vettoriali]]. Sottoinsiemi che sono a loro volta spazi vettoriali: [[94_Sottospazi_Vettoriali]].

## Note collegate
- [[136_Applicazioni_Lineari_Definizione_17_1]] (omomorfismi tra spazi vettoriali, L17)
- [[92_Esempi_di_Spazi_Vettoriali]]
- [[93_Proprieta_Fondamentali_degli_Spazi_Vettoriali]]
- [[94_Sottospazi_Vettoriali]]
- [[90_Sistemi_Omogenei_e_Chiusura_della_Somma]] (motivazione)
- [[31_Il_Campo_F2]] (esempio di campo $\mathbb{K}$)
- [[35_Somma_tra_Matrici]] · [[36_Prodotto_di_una_Matrice_per_uno_Scalare]]
- Lezione: [[00_MOC_GAL#Lezione 11 · 15-10-2026|Lezione 11]] · [[00_MOC_GAL]]
- [[191_Definizione_28_1_Spazio_Euclideo]]

#GAL/spazi-vettoriali/definizione
