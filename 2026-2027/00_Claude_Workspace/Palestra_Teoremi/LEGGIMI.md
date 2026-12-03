---
tags: [claude-workspace, strumenti]
data: 2026-12-03
---
# Palestra dei Teoremi

App interattiva per studiare le dimostrazioni di AM1 (D15-D27) e GAL (29 teoremi in totale).

## Come si usa
- Apri `index.html` con il browser (doppio clic). Serve la connessione internet: le formule sono disegnate con MathJax caricato da internet.
- **Leggi**: i passi della dimostrazione, con un interruttore Schema / Completa e la possibilità di coprire i passi per provare a ricordarli.
- **Ricostruisci**: i passi arrivano mescolati e li rimetti in ordine. Padroneggiato = 0 errori e 0 suggerimenti.
- **Mappa**: grafo di quale teorema usa quale altro, colorato in base ai tuoi progressi.
- I progressi si salvano nel browser, quindi non passano da una copia all'altra dell'app.

## Dove aggiungere teoremi
I contenuti stanno in `data_am1.js` e `data_gal.js`: ogni teorema ha enunciato, passi (versione schema e completa) e dipendenze.

## Uso offline (facoltativo)
Scarica `https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js` in `vendor/` e in `index.html` sostituisci l'indirizzo dello script `id="mj"` con `vendor/tex-svg.js`.

## Collocazione consigliata
La metterei, una volta rivista, in `99_Tools/Palestra_Teoremi` (strumento trasversale a AM1 e GAL).

Link: [[00_MOC_Analisi_1]] · [[00_MOC_GAL]]

#strumenti/palestra-teoremi
