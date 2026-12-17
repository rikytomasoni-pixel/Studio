---
tags:
  - FI
  - programmazione-c
  - if-else
  - operatori
date: 2026-09-24
materia: Fondamenti di Informatica
fonte: Linguaggio C
---

# Condizione if-else

## Operatori relazionali

| Operatore | Significato |
|---|---|
| `a > b` | maggiore |
| `a < b` | minore |
| `a >= b` | maggiore o uguale |
| `a <= b` | minore o uguale |
| `a == b` | uguale (confronto) |
| `a != b` | diverso |

> [!warning] Assegnamento e confronto
>
> L'assegnamento (`x = 0`) non è il confronto (`x == 0`): `if (x = 0)` assegna $0$ a `x` e la condizione risulta sempre falsa.

## Operatori logici

| Operatore logico | In C |
|---|---|
| AND | `&&` |
| OR | `\|\|` ("pipe") |
| NOT | `!` |

Le tabelle di verità sono quelle dell'algebra di Boole: vedi [[Introduzione, flow chart e algebra di Boole]].

## Vero e falso in C

In C è **falsa** ogni espressione che vale $0$ ed è **vera** qualsiasi espressione con valore $\neq 0$.

> [!example] Integrazione (non presente negli appunti)
>
> ```C
> int n = 5;
> if (n)          /* equivale a: if (n != 0) */
>     printf("n diverso da zero\n");
> if (!n)         /* equivale a: if (n == 0) */
>     printf("n uguale a zero\n");
> ```

## Sintassi

> [!example] Integrazione (non presente negli appunti)
>
> ```C
> if (condizione) {
>     /* eseguito se la condizione è vera (≠ 0) */
> } else {
>     /* eseguito se la condizione è falsa (= 0) */
> }
> ```
>
> Il ramo `else` è facoltativo. Con più alternative si concatenano `else if`:
>
> ```C
> if (voto >= 18 && voto <= 30) {
>     printf("Promosso\n");
> } else if (voto >= 0 && voto < 18) {
>     printf("Respinto\n");
> } else {
>     printf("Voto non valido\n");
> }
> ```
>
> Nelle `if` annidate senza graffe l'`else` si lega all'`if` più vicino: conviene usare sempre le graffe `{ }`.

Per scegliere fra molti valori costanti di una stessa variabile vedi [[18_Switch]].

## Note collegate
- [[00_MOC_FdI]]
- Precedente: [[14_Struct]]
- Successiva: [[16_Cicli_Iterativi]]
- [[18_Switch]] — selezione multipla

#FdI/c/if-else
