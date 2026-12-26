---
tags:
  - piano-studio
  - FdI
data: 2026-12-10
materia: Fondamenti di Informatica
esame: 2027-01-29
tipo: primo appello
ore_pianificate: 72.9
ore_recupero: 48 h (09–16/02)
---

# Piano di studio — Fondamenti di Informatica

> [!info] In sintesi
> **Prova:** primo appello del **29/01/2027**; secondo appello 17/02 (solo se serve).
> **Tempo:** **72,9 h** pianificate dal 13/12 al 28/01. Riequilibrio del 15/12: parte del margine di dicembre (17–26/12) è stata usata per anticipare le note 13–27, così fino al 20/01 sono 22,9 h e dal 21/01 FdI (unica materia) scende a 6 h al giorno invece di 7.
> **Da fare:** [[00_MOC_FdI]]: blocchi 1–5 (fino agli array) segnati come fatti, restano le note 13–30, pratica di scrittura di codice su carta e conversioni di base.

> [!warning] Da verificare
> - Formato confermato: **scritto cartaceo**, con programmazione in C su carta e **sistemi di numerazione non decimali**. Il piano prevede quindi codice scritto a mano e verificato simulando l'esecuzione, e esercizi di conversione tra basi 2, 8, 10, 16 e complemento a 2 in più giorni (13/12, 10, 18, 20, 28/01).
> - Se hai già studiato parte dei blocchi 1–8 (per esempio dalle superiori), le «letture» di dicembre si possono saltare e le ore vanno agli esercizi.
> - Se hai prove d'esame passate, mettile in [[01_Disponibilita_e_Impegni]] o dimmelo: le usiamo per il 27/01.

## Metodo
- **Dicembre:** blocchi 6–12 a dosi da 30–60 minuti (i blocchi 1–5 sono già fatti). Gli esercizi si scrivono **su carta**; per controllarli si simula l'esecuzione con una tabella delle variabili (compilare solo alla fine, se vuoi).
- **Gennaio fino al 20:** blocchi 13–16 e tanti esercizi su carta, un esercizio per argomento.
- **Dal 21/01:** una giornata per gruppo di argomenti: 2 h di ripasso e 5 h di esercizi.
- **27/01:** due compiti completi a tempo. **28/01:** ripasso leggero, stop alle 18:00.

## Fasi
| Fase | Periodo | Ore | Obiettivo |
|---|---|---|---|
| Fase 1 — Struct, controllo del flusso, funzioni, puntatori, ricorsione, file, memoria dinamica | 13/12 – 26/12 | 10,4 h | Blocchi 1–5 già fatti: da qui blocchi 6–10 a piccole dosi, con esercizi su carta |
| Fase 2 — File, memoria dinamica, liste, modularità | 03/01 – 10/01 | 6,5 h | Blocchi 11–16 con un esercizio su carta per ogni argomento, più conversioni di base |
| Fase 3 — Un'ora di codice al giorno | 14/01 – 20/01 | 6 h | Mantenere la pratica mentre il tempo va a GAL |
| Fase 4 — Esercizi da compito e simulazioni | 21/01 – 29/01 | 50 h | Una giornata per gruppo di argomenti, simulazione il 27/01 |

## Programma giorno per giorno

### Fase 1 — Struct, controllo del flusso, funzioni, puntatori

*13/12 – 26/12 · 10,4 h pianificate · Blocchi 1–5 già fatti: da qui blocchi 6–10 a piccole dosi, con esercizi su carta*

- [x] **Dom 13/12** · 1 h · Esercizi 📅 2026-12-13 ✅ 2026-12-13
  - ⏰ *Orari (sveglia tardi):* 20:30–21:30; se sei troppo stanco spostala a sabato 19/12
  - **Esercizi** (1 h): codifica: conversioni tra basi 2, 8, 10, 16 e complemento a 2, su carta (teoria già fatta)
- [x] **Gio 17/12** · 1 h · Teoria, Esercizi 📅 2026-12-17 ✅ 2026-12-17
  - ⏰ *Orari:* 20:30–21:30 (dopo la lezione FdI del mattino)
  - **Teoria** (0,5 h): [[13_Typedef|13 Typedef]] · [[14_Struct|14 Struct]] — `typedef` e `struct`
  - **Esercizi** (0,5 h): definisci una struct e scrivi a mano una funzione che la usa (es. studente con nome, matricola e voti)
- [x] **Ven 18/12** · 0,7 h · Teoria 📅 2026-12-18 ✅ 2026-12-18
  - ⏰ *Orari (pranzo 13:00–14:30):* 15:36–16:18
  - *Già fatte in anticipo (dal MOC): 15 e 16 (previste il 18/12) e 18 Switch (previsto il 19/12).*
  - **Teoria** (0,2 h): [[17_Numeri_di_Kaprekar|17 Numeri di Kaprekar]] — numeri di Kaprekar
  - **Teoria** (0,5 h): [[19_Sottoprogrammi_Funzioni|19 Sottoprogrammi Funzioni]] · [[21_Regole_di_Visibilità|21 Regole di Visibilità]] — funzioni e regole di visibilità
- [x] **Sab 19/12** · 2,7 h · Teoria, Esercizi 📅 2026-12-19 ✅ 2026-12-19
  - **Teoria** (0,5 h, anticipata dal 21/12): [[20_Puntatori|20 Puntatori]] — puntatori
  - **Esercizi** (0,5 h, anticipati dal 21/12): scambio di due variabili con i puntatori e passaggio per riferimento, a mano
  - **Esercizi** (0,3 h): scrivi a mano un programma con cicli annidati (es. cifre di un numero, numeri primi)
  - **Esercizi** (0,4 h): una funzione con parametri e valore di ritorno, e un esempio sulle regole di visibilità (variabili locali e globali)
  - **Teoria** (0,5 h, recupero codifica): numeri con la virgola in binario: conversione della parte frazionaria (base 10 ↔ base 2) e virgola mobile, float/double, standard IEEE 754 — sezione «Virgola mobile» di `Codifica dell'informazione`
  - **Esercizi** (0,5 h, recupero codifica): le parti **C** (addizioni in C2, carry e overflow) e **D** (teoria) di [[Esercizi_FdI_Codifica_e_Sistemi_di_Numerazione]]; poi 2–3 conversioni di numeri frazionari in base 2
- [x] **Lun 21/12** · 1,2 h · Teoria, Esercizi 📅 2026-12-21 ✅ 2026-12-22
  - ⏰ *Orari:* nella fascia libera del giorno (14:00–15:15 o sera 20:30–21:30)
  - **Teoria** (0,6 h, anticipata dal 22/12): [[22_Puntatori_a_Array|22 Puntatori a Array]] · [[23_Puntatori_a_Strutture|23 Puntatori a Strutture]] — puntatori e array, puntatori a strutture
  - **Esercizi** (0,6 h, anticipati dal 22/12): scorri un array con i puntatori; accedi a una struct tramite puntatore (`->`)
- [x] **Mar 22/12** · 0,8 h · Teoria, Esercizi 📅 2026-12-22 ✅ 2026-12-22
  - ⏰ *Orari (tutoraggio 16:30–18:00):* 9:00–12:00 e 14:00–16:15
  - **Teoria** (0,5 h, anticipata dal 26/12): [[24_Ricorsione|24 Ricorsione]] — ricorsione
  - **Esercizi** (0,3 h, anticipati dal 26/12): una funzione ricorsiva scritta a mano (fattoriale)
- [ ] **Gio 24/12** · 1 h · Teoria, Esercizi 📅 2026-12-24
  - ⏰ *Orari:* mattina (9:00–12:00)
  - **Teoria** (0,6 h): [[25_Gestione_File|25 Gestione File]] — file di testo e binari
  - **Esercizi** (0,4 h): leggi e scrivi un file di testo: programma completo a mano
- [ ] **Sab 26/12** · 2 h · Teoria, Esercizi 📅 2026-12-26
  - ⏰ *Aggiornato 26/12 sera (dai MOC):* note 26 e 27 spuntate; mancano solo gli esercizi di oggi (array e matrice dinamici, `argc`/`argv`, funzioni ricorsive su array), che fai in serata. «Codifica dell'informazione» è ancora senza spunta nel MOC.
  - ⏰ *Aggiunto 26/12 (teoria ridotta, più esercizi):* note 26 e 27 solo in lettura veloce (0,3 h + 0,2 h = 0,5 h invece di 1,1 h); +0,6 h di esercizi: array e matrice dinamici, `argc`/`argv`.
  - **Teoria** (0,6 h): [[26_Allocazione_Dinamica_della_Memoria|26 Allocazione Dinamica della Memoria]] — `malloc`, `calloc`, `realloc`, `free`
  - **Teoria** (0,5 h): [[27_Argomenti_da_Riga_di_Comando|27 Argomenti da Riga di Comando]] — `argc`, `argv`
  - **Esercizi** (0,5 h): array dinamico e matrice dinamica
  - **Esercizi** (0,4 h): programma che legge parametri da riga di comando; 2 funzioni ricorsive su array e stringhe

### Fase 2 — File, memoria dinamica, liste, modularità

*03/01 – 10/01 · 6,5 h pianificate · Blocchi 11–16 con un esercizio su carta per ogni argomento, più conversioni di base*

- [ ] **Dom 03/01** · 1 h · Teoria, Esercizi 📅 2027-01-03
  - ⏰ *Aggiunto 26/12:* nota 28 Liste in 0,3 h (schema del nodo, inserimento, ricerca) invece di 0,6 h; +0,3 h di esercizi: inserimento e cancellazione a mano.
  - **Teoria** (0,6 h): [[28_Liste|28 Liste]] — liste: inserimento, ricerca, cancellazione
  - **Esercizi** (0,4 h): inserimento in testa e in coda scritto a mano
- [ ] **Lun 04/01** · 1 h · Teoria 📅 2027-01-04
  - ⏰ *Aggiunto 26/12:* note 29 e 30 in 0,4 h in totale (modulare 0,2 h, strutture 0,2 h) invece di 1 h; +0,6 h di esercizi: programma su più file con una lista.
  - **Teoria** (0,5 h): [[29_Programmazione_Modulare|29 Programmazione Modulare]] — programmazione modulare
  - **Teoria** (0,5 h): [[30_Altre_Strutture_Dinamiche|30 Altre Strutture Dinamiche]] — liste doppie, circolari, alberi, grafi
- [ ] **Mar 05/01** · 1 h · Esercizi 📅 2027-01-05
  - **Esercizi** (1 h): liste: cancellazione di un nodo, inversione, ordinamento
- [ ] **Mer 06/01** · 1 h · Esercizi 📅 2027-01-06
  - **Esercizi** (1 h): file e allocazione dinamica in un unico programma, a mano
- [ ] **Gio 07/01** · 0,5 h · Esercizi 📅 2027-01-07
  - **Esercizi** (0,5 h): codifica: conversioni tra basi 2, 8, 10, 16 e complemento a 2, a mano
- [ ] **Ven 08/01** · 0,5 h · Esercizi 📅 2027-01-08
  - ⏰ *Orari (tutoraggio 10:30–12:00):* 20:30–21:00
  - **Esercizi** (0,5 h): codifica: somme e sottrazioni in binario, overflow, numeri frazionari in base 2
- [ ] **Sab 09/01** · 1 h · Esercizi 📅 2027-01-09
  - **Esercizi** (1 h): programma su più file (programmazione modulare) con una lista, scritto a mano
- [ ] **Dom 10/01** · 0,5 h · Esercizi 📅 2027-01-10
  - **Esercizi** (0,5 h): un esercizio completo stile compito su liste e puntatori

### Fase 3 — Un'ora di codice al giorno

*14/01 – 20/01 · 6 h pianificate · Mantenere la pratica mentre il tempo va a GAL*

- [ ] **Gio 14/01** · 1 h · Esercizi 📅 2027-01-14
  - **Esercizi** (1 h): array e stringhe: 3 esercizi stile compito, a mano
- [ ] **Ven 15/01** · 1 h · Esercizi 📅 2027-01-15
  - **Esercizi** (1 h): puntatori e passaggio per riferimento
- [ ] **Sab 16/01** · 1 h · Esercizi 📅 2027-01-16
  - **Esercizi** (1 h): liste: un esercizio completo di inserimento, ricerca, cancellazione
- [ ] **Dom 17/01** · 1 h · Esercizi 📅 2027-01-17
  - **Esercizi** (1 h): file e allocazione dinamica in un unico programma
- [ ] **Lun 18/01** · 1 h · Esercizi 📅 2027-01-18
  - **Esercizi** (1 h): codifica: somme e sottrazioni in binario, overflow, numeri frazionari in base 2
- [ ] **Mer 20/01** · 1 h · Ripasso 📅 2027-01-20
  - **Ripasso** (1 h): codifica e algebra di Boole: conversioni tra basi non decimali, complemento a 2, tavole di verità (sera 20:30–21:30, dopo l'esame di GAL)

### Fase 4 — Esercizi da compito e simulazioni

*21/01 – 29/01 · 50 h pianificate · Una giornata per gruppo di argomenti, simulazione il 27/01*

- [ ] **Gio 21/01** · 6 h · Ripasso, Esercizi 📅 2027-01-21
  - **Ripasso** (2,5 h): Blocchi 1–6: tipi, conversioni, array, stringhe, struct — vedi [[00_MOC_FdI]]
  - **Esercizi** (3,5 h): esercizi stile compito su array, stringhe e struct, scritti su carta; controlla simulando l'esecuzione (tabella delle variabili)
- [ ] **Ven 22/01** · 6 h · Ripasso, Esercizi 📅 2027-01-22
  - **Ripasso** (2 h): Blocchi 7–9: controllo del flusso, funzioni, scope, puntatori
  - **Esercizi** (4 h): funzioni, passaggio per valore e per puntatore, puntatori ad array e a strutture
- [ ] **Sab 23/01** · 6 h · Ripasso, Esercizi 📅 2027-01-23
  - **Ripasso** (2 h): Blocchi 10–11: ricorsione e file
  - **Esercizi** (4 h): funzioni ricorsive (anche su stringhe e array), lettura e scrittura di file di testo e binari
- [ ] **Dom 24/01** · 6 h · Ripasso, Esercizi 📅 2027-01-24
  - **Ripasso** (2 h): Blocchi 12–13: allocazione dinamica e argomenti da riga di comando
  - **Esercizi** (4 h): array e matrici dinamiche, `realloc`, `argc`/`argv`
- [ ] **Lun 25/01** · 6 h · Ripasso, Esercizi 📅 2027-01-25
  - **Ripasso** (1,5 h): Blocco 14: liste
  - **Esercizi** (4,5 h): liste: inserimento in testa/coda/ordinato, cancellazione, ricerca, inversione, fusione
- [ ] **Mar 26/01** · 6 h · Ripasso, Esercizi 📅 2027-01-26
  - **Ripasso** (1,5 h): Blocchi 15–16: programmazione modulare, liste doppie, circolari, alberi
  - **Esercizi** (4,5 h): liste doppie e circolari, alberi binari semplici, programma su più file
- [ ] **Mer 27/01** · 7 h · Simulazione, Correzione 📅 2027-01-27
  - **Simulazione** (4 h): 2 compiti completi a tempo, interamente su carta (programmi C + sistemi di numerazione), prove degli anni precedenti se disponibili
  - **Correzione** (3 h): correggi simulando l'esecuzione a mano e rifai gli esercizi sbagliati
- [ ] **Gio 28/01** · 5 h · Esercizi, Ripasso 📅 2027-01-28
  - **Esercizi** (2 h): sistemi di numerazione non decimali: conversioni tra basi 2, 8, 10, 16, complemento a 2, somme in binario, rappresentazione dei reali; più domande di teoria
  - **Esercizi** (2 h): pochi esercizi leggeri sugli errori ricorrenti, su carta
  - **Ripasso** (1 h): errori frequenti nel codice scritto a mano (punti e virgola, dichiarazioni, indici). Stop entro le 18:00.
- [ ] **Ven 29/01** · 2 h · Ripasso 📅 2027-01-29
  - **Ripasso** (2 h): Mattina leggera 9:00–11:00: conversioni tra basi, programmi C scritti a mano. Esame alle 15:00.

## Piano di recupero — secondo appello del 17/02

> [!note] Da attivare solo se il 29/01 non va
> 8 giorni liberi: usali bene.

| Data | Ore | Contenuto |
|---|---|---|
| 09/02 | 6 | Analisi degli errori del 29/01 |
| 10/02 | 6 | Teoria e esercizi: tipi, array, stringhe, struct |
| 11/02 | 6 | Funzioni, puntatori, ricorsione |
| 12/02 | 6 | File, memoria dinamica, riga di comando |
| 13/02 | 6 | Liste e strutture dinamiche, modularità |
| 14/02 | 6 | Simulazione completa a tempo e correzione |
| 15/02 | 6 | Esercizi sugli errori ricorrenti |
| 16/02 | 4 | Ripasso leggero. Stop alle 18:00 |

## Se resti indietro
1. Taglia le letture teoriche del blocco 16 (alberi e grafi) se non sono nel programma d'esame.
2. Mantieni gli esercizi a mano: sono quelli che contano.
3. Dimmi quanto sei indietro e rigenero il piano.

## Note collegate
- [[00_Panoramica_Piani_Studio]] · [[01_Disponibilita_e_Impegni]]
- [[00_MOC_FdI]] · [[02_Piano_Analisi_1]] · [[03_Piano_GAL]]

#FdI/piano-studio
