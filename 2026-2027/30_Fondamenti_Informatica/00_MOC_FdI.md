---
tags:
  - FI
  - MOC
  - indice
  - guida-studio
date: 2026-11-26
materia: Fondamenti di Informatica
---

# Fondamenti di Informatica — MOC e guida allo studio

Mappa del corso e percorso di studio in un unico punto. Ogni **macroargomento** ha una descrizione di cosa stai per affrontare, i contenuti fondamentali da imparare, un checkpoint di autoverifica e l'elenco delle note da spuntare. In fondo trovi la mappa delle cartelle.

Salto rapido: [[#Dashboard]] · [[#Flowchart della progressione]] · [[#Struttura delle cartelle]]

> [!INFO] Informazioni sul Corso
> * **Libro di testo:** Kim N. King – *Programmazione in C*
> * **Laboratori:** 24/03, 08/10, 22/10, 05/11, 18/11, 03/12
> * **Modalità d'Esame:** Scritto + orale confermativo
> * **Materiale/IDE:** Disponibile su WeBeep (preparare gli esercizi in anticipo)
> * **Email:** Oggetto del messaggio formattato come `[FI] ...`

> [!tip] Come usarlo
> - Spunta `- [x]` quando hai **studiato e capito** la nota: dashboard e barre di progresso si aggiornano da sole.
> - Nel flowchart, per segnare un blocco come fatto togli i `%%` dalla riga `class ... fatto` e aggiungi gli id dei blocchi.
> - Per il C conviene **riscrivere e far girare** gli esempi: prima del laboratorio, prepara gli esercizi da WeBeep.

## Dashboard

```dataviewjs
const rows = [], idx = new Map();
for (const t of dv.current().file.tasks) {
  const k = (t.section && t.section.subpath) ? t.section.subpath : "—";
  if (!idx.has(k)) { idx.set(k, rows.length); rows.push({k, d: 0, n: 0}); }
  const r = rows[idx.get(k)]; r.n++; if (t.completed) r.d++;
}
const tot = rows.reduce((a, r) => a + r.n, 0), done = rows.reduce((a, r) => a + r.d, 0);
dv.table(["Blocco", "Fatte", "Progresso"],
  rows.map(r => [r.k, `${r.d} / ${r.n}`, `<progress value="${r.d}" max="${r.n}" style="width:140px"></progress>`]));
dv.paragraph(`**Totale:** ${done} / ${tot} voci (${tot ? Math.round(100 * done / tot) : 0}%) <progress value="${done}" max="${tot}" style="width:240px"></progress>`);
```

### Prossime note da studiare

```dataviewjs
const next = dv.current().file.tasks
  .where(t => !t.completed && t.outlinks.length > 0)
  .slice(0, 8);
dv.taskList(next, false);
```

## Flowchart della progressione

```mermaid
flowchart LR
    C1["1 · Intro, flow chart, Boole"] --> C2["2 · Codifica dell'informazione"]
    C1 --> C3["3 · Il linguaggio C: fondamenti"]
    C3 --> C4["4 · Tipi di dato e conversioni"]
    C4 --> C5["5 · Array e stringhe"]
    C4 --> C6["6 · Typedef e struct"]
    C3 --> C7["7 · Controllo del flusso"]
    C7 --> C8["8 · Funzioni e visibilità"]
    C8 --> C9["9 · Puntatori"]
    C5 --> C9
    C6 --> C9
    C8 --> C10["10 · Ricorsione"]
    C9 --> C10
    C9 --> C11["11 · Gestione dei file"]
    C5 --> C11
    C6 --> C11
    C9 --> C12["12 · Allocazione dinamica"]
    C5 --> C12
    C8 --> C13["13 · Argomenti da riga di comando"]
    C9 --> C13
    C5 --> C13
    C12 --> C14["14 · Liste"]
    C6 --> C14
    C10 --> C14
    C14 --> C15["15 · Programmazione modulare"]
    C14 --> C16["16 · Altre strutture dinamiche"]

    classDef fatto fill:#c8e6c9,stroke:#2e7d32,color:#000
    classDef corso fill:#fff3cd,stroke:#b8860b,color:#000
    class C1,C2,C3,C4,C5 fatto
    %% class C1,C2 fatto
    %% class C3 corso
```

---

## 1 · Introduzione, flow chart e algebra di Boole

> [!abstract] Stai per affrontare
> Le basi concettuali prima di programmare: cos'è un algoritmo, come lo si rappresenta con un diagramma di flusso e la logica booleana su cui si fondano condizioni e circuiti.

> [!important] Da imparare
> - Algoritmo, programma, linguaggio: differenze.
> - Simboli e costruzione di un **flow chart** (sequenza, selezione, iterazione).
> - **Algebra di Boole**: AND, OR, NOT, tabelle di verità, leggi fondamentali.

> [!question] Checkpoint
> Sai tradurre un problema semplice in un flow chart e scrivere la tabella di verità di un'espressione booleana?

- [x] [[Introduzione, flow chart e algebra di Boole]] — introduzione, flow chart, Boole ✅ 2026-12-10

> [!note] Nota Excalidraw
> Questo appunto è un file Excalidraw: non è stato modificato né spezzato.

---

## 2 · Codifica dell'informazione

> [!abstract] Stai per affrontare
> Come un calcolatore rappresenta numeri e caratteri con soli 0 e 1: serve per capire poi i limiti dei tipi di dato in C.

> [!important] Da imparare
> - Sistemi di numerazione e **conversioni di base** (binario, ottale, esadecimale).
> - Rappresentazione di interi con e senza segno, numeri reali, caratteri.
> - Overflow e precisione finita.

> [!question] Checkpoint
> Sai convertire un numero da decimale a binario ed esadecimale e viceversa?

- [ ] [[Codifica dell'informazione]] — basi, interi, reali, caratteri

> [!note] Nota Excalidraw
> Anche questo appunto è un file Excalidraw lasciato intatto.

---

## 3 · Il linguaggio C: fondamenti

> [!abstract] Stai per affrontare
> Cos'è un linguaggio di programmazione, come si passa dal codice sorgente all'eseguibile e com'è fatto un programma C minimo, con le prime istruzioni di ingresso/uscita.

> [!important] Da imparare
> - Linguaggi di basso/alto livello; **compilati vs interpretati** e ciclo compilazione → esecuzione.
> - Struttura di un programma C: `#include`, `main`, dichiarazioni e istruzioni.
> - Input/output da tastiera e a video con `scanf` e `printf` e relativi formati.

> [!question] Checkpoint
> Sai scrivere un programma che legge due numeri e ne stampa la somma, spiegando cosa fa il compilatore?

- [x] [[01_Linguaggi_di_Programmazione]] — linguaggi di programmazione ✅ 2026-12-10
- [x] [[02_Compilati_vs_Interpretati]] — compilati vs interpretati ✅ 2026-12-10
- [x] [[03_Struttura_di_un_Programma_C]] — struttura di un programma C ✅ 2026-12-10
- [x] [[04_Input_Output_e_Stream]] — input/output, `scanf`, `printf` ✅ 2026-12-10

---

## 4 · Tipi di dato e conversioni

> [!abstract] Stai per affrontare
> I tipi predefiniti del C, quanta memoria occupano e cosa succede quando si mescolano nello stesso calcolo.

> [!important] Da imparare
> - Tipi semplici: `int`, `char`, `float`, `double` e loro varianti.
> - `sizeof` e librerie dei limiti (`limits.h`, `float.h`).
> - **Conversione fra tipi**: implicita ed esplicita (cast), rischi di perdita di informazione.

> [!question] Checkpoint
> Sai prevedere il risultato di `7 / 2`, `7 / 2.0` e `(float)7 / 2` e spiegare perché?

- [x] [[05_Tipi_di_Dato]] — tipi di dato ✅ 2026-12-10
- [x] [[06_Tipi_Semplici_Int_Char_Float_Double]] — tipi semplici ✅ 2026-12-10
- [x] [[07_sizeof_e_Librerie_limits_float]] — `sizeof` e librerie dei limiti ✅ 2026-12-10
- [x] [[08_Conversione_fra_Tipi]] — conversione fra tipi ✅ 2026-12-10

---

## 5 · Array e stringhe

> [!abstract] Stai per affrontare
> Le prime strutture dati: collezioni di elementi dello stesso tipo, in una o più dimensioni, e le stringhe, che in C sono semplici array di caratteri.

> [!important] Da imparare
> - Dichiarazione, inizializzazione e accesso agli **array** (indici da 0, nessun controllo sui limiti).
> - **Stringhe** come array di `char` terminati da `'\0'`.
> - Funzioni di `string.h` (lunghezza, copia, confronto, concatenazione).
> - **Array multidimensionali** (matrici).

> [!question] Checkpoint
> Sai scrivere una funzione che inverte una stringa e un programma che somma due matrici?

- [x] [[09_Array_Monodimensionali]] — array monodimensionali ✅ 2026-12-10
- [x] [[10_Stringhe_in_C]] — stringhe in C ✅ 2026-12-10
- [x] [[11_Operazioni_sulle_Stringhe]] — operazioni sulle stringhe ✅ 2026-12-10
- [x] [[12_Array_Multidimensionali]] — array multidimensionali ✅ 2026-12-10

---

## 6 · Tipi definiti dall'utente: typedef e struct

> [!abstract] Stai per affrontare
> Come dare un nome ai propri tipi e raggruppare dati eterogenei in un unico record.

> [!important] Da imparare
> - `typedef` per creare alias di tipo.
> - **`struct`**: dichiarazione, accesso ai campi con `.`, inizializzazione, array di struct.

> [!question] Checkpoint
> Sai definire un tipo `Studente` (nome, matricola, voti) e gestirne un array?

- [x] [[13_Typedef]] — typedef
- [x] [[14_Struct]] — struct

---

## 7 · Controllo del flusso

> [!abstract] Stai per affrontare
> Gli strumenti per far prendere decisioni e ripetere azioni a un programma: è il passaggio dalla sequenza di istruzioni ad algoritmi veri e propri.

> [!important] Da imparare
> - **if-else**, operatori relazionali e logici, annidamento.
> - **Cicli** `while`, `do-while`, `for`: scelta del ciclo, condizioni di uscita, cicli annidati.
> - **switch** e uso di `break`.
> - Esempio completo: i numeri di Kaprekar.

> [!question] Checkpoint
> Sai riscrivere lo stesso algoritmo con `for` e con `while` e individuare un ciclo infinito?

- [x] [[15_Condizione_if_else]] — condizione if-else
- [x] [[16_Cicli_Iterativi]] — cicli iterativi
- [x] [[17_Numeri_di_Kaprekar]] — esempio: numeri di Kaprekar ✅ 2026-12-18
- [x] [[18_Switch]] — switch

---

## 8 · Funzioni e regole di visibilità

> [!abstract] Stai per affrontare
> La scomposizione di un programma in sottoprogrammi: come si definisce e si chiama una funzione, cosa succede in memoria durante la chiamata e dove una variabile è visibile.

> [!important] Da imparare
> - Definizione, prototipo, parametri formali/attuali, valore di ritorno.
> - **Passaggio per valore** e record di attivazione sullo **stack**.
> - **Regole di visibilità** (scope): variabili locali e globali.

> [!question] Checkpoint
> Sai disegnare lo stack durante la chiamata di due funzioni annidate e dire quali variabili sono visibili in ogni punto?

- [x] [[19_Sottoprogrammi_Funzioni]] — sottoprogrammi e funzioni ✅ 2026-12-18
- [x] [[21_Regole_di_Visibilità]] — regole di visibilità (scope) ✅ 2026-12-18

---

## 9 · Puntatori

> [!abstract] Stai per affrontare
> Il concetto più delicato del C: variabili che contengono indirizzi di memoria. Sbloccano il passaggio per indirizzo, il legame fra array e puntatori e le strutture accessibili tramite indirizzo.

> [!important] Da imparare
> - Indirizzi di memoria, operatori `&` e `*`, dichiarazione di puntatori.
> - **Passaggio per indirizzo** (esempio tipico: scambio di due variabili).
> - **Aritmetica dei puntatori** e **puntatori a array** (array come puntatore al primo elemento).
> - **Puntatori a strutture** e operatore `->`.

> [!question] Checkpoint
> Sai prevedere l'output di un programma con puntatori e scrivere una funzione `swap` che funzioni davvero?

- [x] [[20_Puntatori]] — puntatori ✅ 2026-12-21
- [x] [[22_Puntatori_a_Array]] — puntatori a array ✅ 2026-12-21
- [x] [[23_Puntatori_a_Strutture]] — puntatori a strutture ✅ 2026-12-21

---

## 10 · Ricorsione

> [!abstract] Stai per affrontare
> Funzioni che chiamano se stesse: un modo alternativo ai cicli per risolvere problemi che si riducono a istanze più piccole dello stesso problema.

> [!important] Da imparare
> - **Caso base** e **passo ricorsivo**: senza caso base la ricorsione non termina.
> - Record di attivazione e crescita dello stack.
> - Ricorsione su numeri, array e stringhe; confronto con la soluzione iterativa.

> [!question] Checkpoint
> Sai scrivere in forma ricorsiva fattoriale, somma degli elementi di un array e inversione di una stringa?

- [x] [[24_Ricorsione]] — ricorsione ✅ 2026-12-22

---

## 11 · Gestione dei file

> [!abstract] Stai per affrontare
> Come far sopravvivere i dati alla fine del programma: lettura e scrittura su memoria di massa con file di testo e file binari.

> [!important] Da imparare
> - Memoria di massa vs memoria centrale (persistenza, velocità, accesso sequenziale/diretto).
> - `FILE *fp`, `fopen` e **modalità d'accesso** (`r`, `w`, `a`, `r+`, `w+`, `a+`, varianti `b`); controllo di `fopen` e `fclose`.
> - File di testo: `fprintf`, `fscanf` (valore di ritorno ed `EOF`), `fgets`.
> - File binari: `fread`, `fwrite`, `ftell`, `fseek` (`SEEK_SET`, `SEEK_CUR`, `SEEK_END`).

> [!question] Checkpoint
> Sai scrivere un programma che salva su file i numeri da 0 a 10 e li rilegge fino a `EOF`, controllando che `fopen` sia riuscita?

- [x] [[25_Gestione_File]] — file di testo e binari, `fopen`, `fprintf`, `fscanf`, `fread`, `fwrite` ✅ 2026-12-24

---

## 12 · Allocazione dinamica della memoria

> [!abstract] Stai per affrontare
> Come chiedere memoria al sistema mentre il programma gira, per array e matrici la cui dimensione si conosce solo a runtime.

> [!important] Da imparare
> - **`malloc`** e controllo del `NULL`; **`free`** per ogni blocco allocato.
> - Array dinamici e **matrici dinamiche** (array di puntatori, allocazione e deallocazione riga per riga).
> - **`calloc`** (azzera) e **`realloc`** (ridimensiona, può spostare il blocco e può fallire: usare un puntatore d'appoggio).

> [!question] Checkpoint
> Sai allocare una matrice $r \times c$ letta da tastiera, usarla e liberarla senza perdite di memoria?

- [x] [[26_Allocazione_Dinamica_della_Memoria]] — `malloc`, `calloc`, `realloc`, `free`, matrici dinamiche ✅ 2026-12-26

---

## 13 · Argomenti da riga di comando

> [!abstract] Stai per affrontare
> Dare dati al programma al momento dell'esecuzione tramite i parametri del `main`.

> [!important] Da imparare
> - `argc` (numero di argomenti) e `argv` (vettore di stringhe).
> - Conversione delle stringhe con `atoi` e `atof`.

> [!question] Checkpoint
> Sai scrivere un programma che somma due numeri passati da riga di comando?

- [x] [[27_Argomenti_da_Riga_di_Comando]] — `argc`, `argv`, `atoi`, `atof` ✅ 2026-12-26

---

## 14 · Liste

> [!abstract] Stai per affrontare
> La prima struttura dati dinamica: una sequenza di nodi allocati sull'heap e collegati da puntatori, che cresce e si accorcia a runtime.

> [!important] Da imparare
> - **Nodo** = informazione + puntatore al nodo successivo (`struct` autoreferenziale, `typedef` di `nodo_t` e `lista_t`).
> - Inserimento in **testa** e in **coda** (iterativo e ricorsivo); perché serve `lista_t*` per modificare la testa.
> - **Stampa**, **ricerca** (`cerca`) e **cancellazione** della lista con `free`.

> [!question] Checkpoint
> Sai scrivere inserimento in testa, stampa e cancellazione di una lista di interi, liberando tutti i nodi?

- [ ] [[28_Liste]] — nodi, inserimento in testa/coda, stampa, ricerca, cancellazione

---

## 15 · Programmazione modulare

> [!abstract] Stai per affrontare
> Come spezzare un programma in più file (`.h` e `.c`) e ottenere l'eseguibile con compilazione separata e linking.

> [!important] Da imparare
> - Header: definizioni, tipi, variabili globali, prototipi; file `.c`: implementazione.
> - `gcc -c` (file oggetto `.o`) e linking con `gcc liste.o main.o -o main`.

> [!question] Checkpoint
> Sai dividere il programma sulle liste in `liste.h`, `liste.c`, `main.c` e compilarlo in due modi?

- [ ] [[29_Programmazione_Modulare]] — header, file oggetto, linking

---

## 16 · Altre strutture dinamiche

> [!abstract] Stai per affrontare
> Uno sguardo alle strutture dati oltre le liste semplici.

> [!important] Da imparare
> - Liste doppiamente concatenate (`next` e `prev`), liste circolari.
> - Alberi e grafi (panoramica).

> [!question] Checkpoint
> Sai dichiarare il nodo di una lista doppia e dire quando serve un albero o un grafo?

- [ ] [[30_Altre_Strutture_Dinamiche]] — liste doppie, circolari, alberi, grafi

---

## Disegni

- [[Disegni FI]]

---

## Struttura delle cartelle

| Blocco | Cartella | Note |
|---|---|---|
| 1-2 · Introduzione e codifica | `30_Fondamenti_Informatica/01_Introduzione_e_Codifica` | 2 (file Excalidraw, non modificati) |
| 3 · Fondamenti del linguaggio | `30_Fondamenti_Informatica/02_Linguaggio_C/01_Fondamenti_del_Linguaggio` | 4 |
| 4 · Tipi di dato | `30_Fondamenti_Informatica/02_Linguaggio_C/02_Tipi_di_Dato` | 4 |
| 5-6 · Array, stringhe, typedef e struct | `30_Fondamenti_Informatica/02_Linguaggio_C/03_Array_Stringhe_e_Strutture` | 6 |
| 7 · Controllo del flusso | `30_Fondamenti_Informatica/02_Linguaggio_C/04_Controllo_del_Flusso` | 4 |
| 8 e 10 · Funzioni, visibilità, ricorsione | `30_Fondamenti_Informatica/02_Linguaggio_C/05_Funzioni_e_Ricorsione` | 3 |
| 9 e 12 · Puntatori e allocazione dinamica | `30_Fondamenti_Informatica/02_Linguaggio_C/06_Puntatori_e_Memoria_Dinamica` | 4 |
| 11 e 13 · File e riga di comando | `30_Fondamenti_Informatica/02_Linguaggio_C/07_File_e_Riga_di_Comando` | 2 |
| 14 e 16 · Liste e strutture dinamiche | `30_Fondamenti_Informatica/02_Linguaggio_C/08_Liste_e_Strutture_Dinamiche` | 2 (+ PDF slide) |
| 15 · Programmazione modulare | `30_Fondamenti_Informatica/02_Linguaggio_C/09_Programmazione_Modulare` | 1 |

#FdI/moc
