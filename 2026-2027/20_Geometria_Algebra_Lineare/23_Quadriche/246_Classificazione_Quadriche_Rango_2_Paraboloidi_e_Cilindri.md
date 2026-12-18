---
tags: [GAL, quadriche, classificazione, paraboloide, cilindro, piani-incidenti, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 272)"
---

# Classificazione delle quadriche: rango 2 (paraboloidi e cilindri)

Caso $r(A)=2$, cioè $\det(A)=\lambda_1\lambda_2\lambda_3=0$ ([[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]). Segnature $(2,0)$, $(0,2)$, $(1,1)$.

| Segnatura | Forme ridotte |
|---|---|
| $(2,0)$ o $(0,2)$ | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=\pm z$ oppure $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=d$ |
| $(1,1)$ | $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=\pm z$ oppure $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=d$ |

## Segnatura $(2,0)$ o $(0,2)$

**Paraboloide ellittico**
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=\pm z$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 272, a destra di "paraboloide ellittico": paraboloide verde a forma di coppa. Da inserire a mano.

$$\frac{x^2}{a^2}+\frac{y^2}{b^2}=d$$

| $d$ | Insieme |
|---|---|
| $d>0$ | **cilindro ellittico** |
| $d=0$ | **retta** $\{(x,y,z)\in\mathbb{R}^3\mid x=0,\ y=0\}$ |
| $d<0$ | $\varnothing$ (cono ellittico complesso) |

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 272, accanto a "cilindro ellittico": cilindro grigio-azzurro a sezione ellittica con griglia. Da inserire a mano.

## Segnatura $(1,1)$

**Paraboloide iperbolico**
$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=\pm z$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 272, accanto a "paraboloide iperbolico": superficie viola a sella. Da inserire a mano.

$$\frac{x^2}{a^2}-\frac{y^2}{b^2}=d$$

| $d$ | Insieme |
|---|---|
| $d\neq0$ | **cilindro iperbolico** |
| $d=0$ | **piani incidenti** $\left(\dfrac xa-\dfrac yb\right)\left(\dfrac xa+\dfrac yb\right)=0$ |

> [!warning] DISEGNO NON RAPPRESENTABILE
> Slide 272, in basso a destra: cilindro iperbolico (due pareti grigie curve con griglia) e due piani incidenti (uno azzurro e uno arancione che si tagliano). Da inserire a mano.

> [!note] Osservazione (non presente negli appunti)
> - $\frac{x^2}{a^2}-\frac{y^2}{b^2}=0$ si fattorizza come differenza di quadrati: i due piani $\frac xa=\pm\frac yb$ contengono l'asse $z$.
> - Il segno $\pm z$ si riconduce a $+z$ con il cambio $z\mapsto-z$ (che è una riflessione, quindi la forma resta la stessa quadrica a meno di movimenti rigidi).

## Note collegate
- [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]]
- [[245_Classificazione_Quadriche_Rango_3_Ellissoide_e_Iperboloidi]]
- [[247_Classificazione_Quadriche_Rango_1_Cilindro_Parabolico_e_Piani]]
- [[249_Esempio_Riconoscimento_di_una_Quadrica_Cambio_di_Coordinate_e_Forma_Canonica]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/quadriche/rango-2
