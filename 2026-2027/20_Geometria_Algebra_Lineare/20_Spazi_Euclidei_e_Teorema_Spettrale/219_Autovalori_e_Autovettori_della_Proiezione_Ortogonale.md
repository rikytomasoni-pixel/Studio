---
tags: [GAL, spazi-euclidei, proiezione-ortogonale, autovalori, autovettori, diagonalizzabilita, lezione-31]
data: 2026-12-09
lezione: 31
fonte: "GAL 2026-2027 - 20261209 - LEZIONE 31.pdf (slide 243)"
---

# Autovalori e autovettori della proiezione ortogonale

Sia $\lambda$ un autovalore di $P_H$ e $\underline v$ un autovettore corrispondente ([[177_Definizione_25_1_Autovettore_e_Autovalore]]):
$$P_H(\underline v)=\lambda\underline v$$
$$\lambda(\lambda\underline v)=\lambda P_H(\underline v)=P_H(\lambda\underline v)=P_H(P_H(\underline v))=P_H(\underline v)=\lambda\underline v$$

> [!note] Osservazione (non presente negli appunti)
> Il passaggio $P_H(P_H(\underline v))=P_H(\underline v)$ vale perché $P_H(\underline v)\in H$ e $P_H$ lascia fissi gli elementi di $H$.

$$\lambda^2\underline v=\lambda\underline v\iff(\lambda^2-\lambda)\underline v=\underline 0$$
Poiché $\underline v\ne\underline 0$ (è un autovettore): $\lambda^2-\lambda=0\Rightarrow\lambda(\lambda-1)=0$.

> [!important] Autovalori
> $$\lambda\ \text{autovalore di}\ P_H\ \Rightarrow\ \lambda=0\ \text{oppure}\ \lambda=1$$

## Autospazi
- **$\lambda=0$**: $V_0=\mathrm{Ker}(P_H)=H^\perp$.
- **$\lambda=1$**: $V_1=\{\underline v\in V\ |\ P_H(\underline v)=1\cdot\underline v\}=\{\underline v\in V\ |\ P_H(\underline v)=\underline v\}=H$.

Quindi
$$V_0\oplus V_1=H^\perp\oplus H=V$$
(vedi [[215_Conseguenze_del_Teorema_della_Proiezione_Ortogonale]])
$$\{\text{base di }V_0\}\cup\{\text{base di }V_1\}=\{\text{base di }V\}$$
quindi

> [!important] $P_H$ è diagonalizzabile su $\mathbb{R}$
> (per il [[178_Teorema_25_2_Primo_Criterio_di_Diagonalizzabilita|primo criterio di diagonalizzabilità]].)

## Note collegate
- [[218_Nucleo_e_Immagine_della_Proiezione_Ortogonale]]
- [[220_La_Proiezione_Ortogonale_e_Ortogonalmente_Diagonalizzabile]]
- [[186_Definizione_26_2_Molteplicita_Algebrica_Autospazio_Molteplicita_Geometrica]]
- [[187_Autospazi_di_Autovalori_Distinti_e_Somma_Diretta]]
- [[174_Matrici_Diagonalizzabili_Definizione_23_3]]
- [[00_MOC_GAL]]

#GAL/spazi-euclidei/proiezione-ortogonale
