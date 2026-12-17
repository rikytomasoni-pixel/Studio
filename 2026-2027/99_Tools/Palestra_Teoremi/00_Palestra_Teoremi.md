---
tags: [claude-workspace, strumenti]
data: 2026-12-17
collocazione: 99_Tools/Palestra_Teoremi
---
# Palestra dei Teoremi

> [!tip] Apri l'app
> - **Dal vault (browser del PC):** [Apri Palestra dei Teoremi](file:///C:/Users/ricca/OneDrive/Desktop/Studio/2026-2027/99_Tools/Palestra_Teoremi/index.html)
> - **Come localhost:** doppio clic su `Avvia_Palestra.bat` (serve Python installato): apre `http://localhost:8000/index.html`, raggiungibile solo da questo computer. Lascia aperta la finestra nera mentre studi. Il progresso si salva per quell'indirizzo, quindi usa sempre lo stesso metodo di apertura.
> - **Versione online (anche da telefono):** [Palestra dei Teoremi](https://claude.ai/artifact/HyzMQrJEG88tNKoP9a9FaK)
> - Obsidian non mostra `index.html` e i file `.js` nell'elenco dei file perché non sono note: sono nella cartella ma nascosti. Per vederli: Impostazioni, File e link, attiva "Rileva tutte le estensioni dei file".

App interattiva per studiare le dimostrazioni di AM1 (D15-D28 e gli altri teoremi dimostrati dal blocco 9) e GAL (tutti i teoremi dimostrati): **67 teoremi** in totale (L25: TFC per funzioni continue D27, corollario G(b)−G(a), derivata con estremi variabili; GAL L34: calcolo dell'equazione canonica dell'ellisse ed eliminazione del termine misto di una conica). Ultimo aggiornamento 2026-12-10: aggiunti 31 teoremi (per AM1 limiti notevoli, gerarchia degli infiniti, prolungamento della derivata, Eulero, integrazione per parti e per sostituzione; per GAL invertibilità, isomorfismo, disuguaglianza triangolare, decomposizione di Fourier, $H\cap H^\perp$, Gram-Schmidt, forme quadratiche).

## Come si usa
- **Leggi**: i passi della dimostrazione, con un interruttore Schema / Completa e la possibilità di coprire i passi per provare a ricordarli.
- **Ricostruisci**: i passi arrivano mescolati e li rimetti in ordine. Padroneggiato = 0 errori e 0 suggerimenti.
- **Mappa**: grafo di quale teorema usa quale altro, colorato in base ai tuoi progressi.

## Sicurezza e uso offline
- L'app funziona **senza internet**: le formule usano KaTeX (v0.16.47) incluso in `_app/vendor/katex`, i font sono quelli del sistema.
- Non carica nulla dall'esterno e una policy di sicurezza (CSP) nella pagina blocca connessioni, moduli e frame esterni.
- Non legge altri file del PC e non invia dati: salva solo i progressi nel `localStorage` del browser.
- Il server del `.bat` ascolta solo su `127.0.0.1`, quindi non è visibile dalla rete.
- Non modificare `_app/` e usa solo file ricevuti da fonti fidate.

## Dove aggiungere teoremi
I contenuti stanno in `_app/data_am1.js` e `_app/data_gal.js`: ogni teorema ha enunciato, passi (versione schema e completa) e dipendenze.

## Uso offline (facoltativo)
Scarica `https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js` in `vendor/` e in `index.html` sostituisci l'indirizzo dello script `id="mj"` con `vendor/tex-svg.js`.

## Struttura della cartella
- `index.html`: l'app (apri questo).
- `Avvia_Palestra.bat`: avvio come localhost.
- `00_Palestra_Teoremi.md`: questa nota.
- `_app/`: dati dei teoremi e libreria KaTeX. Non serve toccarla, tranne per aggiungere teoremi.

Link: [[00_MOC_Analisi_1]] · [[00_MOC_GAL]]

#strumenti/palestra-teoremi
