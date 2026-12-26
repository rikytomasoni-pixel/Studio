---
tags: [GAL, MOC, indice-generale, guida-studio]
data: 2026-12-18
lezione: 0-35
fonte: "Tutti i PDF GAL 2026-2027 (Lezioni 0-4, 6-7, 9-11, 13, 15-17, 19-20 e 22-26, 28-29, 31-32, 34-35)"
---

# Geometria e Algebra Lineare — MOC e guida allo studio

Mappa del corso e percorso di studio in un unico punto, **organizzati per lezione**: ogni sezione raccoglie le note di una lezione (con data, argomenti e indice) nell'ordine in cui sono state trattate. Quando in una lezione inizia un nuovo argomento trovi, chiusi, i riquadri *Stai per affrontare*, *Da imparare* e *Checkpoint* dell'argomento. La [[#Mappa degli argomenti]] dice in quali lezioni si sviluppa ciascun tema; in fondo c'è la mappa delle cartelle.

Salto rapido: [[#Dashboard]] · [[#Flowchart della progressione]] · [[#Mappa degli argomenti]] · [[#Struttura delle cartelle]] · [[10_Organizzazione_del_Corso]]

> [!tip] Come usarlo
> - Spunta `- [x]` quando hai **studiato e capito** la nota: dashboard e barre di progresso si aggiornano da sole.
> - Ogni sezione è una lezione: la dashboard mostra il progresso lezione per lezione. Tra parentesi, in corsivo, resta la lezione della nota *(L5)*.
> - I riquadri chiusi all'inizio di una lezione sono la guida dell'argomento che comincia lì: aprili con un clic.
> - Nel flowchart, per segnare un blocco come fatto togli i `%%` dalla riga `class ... fatto` e aggiungi gli id dei blocchi.
> - Le note segnate *(esercizio)* sono esercizi svolti: provali prima da solo, poi confronta.

> [!info] Stato del corso
> Ultima lezione integrata: **L35** (18-12-2026). Nel vault non esistono le lezioni 5, 8, 12, 14, 18, 21, 24, 27, 30 e 33 (nessun PDF: la numerazione delle slide prosegue senza interruzione; L26 termina a 214 e L28 inizia a 215; L29 termina a 235 e L31 inizia a 236; L32 termina a 257 e L34 inizia a 258; L34 termina a 268 e L35 inizia a 269). Il corso ha raggiunto le **quadriche** (classificazione in $\mathbb{R}^3$), con due applicazioni finali: **PageRank di Google** (teorema di Perron-Frobenius) e **compressione di immagini** con proiezioni ortogonali.

> [!note] Revisione del 10-12-2026
> Tutte le note sono state riconfrontate pagina per pagina con i PDF delle lezioni (aggiunti i passaggi mancanti; il contenuto non presente negli appunti è ora sempre in un callout *Osservazione (non presente negli appunti)*). Le dimostrazioni non hanno più una nota separata: sono nella sezione **Dimostrazione** della nota del teorema (i link puntano direttamente a quella sezione).

## Dashboard

```dataviewjs
const rows = [], idx = new Map();
for (const t of dv.current().file.tasks) {
  const k = (t.section && t.section.subpath) ? t.section.subpath : "—";
  if (!idx.has(k)) { idx.set(k, rows.length); rows.push({k, d: 0, n: 0}); }
  const r = rows[idx.get(k)]; r.n++; if (t.completed) r.d++;
}
const tot = rows.reduce((a, r) => a + r.n, 0), done = rows.reduce((a, r) => a + r.d, 0);
dv.table(["Lezione", "Fatte", "Progresso"],
  rows.map(r => [r.k, `${r.d} / ${r.n}`, `<progress value="${r.d}" max="${r.n}" style="width:140px"></progress>`]));
dv.paragraph(`**Totale:** ${done} / ${tot} voci (${tot ? Math.round(100 * done / tot) : 0}%) <progress value="${done}" max="${tot}" style="width:240px"></progress>`);
```

### Prossime note da studiare

```dataviewjs
const next = dv.current().file.tasks
  .where(t => !t.completed && t.outlinks.length > 0 && !(t.section.subpath ?? "").startsWith("Dimostrazioni"))
  .slice(0, 8);
dv.taskList(next, false);
```

## Flowchart della progressione

```mermaid
flowchart TD
    G1["1 · Fondamenti teorici"] --> G2["2 · Vettori geometrici"]
    G1 --> G3["3 · Matrici e prodotto"]
    G2 --> G3
    G3 --> G4["4 · Matrice inversa"]
    G3 --> G5["5 · Metodo di eliminazione di Gauss"]
    G5 --> G6["6 · Rango"]
    G5 --> G7["7 · Determinante"]
    G4 --> G7
    G5 --> G8["8 · Sistemi lineari"]
    G6 --> G8
    G7 --> G8
    G8 --> G9["9 · Spazi affini"]
    G9 --> G10["10 · Spazi vettoriali"]
    G10 --> G11["11 · Indipendenza, basi, dimensione"]
    G11 --> G12["12 · Somma, intersezione, Grassmann"]
    G11 --> G13["13 · Applicazioni lineari"]
    G12 --> G13
    G13 --> G14["14 · Matrice rappresentativa e cambio di base"]
    G14 --> G15["15 · Endomorfismi, similitudine, diagonalizzabilità"]
    G15 --> G16["16 · Autovalori, autovettori e criteri di diagonalizzabilità"]
    G16 --> G17["17 · Spazi euclidei e teorema spettrale"]
    G17 --> G18["18 · Forme quadratiche"]
    G18 --> G19["19 · Coniche"]
    G19 --> G20["20 · Quadriche"]
    G16 --> G21["21 · PageRank e Perron-Frobenius"]
    G17 --> G22["22 · Compressione di immagini"]

    classDef fatto fill:#c8e6c9,stroke:#2e7d32,color:#000
    classDef corso fill:#fff3cd,stroke:#b8860b,color:#000
    classDef futuro stroke-dasharray: 5 5
    %% class G15 futuro
    %% class G1,G2 fatto
    %% class G3 corso
```

## Mappa degli argomenti

In quali lezioni si sviluppa ciascun argomento (clic sulla lezione per andare alla sezione).

| Argomento | Lezioni |
|---|---|
| 1 · Fondamenti teorici | [[#Lezione 0 · 16-09-2026\|L0]] · [[#Lezione 1 · 17-09-2026\|L1]] · [[#Lezione 3 · 30-09-2026\|L3]] |
| 2 · Vettori geometrici | [[#Lezione 2 · 18-09-2026\|L2]] |
| 3 · Matrici e prodotto matriciale | [[#Lezione 3 · 30-09-2026\|L3]] · [[#Lezione 4 · 01-10-2026\|L4]] |
| 4 · Matrice inversa | [[#Lezione 6 · 07-10-2026\|L6]] · [[#Lezione 7 · 08-10-2026\|L7]] |
| 5 · Metodo di eliminazione di Gauss (MEG) | [[#Lezione 6 · 07-10-2026\|L6]] · [[#Lezione 7 · 08-10-2026\|L7]] |
| 6 · Rango | [[#Lezione 6 · 07-10-2026\|L6]] · [[#Lezione 7 · 08-10-2026\|L7]] · [[#Esercitazione · 09-10-2026\|Es. 09-10]] · [[#Lezione 16 · 04-11-2026\|L16]] |
| 7 · Determinante | [[#Lezione 6 · 07-10-2026\|L6]] · [[#Lezione 7 · 08-10-2026\|L7]] · [[#Esercitazione · 09-10-2026\|Es. 09-10]] |
| 8 · Sistemi lineari | [[#Lezione 9 · 12-10-2026\|L9]] · [[#Lezione 10 · 14-10-2026\|L10]] · [[#Esercitazione · 27-10-2026\|Es. 27-10]] |
| 9 · Spazi affini | [[#Lezione 11 · 15-10-2026\|L11]] |
| 10 · Spazi vettoriali | [[#Lezione 11 · 15-10-2026\|L11]] · [[#Lezione 13 · 19-10-2026\|L13]] |
| 11 · Indipendenza lineare, basi e dimensione | [[#Lezione 13 · 19-10-2026\|L13]] · [[#Lezione 15 · 28-10-2026\|L15]] · [[#Lezione 16 · 04-11-2026\|L16]] |
| 12 · Somma, intersezione e formula di Grassmann | [[#Lezione 16 · 04-11-2026\|L16]] |
| 13 · Applicazioni lineari | [[#Lezione 17 · 05-11-2026\|L17]] · [[#Lezione 19 · 11-11-2026\|L19]] · [[#Lezione 20 · 12-11-2026\|L20]] · [[#Lezione 22 · 18-11-2026\|L22]] |
| 14 · Matrice rappresentativa e cambio di base | [[#Lezione 22 · 18-11-2026\|L22]] · [[#Lezione 23 · 19-11-2026\|L23]] |
| 15 · Endomorfismi, matrici simili e diagonalizzabilità | [[#Lezione 23 · 19-11-2026\|L23]] |
| 16 · Autovalori, autovettori e criteri di diagonalizzabilità | [[#Lezione 25 · 25-11-2026\|L25]] · [[#Lezione 26 · 26-11-2026\|L26]] |
| 17 · Spazi euclidei e teorema spettrale | [[#Lezione 28 · 02-12-2026\|L28]] · [[#Lezione 29 · 03-12-2026\|L29]] · [[#Lezione 31 · 09-12-2026\|L31]] · [[#Lezione 32 · 10-12-2026\|L32]] |
| 18 · Forme quadratiche | [[#Lezione 32 · 10-12-2026\|L32]] |
| 19 · Coniche | [[#Lezione 34 · 17-12-2026\|L34]] |
| 20 · Quadriche | [[#Lezione 35 · 18-12-2026\|L35]] |
| 21 · PageRank e teorema di Perron-Frobenius | [[#Lezione 35 · 18-12-2026\|L35]] |
| 22 · Compressione di immagini | [[#Lezione 35 · 18-12-2026\|L35]] |

---

## Lezione 0 · 16-09-2026

*Introduzione al corso; prodotto cartesiano; relazione binaria; relazione di equivalenza*

> [!abstract]- Stai per affrontare — 1 · Fondamenti teorici
> Il linguaggio di base: prodotto cartesiano, relazioni (in particolare di equivalenza e d'ordine) e funzioni. Servono per capire cosa sono i vettori geometrici (classi di equivalenza) e cosa significa "invertibile".

> [!important]- Da imparare — 1 · Fondamenti teorici
> - Prodotto cartesiano e relazione binaria; proprietà riflessiva, simmetrica, transitiva.
> - **Relazione di equivalenza**, classi di equivalenza, partizione.
> - Relazione d'ordine.
> - Funzioni: **iniettiva, suriettiva, biettiva**; come si nega un'implicazione.
> - Il campo $\mathbb{F}_2=\{0,1\}$ con le sue operazioni.

> [!question]- Checkpoint — 1 · Fondamenti teorici
> Sai dire se una relazione data è di equivalenza e descriverne le classi? Sai scrivere la negazione di "$f$ è iniettiva"?

- [x] [[11_Prodotto_Cartesiano]] — prodotto cartesiano *(L0)* ✅ 2026-12-12
- [x] [[12_Relazione_Binaria]] — relazione binaria *(L0)* ✅ 2026-12-12
- [x] [[13_Proprieta_Riflessiva_Simmetrica_Transitiva]] — proprietà *(L0)* ✅ 2026-12-12
- [x] [[14_Relazione_di_Equivalenza]] — equivalenza e classi *(L0)* ✅ 2026-12-12

---

## Lezione 1 · 17-09-2026

*Relazioni d'ordine; funzioni; iniettività e suriettività; prodotto cartesiano di più insiemi*

- [x] [[15_Relazione_di_Ordine]] — ordine *(L1)* ✅ 2026-12-12
- [x] [[16_Funzioni]] — funzioni *(L1)* ✅ 2026-12-12
- [x] [[17_Excursus_Logico_Negazione_Implicazione]] — negazione di un'implicazione *(L1)* ✅ 2026-12-12
- [x] [[18_Iniettivita_Suriettivita_Biettivita]] — iniettiva, suriettiva, biettiva *(L1)* ✅ 2026-12-12
- [x] [[19_Prodotto_Cartesiano_di_Piu_Insiemi]] — più insiemi *(L1)* ✅ 2026-12-12

---

## Lezione 2 · 18-09-2026

*Vettori geometrici (appunti OneNote «Vettori»): equipollenza, operazioni, coordinate, prodotto interno ed esterno, determinanti*

> [!abstract]- Stai per affrontare — 2 · Vettori geometrici
> Il modello geometrico intuitivo da cui nasce l'idea di spazio vettoriale: frecce nel piano/spazio, somma e moltiplicazione per scalare, prodotto interno ed esterno.

> [!important]- Da imparare — 2 · Vettori geometrici
> - Segmenti orientati, **equipollenza**, vettori come classi di equivalenza.
> - Somma di vettori e prodotto per scalare: proprietà.
> - Sistema di riferimento e **coordinate**.
> - **Prodotto interno** (ortogonalità) e **prodotto esterno** in coordinate.
> - Determinanti $2\times2$ e $3\times3$ (area/volume).

> [!question]- Checkpoint — 2 · Vettori geometrici
> Sai calcolare angolo tra due vettori, verificare ortogonalità e area di un parallelogramma?

- [x] [[20_Segmenti_Orientati_ed_Equipollenza]] — equipollenza *(L2)* ✅ 2026-12-12
- [x] [[21_Vettori_come_Classi_di_Equivalenza]] — vettori come classi *(L2)* ✅ 2026-12-12
- [x] [[22_Operazioni_tra_Vettori]] — operazioni *(L2)* ✅ 2026-12-12
- [x] [[23_Sistemi_di_Riferimento_e_Coordinate]] — coordinate *(L2)* ✅ 2026-12-12
- [x] [[24_Proprieta_delle_Operazioni_tra_Vettori]] — proprietà *(L2)* ✅ 2026-12-12
- [x] [[25_Prodotto_Interno_e_Ortogonalita]] — prodotto interno *(L2)* ✅ 2026-12-12
- [x] [[26_Prodotto_Interno_in_Coordinate]] — in coordinate *(L2)* ✅ 2026-12-12
- [x] [[27_Prodotto_Esterno]] — prodotto esterno *(L2)* ✅ 2026-12-12
- [x] [[28_Determinanti_2x2_e_3x3]] — determinanti $2\times2$, $3\times3$ *(L2)* ✅ 2026-12-12

---

## Lezione 3 · 30-09-2026

*Matrici: definizione ed esempi; campo F2; somma tra matrici; prodotto tra uno scalare e una matrice*

> [!abstract]- Stai per affrontare — 3 · Matrici e prodotto matriciale
> Le matrici come oggetti algebrici e come modo di **codificare funzioni**. Il punto chiave: il prodotto righe per colonne è costruito perché corrisponda alla **composizione**.

> [!important]- Da imparare — 3 · Matrici e prodotto matriciale
> - Definizione di matrice, casi speciali, uguaglianza.
> - Somma, opposta, prodotto per scalare.
> - **Prodotto righe per colonne** e compatibilità delle dimensioni.
> - Prodotto = composizione di funzioni.
> - Proprietà (associativa, distributiva) e **non commutatività**.
> - Matrice identità e matrici diagonali.

> [!question]- Checkpoint — 3 · Matrici e prodotto matriciale
> Sai moltiplicare due matrici a mano e spiegare perché $AB\ne BA$ in generale?

- [x] [[30_Matrici_come_Rappresentazione_di_Funzioni]] — matrici e funzioni *(L3)* ✅ 2026-12-12
- [x] [[31_Il_Campo_F2]] — $\mathbb{F}_2$ *(L3)* ✅ 2026-12-12
- [x] [[32_Definizione_di_Matrice]] — definizione *(L3)* ✅ 2026-12-12
- [x] [[33_Matrici_Casi_Speciali]] — casi speciali *(L3)* ✅ 2026-12-12
- [x] [[34_Confronto_e_Uguaglianza_tra_Matrici]] — uguaglianza *(L3)* ✅ 2026-12-12
- [x] [[35_Somma_tra_Matrici]] — somma *(L3)* ✅ 2026-12-12
- [x] [[36_Prodotto_di_una_Matrice_per_uno_Scalare]] — per uno scalare *(L3)* ✅ 2026-12-12
- [x] [[37_Efficienza_Computazionale]] — efficienza *(L3)* ✅ 2026-12-12

---

## Lezione 4 · 01-10-2026

*Prodotto matriciale righe per colonne; il prodotto codifica la composizione di funzioni; PageRank (parte 1); identità e diagonali*

- [x] [[40_Opposto_di_una_Matrice]] — opposta *(L4)* ✅ 2026-12-12
- [x] [[41_Prodotto_Matriciale_Righe_per_Colonne]] — prodotto righe per colonne *(L4)* ✅ 2026-12-12
- [x] [[42_Prodotto_e_Composizione_di_Funzioni]] — prodotto e composizione *(L4)*
- [x] [[43_PageRank_e_Matrice_di_Google]] — applicazione: PageRank *(L4)*
- [x] [[44_Proprieta_del_Prodotto_Matriciale]] — proprietà *(L4)* ✅ 2026-12-12
- [x] [[45_Matrice_Identita_e_Matrici_Diagonali]] — identità e diagonali *(L4)* ✅ 2026-12-12

---

## Lezione 6 · 07-10-2026

*Matrice invertibile; rango; determinante (sviluppo di Laplace); matrici triangolari; metodo di eliminazione di Gauss; pivot e matrice a scala*

> [!abstract]- Stai per affrontare — 4 · Matrice inversa
> L'analogo matriciale del reciproco: quando una matrice ha un'inversa e quali proprietà ha.

> [!important]- Da imparare — 4 · Matrice inversa
> - Definizione di matrice **invertibile**; l'inversa è **unica** e bilatera.
> - Non commutatività del prodotto e conseguenze sull'inversa.
> - Condizioni di esistenza (si completeranno con rango e determinante).

> [!question]- Checkpoint — 4 · Matrice inversa
> Se $AB=I$, perché anche $BA=I$? E perché $(AB)^{-1}=B^{-1}A^{-1}$?

> [!abstract]- Stai per affrontare — 5 · Metodo di eliminazione di Gauss (MEG)
> L'algoritmo centrale del corso: trasformare una matrice in forma a scala con operazioni elementari. Serve per rango, determinante, sistemi, inversa e basi.

> [!important]- Da imparare — 5 · Metodo di eliminazione di Gauss (MEG)
> - Le tre **operazioni elementari** sulle righe.
> - **Pivot** e matrice a scala.
> - **Reversibilità** delle operazioni.
> - Ogni operazione elementare è un prodotto per una matrice elementare.

> [!question]- Checkpoint — 5 · Metodo di eliminazione di Gauss (MEG)
> Sai ridurre a scala una matrice $4\times5$ senza errori di segno e individuare i pivot?

> [!abstract]- Stai per affrontare — 6 · Rango
> Una misura di "quanta informazione indipendente" c'è in una matrice. Le definizioni di rango (righe, colonne, pivot) coincidono: è un risultato chiave.

> [!important]- Da imparare — 6 · Rango
> - Definizione di rango e calcolo con il MEG.
> - **Rango per righe = rango per colonne**.
> - Spazio delle righe e delle colonne.
> - Rango e matrici di rango 1 (somma di $r$ matrici di rango 1).

> [!question]- Checkpoint — 6 · Rango
> Sai calcolare il rango di una matrice con parametro e dire per quali valori cambia?

> [!abstract]- Stai per affrontare — 7 · Determinante
> Un numero associato a una matrice quadrata che dice se è invertibile, e come cambia il volume. Si studia sia con lo sviluppo di Laplace sia con il MEG.

> [!important]- Da imparare — 7 · Determinante
> - **Sviluppo di Laplace** e matrici triangolari.
> - Proprietà: normalizzato, **alternante**, **multilineare**; righe uguali ⇒ $\det=0$.
> - Effetto delle operazioni elementari sul determinante.
> - **Teorema di Binet**: $\det(AB)=\det A\det B$.
> - Calcolo con il MEG vs Laplace vs metodo misto.

> [!question]- Checkpoint — 7 · Determinante
> Sai calcolare un determinante $4\times4$ con il metodo misto e dire perché scambiare due righe cambia il segno?

- [x] [[60_Matrice_Invertibile]] — definizione *(L6)* ✅ 2026-12-13
- [x] [[61_Unicita_e_Bilateralita_dell_Inversa]] — unicità *(L6)* ✅ 2026-12-13
- [x] [[62_Non_Commutativita_del_Prodotto_Matriciale]] — non commutatività *(L6)* ✅ 2026-12-13
- [x] [[63_Rango_di_una_Matrice]] — rango *(L6)* ✅ 2026-12-13
- [x] [[64_Rango_e_Matrice_di_Probabilita_Congiunta]] — applicazione probabilistica *(L6)* ✅ 2026-12-13
- [x] [[65_Determinante_Sviluppo_di_Laplace]] — Laplace *(L6)* ✅ 2026-12-13
- [x] [[66_Matrici_Triangolari]] — triangolari *(L6)* ✅ 2026-12-13
- [x] [[67_Operazioni_Elementari_sulle_Righe]] — operazioni elementari *(L6)* ✅ 2026-12-13
- [x] [[68_Metodo_di_Eliminazione_di_Gauss]] — MEG *(L6)* ✅ 2026-12-13
- [x] [[69_Pivot_e_Matrice_a_Scala]] — pivot e scala *(L6)* ✅ 2026-12-13

---

## Lezione 7 · 08-10-2026

*Reversibilità del MEG; codifica del MEG con il prodotto matriciale; rango con il MEG; teorema di Binet; determinante con il MEG; proprietà del determinante*

- [x] [[70_Reversibilita_del_MEG]] — reversibilità *(L7)* ✅ 2026-12-14
- [x] [[71_Codifica_del_MEG_con_il_Prodotto_Matriciale]] — MEG come prodotto *(L7)* ✅ 2026-12-14
- [x] [[72_Esistenza_della_Matrice_Inversa]] — esistenza *(L7)* ✅ 2026-12-14
- [x] [[73_MEG_e_Rango]] — MEG e rango *(L7)* ✅ 2026-12-14
- [x] [[74_Teorema_di_Binet]] — Binet *(L7)* ✅ 2026-12-14
- [x] [[75_Calcolo_del_Determinante_con_il_MEG]] — calcolo con il MEG *(L7)* ✅ 2026-12-14
- [x] [[76_Determinante_Normalizzato_e_Alternante]] — normalizzato, alternante *(L7)* ✅ 2026-12-14
- [x] [[77_Determinante_Multilineare]] — multilineare *(L7)* ✅ 2026-12-14
- [x] [[78_Determinante_e_Sostituzione]] — sostituzione *(L7)* ✅ 2026-12-14
- [x] [[79_Determinante_con_Righe_Uguali]] — righe uguali *(L7)* ✅ 2026-12-14

---

## Esercitazione · 09-10-2026

*Esercizi 5.1 (calcolo del determinante con MEG, Laplace e metodo misto) ed EE1 (matrice come somma di matrici di rango 1)*

- [x] [[103_Esercizio_5_1_Calcolo_del_Determinante]] — *(esercizio)* Es. 5.1 ✅ 2026-12-15
- [x] [[104_Determinante_con_il_MEG_Esempio_con_Scambio_di_Righe]] — *(esercizio)* ✅ 2026-12-15
- [x] [[105_Determinante_Laplace_Esempio_3x3_Riga_3]] — *(esercizio)* ✅ 2026-12-15
- [x] [[106_Determinante_Metodo_Misto_MEG_e_Laplace]] — *(esercizio)* ✅ 2026-12-15
- [x] [[107_Confronto_Metodi_Calcolo_Determinante]] — confronto *(esercizi 09-10)* ✅ 2026-12-15
- [x] [[108_Esercizio_EE1_Somma_di_Matrici_di_Rango_1]] — *(esercizio)* EE1 ✅ 2026-12-15
- [x] [[109_EE1_Riduzione_a_Scala_di_A]] — *(esercizio)* ✅ 2026-12-15
- [x] [[110_EE1_Fattorizzazione_con_Matrici_Elementari]] — *(esercizio)* $A=PLU$ ✅ 2026-12-15
- [x] [[111_EE1_Somma_di_Tre_Matrici_di_Rango_1]] — *(esercizio)* ✅ 2026-12-15

---

## Lezione 9 · 12-10-2026

*Rappresentazioni matriciali di un sistema lineare; risoluzione via MEG; teorema di Rouché-Capelli*

> [!abstract]- Stai per affrontare — 8 · Sistemi lineari
> Il problema pratico che motiva tutta la teoria: risolvere $A\underline{x}=\underline{b}$. Qui convergono MEG, rango, determinante e matrice inversa.

> [!important]- Da imparare — 8 · Sistemi lineari
> - Rappresentazioni matriciali di un sistema.
> - Risoluzione con il MEG.
> - **Teorema di Rouché–Capelli**: esistenza e numero di soluzioni.
> - **Nucleo** e sistema omogeneo associato; **teorema di struttura** delle soluzioni.
> - **Teorema di Cramer**.
> - Ricerca dell'inversa con il MEG e teorema sull'invertibilità.
> - Sistemi con **parametro**.

> [!question]- Checkpoint — 8 · Sistemi lineari
> Dato un sistema con parametro $k$, sai dire per quali $k$ ha 0, 1 o $\infty^m$ soluzioni e descriverle?

- [x] [[80_Rappresentazioni_Matriciali_di_un_Sistema_Lineare]] — forma matriciale *(L9)* ✅ 2026-12-16
- [x] [[81_Risoluzione_di_un_Sistema_con_MEG_Esempio_Parametrico]] — risoluzione con il MEG *(L9)* ✅ 2026-12-16
- [x] [[82_Teorema_di_Rouche_Capelli]] — Rouché–Capelli *(L9)* ✅ 2026-12-17

---

## Lezione 10 · 14-10-2026

*Commenti a Rouché-Capelli; nucleo; teorema di struttura; teorema di Cramer; ricerca della matrice inversa; teorema sull'invertibilità*

- [x] [[83_Esempio_Sistema_con_Parametro_k_e_Rouche_Capelli]] — esempio con $k$ *(L10)* ✅ 2026-12-17
- [x] [[84_Nucleo_e_Sistema_Omogeneo_Associato]] — nucleo, omogeneo *(L10)* ✅ 2026-12-17
- [x] [[85_Teorema_di_Struttura_delle_Soluzioni]] — struttura *(L10)* ✅ 2026-12-17
- [x] [[86_Teorema_di_Cramer]] — Cramer *(L10)* ✅ 2026-12-17
- [x] [[87_Ricerca_della_Matrice_Inversa]] — ricerca dell'inversa *(L10)* ✅ 2026-12-17
- [x] [[88_Teorema_sull_Invertibilita_della_Matrice]] — invertibilità *(L10)* ✅ 2026-12-17

---

## Lezione 11 · 15-10-2026

*Spazi affini (cartesiane e parametriche); spazio vettoriale: definizione ed esempi; sottospazi vettoriali*

> [!abstract]- Stai per affrontare — 9 · Spazi affini
> L'interpretazione geometrica delle soluzioni: l'insieme delle soluzioni di un sistema è un "sottospazio traslato". È il ponte verso gli spazi vettoriali astratti.

> [!important]- Da imparare — 9 · Spazi affini
> - Equazioni cartesiane e parametriche.
> - Perché le soluzioni di un sistema **omogeneo** sono chiuse per somma e scalari.

> [!abstract]- Stai per affrontare — 10 · Spazi vettoriali
> La struttura astratta: un insieme con somma e prodotto per scalare che rispetta gli assiomi. Da qui il corso diventa teorico: dimostrare da definizioni.

> [!important]- Da imparare — 10 · Spazi vettoriali
> - **Assiomi** di spazio vettoriale e proprietà che ne seguono.
> - Esempi: $\mathbb{K}^n$, matrici, polinomi, funzioni.
> - **Sottospazi**: criterio per riconoscerli.
> - **Combinazioni lineari**, **span**, insiemi di **generatori**.

> [!question]- Checkpoint — 10 · Spazi vettoriali
> Sai mostrare in tre righe che un insieme dato è (o non è) un sottospazio?

- [x] [[89_Interpretazione_Geometrica_dei_Sistemi_Lineari_Spazi_Affini]] — interpretazione geometrica *(L11)* ✅ 2026-12-17
- [x] [[90_Sistemi_Omogenei_e_Chiusura_della_Somma]] — chiusura *(L11)* ✅ 2026-12-17
- [x] [[91_Spazio_Vettoriale_Definizione]] — definizione *(L11)* ✅ 2026-12-17
- [x] [[92_Esempi_di_Spazi_Vettoriali]] — esempi *(L11)* ✅ 2026-12-17
- [x] [[93_Proprieta_Fondamentali_degli_Spazi_Vettoriali]] — proprietà *(L11)* ✅ 2026-12-18
- [x] [[94_Sottospazi_Vettoriali]] — sottospazi *(L11)* ✅ 2026-12-18

---

## Lezione 13 · 19-10-2026

*Combinazioni lineari e span; generatori; vettori linearmente indipendenti; base; teorema di unicità della rappresentazione; dimensione*

> [!abstract]- Stai per affrontare — 11 · Indipendenza lineare, basi e dimensione
> Il cuore della teoria: quanti vettori servono davvero per descrivere uno spazio? Risposta: la **dimensione**, ben definita grazie al lemma fondamentale.

> [!important]- Da imparare — 11 · Indipendenza lineare, basi e dimensione
> - **Indipendenza/dipendenza lineare**, vettori ridondanti.
> - **Base**; unicità della rappresentazione rispetto a una base.
> - **Lemma fondamentale** e **teorema della dimensione**.
> - Dimensione: massimo numero di indipendenti, minimo numero di generatori.
> - Basi canoniche; **estrazione** di una base da un insieme di generatori e **completamento**.
> - Calcolo pratico con il MEG (righe / pivot delle colonne).

> [!question]- Checkpoint — 11 · Indipendenza lineare, basi e dimensione
> Dati dei vettori di $\mathbb{R}^4$, sai estrarne una base e completarla a base di $\mathbb{R}^4$?

- [x] [[95_Combinazioni_Lineari_e_Span]] — combinazioni e span *(L13)* ✅ 2026-12-21
- [x] [[96_Insieme_di_Generatori]] — generatori *(L13)* ✅ 2026-12-21
- [x] [[97_Esempio_Generatori_di_R3_e_Rappresentazioni_Multiple]] — esempio *(L13)* ✅ 2026-12-21
- [x] [[98_Vettori_Linearmente_Indipendenti]] — indipendenza *(L13)* ✅ 2026-12-21
- [x] [[99_Dipendenza_Lineare_e_Vettori_Ridondanti]] — dipendenza *(L13)* ✅ 2026-12-21
- [x] [[100_Base_di_uno_Spazio_Vettoriale]] — base *(L13)* ✅ 2026-12-21
- [x] [[101_Teorema_di_Unicita_della_Rappresentazione_rispetto_a_una_Base]] — unicità della rappresentazione *(L13)* ✅ 2026-12-21
- [x] [[102_Dimensione_di_uno_Spazio_Vettoriale]] — dimensione *(L13)* ✅ 2026-12-21

---

## Esercitazione · 27-10-2026

*Esercizio 5.4: sistemi lineari con parametro (determinante, Cramer, caso singolare)*

- [x] [[112_Esercizio_5_4_Sistemi_con_Parametro]] — *(esercizio)* Es. 5.4 ✅ 2026-12-21
- [x] [[113_Esercizio_5_4_i_Determinante_Sempre_Nullo]] — *(esercizio)* (i) ✅ 2026-12-21
- [x] [[114_Esercizio_5_4_ii_Cramer_e_Caso_Singolare]] — *(esercizio)* (ii) ✅ 2026-12-21
- [x] [[115_Esercizio_5_4_iii_Quattro_Equazioni_Tre_Incognite]] — *(esercizio)* (iii) ✅ 2026-12-18
- [x] [[116_Strategia_Determinante_per_Sistemi_con_Parametro]] — strategia *(osservazione)* ✅ 2026-12-18

---

## Lezione 15 · 28-10-2026

*Lemma fondamentale; teorema della dimensione; significato della dimensione; spazi finitamente generati; basi canoniche; estrazione e completamento di una base; fac-simile d'esame*

- [x] [[117_Lemma_Fondamentale_Teorema_15_1]] — lemma fondamentale *(L15)* ✅ 2026-12-21
- [x] [[118_Teorema_della_Dimensione_Teorema_15_2]] — teorema della dimensione *(L15)* ✅ 2026-12-22
- [x] [[119_Significato_della_Dimensione_Massimo_Indipendenti_e_Minimo_Generatori]] — significato *(L15)* ✅ 2026-12-22
- [x] [[120_Spazi_Vettoriali_Finitamente_Generati_e_Non]] — finitamente generati *(L15)* ✅ 2026-12-22
- [x] [[121_Basi_Canoniche]] — basi canoniche *(L15)* ✅ 2026-12-22
- [x] [[122_Estrazione_e_Completamento_Due_Problemi_Classici]] — estrazione e completamento *(L15)* ✅ 2026-12-22
- [x] [[123_Base_per_Costruzione_Libera_con_il_MEG_sulle_Righe]] — MEG sulle righe *(L15)* ✅ 2026-12-22
- [x] [[124_Estrazione_di_una_Base_con_i_Pivot_delle_Colonne]] — pivot delle colonne *(L15)* ✅ 2026-12-22
- [x] [[125_Completamento_ad_una_Base]] — completamento *(L15)* ✅ 2026-12-22
- [x] [[126_Fac_simile_28_10_Esercizio_su_Sottospazi_Dimensione_e_Basi]] — *(esercizio)* fac-simile ✅ 2026-12-22
- [x] [[127_Fac_simile_i_V_e_un_Sottospazio_Due_Strategie]] — *(esercizio)* (i) ✅ 2026-12-22
- [x] [[128_Fac_simile_ii_Dimensione_e_Basi_di_V_e_W]] — *(esercizio)* (ii) ✅ 2026-12-22
- [x] [[129_Fac_simile_iii_Identita_come_Somma_di_un_Elemento_di_V_e_di_W]] — *(esercizio)* (iii) ✅ 2026-12-22

---

## Lezione 16 · 04-11-2026

*Riepilogo sul rango; spazio delle righe e delle colonne; la dimensione come misura; intersezione e somma di sottospazi; formula di Grassmann*

> [!abstract]- Stai per affrontare — 12 · Somma, intersezione e formula di Grassmann
> Come si combinano due sottospazi: l'intersezione resta un sottospazio, l'unione no, e si introduce il sottospazio somma. La formula di Grassmann lega le dimensioni.

> [!important]- Da imparare — 12 · Somma, intersezione e formula di Grassmann
> - Intersezione di sottospazi (è un sottospazio).
> - Perché l'**unione** in generale non lo è; sottospazio **somma** $U+W$.
> - **Formula di Grassmann**: $\dim(U+W)=\dim U+\dim W-\dim(U\cap W)$.

> [!question]- Checkpoint — 12 · Somma, intersezione e formula di Grassmann
> Sai calcolare base e dimensione di $U\cap W$ e di $U+W$ per due sottospazi di $\mathbb{R}^4$?

- [x] [[130_Riepilogo_sulle_Definizioni_di_Rango]] — riepilogo *(L16)* ✅ 2026-12-23
- [x] [[131_Spazio_delle_Righe_e_delle_Colonne]] — spazio righe/colonne *(L16)* ✅ 2026-12-23
- [x] [[132_Significato_della_Dimensione_Seconda_Parte]] — la dimensione come misura *(L16)* ✅ 2026-12-23
- [x] [[133_Intersezione_di_Sottospazi_Vettoriali]] — intersezione *(L16)* ✅ 2026-12-26
- [x] [[134_Unione_di_Sottospazi_e_Sottospazio_Somma]] — unione e somma *(L16)* ✅ 2026-12-26
- [x] [[135_Formula_di_Grassmann_Teorema_16_3]] — Grassmann *(L16)* ✅ 2026-12-26

---

## Lezione 17 · 05-11-2026

*Applicazioni lineari (definizione, esempi, proprietà); composizione e inversione; come definire un'applicazione lineare su una base*

> [!abstract]- Stai per affrontare — 13 · Applicazioni lineari
> Le funzioni "compatibili" con la struttura vettoriale. Sono il vero oggetto del corso e le matrici ne saranno la rappresentazione.

> [!important]- Da imparare — 13.1 · Definizione, esempi e proprietà
> - Definizione: additività e omogeneità; **$L(\underline0)=\underline0$**.
> - Esempi e **controesempi**: $L_A$, trasposizione, traccia, derivata.
> - Composizione e inversione.
> - Una applicazione lineare è determinata dai valori sulla base (**Prop. 17.2**).
> - Applicazioni $\mathbb{K}^n\to\mathbb{K}^m$ e matrice associata.

- [x] [[136_Applicazioni_Lineari_Definizione_17_1]] — definizione *(L17)* ✅ 2026-12-26
- [x] [[137_Esempi_di_Applicazioni_Lineari_Matrici_Trasposizione_Traccia]] — esempi *(L17)* ✅ 2026-12-26
- [x] [[138_Derivata_come_Applicazione_Lineare]] — derivata *(L17)* ✅ 2026-12-26
- [x] [[139_Proprieta_delle_Applicazioni_Lineari]] — proprietà *(L17)* ✅ 2026-12-26
- [ ] [[140_Esempi_e_Controesempi_di_Applicazioni_Lineari]] — controesempi *(L17)*
- [ ] [[141_Composizione_e_Inversione_di_Applicazioni_Lineari]] — composizione e inversione *(L17)*
- [ ] [[142_Come_Definire_una_Applicazione_Lineare_Proposizione_17_2]] — Prop. 17.2 *(L17)*
- [ ] [[143_Esempio_Applicazione_Lineare_da_Polinomi_a_Matrici]] — esempio *(L17)*
- [ ] [[144_Applicazioni_Lineari_da_Kn_a_Km_e_Matrice_Associata]] — $\mathbb{K}^n\to\mathbb{K}^m$ *(L17)*

---

## Lezione 19 · 11-11-2026

*Immagine e controimmagine di sottospazi; immagine di un'applicazione lineare; suriettività*

> [!important]- Da imparare — 13.2 · Immagine e suriettività
> - Immagine e controimmagine di sottospazi (sono sottospazi).
> - $\operatorname{Im}L$ e **suriettività**.
> - **Prop. 19.1**: l'immagine dei generatori genera l'immagine.
> - Per $L_A$: $\operatorname{Im}L_A=\operatorname{col}(A)$, suriettiva $\iff r(A)=m$.

- [ ] [[146_Immagine_e_Controimmagine_di_Sottospazi_Vettoriali]] — immagine e controimmagine *(L19)*
- [ ] [[147_Immagine_di_una_Applicazione_Lineare_e_Suriettivita]] — immagine e suriettività *(L19)*
- [ ] [[148_Proposizione_19_1_Immagine_dei_Generatori]] — Prop. 19.1 *(L19)*
- [ ] [[149_Conseguenze_della_Suriettivita_Generatori_e_Dimensione]] — conseguenze *(L19)*
- [ ] [[150_Suriettivita_di_L_A_e_Spazio_delle_Colonne]] — $L_A$ e $\operatorname{col}(A)$ *(L19)*

---

## Lezione 20 · 12-11-2026

*Nucleo e criterio di iniettività; teorema della fibra; isomorfismi; teorema di isomorfismo; mappa delle coordinate e di parametrizzazione*

> [!important]- Da imparare — 13.3 · Nucleo e iniettività
> - **Nucleo** $\ker L$.
> - **Teorema 20.1**: $L$ iniettiva $\iff\ker L=\{\underline0\}$.
> - Per $L_A$: iniettiva $\iff r(A)=n$.
> - **Cor. 20.2**: iniettività e indipendenza lineare.
> - **Teorema della fibra** (20.3): le controimmagini sono "nucleo traslato".

> [!question]- Checkpoint — 13.3 · Nucleo e iniettività
> Sai calcolare nucleo e immagine di $L_A$ e dedurne iniettività/suriettività dal rango?

> [!important]- Da imparare — 13.4 · Isomorfismi e coordinate
> - **Isomorfismo** (Def. 20.4): lineare e biettiva; conserva le basi.
> - **Teorema 20.5**: spazi finitamente generati sono isomorfi $\iff$ hanno la stessa dimensione.
> - **Mappa delle coordinate** e **mappa di parametrizzazione** (Def. 20.6).
> - Il **paradigma**: rappresentare $L$ con una matrice rispetto a due basi.

- [ ] [[151_Nucleo_di_una_Applicazione_Lineare]] — nucleo *(L20)*
- [ ] [[152_Teorema_20_1_Criterio_di_Iniettivita]] — Teorema 20.1 *(L20)*
- [ ] [[153_Conseguenze_del_Criterio_di_Iniettivita_L_A_e_Rango]] — $L_A$ e rango *(L20)*
- [ ] [[154_Corollario_20_2_Iniettivita_e_Indipendenza_Lineare]] — Cor. 20.2 *(L20)*
- [ ] [[155_Teorema_20_3_Teorema_della_Fibra]] — fibra *(L20)*
- [ ] [[156_Isomorfismi_Definizione_20_4_e_Conservazione_delle_Basi]] — isomorfismi *(L20)*
- [ ] [[157_Teorema_20_5_Teorema_di_Isomorfismo_tra_Spazi_Finitamente_Generati]] — Teorema 20.5 *(L20)*
- [ ] [[158_Mappa_delle_Coordinate_e_Mappa_di_Parametrizzazione_Definizione_20_6]] — coordinate e parametrizzazione *(L20)*
- [ ] [[159_Esempio_Mappa_di_Parametrizzazione_Polinomi_di_Grado_al_piu_2]] — esempio *(L20)*
- [ ] [[160_Paradigma_Rappresentare_una_Applicazione_Lineare_con_una_Matrice]] — paradigma *(L20)*

---

## Lezione 22 · 18-11-2026

*Matrice rappresentativa; teorema di nullità più rango; dipendenza della matrice rappresentativa dalle basi; simmetria assiale*

> [!important]- Da imparare — 13.5 · Teorema di nullità più rango
> - **Teorema 22.2**: $\dim V=\dim\ker L+\dim\operatorname{im}L$.
> - Dimostrazione: si porta tutto in $\mathbb{K}^n$ con le mappe delle coordinate e si usa Rouché–Capelli ($\dim\ker A=n-r(A)$).

> [!abstract]- Stai per affrontare — 14 · Matrice rappresentativa e cambio di base
> Il completamento del paradigma: costruire concretamente la matrice $A$ di $L$ rispetto a due basi, vedere che dipende dalle basi scelte e capire come si passa da una matrice rappresentativa a un'altra con la **matrice del cambio di base**. L'esempio guida è la simmetria assiale in $\mathbb{R}^2$.

> [!important]- Da imparare — 14 · Matrice rappresentativa e cambio di base
> - Come si costruisce $A=M_{\mathcal{B}}^{\mathcal{C}}(L)$: le colonne sono $\mathcal{X}_{\mathcal{C}}(L(\underline v_j))$.
> - **Def. 22.1** (matrice rappresentativa) e notazione $M_{\mathcal{B}}^{\mathcal{C}}(L)$.
> - Ogni applicazione lineare ha infinite matrici rappresentative; si può scegliere la base "più favorevole" (matrice diagonale: meno memoria, meno calcoli).
> - **Def. 23.1**: matrice del cambio di base $M_{\mathcal{B}_2}^{\mathcal{B}_1}(\mathrm{id})$, invertibile con inversa $M_{\mathcal{B}_1}^{\mathcal{B}_2}(\mathrm{id})$.
> - Relazione $A=PBP^{-1}$ e conseguenza $\det A=\det B$.

> [!question]- Checkpoint — 14 · Matrice rappresentativa e cambio di base
> Sai scrivere la matrice rappresentativa di una $L$ data rispetto a due basi, e la matrice del cambio di base tra le due?

- [ ] [[161_Obiettivo_Costruire_la_Matrice_del_Paradigma]] — obiettivo e costruzione di $A$ *(L22)*
- [ ] [[162_Matrice_Rappresentativa_Definizione_22_1]] — Def. 22.1 *(L22)*
- [ ] [[163_Esempio_Matrice_Rappresentativa_del_Prodotto_a_Sinistra_per_una_Matrice]] — *(esempio)* $X\mapsto BX$ su $M_{\mathbb{R}}(2,2)$ *(L22)*
- [ ] [[164_Teorema_22_2_Teorema_di_Nullita_piu_Rango]] — nullità + rango *(L22)*
- [ ] [[165_Dipendenza_della_Matrice_Rappresentativa_dalle_Basi]] — dipendenza dalle basi, D1 e D2 *(L22)*
- [ ] [[166_Esempio_Simmetria_Assiale_Matrice_nella_Base_Canonica]] — *(esempio)* simmetria assiale, base canonica *(L22)*

---

## Lezione 23 · 19-11-2026

*Simmetria assiale in base adattata; matrice del cambio di base; $\det A=\det B$; endomorfismi; matrici simili; matrici diagonalizzabili*

> [!abstract]- Stai per affrontare — 15 · Endomorfismi, matrici simili e diagonalizzabilità
> Il caso $L:V\to V$: le matrici rappresentative sono quadrate e rappresentare lo stesso endomorfismo equivale a essere **simili**. La similitudine è una relazione di equivalenza; si cerca nello "strato" di $A$ la matrice migliore, cioè diagonale.

> [!important]- Da imparare — 15 · Endomorfismi, matrici simili e diagonalizzabilità
> - **Endomorfismo**; $A=PBP^{-1}$, $B=P^{-1}AP$.
> - **Def. 23.2**: matrici simili.
> - La similitudine è riflessiva, simmetrica, transitiva: classi di similitudine $[A]$.
> - **Def. 23.3**: matrice diagonalizzabile.

> [!info]- Nota — 15 · Endomorfismi, matrici simili e diagonalizzabilità
> La ricerca di $P$ e $D$ (autovalori/autovettori) è trattata a partire dalla [[#Lezione 25 · 25-11-2026|Lezione 25]].

- [ ] [[167_Simmetria_Assiale_Base_Adattata_e_Matrice_Diagonale]] — *(esempio)* base adattata, matrice diagonale *(L23)*
- [ ] [[168_Matrice_del_Cambio_di_Base_Definizione_23_1]] — matrice del cambio di base *(L23)*
- [ ] [[169_Esempio_Cambio_di_Base_per_la_Simmetria_Assiale]] — *(esempio)* $A=PBP^{-1}$ *(L23)*
- [ ] [[170_Determinante_e_Matrici_Rappresentative_della_Stessa_Applicazione_Lineare]] — $\det A=\det B$ *(L23)*
- [ ] [[171_Endomorfismi_e_Matrici_Rappresentative]] — endomorfismi *(L23)*
- [ ] [[172_Matrici_Simili_Definizione_23_2]] — Def. 23.2 *(L23)*
- [ ] [[173_La_Similitudine_tra_Matrici_e_una_Relazione_di_Equivalenza]] — similitudine come equivalenza *(L23)*
- [ ] [[174_Matrici_Diagonalizzabili_Definizione_23_3]] — Def. 23.3 *(L23)*

---

## Lezione 25 · 25-11-2026

*Dipendenza dal campo; autovettore e autovalore; primo criterio di diagonalizzabilità; ricerca degli autovettori*

> [!abstract]- Stai per affrontare — 16 · Autovalori, autovettori e criteri di diagonalizzabilità
> Come si **trova** una rappresentazione diagonale: gli **autovettori** sono i vettori su cui $L$ agisce come un prodotto per uno scalare; $A$ è diagonalizzabile se esiste una base di autovettori. Si ricavano gli autovalori dal **polinomio caratteristico**, si introducono le **molteplicità** algebrica e geometrica e si dimostrano due criteri di diagonalizzabilità. Si vede anche che la diagonalizzabilità **dipende dal campo** ($\mathbb{Q},\mathbb{R},\mathbb{C}$).

> [!important]- Da imparare — 16 · Autovalori, autovettori e criteri di diagonalizzabilità
> - **Def. 25.1**: autovettore e autovalore; $L(\underline v)=\lambda\underline v$, $\underline v\ne\underline 0$.
> - **Teo. 25.2** (primo criterio): $A$ diagonalizzabile $\iff$ esiste una base di $\mathbb{K}^n$ di autovettori (con dimostrazione).
> - $\lambda$ autovalore $\iff\det(A-\lambda\mathrm{Id})=0$ (sistema omogeneo, Rouché-Capelli, teorema di invertibilità).
> - **Def. 26.1**: polinomio caratteristico $\chi_A(x)=\det(A-x\mathrm{Id})$, grado $n$; autovalori $=$ radici in $\mathbb{K}$.
> - **Def. 26.2**: molteplicità algebrica $a_\lambda$, autospazio $V_\lambda$, molteplicità geometrica $g_\lambda$; $1\le g_\lambda\le a_\lambda$.
> - Autospazi di autovalori distinti: $V_\lambda\cap V_\mu=\{\underline 0\}$, somma diretta.
> - **Teo. 26.3** (secondo criterio): $\sum a_{\lambda_i}=n$ e $g_{\lambda_i}=a_{\lambda_i}$ per ogni $i$.
> - Autovalori **semplici** ($a_\lambda=1$) e **regolari** ($g_\lambda=a_\lambda$); proprietà preservate dalla similitudine.

> [!question]- Checkpoint — 16 · Autovalori, autovettori e criteri di diagonalizzabilità
> Data una matrice quadrata, sai calcolare $\chi_A$, autovalori, autospazi, e decidere se è diagonalizzabile (e su quale campo)? Sai trovare $P$ e $D$?

- [ ] [[175_La_Diagonalizzabilita_Dipende_dal_Campo]] — dipendenza dal campo, tre domande *(L25)*
- [ ] [[176_Obiettivo_1_Azione_di_L_sulla_Base_Diagonalizzante]] — $L(\underline v_i)=d_{ii}\underline v_i$ *(L25)*
- [ ] [[177_Definizione_25_1_Autovettore_e_Autovalore]] — Def. 25.1 *(L25)*
- [ ] [[178_Teorema_25_2_Primo_Criterio_di_Diagonalizzabilita]] — Teo. 25.2 *(L25)*
- [ ] [[178_Teorema_25_2_Primo_Criterio_di_Diagonalizzabilita#Dimostrazione|Dimostrazione del primo criterio di diagonalizzabilità]] — dimostrazione *(L25)*
- [ ] [[180_Obiettivo_Concreto_Ricerca_degli_Autovettori_e_Esempio_1]] — *(esempio)* $L(p)=tp''-p'$, matrice *(L25)*
- [ ] [[181_Autovettori_come_Soluzioni_Non_Nulle_del_Sistema_Omogeneo_A_meno_lambda_Id]] — $\det(A-\lambda\mathrm{Id})=0$ *(L25)*
- [ ] [[182_Esempio_1_Autovettori_di_Autovalore_0_e_Non_Diagonalizzabilita]] — *(esempio)* nucleo, non diagonalizzabile *(L25)*

---

## Lezione 26 · 26-11-2026

*Rotazione su $\mathbb{Q},\mathbb{R},\mathbb{C}$; polinomio caratteristico; molteplicità algebrica/geometrica, autospazi; secondo criterio; autovalori semplici/regolari; proprietà della similitudine*

- [ ] [[183_Esempio_2_Rotazione_senza_Autovalori_su_Q_e_R]] — *(esempio)* rotazione di $\pi/2$ su $\mathbb{Q},\mathbb{R}$ *(L26)*
- [ ] [[184_Esempio_2_Diagonalizzazione_della_Rotazione_su_C]] — *(esempio)* diagonalizzazione su $\mathbb{C}$ *(L26)*
- [ ] [[185_Definizione_26_1_Polinomio_Caratteristico]] — Def. 26.1 *(L26)*
- [ ] [[186_Definizione_26_2_Molteplicita_Algebrica_Autospazio_Molteplicita_Geometrica]] — Def. 26.2 *(L26)*
- [ ] [[187_Autospazi_di_Autovalori_Distinti_e_Somma_Diretta]] — $V_\lambda\cap V_\mu=\{\underline 0\}$ *(L26)*
- [ ] [[188_Teorema_26_3_Secondo_Criterio_di_Diagonalizzabilita]] — Teo. 26.3 con dimostrazione *(L26)*
- [ ] [[189_Autovalori_Semplici_e_Regolari]] — semplice $\Rightarrow$ regolare *(L26)*
- [ ] [[190_Proprieta_Preservate_dalla_Similitudine]] — $\det$, $r$, $\chi$, $\mathrm{tr}$ *(L26)*

---

## Lezione 28 · 02-12-2026

*Spazio euclideo; norma; Cauchy-Schwarz e disuguaglianza triangolare; angolo; vettori ortogonali*

> [!abstract]- Stai per affrontare — 17 · Spazi euclidei e teorema spettrale
> Si arricchisce lo spazio vettoriale reale con un **prodotto scalare**: nascono norma, angoli e ortogonalità. Le basi **ortogonali/ortonormali** semplificano il calcolo delle coordinate e il cambio di base ($P^{-1}=P^T$); si arriva al **teorema spettrale**: le matrici simmetriche reali sono ortogonalmente diagonalizzabili.

> [!important]- Da imparare — 17 · Spazi euclidei e teorema spettrale
> - **Def. 28.1**: spazio euclideo (commutatività, bilinearità, positività); esempi: $\mathbb{R}^n$, $\mathcal{C}^0([a,b])$, $M_{\mathbb{R}}(n,n)$ con $\mathrm{tr}(B^TA)$.
> - **Norma** $\|\underline v\|=\sqrt{\langle\underline v,\underline v\rangle}$; **Cauchy-Schwarz** (con dimostrazione) e disuguaglianza triangolare.
> - **Angolo** tra vettori e **ortogonalità**.
> - **Pitagora generalizzato** (ortogonali $\Rightarrow$ indipendenti); basi ortogonali/ortonormali; **coefficienti di Fourier**.
> - **Matrici ortogonalmente diagonalizzabili**, $P^{-1}=P^T$, $A=A^T$; **teorema spettrale**; autovettori di autovalori distinti ortogonali.
> - **Complemento ortogonale** $H^\perp$ (Def. 31.1), $H\oplus H^\perp=V$; **teorema della proiezione ortogonale** (Teo. 31.2: esistenza, unicità, minima distanza); **Gram-Schmidt**.
> - **Proiezione ortogonale $P_H$** come endomorfismo: $\mathrm{Im}=H$, $\mathrm{Ker}=H^\perp$, autovalori $0$ e $1$, ortogonalmente diagonalizzabile, matrice simmetrica.

> [!question]- Checkpoint — 17 · Spazi euclidei e teorema spettrale
> Sai verificare che un prodotto è scalare, calcolare norma e angolo, trovare le coordinate rispetto a una base ortogonale con i coefficienti di Fourier, e spiegare perché una matrice ortogonalmente diagonalizzabile è simmetrica?

- [ ] [[191_Definizione_28_1_Spazio_Euclideo]] — Def. 28.1 *(L28)*
- [ ] [[192_Esempi_di_Spazi_Euclidei_R_n_e_Funzioni_Continue]] — *(esempi)* $\mathbb{R}^n$, $\mathcal{C}^0$ *(L28)*
- [ ] [[193_Prodotto_Scalare_tra_Matrici_e_Traccia]] — $\mathrm{tr}(B^TA)$ *(L28)*
- [ ] [[194_Definizione_28_2_Norma]] — Def. 28.2 *(L28)*
- [ ] [[195_Teorema_28_3_Disuguaglianza_di_Cauchy_Schwarz]] — Teo. 28.3 con dimostrazione *(L28)*
- [ ] [[196_Corollario_Disuguaglianza_Triangolare]] — corollario *(L28)*
- [ ] [[197_Definizione_28_4_Angolo_tra_Vettori]] — Def. 28.4 *(L28)*
- [ ] [[198_Definizione_28_5_Vettori_Ortogonali]] — Def. 28.5 ed esempio *(L28)*

---

## Lezione 29 · 03-12-2026

*Pitagora generalizzato; basi ortogonali/ortonormali; decomposizione; ortogonale diagonalizzazione; teorema spettrale*

- [ ] [[199_Teorema_29_1_Teorema_di_Pitagora_Generalizzato]] — Teo. 29.1 *(L29)*
- [ ] [[200_Esempio_sin_e_cos_Linearmente_Indipendenti_in_C0]] — *(esempio)* *(L29)*
- [ ] [[201_Definizione_29_2_Base_Ortogonale_e_Ortonormale]] — Def. 29.2 *(L29)*
- [ ] [[202_Teorema_29_3_Decomposizione_rispetto_a_una_Base_Ortogonale]] — Teo. 29.3, coefficienti di Fourier *(L29)*
- [ ] [[203_Esempio_Coefficienti_di_Fourier_in_R2_e_Esercizio_per_Casa]] — *(esempio)* + per casa *(L29)*
- [ ] [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]] — Def. 29.5, $P^{-1}=P^T$ *(L29)*
- [ ] [[205_Matrici_Ortogonalmente_Diagonalizzabili_sono_Simmetriche]] — $A=A^T$ *(L29)*
- [ ] [[206_Teorema_29_6_Teorema_Spettrale]] — Teo. 29.6 *(L29)*
- [ ] [[207_Autovettori_di_Autovalori_Distinti_di_Matrici_Simmetriche_sono_Ortogonali]] — proposizione con dimostrazione *(L29)*
- [ ] [[208_Obiettivo_Algoritmo_di_Gram_Schmidt]] — anticipazione *(L29)*

---

## Lezione 31 · 09-12-2026

*Complemento ortogonale; teorema della proiezione ortogonale; Gram-Schmidt; proprietà dell'endomorfismo di proiezione ortogonale*

- [ ] [[209_Definizione_31_1_Complemento_Ortogonale]] — Def. 31.1, $S^\perp$ sottospazio *(L31)*
- [ ] [[210_Complemento_Ortogonale_di_uno_Span_ed_Esempio]] — $H^\perp$ dai generatori, esempio in $\mathbb{R}^3$ *(L31)*
- [ ] [[211_Complemento_Ortogonale_e_Somma_Diretta]] — $H\cap H^\perp=\{0\}$, somma diretta *(L31)*
- [ ] [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale]] — Teo. 31.2 (enunciato) *(L31)*
- [ ] [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH1 (esistenza e unicita)|Dimostrazione di TH1: esistenza e unicità della proiezione ortogonale]] — dimostrazione TH1 *(L31)*
- [ ] [[212_Teorema_31_2_Teorema_della_Proiezione_Ortogonale#Dimostrazione di TH2 (minima distanza)|Dimostrazione di TH2 (minima distanza)]] — dimostrazione TH2 (minima distanza) *(L31)*
- [ ] [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]] — $H\oplus H^\perp=V$, $\dim H^\perp$ *(L31)*
- [ ] [[216_Algoritmo_di_Gram_Schmidt]] — Gram-Schmidt come proiezioni *(L31)*
- [ ] [[217_Proiezione_Ortogonale_come_Endomorfismo]] — $P_H$ endomorfismo, esempi *(L31)*
- [ ] [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]] — $\mathrm{Im}\,P_H=H$, $\mathrm{Ker}\,P_H=H^\perp$ *(L31)*
- [ ] [[219_Autovalori_e_Autovettori_della_Proiezione_Ortogonale]] — autovalori $0,1$, diagonalizzabile *(L31)*
- [ ] [[220_La_Proiezione_Ortogonale_e_Ortogonalmente_Diagonalizzabile]] — ortogonalmente diagonalizzabile *(L31)*
- [ ] [[221_Matrici_Rappresentative_della_Proiezione_Ortogonale]] — matrice simmetrica, $\mathrm{diag}(1,\dots,0)$ *(L31)*

---

## Lezione 32 · 10-12-2026

*Matrice della proiezione ortogonale (esempio); prodotto scalare non standard; forme quadratiche; segnatura; classificazione*

> [!abstract]- Stai per affrontare — 18 · Forme quadratiche
> Si cerca quali matrici $A$ definiscono un prodotto scalare non standard $\langle\underline v,\underline w\rangle_A=\underline v^TA\underline w$: servono $A$ simmetrica e positività. Si introducono le **forme quadratiche** $q_A(\underline x)=\underline x^TA\underline x$ e si classificano (definite, semidefinite, indefinite) con gli **autovalori** di $A$ grazie al teorema spettrale.

> [!important]- Da imparare — 18 · Forme quadratiche
> - **Def. 32.1**: forma quadratica $q_A$ con $A$ simmetrica; legame polinomio omogeneo di grado 2 $\leftrightarrow$ matrice simmetrica.
> - **Def. 32.2**: definita positiva/negativa, semidefinita positiva/negativa, indefinita.
> - In base di autovettori $q_A=\lambda_1y_1^2+\dots+\lambda_ny_n^2$; $\lambda_{\min}\|\underline x\|^2\le q_A(\underline x)\le\lambda_{\max}\|\underline x\|^2$.
> - **Def. 32.3**: segnatura $(p,q)$ e tabella di classificazione.

> [!question]- Checkpoint — 18 · Forme quadratiche
> Data una matrice simmetrica, sai classificare la forma quadratica associata dagli autovalori e scriverne la segnatura?

- [ ] [[222_Esempio_Matrice_della_Proiezione_Ortogonale_ed_Esercizio_per_Casa]] — *(esempio)* matrice di $P_H$ con Gram-Schmidt + per casa *(L32)*
- [ ] [[223_Prodotto_Scalare_Non_Standard_su_R_n]] — $\langle\underline v,\underline w\rangle_A$ *(L32)*
- [ ] [[224_Condizioni_su_A_per_un_Prodotto_Scalare_Bilinearita_Simmetria_Positivita]] — bilinearità, simmetria, positività *(L32)*
- [ ] [[225_Definizione_32_1_Forma_Quadratica]] — Def. 32.1 *(L32)*
- [ ] [[226_Definizione_32_2_Forme_Quadratiche_Definite_Positive_e_Negative]] — Def. 32.2 (1) *(L32)*
- [ ] [[227_Definizione_32_2_Forme_Quadratiche_Semidefinite_e_Indefinite]] — Def. 32.2 (2), esempi *(L32)*
- [ ] [[228_Forma_Quadratica_in_Base_di_Autovettori]] — $q_D(\underline y)=\sum\lambda_iy_i^2$ *(L32)*
- [ ] [[229_Disuguaglianza_tra_la_Forma_Quadratica_e_la_Norma_con_Autovalori_Estremi]] — $Q$ isometria *(L32)*
- [ ] [[230_Classificazione_delle_Forme_Quadratiche_tramite_gli_Autovalori]] — classificazione *(L32)*
- [ ] [[231_Definizione_32_3_Segnatura]] — Def. 32.3 *(L32)*
- [ ] [[232_Tabella_di_Classificazione_delle_Forme_Quadratiche]] — tabella riassuntiva *(L32)*

---

## Lezione 34 · 17-12-2026

*Coniche come sezioni del cono e come luoghi geometrici; equazione in forma matriciale; traslazione dell'origine e cambio degli assi; classificazione delle coniche reali*

> [!abstract]- Stai per affrontare — 19 · Coniche
> Le **coniche** (ellisse, parabola, iperbole) nascono come sezioni di un cono e si descrivono come **luoghi geometrici** (fuochi, direttrice). Un'equazione di secondo grado in $x,y$ si scrive come $\underline x^TA\underline x+\underline b^T\underline x+c=0$: la parte quadratica è una forma quadratica, e con il **teorema spettrale** (base ortonormale di autovettori) più una **traslazione** si porta in forma canonica. Rango e segnatura di $A$ classificano le coniche.

> [!important]- Da imparare — 19 · Coniche
> - Definizioni di ellisse, iperbole e parabola come luoghi geometrici e loro equazioni canoniche (con il calcolo per l'ellisse).
> - Forma matriciale $\begin{bmatrix}x&y\end{bmatrix}A\begin{bmatrix}x\\y\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\end{bmatrix}+c=0$ con $A=A^T$.
> - Senza termine misto: completamento dei quadrati e traslazione. Con termine misto: $\begin{bmatrix}x\\y\end{bmatrix}=P\begin{bmatrix}X\\Y\end{bmatrix}$ con $P$ ortogonale, $P^TAP$ diagonale, parte lineare $\underline b^TP$.
> - Classificazione: rango 2 ($\det A\neq0$) con segnatura $(2,0)/(0,2)$ o $(1,1)$; rango 1 ($\det A=0$); casi degeneri al variare di $c$ e $p$.

> [!question]- Checkpoint — 19 · Coniche
> Data $x^2-2xy+y^2-8x-8y=0$ sai eliminare il termine misto con una base ortonormale di autovettori e riconoscere la conica? Data un'equazione senza termine misto, sai trovare centro e semiassi?

- [ ] [[233_Definizione_di_Conica_come_Sezione_di_un_Cono]] — conica come sezione di un cono, strategia *(L34)*
- [ ] [[234_Ellisse_come_Luogo_Geometrico]] — somma delle distanze dai fuochi *(L34)*
- [ ] [[235_Equazione_Canonica_dell_Ellisse]] — calcolo di $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ *(L34)*
- [ ] [[236_Iperbole_come_Luogo_Geometrico]] — differenza delle distanze, $\frac{x^2}{a^2}-\frac{y^2}{b^2}=\pm1$ *(L34)*
- [ ] [[237_Parabola_come_Luogo_Geometrico]] — fuoco e direttrice, $y=ax^2$, $x=by^2$ *(L34)*
- [ ] [[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]] — $\underline x^TA\underline x+\underline b^T\underline x+c=0$ *(L34)*
- [ ] [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto]] — *(esempio)* traslazione, ellisse *(L34)*
- [ ] [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]] — *(esempio)* $P^TAP$, parabola *(L34)*
- [ ] [[241_Classificazione_delle_Coniche_Reali]] — schema rango/segnatura *(L34)*
- [ ] [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli]] — ellisse, punto, iperbole, rette incidenti *(L34)*
- [ ] [[243_Classificazione_Casi_di_Rango_1_Parabole_e_Rette]] — parabola, rette parallele, retta doppia *(L34)*

---

## Lezione 35 · 18-12-2026

*Classificazione delle quadriche; esempio di riconoscimento; teorema di Perron-Frobenius e PageRank; compressione di un'immagine con proiezioni ortogonali*

> [!abstract]- Stai per affrontare — 20 · Quadriche
> Le **quadriche** sono il caso di $\mathbb{R}^3$ delle coniche: $\underline x^TA\underline x+\underline b^T\underline x+c=0$ con $A=A^T\in M_{\mathbb{R}}(3,3)$. Il **rango** e la **segnatura** di $A$ (teorema spettrale + traslazione) danno le forme ridotte: ellissoide, iperboloidi, paraboloidi, cilindri, coni, piani.

> [!important]- Da imparare — 20 · Quadriche
> - Schema rango/segnatura: rango 3 (segnature $(3,0),(0,3),(2,1),(1,2)$), rango 2 ($(2,0),(0,2),(1,1)$), rango 1 ($(1,0),(0,1)$).
> - Le forme ridotte e i casi al variare di $d$ (punto, vuoto, cono, retta, piani incidenti, paralleli, doppio).
> - Procedura dell'esempio: $r(A)$ e segnatura da traccia/determinante, autospazi ortonormali, $P$, sostituzione, completamento dei quadrati.

> [!question]- Checkpoint — 20 · Quadriche
> Data $x^2-2y^2+2xz+z^2-4x-4y+1=0$ sai trovare rango, segnatura, $P$ e la forma ridotta, e riconoscere la quadrica?

- [ ] [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]] — definizione e schema rango/segnatura *(L35)*
- [ ] [[245_Classificazione_Quadriche_Rango_3_Ellissoide_e_Iperboloidi]] — ellissoide, iperboloidi, cono *(L35)*
- [ ] [[246_Classificazione_Quadriche_Rango_2_Paraboloidi_e_Cilindri]] — paraboloidi, cilindri, piani incidenti *(L35)*
- [ ] [[247_Classificazione_Quadriche_Rango_1_Cilindro_Parabolico_e_Piani]] — cilindro parabolico, piani *(L35)*
- [ ] [[248_Esempio_Riconoscimento_di_una_Quadrica_Segnatura_e_Autospazi]] — *(esempio)* segnatura, autospazi, $P$ *(L35)*
- [ ] [[249_Esempio_Riconoscimento_di_una_Quadrica_Cambio_di_Coordinate_e_Forma_Canonica]] — *(esempio)* forma ridotta, paraboloide iperbolico *(L35)*

> [!abstract]- Stai per affrontare — 21 · PageRank e teorema di Perron-Frobenius
> Si riprende il PageRank (lezione 4): la matrice di Google $G$ ha entrate positive e colonne di somma $1$. Il **teorema di Perron-Frobenius** dice che $1$ è autovalore semplice, tutti gli autovalori hanno modulo $\le1$ e l'autovettore di $1$ ha coordinate concordi: normalizzato dà il ranking delle pagine.

> [!important]- Da imparare — 21 · PageRank e teorema di Perron-Frobenius
> - Enunciato del Teo. 35.1 (TH1, TH2, TH3).
> - Perché $1$ è autovalore ($\chi_A=\chi_{A^T}$, $A^T\underline 1=\underline 1$).
> - $A^k\underline v_0\to x_1\underline w_1$ se $A$ è diagonalizzabile; stima di $p_i$ con cammini aleatori.

> [!question]- Checkpoint — 21 · PageRank e teorema di Perron-Frobenius
> Sai spiegare perché $1$ è autovalore di una matrice a colonne di somma $1$ e perché $A^k\underline v_0$ converge al ranking?

- [ ] [[250_Riepilogo_Matrice_di_Google_e_Damping_Number]] — $G=\alpha A+(1-\alpha)B$ *(L35)*
- [ ] [[251_Teorema_35_1_Teorema_di_Perron_Frobenius]] — Teo. 35.1 (enunciato) *(L35)*
- [ ] [[252_Perche_1_e_Autovalore_di_una_Matrice_a_Colonne_Somma_1]] — $\chi_A=\chi_{A^T}$, $A^T\underline 1=\underline 1$ *(L35)*
- [ ] [[253_Vettore_di_Probabilita_nell_Autospazio_di_1_e_Ranking_delle_Pagine]] — $V_1$, vettore di probabilità, ranking *(L35)*
- [ ] [[254_Convergenza_di_A_alla_k_per_v0_all_Autovettore_di_1]] — $\lim A^k\underline v_0$ *(L35)*
- [ ] [[255_Stima_del_PageRank_con_Cammini_Aleatori]] — $p_i\approx a_i/N$ *(L35)*

> [!abstract]- Stai per affrontare — 22 · Compressione di immagini
> Un'immagine è una matrice; proiettandola ortogonalmente su un sottospazio $H$ di dimensione piccola si memorizzano poche coordinate. Con una base ortogonale di $H$ la formula $P_H(A)=\sum\frac{\langle A,E_i\rangle}{\|E_i\|^2}E_i$ sostituisce ogni blocco di pixel con la sua media.

> [!important]- Da imparare — 22 · Compressione di immagini
> - $H\subset M_{\mathbb{R}}(2,4)$ con base ortonormale di due matrici a blocchi; $8$ pixel $\to$ $2$ pixel.
> - Prodotto di Frobenius $\langle A,B\rangle_F=\mathrm{tr}(B^TA)$ e proiezione su base ortogonale.

> [!question]- Checkpoint — 22 · Compressione di immagini
> Sai calcolare $P_H(A)$ per una matrice $2\times4$ qualunque e interpretare il risultato?

- [ ] [[256_Compressione_di_Immagini_con_Proiezioni_Ortogonali]] — idea e sottospazio $H$ *(L35)*
- [ ] [[257_Esempio_Proiezione_Ortogonale_di_una_Matrice_2x4_su_H]] — *(esempio)* $P_H(A)$ = medie dei blocchi *(L35)*

---

## Organizzazione del corso
- [[10_Organizzazione_del_Corso]]

## Struttura delle cartelle

| Blocco | Cartella | Note | Nota |
|---|---|---|---|
| 1 · Fondamenti teorici | `20_Geometria_Algebra_Lineare/01_Fondamenti_Teorici` | 10 |  |
| 2 · Vettori geometrici | `20_Geometria_Algebra_Lineare/02_Vettori_Geometrici` | 9 |  |
| 3 · Matrici e prodotto | `20_Geometria_Algebra_Lineare/03_Matrici` | 12 | PageRank (43) è in `08_Applicazioni` |
| 4 · Matrice inversa | `20_Geometria_Algebra_Lineare/04_Matrice_Inversa` | 6 | 87-88 sono anche nel blocco 8 |
| 5 · Metodo di eliminazione di Gauss | `20_Geometria_Algebra_Lineare/05_Metodo_di_Eliminazione_di_Gauss` | 5 |  |
| 6 · Rango | `20_Geometria_Algebra_Lineare/06_Rango` | 9 | include gli esercizi EE1 |
| 7 · Determinante | `20_Geometria_Algebra_Lineare/07_Determinante` | 13 | include gli esercizi 5.1 |
| 8 · Sistemi lineari | `20_Geometria_Algebra_Lineare/11_Sistemi_Lineari` | 12 | 87-88 sono in `04_Matrice_Inversa` |
| 9 · Spazi affini | `20_Geometria_Algebra_Lineare/12_Spazi_Affini` | 2 |  |
| 10 · Spazi vettoriali | `20_Geometria_Algebra_Lineare/13_Spazi_Vettoriali` | 7 |  |
| 11 · Indipendenza, basi, dimensione | `20_Geometria_Algebra_Lineare/14_Indipendenza_Lineare_Basi_Dimensione` | 19 | include il fac-simile 28-10 |
| 12 · Somma, intersezione, Grassmann | `20_Geometria_Algebra_Lineare/15_Somma_Intersezione_e_Grassmann` | 3 |  |
| 13 · Applicazioni lineari | `20_Geometria_Algebra_Lineare/16_Applicazioni_Lineari` | 25 | include nullità + rango (164) |
| Organizzazione del corso | `20_Geometria_Algebra_Lineare/99_Organizzazione` | 1 |  |
| 14 · Matrice rappresentativa e cambio di base | `20_Geometria_Algebra_Lineare/17_Matrice_Rappresentativa_e_Cambio_di_Base` | 9 | 164 è in `16_Applicazioni_Lineari` |
| 15 · Endomorfismi, simili, diagonalizzabilità | `20_Geometria_Algebra_Lineare/18_Endomorfismi_Similitudine_e_Diagonalizzazione` | 4 |  |
| 16 · Autovalori, autovettori, criteri di diagonalizzabilità | `20_Geometria_Algebra_Lineare/19_Autovalori_Autovettori_e_Criteri_di_Diagonalizzabilita` | 15 |  |
| 17 · Spazi euclidei e teorema spettrale | `20_Geometria_Algebra_Lineare/20_Spazi_Euclidei_e_Teorema_Spettrale` | 30 | 191-222 (L28-L32) |
| 18 · Forme quadratiche | `20_Geometria_Algebra_Lineare/21_Forme_Quadratiche` | 10 | 223-232 (L32) |
| 19 · Coniche | `20_Geometria_Algebra_Lineare/22_Coniche` | 11 | 233-243 (L34) |
| 20 · Quadriche | `20_Geometria_Algebra_Lineare/23_Quadriche` | 6 | 244-249 (L35) |
| 21 · PageRank e teorema di Perron-Frobenius | `20_Geometria_Algebra_Lineare/24_PageRank_e_Teorema_di_Perron_Frobenius` | 6 | 250-255 (L35); introduzione: 43 in `08_Applicazioni` |
| 22 · Compressione di immagini | `20_Geometria_Algebra_Lineare/25_Compressione_di_Immagini` | 2 | 256-257 (L35) |

#GAL/moc
