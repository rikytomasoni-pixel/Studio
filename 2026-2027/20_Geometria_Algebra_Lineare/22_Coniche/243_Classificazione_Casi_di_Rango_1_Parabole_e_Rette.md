---
tags: [GAL, coniche, classificazione, parabola, coniche-degeneri, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 268)"
---

# Classificazione: casi di rango 1 (parabole e rette)

Caso $r(A)=1$, cioè $\det(A)=0$, $\lambda_1\lambda_2=0$, segnatura $(1,0)$ o $(0,1)$ ([[241_Classificazione_delle_Coniche_Reali]]).

## Caso parabolico
$$x^2=py$$

| $p$ | Insieme |
|---|---|
| $p>0$ | **parabola** |
| $p=0$ | **retta doppia** $\{x^2=0\}$ |
| $p<0$ | **parabola** (rivolta dall'altra parte) |

Per $p=0$:
$$\{x^2=0\}=\lim_{t\to0}\{x^2=tpy\}$$
cioè la retta $x=0$ contata due volte.

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 268, al centro.** Per $p>0$ una parabola rossa con vertice nell'origine aperta verso destra; per $p<0$ una parabola aperta verso sinistra; per $p=0$ la retta verticale $x=0$ evidenziata in rosso.

> [!note] Osservazione (non presente negli appunti)
> Nei disegni le parabole hanno asse orizzontale (forma $x=by^2$), mentre l'equazione è scritta come $x^2=py$ (asse verticale, aperta verso l'alto se $p>0$, verso il basso se $p<0$): le due forme si scambiano chiamando $x$ l'asse dell'altra variabile.

## Rette parallele
$$x^2=c$$

| $c$ | Insieme |
|---|---|
| $c>0$ | **rette parallele** $(x-\sqrt c)(x+\sqrt c)=0$, cioè $x=-\sqrt c$ e $x=\sqrt c$ |
| $c=0$ | **retta doppia** $\{x^2=0\}$ |
| $c<0$ | $\varnothing$ (**rette complesse**) |

Per $c=0$:
$$\{x^2=0\}=\lim_{t\to0}\left\{\frac{x^2}{a^2}-t\,\frac{y^2}{b^2}=0\right\}=\lim_{t\to0}\{x^2=tc\}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 268, in basso.** Per $c>0$ le due rette verticali rosse $x=-\sqrt c$ e $x=\sqrt c$. Accanto a $c=0$ cinque coni tagliati da piani passanti per il vertice che ruotano fino a diventare tangenti al cono: le due rette incidenti si avvicinano fino a coincidere (retta doppia).

> [!note] Osservazione (non presente negli appunti)
> Le rette parallele non si ottengono tagliando un cono con un piano (si ottengono da un cilindro, che è il "cono con il vertice all'infinito"); per questo la classificazione delle equazioni di secondo grado contiene più casi delle coniche come sezioni di un cono.

## Note collegate
- [[241_Classificazione_delle_Coniche_Reali]]
- [[237_Parabola_come_Luogo_Geometrico]]
- [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale]]
- [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/classificazione
