---
tags:
  - FI
  - esercizi
  - codifica
  - claude-workspace
data: 2026-12-13
materia: Fondamenti di Informatica
fonte: "Codifica dell'informazione (note 01_Introduzione_e_Codifica)"
---

# Esercizi tipo — Codifica e sistemi di numerazione

> [!todo] Stato (13/12)
> - [x] **A** Conversioni e **B** Complemento a 2: fatte il 13/12
> - [ ] **C** Addizioni in C2 (carry e overflow): da fare, previste il 19/12
> - [ ] **D** Domande di teoria: da fare, previste il 19/12
> - [ ] **Numeri con la virgola in binario**: teoria ancora da vedere (19/12), esercizi il 18/01 e il 28/01

> [!info] Come usarli
> Da fare **su carta**, senza calcolatrice, come all'esame. Circa 1 h: **A** 25 min · **B** 15 min · **C** 15 min · **D** 5 min. Poi controlla con le soluzioni in fondo a ogni parte (chiuse: aprile solo dopo aver finito la parte).
> 
> Convenzione: i numeri in base diversa da 10 hanno il pedice, es. $(101)_2$, $(7A3)_{16}$. In **C2** si lavora su **8 bit** se non indicato altro.

> [!tip] Dove metterla
> La metterei, una volta rivisionata, in `30_Fondamenti_Informatica/01_Introduzione_e_Codifica/`, come nota di esercizi accanto a `Codifica dell'informazione` (che è un file excalidraw: non l'ho toccato).

## A · Conversioni tra basi 2, 8, 10, 16

1. Converti $37_{10}$ in binario.
2. Converti $100_{10}$ in binario.
3. Converti $217_{10}$ in binario, ottale ed esadecimale.
4. Converti $(101101)_2$ in base 10.
5. Converti $(11001110)_2$ in base 10.
6. Converti $(11010111)_2$ in ottale e in esadecimale **senza passare dal decimale** (raggruppa le cifre).
7. Converti $(7A3)_{16}$ in binario e in base 10.
8. Converti $(5316)_8$ in binario e in base 10.
9. Converti $(B5)_{16}$ in base 10.
10. Converti $245_{10}$ in ottale, binario ed esadecimale.

> [!success]- Soluzioni A
>
> 1. $37 = 32+4+1 \Rightarrow (100101)_2$
> 2. $100 = 64+32+4 \Rightarrow (1100100)_2$
> 3. $217 = 128+64+16+8+1 \Rightarrow (11011001)_2 = (331)_8 = (D9)_{16}$
> 4. $32+8+4+1 = 45$
> 5. $128+64+8+4+2 = 206$
> 6. Gruppi da 3 da destra: $011\,010\,111 \Rightarrow (327)_8$. Gruppi da 4: $1101\,0111 \Rightarrow (D7)_{16}$. (In decimale: 215.)
> 7. $7=0111,\ A=1010,\ 3=0011 \Rightarrow (11110100011)_2$ (zero iniziale omesso). In decimale: $7\cdot256+10\cdot16+3 = 1955$.
> 8. $5=101,\ 3=011,\ 1=001,\ 6=110 \Rightarrow (101011001110)_2$. In decimale: $5\cdot512+3\cdot64+1\cdot8+6 = 2766$.
> 9. $11\cdot16+5 = 181$
> 10. $245 = 3\cdot64+6\cdot8+5 \Rightarrow (365)_8$; $(11110101)_2$; $(F5)_{16}$

## B · Complemento a 2

11. Rappresenta su 8 bit in C2: $-45$, $100$, $-128$, $-1$.
12. Quanto valgono (in base 10) le stringhe C2 a 8 bit: `10110010`, `11110000`, `01111111`, `11001001`?
13. Qual è l'intervallo di numeri rappresentabili in C2 su $n=4$, $n=8$, $n=16$ bit?
14. Estendi a 8 bit il numero `1011` (C2 su 4 bit). Che valore ha?
15. Calcola l'opposto di $25$ in C2 a 8 bit con la regola «inverti e somma 1».

> [!success]- Soluzioni B
>
> 11. $45 = 00101101$; inverto i bit: `11010010`; sommo 1: **`11010011`**, quindi $-45 =$ **`11010011`**. $100 =$ **`01100100`**. $-128 =$ **`10000000`**. $-1 =$ **`11111111`**.
> 12. `10110010`: $-128+32+16+2 = -78$. `11110000`: $-128+64+32+16 = -16$. `01111111`: $127$. `11001001`: $-128+64+8+1 = -55$.
> 13. Intervallo $[-2^{n-1},\ 2^{n-1}-1]$: $n=4$: $[-8,\,7]$ · $n=8$: $[-128,\,127]$ · $n=16$: $[-32768,\,32767]$.
> 14. `1011` $= -8+2+1 = -5$. **Estensione del segno**: si ripete il bit di segno a sinistra: `11111011`, che vale ancora $-5$.
> 15. $25 = 00011001 \to$ inverto $11100110 \to +1 =$ **`11100111`** $(-25)$.

## C · Addizione in C2 su 8 bit, carry e overflow

Per ogni somma scrivi i due addendi in C2, esegui l'addizione bit a bit, indica il **carry** uscente, il risultato in base 10 e se c'è **overflow**.

16. $45 + 60$
17. $100 + 50$
18. $(-70) + (-80)$
19. $90 + (-100)$
20. $25 - 60$ (cioè $25 + (-60)$)
21. $(-35) + (-20)$

> [!success]- Soluzioni C
>
> | # | Addendi in C2 | Somma (8 bit) | Carry | Valore | Overflow? |
> |---|---|---|---|---|---|
> | 16 | `00101101` + `00111100` | `01101001` | 0 | $105$ | no |
> | 17 | `01100100` + `00110010` | `10010110` | 0 | $-106$ (sbagliato: atteso $150>127$) | **sì**: due positivi, risultato negativo |
> | 18 | `10111010` + `10110000` | `01101010` | 1 | $106$ (sbagliato: atteso $-150<-128$) | **sì**: due negativi, risultato positivo |
> | 19 | `01011010` + `10011100` | `11110110` | 0 | $-10$ | no (segni discordi) |
> | 20 | `00011001` + `11000100` | `11011101` | 0 | $-35$ | no |
> | 21 | `11011101` + `11101100` | `11001001` | 1 | $-55$ | no: il carry c'è ma **va ignorato** |
>
> Nel 21 il carry uscente vale 1 e non c'è overflow; nel 17 l'overflow c'è e il carry è 0: **carry e overflow sono due cose diverse**.

## D · Domande di teoria

22. Quando si verifica overflow in una somma in C2? Come lo riconosci guardando i segni?
23. Quanti numeri distinti si rappresentano con $n$ bit in C2? Quanti sono negativi, quanti positivi, quanti zeri?
24. Perché si usa il C2 invece di modulo e segno?
25. Cosa succede se calcoli l'opposto di $-128$ su 8 bit con «inverti e somma 1»?

> [!success]- Soluzioni D
>
> 22. Se i due addendi hanno **segno concorde** e il risultato ha **segno discorde**. Con addendi di segno discorde l'overflow non può avvenire.
> 23. $2^n$ configurazioni: $2^{n-1}$ negativi, $2^{n-1}-1$ positivi e **un solo zero**. Per questo l'intervallo è asimmetrico ($-128$ ha l'opposto fuori range).
> 24. Lo zero è unico (in modulo e segno ci sono $+0$ e $-0$) e **la stessa addizione bit a bit funziona** per numeri positivi e negativi, quindi la sottrazione diventa una somma con l'opposto.
> 25. $-128 =$ `10000000`; inverto: `01111111`; sommo 1: `10000000`: si ottiene di nuovo $-128$, perché $+128$ non è rappresentabile su 8 bit (overflow).

## Note collegate
- [[00_MOC_FdI]] · [[04_Piano_FdI]]

#FdI/esercizi/codifica
