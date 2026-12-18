---
tags: [GAL, pagerank, perron-frobenius, autovalori, teorema, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 277)"
---

# Teorema 35.1 (Teorema di Perron-Frobenius)

> [!abstract] Teorema 35.1 (di Perron-Frobenius)
> **HP:** $A\in M_{\mathbb{R}}(n,n)$ una matrice con entrate **strettamente positive** e le cui **colonne hanno somma $=1$**.
>
> **TH1:** $\lambda=1$ è un autovalore **semplice**.
>
> **TH2:** per ogni autovalore $\lambda$ vale $|\lambda|\le1$.
>
> **TH3:** le coordinate di un qualsiasi autovettore con autovalore $\lambda=1$ sono concordi (tutte non negative o tutte non positive).

Nel PageRank l'ipotesi è soddisfatta dalla [[250_Riepilogo_Matrice_di_Google_e_Damping_Number|matrice di Google]] $G$. Il teorema non è stato dimostrato a lezione.

> [!note] Osservazione (non presente negli appunti)
> - "Semplice" significa molteplicità algebrica $1$ ([[186_Definizione_26_2_Molteplicita_Algebrica_Autospazio_Molteplicita_Geometrica]], [[189_Autovalori_Semplici_e_Regolari]]): l'autospazio $V_1$ ha dimensione $1$.
> - Perché $1$ sia effettivamente autovalore (non solo "al più" $1$ in modulo) serve la proprietà delle colonne: [[252_Perche_1_e_Autovalore_di_una_Matrice_a_Colonne_Somma_1]].

## Note collegate
- [[250_Riepilogo_Matrice_di_Google_e_Damping_Number]]
- [[252_Perche_1_e_Autovalore_di_una_Matrice_a_Colonne_Somma_1]]
- [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]]
- [[254_Convergenza_di_A_alla_k_per_v0_all_Autovettore_di_1]]
- [[177_Definizione_25_1_Autovettore_e_Autovalore]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/pagerank/perron-frobenius
