---
tags: [GAL, applicazioni-lineari, endomorfismi, matrice-rappresentativa, cambio-di-base, lezione-23]
data: 2026-11-19
lezione: 23
fonte: "GAL 2026-2027 - 20261119 - LEZIONE 23.pdf (slide 192)"
---

# Endomorfismi e matrici rappresentative

Ci concentriamo sul caso specifico $L:V\to V$. Se un'applicazione lineare ha dominio e codominio uguali, parliamo di $L$ come di un **endomorfismo**.

Considero due basi di $V$: $\mathcal{B}$ e $\mathcal{C}$, e il diagramma:

$$A=M_{\mathcal{B}}^{\mathcal{B}}(L),\qquad B=M_{\mathcal{C}}^{\mathcal{C}}(L),\qquad P=M_{\mathcal{C}}^{\mathcal{B}}(\mathrm{id})$$

![[diagrammaEndomorfismo.png]]

> [!note] OSS
> $L:V\to V\ \Rightarrow$ le matrici rappresentative sono sempre **quadrate**: $A,B,P\in M_{\mathbb{K}}(n,n)$.

La relazione tra $A$ e $B$ è:
$$A=P\,B\,P^{-1}\qquad\qquad B=P^{-1}A\,P$$

## Note collegate
- [[177_Definizione_25_1_Autovettore_e_Autovalore]]
- [[168_Matrice_del_Cambio_di_Base_Definizione_23_1]]
- [[169_Esempio_Cambio_di_Base_per_la_Simmetria_Assiale]]
- [[172_Matrici_Simili_Definizione_23_2]]
- [[141_Composizione_e_Inversione_di_Applicazioni_Lineari]]
- [[217_Proiezione_Ortogonale_come_Endomorfismo]]
- Lezione: [[00_MOC_GAL#Lezione 23 · 19-11-2026|Lezione 23]] · [[00_MOC_GAL]]

#GAL/endomorfismi/matrici-rappresentative
