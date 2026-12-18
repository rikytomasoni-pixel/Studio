---
tags: [GAL, quadriche, classificazione, rango, segnatura, lezione-35]
data: 2026-12-18
lezione: 35
fonte: "GAL 2026-2027 - 20261218 - LEZIONE 35.pdf (slide 270)"
---

# Definizione di quadrica e schema di classificazione

> [!abstract] Definizione (quadrica)
> Una **superficie quadrica** è il luogo di punti in $\mathbb{R}^3$ che risolvono un'equazione polinomiale di secondo grado
> $$\mathcal{Q}=\left\{(x,y,z)\in\mathbb{R}^3\ \middle|\ \begin{bmatrix}x&y&z\end{bmatrix}A\begin{bmatrix}x\\y\\z\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\\z\end{bmatrix}+c=0\right\}$$
> dove $A=A^T\in M_{\mathbb{R}}(3,3)$, $\underline b\in\mathbb{R}^3$ e $c\in\mathbb{R}$.

È la versione in $\mathbb{R}^3$ della forma matriciale delle coniche ([[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]]). La parte quadratica è una [[225_Definizione_32_1_Forma_Quadratica|forma quadratica]] e si classifica con **rango** e **segnatura** ([[231_Definizione_32_3_Segnatura]]) di $A$, con $A\neq\underline 0$.

## Schema di classificazione

```mermaid
flowchart TD
    A{"A ≠ 0"} -->|"r(A) = 3"| R3["det(A) = λ₁λ₂λ₃ ≠ 0<br/>segnature (3,0), (0,3), (2,1), (1,2)"]
    A -->|"r(A) = 2"| R2["det(A) = λ₁λ₂λ₃ = 0<br/>segnature (2,0), (0,2), (1,1)"]
    A -->|"r(A) = 1"| R1["det(A) = λ₁λ₂λ₃ = 0<br/>segnature (1,0), (0,1)"]
```

| Rango di $A$ | $\det A$ | Segnature | Dettaglio |
|---|---|---|---|
| $3$ | $\lambda_1\lambda_2\lambda_3\neq0$ | $(3,0),\ (0,3),\ (2,1),\ (1,2)$ | [[245_Classificazione_Quadriche_Rango_3_Ellissoide_e_Iperboloidi]] |
| $2$ | $\lambda_1\lambda_2\lambda_3=0$ | $(2,0),\ (0,2),\ (1,1)$ | [[246_Classificazione_Quadriche_Rango_2_Paraboloidi_e_Cilindri]] |
| $1$ | $\lambda_1\lambda_2\lambda_3=0$ | $(1,0),\ (0,1)$ | [[247_Classificazione_Quadriche_Rango_1_Cilindro_Parabolico_e_Piani]] |

> [!note] Osservazione (non presente negli appunti)
> Come per le coniche ([[241_Classificazione_delle_Coniche_Reali]]), le equazioni delle note successive sono le forme **ridotte**, ottenute con il cambio di coordinate ortonormale (teorema spettrale, [[206_Teorema_29_6_Teorema_Spettrale]]) e la traslazione; un esempio completo è in [[248_Esempio_Riconoscimento_di_una_Quadrica_Segnatura_e_Autospazi]] e [[249_Esempio_Riconoscimento_di_una_Quadrica_Cambio_di_Coordinate_e_Forma_Canonica]].

## Note collegate
- [[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]]
- [[241_Classificazione_delle_Coniche_Reali]]
- [[232_Tabella_di_Classificazione_delle_Forme_Quadratiche]]
- [[245_Classificazione_Quadriche_Rango_3_Ellissoide_e_Iperboloidi]]
- Lezione: [[00_MOC_GAL#Lezione 35 · 18-12-2026|Lezione 35]] · [[00_MOC_GAL]]

#GAL/quadriche/classificazione
