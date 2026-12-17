---
tags: [GAL, coniche, classificazione, ellisse, iperbole, coniche-degeneri, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 267-268)"
---

# Classificazione: casi di rango 2 (ellissi e iperboli)

Caso $r(A)=2$, cioè $\det(A)\neq0$ ([[241_Classificazione_delle_Coniche_Reali]]). Si discute il segno di $c$.

## Caso ellittico
Segnatura $(2,0)$ o $(0,2)$:
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=c$$

| $c$ | Insieme | |
|---|---|---|
| $c>0$ | **ellisse** | allungata lungo $x$ se $a>b$, lungo $y$ se $a<b$ |
| $c=0$ | il punto $(0,0)$ | |
| $c<0$ | $\varnothing$ | (**ellisse complessa**) |

Per $c=0$:
$$\left\{\frac{x^2}{a^2}+\frac{y^2}{b^2}=0\right\}=\lim_{t\to0}\left\{\frac{x^2}{a^2}+\frac{y^2}{b^2}=tc\right\}$$
cioè il punto è il limite di ellissi che si rimpiccioliscono.

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 267, in basso.** A destra di "ELLISSE" due ellissi rosse centrate nell'origine: una orizzontale ($a>b$) e una verticale ($a<b$). Sotto, accanto a $c=0$, una sequenza di cinque coni tagliati da piani che si avvicinano al vertice: l'ellisse di intersezione si rimpicciolisce fino a ridursi al vertice (il punto).

## Caso iperbolico
Segnatura $(1,1)$:
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=c$$

| $c$ | Insieme |
|---|---|
| $c>0$ | **iperbole** con i rami che tagliano l'asse $x$ |
| $c=0$ | **rette incidenti** |
| $c<0$ | **iperbole** con i rami che tagliano l'asse $y$ |

Per $c=0$:
$$\left\{\frac{x^2}{a^2}-\frac{y^2}{b^2}=\left(\frac xa-\frac yb\right)\left(\frac xa+\frac yb\right)=0\right\}=\lim_{t\to0}\left\{\frac{x^2}{a^2}-\frac{y^2}{b^2}=tc\right\}$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 268, in alto.** Per $c>0$ un'iperbole rossa con i rami a sinistra e a destra dell'asse $y$; per $c<0$ un'iperbole con i rami sopra e sotto l'asse $x$. Accanto a $c=0$ ("rette incidenti") cinque coni tagliati da piani verticali che si avvicinano all'asse del cono: i due rami dell'iperbole si avvicinano fino a diventare due rette che si incontrano nel vertice.

> [!note] Osservazione (non presente negli appunti)
> I casi degeneri ($c=0$) sono quelli in cui il piano passa per il vertice del cono ([[233_Definizione_di_Conica_come_Sezione_di_un_Cono]]).

## Note collegate
- [[241_Classificazione_delle_Coniche_Reali]]
- [[235_Equazione_Canonica_dell_Ellisse]]
- [[236_Iperbole_come_Luogo_Geometrico]]
- [[243_Classificazione_Casi_di_Rango_1_Parabole_e_Rette]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/classificazione
