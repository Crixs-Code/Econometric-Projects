# Le azioni proteggono dall'inflazione?

Materiale per un seminario di econometria finanziaria (corso triennale, 60-90
minuti): note della lezione per gli studenti, 30 slide PowerPoint con le note
del relatore, script R ed esercizi con soluzioni. Usa solo dati pubblici,
scaricati con due pacchetti R.

**Domanda di ricerca.** I rendimenti azionari compensano l'inflazione, attesa e
inattesa? La relazione è stabile nel tempo? Perché ha il segno che ha? I
settori che in passato hanno protetto dall'inflazione l'hanno fatto anche nel
2021-22?

**Teoria.** Ipotesi di Fisher, modello di Gordon, cinque spiegazioni della
relazione negativa (ipotesi proxy, illusione monetaria, tasse, causalità
inversa, inflazione "buona" e "cattiva"), orizzonte temporale.

**Metodi.** Regressione di Fama e Schwert (1977); tre misure dell'inflazione
attesa e regressione di Mincer e Zarnowitz; errore di misura (derivazione e
Monte Carlo); ritardo di pubblicazione del CPI; errori standard di Newey-West e
scelta dei ritardi; test di Wald; test di Chow e di Andrews; finestre mobili;
formula della variabile omessa; regressioni a orizzonte lungo; verifica fuori
campione con correlazioni di Pearson e Spearman.

## Contenuto

| File | Cosa contiene |
|---|---|
| `lezione.html` | **Note della lezione da dare agli studenti** (file unico, si apre nel browser) |
| `slides.pptx` | 30 slide con note del relatore, grafici e tabelle nativi di PowerPoint |
| `lezione.Rmd` | Sorgente delle note |
| `slides/crea_slides.js` | Generatore delle slide (legge i numeri da `output/risultati.json`) |
| `R/01_dati.R` | Scarica i dati da Ken French e FRED e ne salva una copia in `data/` |
| `R/02_analisi.R` | Tutta l'analisi; scrive anche `output/risultati.json` per le slide |
| `R/03_soluzioni_esercizi.R` | Soluzioni dei sette esercizi |
| `data/` | Creata da `R/01_dati.R` al primo avvio; non è nel repository (vedi *Note sui dati*) |

Codice e numeri esistono in un solo posto, `R/02_analisi.R`:

- `lezione.Rmd` ne legge i blocchi `## ---- nome ----` con `knitr::read_chunk()`;
- le slide leggono tutti i numeri e le serie da `output/risultati.json`, scritto
  dallo stesso script. Nessun numero delle slide è scritto a mano.

## Come eseguire

Dalla cartella `seminario_inflazione_azioni/`.

Pacchetti R necessari (una volta sola):

```r
install.packages(c("frenchdata", "quantmod", "dplyr", "tidyr", "ggplot2",
                   "ggrepel", "sandwich", "lmtest", "car", "strucchange",
                   "jsonlite", "rmarkdown", "knitr"))
```

Serve `quantmod` 0.4.29 o successivo: con la 0.4.26 il download da FRED non
funziona più. Se `getSymbols()` fallisce comunque, `R/01_dati.R` legge
direttamente il CSV pubblico di FRED.

Scaricare i dati. Non è obbligatorio: note e script lo fanno da soli al primo
avvio. Rieseguirlo aggiorna i dati e sovrascrive la copia in `data/`.

```bash
Rscript R/01_dati.R
```

Eseguire l'analisi (tabelle e figure in `output/`, numeri per le slide in
`output/risultati.json`):

```bash
Rscript R/02_analisi.R
```

Compilare le note della lezione:

```bash
Rscript -e 'rmarkdown::render("lezione.Rmd")'
```

Generare le slide (serve Node.js; la prima volta `npm install` scarica
`pptxgenjs`):

```bash
cd slides && npm install && node crea_slides.js
```

Soluzioni degli esercizi:

```bash
Rscript R/03_soluzioni_esercizi.R
```

## Scaletta del seminario (30 slide)

| Minuti (90') | Blocco | Slide | Note della lezione |
|---|---|---|---|
| 0-5 | Apertura e percorso | 1-2 | — |
| 5-12 | La domanda e il fatto stilizzato | 3-4 | § 1 |
| 12-25 | Fisher, Gordon, cinque spiegazioni, il modello | 5-8 | § 2-3 |
| 25-35 | Dati, problemi dei dati, tre misure dell'aspettativa | 9-12 | § 4, § 5.1 |
| 35-45 | Mincer e Zarnowitz, errore di misura, ritardo di pubblicazione | 13-15 | § 5.2-5.4 |
| 45-58 | Newey-West, scelta dei ritardi, Wald, risultati | 16-19 | § 6-7 |
| 58-70 | Instabilità: sottocampioni, Chow, Andrews, finestre mobili, perché | 20-23 | § 8 |
| 70-78 | Variabile omessa e orizzonte | 24-25 | § 9-10 |
| 78-88 | Settori, che cosa protegge, conclusioni | 26-28 | § 11-12 |
| 88-90 | Domande; riferimenti (non da presentare) | 29-30 | Riferimenti |

**Versione da 60 minuti:** si saltano le slide 10, 14, 15, 17, 18, 21 e 25,
indicate come "saltabili" nel sottotitolo; il loro contenuto resta nelle note
della lezione. Ogni slide ha note del relatore con il testo da dire, i numeri
da citare, i tempi e le domande probabili.

## Risultati principali (dati scaricati il 18 novembre 2026)

- Su 1953-2026 i coefficienti dell'inflazione attesa e inattesa sono circa -1;
  la copertura completa è rifiutata (p = 0,010), ma il segno negativo non è
  significativo su tutto il campione (t rispetto a 0 intorno a -1,3).
- Il modello AR(3) ricorsivo prevede l'inflazione mensile meglio del T-bill e
  del sondaggio Michigan (RMSE 0,249 contro 0,331 e 0,265, dal 1978). Usando
  solo i dati già pubblicati le conclusioni non cambiano.
- In un Monte Carlo con beta = 1 e gamma = -2, un errore di misura
  nell'inflazione attesa porta beta stimato fino a -0,20 e gamma a -1,28.
- La sensibilità all'inflazione inattesa è -2,97 nel 1953-1999 e +1,26 nel
  2000-2020; la differenza è significativa (p = 0,002). Il test di Andrews
  rifiuta la stabilità (sup-F 23,5, valore critico 13,9, rottura stimata a
  dicembre 1974).
- Controllando per la crescita futura della produzione, il coefficiente
  dell'inflazione attesa passa da -1,36 a -0,08 (ipotesi proxy); la formula
  della variabile omessa spiega esattamente la differenza.
- A orizzonti lunghi la pendenza si avvicina a zero (-0,27 a 60 mesi) ma resta
  lontana da 1; ci sono solo 13 periodi indipendenti di 5 anni.
- L'energia, unico settore con sensibilità positiva fino al 2020, ha reso il
  133% reale nel 2021-22. Correlazione tra sensibilità storica e rendimento
  2021-22: 0,78 con Pearson, 0,21 con Spearman, -0,03 con Spearman senza
  l'energia.

## Note sui dati

- I dati non sono versionati: il repository è pubblico e alcune serie, come il
  sondaggio dell'Università del Michigan, sono protette da copyright. Ogni
  utente li scarica con `R/01_dati.R` (gratis, senza registrazione). Ken French
  e FRED rivedono periodicamente le serie, quindi un download successivo può
  dare numeri leggermente diversi da quelli riportati qui; la copia in `data/`
  rende stabili i risultati sulla propria macchina. Le note e le slide
  versionate usano i dati scaricati il 18 novembre 2026.
- Rendimenti: `Fama/French 3 Factors` (mercato = Mkt-RF + RF) e
  `12 Industry Portfolios` (ponderati per capitalizzazione), % mensili.
- Inflazione: CPI-U destagionalizzato (`CPIAUCSL`), variazione logaritmica
  mensile. Il CPI di ottobre 2025 non è stato pubblicato (chiusura del governo
  federale): lo si ricostruisce per interpolazione geometrica tra settembre e
  novembre.
- Inflazione attesa del sondaggio: `MICH` (12 mesi successivi, diviso per 12).
- Le previsioni AR usano i dati attuali, già rivisti, e non quelli disponibili
  in tempo reale.
- Per gli esercizi `R/01_dati.R` scarica anche il CPI core (`CPILFESL`),
  l'inflazione attesa della Cleveland Fed (`EXPINF1YR`), l'HICP dell'area euro,
  il cambio dollaro/euro e i fattori europei di Ken French.
