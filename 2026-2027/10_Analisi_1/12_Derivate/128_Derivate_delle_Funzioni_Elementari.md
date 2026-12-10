---
tags:
  - AM1
  - derivate
  - funzioni-elementari
  - limiti-notevoli
  - tabella
  - trigonometriche-inverse
  - funzioni-iperboliche
data: 2026-11-11
lezione: 17
fonte: "AM1 L17 26-27.pdf (pag. 21-23)"
---

# Derivate delle funzioni elementari

| $f(x)$           | $f'(x)$                |                       |
| :--------------- | :--------------------- | :-------------------- |
| $c\in\mathbb{R}$ | $0$                    |                       |
| $x^n$            | $n\,x^{n-1}$           | $n\in\mathbb{N}$      |
| $x^\alpha$       | $\alpha\,x^{\alpha-1}$ | $\alpha\in\mathbb{R}$ |
| $\sin x$         | $\cos x$               |                       |
| $\cos x$         | $-\sin x$              |                       |
| $e^x$            | $e^x$                  |                       |
| $\log x$         | $\dfrac1x$             |                       |
| $\dfrac1x$       | $-\dfrac1{x^2}$        |                       |
| $\sqrt x$        | $\dfrac1{2\sqrt x}$    |                       |
| $\tan x$         | $\dfrac1{\cos^2x}=1+\tan^2x$ | $x\ne\frac\pi2+k\pi$ |
| $\arcsin x$      | $\dfrac1{\sqrt{1-x^2}}$ | $x\in(-1,1)$       |
| $\arccos x$      | $-\dfrac1{\sqrt{1-x^2}}$ | $x\in(-1,1)$      |
| $\arctan x$      | $\dfrac1{1+x^2}$       | $x\in\mathbb{R}$      |
| $\sinh x$        | $\cosh x$              |                       |
| $\cosh x$        | $\sinh x$              |                       |
| $\tanh x$        | $\dfrac1{\cosh^2x}=1-\tanh^2x$ |               |

> [!info] Righe aggiunte (non presenti negli appunti a mano)
> Le righe da $\tan x$ in poi sono state aggiunte su richiesta, al posto dei puntini della tabella. Le derivate di $\arcsin$ e $\arctan$ sono dimostrate in [[135_Derivate_di_arctan_log_arcsin]] con il [[134_Teorema_della_Derivata_della_Funzione_Inversa]]. Le altre si ricavano con l'[[131_Algebra_delle_Derivate]] e la [[132_Regola_della_Catena]]:
> - $(\tan x)'=\left(\dfrac{\sin x}{\cos x}\right)'=\dfrac{\cos^2x+\sin^2x}{\cos^2x}=\dfrac1{\cos^2x}$
> - $\arccos x=\dfrac\pi2-\arcsin x\ \Rightarrow\ (\arccos x)'=-\dfrac1{\sqrt{1-x^2}}$
> - $\sinh x=\dfrac{e^x-e^{-x}}2,\ \cosh x=\dfrac{e^x+e^{-x}}2$ e $\cosh^2x-\sinh^2x=1$, quindi $(\sinh x)'=\cosh x$, $(\cosh x)'=\sinh x$, $(\tanh x)'=\dfrac{\cosh^2x-\sinh^2x}{\cosh^2x}=\dfrac1{\cosh^2x}$

## Esempio: $f(x)=\sin x\ \Rightarrow\ f'(x)=\cos x$
$$f'(x)=\lim_{h\to0}\frac{\sin(x+h)-\sin x}{h}=\lim_{h\to0}\frac{\sin x\cos h+\sin h\cos x-\sin x}{h}$$
$$=\lim_{h\to0}\Big(\underbrace{\sin x}_{\in\mathbb{R}}\ \underbrace{\frac{\cos h-1}{h^2}}_{\to-\frac12}\ \underbrace{h}_{\to0}+\underbrace{\frac{\sin h}{h}}_{\to1}\ \underbrace{\cos x}_{\in\mathbb{R}}\Big)=\cos x$$
Qui si usano i limiti notevoli $\dfrac{\sin h}{h}\to1$ ([[108_Limiti_Notevoli_di_Funzioni#Dimostrazione del limite notevole di sin x su x|Dimostrazione del limite notevole di sin x su x]]) e $\dfrac{\cos h-1}{h^2}\to-\dfrac12$ ([[108_Limiti_Notevoli_di_Funzioni#Dimostrazione del limite notevole di 1 - cos x su x quadro|Dimostrazione del limite notevole di 1 - cos x su x quadro]]).

## Esempio: $f(x)=e^x\ \Rightarrow\ f'(x)=e^x$
$$f'(x)=\lim_{h\to0}\frac{e^{x+h}-e^x}{h}=\lim_{h\to0}\underbrace{e^x}_{\in\mathbb{R}}\ \underbrace{\frac{e^h-1}{h}}_{\to1}=e^x$$
(limite notevole $\dfrac{e^h-1}{h}\to1$, vedi [[108_Limiti_Notevoli_di_Funzioni#Dimostrazione dei limiti notevoli di logaritmo, esponenziale e potenza|Dimostrazione dei limiti notevoli (logaritmo, esponenziale, potenza)]]).

## Note collegate
- [[108_Limiti_Notevoli_di_Funzioni]]
- [[122_Rapporto_Incrementale_e_Derivata_in_un_Punto]]
- [[131_Algebra_delle_Derivate]]
- [[132_Regola_della_Catena]]
- [[135_Derivate_di_arctan_log_arcsin]]
- [[00_MOC_Analisi_1]]
- [[186_Primitive_delle_Funzioni_Elementari]]

#AM1/derivate/funzioni-elementari
