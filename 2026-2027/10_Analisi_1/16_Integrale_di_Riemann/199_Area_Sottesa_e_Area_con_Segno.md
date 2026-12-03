---
tags:
  - AM1
  - integrali
  - riemann
  - area
data: 2026-12-02
lezione: 23
fonte: "AM1 L23 26-27.pdf (pag. 3-5)"
---

# Area sottesa e area con segno

> [!abstract] Definizione (area sottesa)
> Se $f:[a,b]\to\mathbb{R}$ è Riemann integrabile in $[a,b]$ e se $f\ge0$ in $[a,b]$, sia
> $$D=\{(x,y)\in\mathbb{R}^2:\ a\le x\le b,\ 0\le y\le f(x)\}$$
> Definiamo
> $$\text{Area}(D)=\int_a^bf(x)\,dx$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 3: grafico di $f\ge0$ su $[a,b]$ (stesso disegno di [[196_Problema_dell_Area_Sottesa_al_Grafico]], vedi `areasottesa.png`), con la regione $D$ sotto il grafico tratteggiata in rosso. Da inserire in questa nota (o riusare l'immagine).

## Funzione con segno
Se $f:[a,b]\to\mathbb{R}$ è Riemann integrabile in $[a,b]$ e può essere **negativa** in $[a,b]$, l'"area" data da $\int_a^bf(x)\,dx$ è un'**area con segno**.

L'**area geometrica** della regione di piano compresa tra il grafico di $f$, la retta $x=a$, la retta $x=b$ e l'asse delle ascisse $y=0$ (regione $D=D_1\cup D_2\cup D_3$ in figura) è invece data da
$$\int_a^b|f(x)|\,dx=\text{Area}(D)$$

> [!warning] DISEGNO NON RAPPRESENTABILE
> Pag. 4: grafico di $f$ che parte positiva, scende sotto l'asse $x$ e poi risale sopra, tra $x=a$ e $x=b$; le tre regioni tratteggiate in rosso sono $D_1$ (sopra l'asse, a sinistra), $D_2$ (sotto l'asse, al centro) e $D_3$ (sopra l'asse, a destra); la regione totale è indicata con $D$. Da inserire in questa nota.

Nel disegno
$$\int_a^bf(x)\,dx=\text{Area}(D_1)-\text{Area}(D_2)+\text{Area}(D_3)$$
è un'"area con segno", non è l'area geometrica propriamente detta.

## Note collegate
- [[198_Definizione_di_Integrale_di_Riemann]]
- [[196_Problema_dell_Area_Sottesa_al_Grafico]]
- [[205_Positivita_e_Monotonia_dell_Integrale]]
- [[00_MOC_Analisi_1]]

#AM1/integrali/riemann
