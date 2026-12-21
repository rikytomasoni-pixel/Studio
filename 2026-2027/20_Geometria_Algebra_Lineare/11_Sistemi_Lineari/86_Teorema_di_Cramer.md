---
tags: [GAL, sistemi-lineari, teorema, cramer, rango, lezione-10]
data: 2026-10-14
lezione: 10
fonte: "GAL_2026-2027_-_20261014_-_LEZIONE_10.pdf (slide 86)"
---

# Teorema di Cramer

**Teorema 10.2** · teoria d'esame GAL

> [!abstract] Teorema 10.2 (Teorema di Cramer)
> **HP:**
> - sia $A\underline{x}=\underline{b}$ un sistema lineare con $n$ equazioni e $n$ incognite;
> - $r(A)=n$ (rango massimo).
>
> **TH:** esiste un'unica soluzione per ogni $\underline{b}\in\mathbb{K}^n$.

> [!warning] N.B.
> Rouché-Capelli ([[82_Teorema_di_Rouche_Capelli]]) dà $\underline{x}=\underline{v}_0+t_1\underline{v}_1+\dots+t_{n-r}\underline{v}_{n-r}$. Nelle ipotesi di Cramer $r=n\Rightarrow n-r=0$: i termini $t_1\underline{v}_1+\dots+t_{n-r}\underline{v}_{n-r}$ spariscono (**non ci sono parametri liberi**), quindi $\underline{x}=\underline{v}_0$.

> [!note] Osservazione (non presente negli appunti)
> Il teorema è la chiave per dimostrare l'invertibilità: vedi [[88_Teorema_sull_Invertibilita_della_Matrice]].

## Note collegate
- [[82_Teorema_di_Rouche_Capelli]]
- [[85_Teorema_di_Struttura_delle_Soluzioni]]
- [[87_Ricerca_della_Matrice_Inversa]]
- [[88_Teorema_sull_Invertibilita_della_Matrice]]
- [[63_Rango_di_una_Matrice]]
- [[116_Strategia_Determinante_per_Sistemi_con_Parametro]] — uso con parametri *(osservazione mia)*
- [[112_Esercizio_5_4_Sistemi_con_Parametro]] — esercizio applicativo
- Lezione: [[00_MOC_GAL#Lezione 10 · 14-10-2026|Lezione 10]] · [[00_MOC_GAL]]

#GAL/sistemi-lineari/teorema-di-cramer
