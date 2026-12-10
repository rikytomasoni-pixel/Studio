---
tags:
  - recap
  - AM1
  - claude-workspace
data: 2026-12-10
materia: Analisi Matematica 1
fonte: "AM1 L1-L24 26-27.pdf + AM1 L17extra (tutti i PDF in 90_Lezioni_pdf/A1)"
---

# Recap 2026-12-10 — AM1: revisione completa note ↔ PDF

Tutte le note AM1 (L1-L24) sono state riconfrontate pagina per pagina con i PDF. Recap di lavoro: puoi eliminarlo dopo la verifica.

**Esito generale:** trascrizioni già molto fedeli. Le modifiche sono di tre tipi:
1. **Errori corretti** (pochi, elencati sotto).
2. **Contenuti mancanti aggiunti** dal PDF.
3. **Testo non presente negli appunti** (spiegazioni, collegamenti, "in parole...") spostato in callout `> [!note] Osservazione (non presente negli appunti)` o tolto se ridondante. Circa 60 frasi in tutto il corso.

## Teoremi e dimostrazioni unite
Le dimostrazioni ora stanno nella sezione **Dimostrazione** della nota del teorema (le note separate sono state eliminate e tutti i link reindirizzati, 0 link rotti):

| Teorema | Dimostrazione unita (nota eliminata) |
|---|---|
| [[64_Criterio_del_Rapporto_per_Serie]] | 69 (D13) |
| [[108_Limiti_Notevoli_di_Funzioni]] | 118 (log, esp, potenza), 119 ($\sin x/x$), 120 ($(1-\cos x)/x^2$) |
| [[109_Gerarchia_degli_Infiniti_per_Funzioni]] | 155 (con de l'Hôpital) |
| [[140_Test_di_Monotonia]] | 144 (D23) |
| [[148_Teorema_di_Prolungamento_della_Derivata_Prima]] | 149 |
| [[168_Teorema_di_Taylor_con_Resto_di_Peano]] | 170 (D24) |
| [[184_Caratterizzazione_delle_Primitive_su_un_Intervallo]] | 185 (D25) |
| [[223_Teorema_del_Confronto_per_Integrali_Impropri]] | 224 (D28) |

I numeri 69, 118-120, 144, 149, 155, 170, 185, 224 restano liberi.

## Correzioni di contenuto principali
| Lezione | Nota | Correzione |
|---|---|---|
| L1 | [[03_Dimostrazioni]], [[04_Dimostrazione_per_Assurdo]] | tesi "una o più proposizioni $Q$"; variabile $r$ come nel PDF |
| L2 | [[08_Estremo_Superiore_Inferiore]] | assiomatica di $\mathbb{R}$ è una **Definizione**, non un teorema |
| L3-L4 | [[13_Numeri_Complessi]], [[14_Piano_di_Argand_Gauss]], [[16_Formule_di_De_Moivre]] | $=\frac1z$, riga $z=x+iy\equiv(x,y)$, "roto-omotetia" |
| L6 | [[28_Esempi_Funzioni_Inverse]], [[29_Successioni_Definizioni_Base]], [[30_Limiti_di_Successioni]] | $\forall y\in\operatorname{Im}f$; grafico con $n\ge n_0$; successione infinita con $\lim=\pm\infty$; unicità "(no dim.)" |
| L7-L8 | [[36_Gerarchia_degli_Infiniti]], [[38_Numero_di_Nepero]] | teorema nella forma di L7 (catena con $\beta$ attribuita a L8); $e>(1+1/n)^n$ stretta |
| L9-L10 | [[42_Confronti_Asintotici_Proprieta_e_Notevoli]], [[43_Asintotici_con_Funzioni_Composte]] | segno $+n\,o(1/n^2)$ (p.13); $a_n\sim\log(\cos\frac1n)$ |
| L17 | [[108_Limiti_Notevoli_di_Funzioni]] | nella dimostrazione per aree mancava il fattore $\cdot\overline{OA}$ |
| L20 | [[164_Punti_di_Cambio_di_Concavita]] | la frase "$f>0$ per $x>0$..." si riferiva a $x^{5/3}$: spostata nel callout |
| L24 | [[221_Proprieta_degli_Integrali_Impropri]] | additività su $(a,c)$ e $(c,b)$ come nel PDF |
| varie | 89, 93, 100-102, 109, 111, 116-118 | campo `fonte` con le pagine giuste |

## Contenuti aggiunti dal PDF
- [[01_Insiemi_Numerici]]: esempio di decimale periodico (L1 p.4).
- [[11_Radici_e_Potenze]], [[12_Logaritmi]]: riquadri "proprietà ... sul libro di testo: da sapere" (L2 p.30, L3 p.3).
- [[173_Taylor_Peano_Unicita_e_Controesempio_senza_Derivate_Successive]]: osservazione di L21 pp.8-9 ($f$ derivabile $n$ volte $\Rightarrow f=P_n+o((x-x_0)^n)$).
- [[160_Teorema_di_Regolarita_delle_Funzioni_Convesse]]: "Sono grafici di funzioni convesse."
- [[157_Studio_del_Grafico_di_una_Funzione]]: il vecchio todo "convessità non ancora trattata" ora rimanda a 162-165.

## Cose da controllare

> [!done] Decisi il 10-12 sera
> - **03, 05:** variabile $n$ come nel PDF (fatto).
> - **31:** tenute entrambe le versioni: enunciato con $l^\mp$ (L6) + riquadro "Come è scritto a L7".
> - **223:** i tre incisi della dimostrazione sono ora in un callout Osservazione.
> - **202-209:** tolte le righe "(Enunciato; la dimostrazione non è stata svolta negli appunti.)".
| PDF | Dubbio | Nota |
|---|---|---|
| L1 | il PDF usa $n$, le note $m$ (teoremi pari/dispari, induzione, Bernoulli): uniformare? | [[03_Dimostrazioni]], [[05_Dimostrazione_per_Induzione]] |
| L3 p.8 | il PDF scrive $(x,y)\in\mathbb{R}$, trascritto $\mathbb{R}^2$ | [[14_Piano_di_Argand_Gauss]] |
| L6 p.23 | in "$l-\varepsilon\ ?\ a_{n_0}$" il segno può essere $<$ o $\le$ (lasciato $<$) | [[31_Successioni_Monotone]] |
| L6 p.25 / L7 p.2 | teorema sulle monotone scritto con $l^\mp$ (L6) o solo $l$ (L7): tenuto L6 | [[31_Successioni_Monotone]] |
| L6 | "($n$ pari)" per $g(x)=x^n$ non è nel PDF | [[28_Esempi_Funzioni_Inverse]] |
| L8 p.15 | ipotesi $a>0$ o $a\ge0$ in $a^n/n!$ (lasciato $a>0$) | [[39_Criterio_del_Rapporto]] |
| L15 p.19 | il PDF scrive $\sin\frac1x\in[-1,1]$ per la funzione con $\sin\frac1{x^3}$ (lasciato come PDF) | [[110_Grafici_Locali_e_Grafici_Probabili]] |
| — | tag `li` nel frontmatter (refuso?) | [[91_Limiti_Destro_e_Sinistro_e_Asintoto_Verticale]] |
| L20 p.3 | parola lasciata in bianco dopo "retta" (nota: "orizzontale") | [[158_Segmento_e_Retta_per_due_Punti]] |
| L22 p.17 | **errore del docente**: $-\frac{3}{x+1}$ invece di $-\frac{2}{x+1}$ con $B=2$ (nota col valore corretto + callout) | [[194_Fratti_Semplici_Radice_Doppia]] |
| L24 | tre brevi incisi non nel PDF lasciati nella dimostrazione | [[223_Teorema_del_Confronto_per_Integrali_Impropri#Dimostrazione]] |
| L23 | righe "(Enunciato; la dimostrazione non è stata svolta negli appunti.)" non scritte nel PDF | 202-209 |
| L11 / L12 | punti aperti già noti: serie geometrica da $n=1$, Bertrand da $n=2$, Leibniz "no dim." | [[60_Serie_Armonica_Generalizzata]], [[61_Serie_di_Bertrand_Generalizzata]], [[76_Serie_a_Segno_Alterno_e_Criterio_di_Leibniz]] |

## Altro aggiornato
- [[00_MOC_Analisi_1]]: callout sulla revisione, conteggi della tabella cartelle, link alle dimostrazioni (ora sezioni).
- Palestra dei Teoremi: aggiunto **D28**, rimandi alle note dei teoremi (anche nella versione online).
- NotebookLM: tutti i file `AM1_Lxx` rigenerati dalle note corrette + nuovo `AM1_L24_2026-12-04`.
- [[02_Piano_Analisi_1]]: link alle dimostrazioni aggiornati.

## Prossima numerazione
Note AM1 da **226** (i numeri delle note unite restano liberi).

## Note collegate
- [[00_MOC_Analisi_1]]

#recap/2026-12-10
