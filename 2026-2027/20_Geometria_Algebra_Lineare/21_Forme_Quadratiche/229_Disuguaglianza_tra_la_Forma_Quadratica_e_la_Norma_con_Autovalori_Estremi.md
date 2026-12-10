---
tags: [GAL, forme-quadratiche, norma, isometria, autovalori, lezione-32]
data: 2026-12-10
lezione: 32
fonte: "GAL 2026-2027 - 20261210 - LEZIONE 32.pdf (slide 254)"
---

# Disuguaglianza $\lambda_{\min}\|\underline x\|^2\le q_A(\underline x)\le\lambda_{\max}\|\underline x\|^2$

Con le notazioni di [[228_Forma_Quadratica_in_Base_di_Autovettori]]: poiché $\lambda_{\min}\le\lambda_i\le\lambda_{\max}$ e $y_i^2\ge0$,
$$\lambda_{\min}y_1^2+\dots+\lambda_{\min}y_n^2\le\lambda_1y_1^2+\dots+\lambda_ny_n^2\le\lambda_{\max}y_1^2+\dots+\lambda_{\max}y_n^2$$
cioè
$$\lambda_{\min}\|\underline y\|^2\le q_D(y_1,\dots,y_n)\le\lambda_{\max}\|\underline y\|^2$$
e, poiché $q_D(\underline y)=q_A(\underline x)$, si vuole concludere
$$\lambda_{\min}\|\underline x\|^2\le q_A(x_1,\dots,x_n)\le\lambda_{\max}\|\underline x\|^2$$
Per farlo serve $\|\underline y\|=\|\underline x\|$.

> [!note] Passaggio da giustificare (non svolto sulla slide)
> Sulla slide i due estremi della catena di disuguaglianze con $q_A$ in mezzo sono lasciati con un punto interrogativo rosso: si completano con questa uguaglianza delle norme.

## Q conserva le norme
$$\|\underline y\|^2=\|Q^T\underline x\|^2=\langle Q^T\underline x,Q^T\underline x\rangle=(Q^T\underline x)^T(Q^T\underline x)=\underline x^T(Q^T)^TQ^T\underline x=\underline x^T(QQ^T)\underline x=\underline x^T\mathrm{Id}\,\underline x=\underline x^T\underline x=\langle\underline x,\underline x\rangle=\|\underline x\|^2$$

> [!important] N.B.
> Ogni matrice di cambio di base le cui colonne formano una base ortonormale **conserva le norme**: $Q$ è un'**isometria**.

## Risultato
Per $\underline x\neq\underline 0$ (cioè $\|\underline x\|\neq0$), dividendo per $\|\underline x\|^2$:
$$\boxed{\lambda_{\min}\le\frac{q_A(x_1,\dots,x_n)}{\|\underline x\|^2}\le\lambda_{\max}}$$
Il quoziente $q_A(\underline x)/\|\underline x\|^2$ assume quindi valori nell'intervallo $[\lambda_{\min},\lambda_{\max}]$. Uso in [[230_Classificazione_delle_Forme_Quadratiche_tramite_gli_Autovalori]].

## Note collegate
- [[228_Forma_Quadratica_in_Base_di_Autovettori]]
- [[194_Definizione_28_2_Norma]]
- [[204_Definizione_29_5_Matrice_Ortogonalmente_Diagonalizzabile]]
- [[230_Classificazione_delle_Forme_Quadratiche_tramite_gli_Autovalori]]
- [[00_MOC_GAL]]

#GAL/forme-quadratiche/diagonalizzazione
