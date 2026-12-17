---
tags: [GAL, matrici, inversa, MEG, dimostrazione, lezione-7]
data: 2026-10-08
lezione: 7
fonte: "GAL_2026-2027_-_20261008_-_LEZIONE_7.pdf (slide 65)"
---

# Esistenza della matrice inversa

Mettiamo insieme:
- MEG reversibile ([[70_Reversibilita_del_MEG]])
- MEG si può codificare con il prodotto matriciale (a sinistra) ([[71_Codifica_del_MEG_con_il_Prodotto_Matriciale]])

$$A \overset{T}{\leadsto} U \overset{Z}{\leadsto} A, \qquad A, U \in M_{\mathbb{K}}(m,n), \qquad T, Z \in M_{\mathbb{K}}(m,m)$$

$$\left.\begin{matrix} U = TA \\ A = ZU \end{matrix}\right\} \quad A = Z(TA) \overset{\text{PROP. ASS.}}{=} (ZT)A$$

$\forall A \in M_{\mathbb{K}}(m,n)$: $(ZT)A = A$
- $\Rightarrow ZT = \mathrm{Id}_m$
- $\Rightarrow Z$ è l'inverso sinistro di $T$; $T$ è l'inverso destro di $Z$

$$\left.\begin{matrix} U = TA \\ A = ZU \end{matrix}\right\} \quad U = TA = T(ZU) = (TZ)U$$
- $\Rightarrow TZ = \mathrm{Id}_m$
- $\Rightarrow Z$ è l'inverso destro di $T$; $T$ è l'inverso sinistro di $Z$

$T$ è l'inverso di $Z$ e viceversa:
$$Z = T^{-1}, \qquad T = Z^{-1}$$

> [!note] Osservazione
>ABBIAMO DIMOSTRATO CHE LE MATRICI INVERSE / INVERTIBILI ESISTONO. (Definizione: [[60_Matrice_Invertibile]]; unicità: [[61_Unicita_e_Bilateralita_dell_Inversa]].)

## Note collegate
- [[60_Matrice_Invertibile]]
- [[61_Unicita_e_Bilateralita_dell_Inversa]]
- [[70_Reversibilita_del_MEG]]
- [[71_Codifica_del_MEG_con_il_Prodotto_Matriciale]]
- [[74_Teorema_di_Binet]]
- Lezione: [[00_MOC_GAL#Lezione 7 · 08-10-2026|Lezione 7]] · [[00_MOC_GAL]]

#GAL/matrice-inversa/esistenza-della-matrice-inversa
