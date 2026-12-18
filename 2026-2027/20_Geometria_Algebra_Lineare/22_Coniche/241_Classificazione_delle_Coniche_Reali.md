---
tags: [GAL, coniche, classificazione, segnatura, rango, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 267)"
---

# Classificazione delle coniche reali

Partiamo dalla forma matriciale ([[238_Equazione_Generale_di_Secondo_Grado_e_Forma_Matriciale]])
$$\begin{bmatrix}x&y\end{bmatrix}A\begin{bmatrix}x\\y\end{bmatrix}+\underline b^T\begin{bmatrix}x\\y\end{bmatrix}+c=0\qquad A\neq\underline 0$$
(se $A=\underline 0$ avremmo una retta in $\mathbb{R}^2$).

Si distingue in base al **rango** di $A$ e alla [[231_Definizione_32_3_Segnatura|segnatura]] della forma quadratica associata; le equazioni sono quelle ridotte dopo il cambio di coordinate ortonormale e la traslazione (come negli esempi [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto|1]] e [[240_Esempio_2_Eliminazione_del_Termine_Misto_con_una_Base_Ortonormale|2]]).

```mermaid
flowchart TD
    A{"A ≠ 0"} -->|"r(A) = 2"| R2["det(A) ≠ 0<br/>λ₁λ₂ ≠ 0"]
    A -->|"r(A) = 1"| R1["det(A) = 0<br/>λ₁λ₂ = 0"]
    R2 -->|"segnatura (2,0), (0,2)"| E{{"x²/a² + y²/b² = c"}}
    R2 -->|"segnatura (1,1)"| I{{"x²/a² − y²/b² = c"}}
    R1 -->|"segnatura (1,0), (0,1)"| P{{"x² = py"}}
    R1 -->|"segnatura (1,0), (0,1)"| C{{"x² = c"}}
```

| Rango di $A$ | $\det A$ | Segnatura | Forma ridotta | Casi |
|---|---|---|---|---|
| $2$ | $\lambda_1\lambda_2\neq0$ | $(2,0)$ o $(0,2)$ | $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=c$ | ellisse, punto, vuoto: [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli#Caso ellittico]] |
| $2$ | $\lambda_1\lambda_2\neq0$ | $(1,1)$ | $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=c$ | iperbole, rette incidenti: [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli#Caso iperbolico]] |
| $1$ | $\lambda_1\lambda_2=0$ | $(1,0)$ o $(0,1)$ | $x^2=py$ | parabola, retta doppia: [[243_Classificazione_Casi_di_Rango_1_Parabole_e_Rette#Caso parabolico]] |
| $1$ | $\lambda_1\lambda_2=0$ | $(1,0)$ o $(0,1)$ | $x^2=c$ | rette parallele, retta doppia, vuoto: [[243_Classificazione_Casi_di_Rango_1_Parabole_e_Rette#Rette parallele]] |

> [!note] Osservazione (non presente negli appunti)
> - Il flowchart è la versione testuale dello schema a rombo ed esagoni di slide 267.
> - Nel caso di rango 1 le due forme si distinguono dalla parte lineare: dopo la rotazione si ha $\lambda X^2+\beta_1X+\beta_2Y+c=0$; se $\beta_2\neq0$ si arriva a $x^2=py$, se $\beta_2=0$ a $x^2=c$ (completando il quadrato in $X$).
> - La segnatura $(0,2)$ (o $(0,1)$) si riconduce a $(2,0)$ (o $(1,0)$) moltiplicando l'equazione per $-1$.

## Note collegate
- [[232_Tabella_di_Classificazione_delle_Forme_Quadratiche]]
- [[231_Definizione_32_3_Segnatura]]
- [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli]]
- [[243_Classificazione_Casi_di_Rango_1_Parabole_e_Rette]]
- [[244_Definizione_di_Quadrica_e_Schema_di_Classificazione]] (quadriche: caso in $\mathbb{R}^3$)
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/classificazione
