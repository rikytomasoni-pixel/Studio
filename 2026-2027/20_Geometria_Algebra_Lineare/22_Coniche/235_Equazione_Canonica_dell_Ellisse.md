---
tags: [GAL, coniche, ellisse, equazione-canonica, sistema-di-riferimento, lezione-34]
data: 2026-12-17
lezione: 34
fonte: "GAL 2026-2027 - 20261217 - LEZIONE 34.pdf (slide 260-261)"
---

# Equazione canonica dell'ellisse

Per descrivere il luogo [[234_Ellisse_come_Luogo_Geometrico|ellisse]] con delle equazioni **fisso il sistema di riferimento**.

> [!tip] Idea (solita)
> Scegliere il sistema di riferimento in modo adeguato rispetto ai dati in mio possesso:
> - l'**origine** sarà il punto medio tra i due fuochi $F_1,F_2$;
> - uno degli **assi cartesiani** sarà la retta passante per i due fuochi, l'altro asse sarà la retta perpendicolare passante per l'origine.

Così $F_1=(-p,0)$, $F_2=(p,0)$ e $P=(x,y)$ è un punto generico.

> [!warning] DISEGNO NON RAPPRESENTABILE
> **Slide 260, al centro.** Piano cartesiano con origine $O$, i fuochi $F_1=(-p,0)$ e $F_2=(p,0)$ sull'asse $x$ (in blu) e un punto $P=(x,y)$ (in rosso) nel primo quadrante, collegato a $F_1$ e a $F_2$ da due segmenti viola.

$$\mathcal{E}=\left\{P\in\mathbb{R}^2\ \middle|\ \|\overrightarrow{F_1P}\|+\|\overrightarrow{F_2P}\|=2a\right\}$$

con (norma: [[194_Definizione_28_2_Norma]])
$$\|\overrightarrow{F_1P}\|=\sqrt{(x-(-p))^2+(y-0)^2}=\sqrt{(x+p)^2+y^2},\qquad \|\overrightarrow{F_2P}\|=\sqrt{(x-p)^2+y^2}$$

## Calcolo
$$\sqrt{(x+p)^2+y^2}+\sqrt{(x-p)^2+y^2}=2a$$
Isolo una radice e elevo al quadrato:
$$\sqrt{(x+p)^2+y^2}=2a-\sqrt{(x-p)^2+y^2}$$
$$(x+p)^2+y^2=4a^2+(x-p)^2+y^2-4a\sqrt{(x-p)^2+y^2}$$
$$x^2+p^2+2px+y^2=4a^2+x^2+p^2-2px+y^2-4a\sqrt{(x-p)^2+y^2}$$
Semplifico $x^2,p^2,y^2$ e divido per $4$:
$$a\sqrt{(x-p)^2+y^2}=a^2-px$$
Elevo di nuovo al quadrato:
$$a^2\left(x^2+p^2-2px+y^2\right)=a^4+p^2x^2-2a^2px$$
$$a^2x^2+a^2p^2-2a^2px+a^2y^2=a^4+p^2x^2-2a^2px$$
Semplifico $-2a^2px$:
$$(a^2-p^2)x^2+a^2y^2=a^4-a^2p^2=a^2(a^2-p^2)$$
Pongo $b^2=a^2-p^2$:
$$b^2x^2+a^2y^2=a^2b^2$$
e divido per $a^2b^2$.

> [!success] Equazione dell'ellisse (se scelgo io il sistema di riferimento)
> $$\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$$

> [!note] Osservazione (non presente negli appunti)
> Si può porre $b^2=a^2-p^2$ perché $d(F_1,F_2)=2p<2a$, cioè $p<a$, quindi $a^2-p^2>0$.

## Note collegate
- [[234_Ellisse_come_Luogo_Geometrico]]
- [[236_Iperbole_come_Luogo_Geometrico]]
- [[239_Esempio_1_Riconoscimento_di_una_Conica_senza_Termine_Misto]]
- [[242_Classificazione_Casi_di_Rango_2_Ellissi_e_Iperboli]]
- Lezione: [[00_MOC_GAL#Lezione 34 · 17-12-2026|Lezione 34]] · [[00_MOC_GAL]]

#GAL/coniche/ellisse
