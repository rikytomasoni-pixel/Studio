---
tags: [claude-workspace, strumenti]
data: 2026-12-03
---
# Palestra dei Teoremi

> [!tip] Apri l'app
> - **Dal vault (browser del PC):** [Apri Palestra dei Teoremi](file:///C:/Users/ricca/OneDrive/Desktop/Studio/2026-2027/00_Claude_Workspace/Palestra_Teoremi/index.html)
> - **Come localhost:** doppio clic su `Avvia_Palestra.bat` (serve Python installato): apre `http://localhost:8000/index.html`, raggiungibile solo da questo computer. Lascia aperta la finestra nera mentre studi. Il progresso si salva per quell'indirizzo, quindi usa sempre lo stesso metodo di apertura.
> - **Versione online (anche da telefono):** [Palestra dei Teoremi](https://claude.ai/artifact/HyzMQrJEG88tNKoP9a9FaK)
> - Obsidian non mostra `index.html` e i file `.js` nell'elenco dei file perché non sono note: sono nella cartella ma nascosti. Per vederli: Impostazioni, File e link, attiva "Rileva tutte le estensioni dei file".

App interattiva per studiare le dimostrazioni di AM1 (D15-D27) e GAL (29 teoremi in totale).

## Come si usa
- **Leggi**: i passi della dimostrazione, con un interruttore Schema / Completa e la possibilità di coprire i passi per provare a ricordarli.
- **Ricostruisci**: i passi arrivano mescolati e li rimetti in ordine. Padroneggiato = 0 errori e 0 suggerimenti.
- **Mappa**: grafo di quale teorema usa quale altro, colorato in base ai tuoi progressi.

## Sicurezza e uso offline
- L'app funziona **senza internet**: le formule usano KaTeX (v0.16.47) incluso in `vendor/katex`, i font sono quelli del sistema.
- Non carica nulla dall'esterno e una policy di sicurezza (CSP) nella pagina blocca connessioni, moduli e frame esterni.
- Non legge altri file del PC e non invia dati: salva solo i progressi nel `localStorage` del browser.
- Il server del `.bat` ascolta solo su `127.0.0.1`, quindi non è visibile dalla rete.
- Non modificare `vendor/` e usa solo file ricevuti da fonti fidate.

## Dove aggiungere teoremi
I contenuti stanno in `data_am1.js` e `data_gal.js`: ogni teorema ha enunciato, passi (versione schema e completa) e dipendenze.

## Uso offline (facoltativo)
Scarica `https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js` in `vendor/` e in `index.html` sostituisci l'indirizzo dello script `id="mj"` con `vendor/tex-svg.js`.

## Collocazione consigliata
La metterei, una volta rivista, in `99_Tools/Palestra_Teoremi` (strumento trasversale a AM1 e GAL).

Link: [[00_MOC_Analisi_1]] · [[00_MOC_GAL]]

#strumenti/palestra-teoremi
