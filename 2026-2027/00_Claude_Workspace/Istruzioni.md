---
tags: [istruzioni, organizzazione, claude-workspace]
data: 2026-12-18
tipo: regole-di-lavoro
---

# Istruzioni di lavoro sul vault

Regole, convenzioni e preferenze durevoli per lavorare sul vault (Ingegneria Informatica: Analisi 1, GAL, FdI). Niente storico: per lo stato reale si rilegge sempre il vault.

## Obiettivo e contesto
Organizzazione e aggiornamento del vault Obsidian per gli appunti di Ingegneria Informatica (Analisi 1, GAL, FdI, ...). Periodicamente arrivano nuovi PDF scritti a mano da convertire in Markdown; Claude coordina anche MOC, piani di studio e strumenti collegati.

## Principi generali
- Organizzare le note in modo **atomico**, legate da link e tag.
- Trascrivere i PDF scritti a mano in Markdown **senza cambiare i contenuti**; la forma delle frasi si può migliorare se poco chiara.
- **Non toccare** mai i file Excalidraw (`99_Tools/Excalidraw/*` e note con `excalidraw-plugin` nel frontmatter).
- **Non cancellare** file o cartelle se l'utente non lo chiede (la cancellazione richiede il permesso esplicito).
- Integrazione **diretta nel vault**, con backup fuori dal vault finché l'utente non ha rivisionato; poi si cancellano backup e recap su sua richiesta.
- Ad ogni lezione si aggiornano: MOC della materia, piani di studio, Palestra Teoremi (solo se compaiono teoremi dell'elenco d'esame), export NotebookLM e recap; poi si verificano link, ancore e formule.
- Rileggere sempre lo stato reale (struttura, numerazione) prima di intervenire; quando l'utente dice "ho sistemato tutto" / "ho verificato il recap" si controllano i file modificati (`find -newer`), le nuove note FdI e le immagini `Pasted image ...` nella radice.
- Le cartelle e note che non vanno subito nel vault (materiali di lavoro, proposte) restano in `00_Claude_Workspace` con un consiglio di destinazione: "la metterei, una volta rivisionata, nella cartella X, nella cartella Y"; si suggerisce una cartella nuova se l'argomento è distinto.
- Le istruzioni originali del progetto (Obiettivo, Stile e Metodo, Cowork, Strumenti, Contesto, Restrizione) restano valide; la sola variante concordata è l'integrazione diretta con backup.

## Strumenti e modo di lavorare
Obsidian con Dataview, Tasks, Templater, Latex Suite, MathLive, Git, Kanban. Formule in LaTeX, callout, Mermaid, tag gerarchici.

- Template (`99_Tools/Template/Template.md`): frontmatter `tags`, `date`, `materia`, `fonte`, titolo, "Note collegate" con `[[00_MOC_Materia]]` e tag finale `#materia/argomento/sottoargomento`.
- PDF scritti a mano e slide GAL sono immagini: rasterizzare nel container (`pdftoppm -r 80 -jpeg`) e leggere pagina per pagina (`pdftotext` è rumoroso); ingrandire solo i dettagli dubbi. Per vedere un'immagine del vault: copiarla nel container e leggerla.
- Modifiche in blocco ai file del vault: script Python con heredoc **quotato** (`<<'EOF'`) e stringhe raw per il LaTeX; mai ricostruire a mano file esistenti; backup prima di modificare, fuori dal vault.
- Su Windows/OneDrive evitare ricerche globali su tutto il vault in un solo comando (timeout): lavorare per sottocartella.
- Il PDF della lezione lo copia spesso l'utente in `90_Lezioni_pdf/...`: controllare prima con `ls`. Nomi: GAL `GAL 2026-2027 - AAAAMMGG - LEZIONE N.pdf`; AM1 `AM1 LN 26-27.pdf`. Se la data della lezione non è sul PDF, dedurla (copertina o nome file) e segnalarlo nel recap.
- Cancellare file (recap, backup) richiede il permesso esplicito (`device_request_delete_permission`), poi `rm`; solo ciò che l'utente ha chiesto.

## Struttura
- `10_Analisi_1`, `20_Geometria_Algebra_Lineare`, `30_Fondamenti_Informatica`, `90_Lezioni_pdf` (A1, GAL), `99_Tools` (Template, Screenshots, Excalidraw, Palestra_Teoremi), `00_Piani_Studio`, `00_Claude_Workspace`.
- Ogni materia ha un MOC: `00_MOC_Analisi_1`, `00_MOC_GAL`, `00_MOC_FdI` (ibridi, con guida allo studio).
- Cartelle per argomento numerate (es. `20_Geometria_Algebra_Lineare/22_Coniche`); le note FdI sul linguaggio C vanno nella sottocartella dell'argomento di `02_Linguaggio_C`.

## Nomi, link e tag
- File e cartelle: `NNN_Titolo_Con_Underscore.md`, **ASCII senza accenti**, nomi unici nel vault.
- Le note FdI usano `NN_Titolo.md`, tag `FI` + `programmazione-c`, frontmatter con `date`, `materia: Fondamenti di Informatica`, `fonte: Linguaggio C`, tag finale `#FdI/c/...`; non hanno lezioni né PDF (l'utente le scrive a mano) e arrivano spesso ancora come template: sistemarle (frontmatter, titolo, tag, Note collegate) e aggiungerle al MOC se mancano.
- Numerazione **separata per materia** (AM1, GAL, FdI); i numeri liberi dopo unioni **non si riusano**.
- Link `[[NNN_Titolo]]`, tag **senza accenti** (`#AM1/derivate/monotonia`); gli accenti solo nel testo (prosa, titoli `# ...`, formule).
- Non rinominare con accenti nomi o tag (già provato e ripristinato).
- Tag finale in fondo alla nota e sezione "Note collegate" con MOC e backlink (nelle note GAL prima della riga `Lezione:`).

## Frontmatter e formato della nota
- Frontmatter: `tags` (lista), `data`, `lezione`, `fonte` (PDF e pagine/slide); per le dimostrazioni da altra lezione si aggiunge `; dimostrazione: <pdf (pag.)>`.
- **Teorema e dimostrazione nella stessa nota**: sezione `## Dimostrazione` (riga `*Fonte: ...*` se da un'altra lezione); non creare note separate di dimostrazione. Titoli di sezione senza `:` né LaTeX (servono per le ancore).
- Il testo non presente negli appunti va **sempre** in un callout `> [!note] Osservazione (non presente negli appunti)`. Niente righe "(Enunciato; la dimostrazione non è stata svolta...)".
- Callout usati: `[!abstract]` (teoremi/definizioni), `[!note] Osservazione (...)`, `[!warning] DISEGNO NON RAPPRESENTABILE`, `[!warning] Differenza rispetto al quaderno`, `[!todo] Esercizio per casa`. Il callout `Da controllare sul quaderno` non va reintrodotto per trascrizioni già verificate.
- Esercizi GAL: `lezione: esercizi` nel frontmatter. Un esercizio per casa non svolto a lezione si registra con `[!todo]` senza risolverlo.
- Formule: in `$...$` **nessuno spazio prima del `$` di chiusura** (`$100 =$`, non `$100 = $`); nei callout lasciare una riga `>` vuota dopo il titolo prima di liste e tabelle.
- GAL: la base del codominio nelle matrici rappresentative è una $\mathcal{C}$ corsiva maiuscola (non "e").
- GAL: riga in "Note collegate" `- Lezione: [[00_MOC_GAL#Lezione N · GG-MM-AAAA|Lezione N]] · [[00_MOC_GAL]]`. Non creare più indici di lezione.

## Disegni e immagini
- Per ogni disegno non rappresentabile (anche i disegni già resi in Mermaid ma con dubbio) con testo, Mermaid o LaTeX: callout `DISEGNO NON RAPPRESENTABILE` con **pagina e breve descrizione**. I disegni li inserisce **l'utente**: non ricostruirli né ritagliarli dai PDF di propria iniziativa.
- Le immagini stanno in `99_Tools/Screenshots/<Analisi1|GAL|FI>/<cartella della nota>/` con nome **PascalCase** descrittivo (niente spazi, accenti, `+`, `-`), unico nel vault.
- Quando l'utente incolla immagini (`Pasted image ...` nella radice): spostarle e rinominarle così, aggiornare i link, controllare con `cmp`/`md5sum` i duplicati non usati (se identici a un'immagine tenuta, eliminarli solo con il permesso), segnare nel recap che i disegni sono inseriti.

## MOC
- Struttura: frontmatter (`ultima_lezione`), flowchart Mermaid con `classDef fatto/corso` (per segnare un blocco come fatto si tolgono i `%%` dalla riga `class ... fatto`), dashboard `dataviewjs` che conta le task per sezione (heading), "Mappa degli argomenti" (tabella argomento → sezioni lezione), sezioni lezione, "Struttura delle cartelle", "Organizzazione del corso".
- Sezioni speciali GAL: `## Esercitazione · data` per le esercitazioni; i fac-simile stanno nella lezione corrispondente. AM1: in fondo alla sezione un callout chiuso `> [!example]- Trattate anche in questa lezione` per note riprese da altre lezioni.
- A ogni nuova lezione: creare la sezione in fondo alle lezioni (prima di `## Dimostrazioni...` in AM1, di `## Organizzazione del corso` in GAL); aggiornare `ultima_lezione`, flowchart e tabella cartelle se nasce una cartella; sostituire i segnaposto "(nota da creare)" con le note vere; aggiungere backlink alle note collegate.
- Il MOC FdI è per argomento (blocchi con callout e checkbox, flowchart `C1..Cn`, dashboard, tabella cartelle).
- AM1 e GAL organizzati **per lezione**: sezione `## Lezione N · GG-MM-AAAA` per ogni lezione con PDF, note in ordine di numero; sotto il titolo una riga in corsivo con gli argomenti.
- Se inizia un nuovo argomento: callout chiusi `[!abstract]- Stai per affrontare`, `[!important]- Da imparare`, `[!question]- Checkpoint`; riga nella "Mappa degli argomenti", flowchart e tabella cartelle.
- Task `- [ ] [[nota]] — gloss *(LN)*`. **Non rigenerare** i MOC da zero: preservare le spunte. Le spunte le mette **solo l'utente**.
- AM1: sezione `## Dimostrazioni richieste allo scritto` (D1-D28) dopo le lezioni. FdI resta per argomento.
- Prima di inserire blocchi nel MOC controllare con grep che non esistano già.

## Piani di studio (`00_Piani_Studio`)
- Note: `00_Panoramica_Piani_Studio` (query Tasks e Dataview, tabella giorno per giorno, regole di riequilibrio), `01_Disponibilita_e_Impegni`, `02_Piano_Analisi_1`, `03_Piano_GAL`, `04_Piano_FdI`. Ogni giorno è una task con data (plugin Tasks): `- [ ] **Gio 10/12** · ore · etichette 📅 data`, con sotto le voci `- **Teoria** (ore): ...`, `**Esercizi**`, `**Dimostrazioni**`, righe `⏰ Orari`.
- Lo script originale di generazione non va più usato: si modificano le note, con backup fuori dal vault prima di ogni modifica.
- Regole di riequilibrio (nella panoramica): esercizi prima della teoria nuova (se manca tempo si accorcia la teoria, non gli esercizi; un esercizio slitta al massimo di un giorno); checkpoint a memoria nel buffer serale (scrivere a mano 2 dimostrazioni spuntate e 1 esercizio); le ore del piano non misurano quanto si ricorda.
- Quando arrivano nuove lezioni: aggiungere le note al piano (sostituire i segnaposto), aggiornare ore giornaliere, totali del piano (frontmatter e testo) e della panoramica; se un giorno è saltato spostare le voci e dirlo nel piano.
- Per segnare lo stato dello studio ("da rifare", "a metà", ...) si modificano **solo i piani**, mai note di teoria o MOC.
- Le voci di teoria di AM1 e GAL seguono l'**ordine delle lezioni** (`L14 · parte 1/2`, PDF, pagine/slide, note); FdI l'ordine delle note.
- **Esercizi e dimostrazioni solo su argomenti già svolti** (esercizi di un giorno: solo note studiate quel giorno o prima; dimostrazioni nel giorno in cui si studia la pagina che le contiene: vedi `fonte` della nota).
- Per modificare un piano: rileggere lo stato reale, non rigenerare; aggiornare ore nel frontmatter, nel testo e nella panoramica.
- Feedback sull'avanzamento: **sincero in entrambe le direzioni**, con numeri e fatti, senza tono consolatorio né allarmista; ricordare che le ore non misurano quanto si ricorda.
- Calendario: la disponibilità si rilegge da Google Calendar (calendari principale, Work, Lezioni, Esami, Tutoraggio, Laboratorio, Festività); giornata dalle 9:00 (più tardi nei giorni con lezioni) alle 21:30, pranzo 12-14 e cena 19-20:30 liberi da studio, sera 20:30-21:30 buffer; 6 h/giorno realistiche, fino a 8 h vicino agli esami; i laboratori non sono contati.
- Stato del corso AM1: prima prova in itinere superata (23), blocchi 1-8 e D1-D14 svolti; lo studio riparte dal blocco 9. Non riaprirli come da studiare.
- Esami (15:00 salvo diverso avviso): AM1 secondo parziale 13/01/2027 (se non passa appello completo 02/02); GAL 20/01 e 08/02; FdI 29/01 e 17/02 alle 8:00. Parziale AM1: 1 h, 32 punti (14 test, 10 teoria, 8 esercizi), soglie media ≥ 18, ≥ 15 per prova, ≥ 7/14 e ≥ 5/10. FdI: scritto cartaceo con programmazione in C su carta e sistemi di numerazione non decimali.
- Nuove lezioni da integrare nel piano appena arrivano le note (può cambiare il materiale del parziale).

## Palestra Teoremi
App interattiva per studiare le dimostrazioni (modalità Leggi/Ricostruisci, mappa dei collegamenti, livelli Schema/Completa). In `99_Tools/Palestra_Teoremi/`: in radice `index.html`, `Avvia_Palestra.bat` (server su 127.0.0.1:8000, serve Python) e `00_Palestra_Teoremi.md`; il resto in `_app/` (dati in `_app/data_am1.js`, `data_gal.js`, KaTeX in `vendor/`). Sicurezza: nessuna risorsa esterna, KaTeX locale, CSP, server solo su 127.0.0.1. Contiene solo i teoremi dell'elenco d'esame (AM1: D1-D28; GAL: programma di teoria in `Programma_Esame_GAL_Teoria`). Non aggiungere altri teoremi senza richiesta; le voci spuntate nei MOC possono avere `fatto:true`. Aggiornare vault e artifact online insieme. Artifact online (privato, legato all'account): https://claude.ai/artifact/HyzMQrJEG88tNKoP9a9FaK (slug `898736cc-49c5-45a9-b259-338e46402154`, struttura piatta); si aggiorna con `publish_files` in patch (`index.html` + i due `.js`, l'index online è quello del vault con `sed 's#_app/##g'`). I progressi stanno nel localStorage del browser (le spunte dell'app non tornano nei MOC).
- Voci: `id, mat, code, titolo, nota, lez, data, ord, [fatto], [noProof, soloEnun], deps, enun, trap, passi[{s,f}]`. Elenco in ordine cronologico di lezione (AM1 prima a pari data): per nuove voci `ord:0` e rinumerare tutti; `fatto:true` (dopo `ord:N,`) sulle voci spuntate `- [x]` nei MOC. Teoremi GAL richiesti solo come enunciato: `noProof:true, soloEnun:true, passi:[]`.
- Controlli dopo una modifica: id e ord unici, 0 errori KaTeX, nodi della mappa, vault e online allineati.

## Recap e verifiche
- Se in un'integrazione ci sono più materie, **un recap distinto per ciascuna**. Dopo ogni integrazione, un recap per materia in `00_Claude_Workspace` (`Recap_AAAA-MM-GG_<materia>_<lezioni>.md`): frontmatter (`recap`, materia, `claude-workspace`), cosa è stato integrato e dove, tabelle con link `[[...]]` alle note per **disegni da inserire** e **dubbi di trascrizione**, osservazioni mie, lacune, esercizi per casa, prossima numerazione, tag `#recap/AAAA-MM-GG`.
- Non trascrivere statistiche, esiti o punteggi di esami e prove: solo contenuti di teoria.
- Nelle "Cose da controllare": tabella con slide, descrizione e `[[nota]]` per ogni **disegno da inserire** e per ogni **dubbio di trascrizione** (letture incerte, notazioni cambiate, chiarimenti miei, differenze dal quaderno).
- Verifiche: 0 link rotti (anche ancore), embed risolti, formule senza spazi in chiusura, ogni nota nuova nel MOC.
- Controlli sugli embed: i link `![[...png]]` a immagini non sono link rotti; un controllo che confronta nomi senza estensione può dare falsi positivi.
- File dell'utente da non toccare né cancellare senza chiedere: `Senza nome.md` nella radice, `FI/CambiosegnoC2.jpeg` (usata da una nota Excalidraw), `02_Linguaggio_C/schemaUsoStruttureDati.pdf` (non referenziato: chiedere se linkarlo), eventuale cartella `Claude outputs/`.
- Export NotebookLM in `00_Claude_Workspace/NotebookLM/<AM1|GAL>/`: un file per lezione (titolo lezione, "Contenuto di questo file", sezioni `## <H1>` + riga `_data · fonte · tag_`, link in testo, embed tolti, callout in `> **Titolo**`) più l'indice del corso; i file seguono l'ordine delle sezioni lezione del MOC (AM1 e GAL) e vengono rigenerati dalle note a ogni integrazione o cambio di immagini/nomi. Non salvare gli script nel vault.
- Quando l'utente dice "ho verificato": considerare verificate le note e non riaprire come errori letture, osservazioni o disegni già controllati; poi eliminare il recap (con permesso).

## Fatti sul corso
- GAL: la numerazione delle slide prosegue senza interruzioni anche per le lezioni senza PDF (nel vault mancano le lezioni 5, 8, 12, 14, 18, 21, 24, 27, 30 e 33); le slide GAL sono immagini. Se un PDF ha un refuso (es. giorno della settimana sbagliato) si trascrive com'è e si segnala.
- Lezioni AM1 con data dalla copertina del PDF; pag. 1 del PDF è la copertina.
- Se un teorema non è stato dimostrato a lezione ("no dim.") non si aggiunge la dimostrazione: eventuali integrazioni vanno in un callout Osservazione.

## Note collegate
- [[00_MOC_Analisi_1]]
- [[00_MOC_GAL]]
- [[00_MOC_FdI]]
- [[Programma_Esame_GAL_Teoria]]

#organizzazione/istruzioni
