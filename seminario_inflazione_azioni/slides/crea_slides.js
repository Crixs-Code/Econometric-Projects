// =============================================================================
// crea_slides.js — Genera slides.pptx per il seminario
// "Le azioni proteggono dall'inflazione?"
//
// Legge tutti i numeri e le serie da ../output/risultati.json, scritto da
// R/02_analisi.R: le slide non contengono numeri calcolati a mano.
//
// Uso (dalla cartella seminario_inflazione_azioni/):
//   Rscript R/02_analisi.R            # produce output/risultati.json
//   cd slides && npm install          # una volta sola (pptxgenjs)
//   node crea_slides.js               # scrive ../slides.pptx
//
// Il deck usa un tema (colori e caratteri), tre layout (titolo, contenuto,
// chiusura), sezioni e grafici nativi di PowerPoint, quindi si modifica
// direttamente in PowerPoint. Le note del relatore contengono il testo da dire.
// =============================================================================

const fs = require("fs");
const path = require("path");
const pptxgen = require("pptxgenjs");

const BASE = path.resolve(__dirname, "..");
const R = JSON.parse(fs.readFileSync(path.join(BASE, "output", "risultati.json"), "utf8"));
const FILE_OUT = path.join(BASE, "slides.pptx");

// ---- Tema -------------------------------------------------------------------
const TEMA = {
  name: "Inflazione e azioni",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "1A1F2B", lt1: "FFFFFF", dk2: "1F3A5F", lt2: "EEF2F7",
    accent1: "C2410C", accent2: "2A78D6", accent3: "1BAF7A", accent4: "EDA100",
    accent5: "6250D6", accent6: "5B6472", hlink: "2A78D6", folHlink: "6250D6",
  },
};
// Colori esadecimali per le opzioni che non accettano colori del tema
const HEX = {
  inchiostro: "1A1F2B", blu_notte: "1F3A5F", tinta: "EEF2F7", ruggine: "C2410C",
  blu: "2A78D6", acqua: "1BAF7A", banda: "B7D3F6", griglia: "D9DEE5",
  tenue: "5B6472", grigio_serie: "A3ABB8", zebra: "F6F8FB", chiaro: "DCE3EC",
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13,33 x 7,5 pollici
pres.theme = { headFontFace: TEMA.headFontFace, bodyFontFace: TEMA.bodyFontFace };
pres.title = "Le azioni proteggono dall'inflazione?";
pres.subject = "Seminario di econometria finanziaria";
const C = pres.SchemeColor;

// ---- Formattazione dei numeri (virgola decimale, segno meno tipografico) -------
const meno = (s) => s.replace(/^-/, "−");
const n1 = (x) => meno(x.toFixed(1).replace(".", ","));
const n2 = (x) => meno(x.toFixed(2).replace(".", ","));
const n3 = (x) => meno(x.toFixed(3).replace(".", ","));
const pv = (p) => (p < 0.001 ? "<0,001" : n3(p));
const cse = (b, se) => `${n2(b)} (${n2(se)})`;
const mesi = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio",
  "agosto", "settembre", "ottobre", "novembre", "dicembre"];
const meseIt = (ym) => `${mesi[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
const dataIt = (ymd) => `${ymd.slice(8, 10)}/${ymd.slice(5, 7)}/${ymd.slice(0, 4)}`;

// ---- Layout --------------------------------------------------------------------
const PIEDE = "Le azioni proteggono dall'inflazione? · Seminario di econometria finanziaria";
pres.defineSlideMaster({
  title: "TITOLO",
  background: { color: HEX.blu_notte },
  objects: [
    { placeholder: { options: { name: "titolo", type: "title", x: 0.8, y: 2.0, w: 11.7, h: 1.6, fontFace: "Cambria", fontSize: 48, bold: true, color: "FFFFFF", valign: "bottom", align: "left" }, text: "" } },
    { placeholder: { options: { name: "sottotitolo", type: "body", x: 0.8, y: 3.8, w: 11.7, h: 0.9, fontFace: "Calibri", fontSize: 24, color: HEX.chiaro, valign: "top" }, text: "" } },
    { placeholder: { options: { name: "nota", type: "body", x: 0.8, y: 6.1, w: 11.7, h: 0.7, fontFace: "Calibri", fontSize: 14, color: "AEB8C6", valign: "bottom" }, text: "" } },
  ],
});
pres.defineSlideMaster({
  title: "CONTENUTO",
  background: { color: "FFFFFF" },
  margin: [0.4, 0.6, 0.6, 0.6],
  objects: [
    { placeholder: { options: { name: "titolo", type: "title", x: 0.6, y: 0.3, w: 12.13, h: 0.75, fontFace: "Cambria", fontSize: 36, bold: true, color: HEX.blu_notte, valign: "middle", align: "left" }, text: "" } },
    { placeholder: { options: { name: "messaggio", type: "body", x: 0.6, y: 1.05, w: 12.13, h: 0.5, fontFace: "Calibri", fontSize: 18, color: HEX.ruggine, valign: "top" }, text: "" } },
    { text: { text: PIEDE, options: { x: 0.6, y: 7.0, w: 10, h: 0.3, fontFace: "Calibri", fontSize: 10, color: HEX.tenue } } },
  ],
  slideNumber: { x: 12.23, y: 7.0, w: 0.5, h: 0.3, fontFace: "Calibri", fontSize: 10, color: HEX.tenue, align: "right" },
});
pres.defineSlideMaster({
  title: "CHIUSURA",
  background: { color: HEX.blu_notte },
  objects: [
    { placeholder: { options: { name: "titolo", type: "title", x: 0.6, y: 0.3, w: 12.13, h: 0.75, fontFace: "Cambria", fontSize: 36, bold: true, color: "FFFFFF", valign: "middle", align: "left" }, text: "" } },
    { placeholder: { options: { name: "messaggio", type: "body", x: 0.6, y: 1.05, w: 12.13, h: 0.5, fontFace: "Calibri", fontSize: 18, color: "F3B08A", valign: "top" }, text: "" } },
    { text: { text: PIEDE, options: { x: 0.6, y: 7.0, w: 10, h: 0.3, fontFace: "Calibri", fontSize: 10, color: "AEB8C6" } } },
  ],
  slideNumber: { x: 12.23, y: 7.0, w: 0.5, h: 0.3, fontFace: "Calibri", fontSize: 10, color: "AEB8C6", align: "right" },
});

// ---- Funzioni di composizione ---------------------------------------------------
let sezioneCorrente = null;
function nuovaSlide(layout, sezione, titolo, messaggio) {
  if (sezione !== sezioneCorrente) {
    pres.addSection({ title: sezione });
    sezioneCorrente = sezione;
  }
  const s = pres.addSlide({ masterName: layout, sectionTitle: sezione });
  s.addText(titolo, { placeholder: "titolo" });
  if (messaggio) s.addText(messaggio, { placeholder: "messaggio" });
  return s;
}

// Formule: "_x" o "_{...}" = pedice, "^x" o "^{...}" = apice
function formula(testo, extra = {}) {
  const runs = [];
  let buf = "";
  const flush = () => { if (buf) { runs.push({ text: buf, options: { ...extra } }); buf = ""; } };
  for (let i = 0; i < testo.length; i++) {
    const ch = testo[i];
    if ((ch === "_" || ch === "^") && i + 1 < testo.length) {
      flush();
      let contenuto;
      if (testo[i + 1] === "{") {
        const fine = testo.indexOf("}", i + 2);
        contenuto = testo.slice(i + 2, fine);
        i = fine;
      } else {
        contenuto = testo[i + 1];
        i += 1;
      }
      runs.push({ text: contenuto, options: { ...extra, [ch === "_" ? "subscript" : "superscript"]: true } });
    } else {
      buf += ch;
    }
  }
  flush();
  return runs;
}
// Più righe di formule in un riquadro tinto
function riquadroFormule(s, righe, x, y, w, h, size = 22, titolo = null) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.12, objectName: "riquadro formule" });
  const testo = [];
  if (titolo) testo.push({ text: titolo, options: { fontFace: "Calibri", fontSize: 14, bold: true, color: C.accent6, breakLine: true } });
  righe.forEach((r, i) => {
    const runs = formula(r, { fontFace: "Cambria", fontSize: size, color: C.text1 });
    if (i < righe.length - 1) runs[runs.length - 1].options.breakLine = true;
    testo.push(...runs);
  });
  s.addText(testo, { x: x + 0.25, y: y + 0.1, w: w - 0.5, h: h - 0.2, valign: "middle", paraSpaceAfter: 8, isTextBox: true });
}
// Una riga di testo con **grassetto** e $formule$ (pedici e apici solo dentro $...$)
function riga(testo, base = {}) {
  const runs = [];
  testo.split(/(\*\*[^*]+\*\*)/).filter((p) => p !== "").forEach((p) => {
    const grassetto = p.startsWith("**");
    const interno = grassetto ? p.slice(2, -2) : p;
    const stile = grassetto ? { ...base, bold: true } : { ...base };
    interno.split(/(\$[^$]+\$)/).filter((q) => q !== "").forEach((q) => {
      if (q.startsWith("$") && q.endsWith("$") && q.length > 1) runs.push(...formula(q.slice(1, -1), stile));
      else runs.push({ text: q, options: { ...stile } });
    });
  });
  return runs;
}
// Testo su più paragrafi: "\n" separa i paragrafi.
function ricco(testo, base = {}, paragrafo = {}) {
  const linee = String(testo).split(/\n+/);
  const runs = [];
  linee.forEach((l, i) => {
    const r = riga(l, { ...base, ...paragrafo });
    if (r.length === 0) return;
    if (i < linee.length - 1) r[r.length - 1].options.breakLine = true;
    runs.push(...r);
  });
  return runs;
}
// Elenco puntato (le voci possono contenere **grassetto** e $formule$)
// Il punto elenco va solo sul primo run di ogni voce: in pptxgenjs un run con
// "bullet" apre un nuovo paragrafo.
function vociElenco(voci, size, colore) {
  const runs = [];
  voci.forEach((v, i) => {
    const parti = riga(v, { fontSize: size, color: colore, paraSpaceAfter: 8 });
    parti[0].options.bullet = { indent: 16 };
    if (i < voci.length - 1) parti[parti.length - 1].options.breakLine = true;
    runs.push(...parti);
  });
  return runs;
}
function elenco(s, voci, x, y, w, h, size = 16, colore = C.text1) {
  s.addText(vociElenco(voci, size, colore), { x, y, w, h, valign: "top", fontFace: "Calibri", isTextBox: true });
}
// Paragrafo semplice
function paragrafo(s, testo, x, y, w, h, opz = {}) {
  s.addText(ricco(testo, { fontSize: opz.size || 16, color: opz.color || C.text1, italic: !!opz.italic }, { paraSpaceAfter: 6 }),
    { x, y, w, h, valign: opz.valign || "top", fontFace: "Calibri", isTextBox: true, align: opz.align || "left" });
}
// Scheda con cerchio numerato, titolo e testo
function scheda(s, x, y, w, h, numero, titolo, testo, opz = {}) {
  s.addShape(pres.ShapeType.roundRect, { x, y, w, h, fill: { color: opz.fill || C.background2 }, line: { color: opz.fill || C.background2 }, rectRadius: 0.12, objectName: `scheda ${titolo}` });
  let ty = y + 0.2;
  if (numero !== null) {
    s.addShape(pres.ShapeType.ellipse, { x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, fill: { color: opz.cerchio || C.accent1 }, line: { color: opz.cerchio || C.accent1 }, objectName: `numero ${numero}` });
    s.addText(String(numero), { x: x + 0.2, y: y + 0.2, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: "Calibri", fontSize: 18, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
    s.addText(riga(titolo, { fontSize: opz.titoloSize || 17, bold: true, color: opz.coloreTitolo || C.text2 }), { x: x + 0.85, y: y + 0.15, w: w - 1.0, h: 0.6, valign: "middle", fontFace: "Calibri", isTextBox: true, margin: 0 });
    ty = y + 0.85;
  } else {
    s.addText(riga(titolo, { fontSize: opz.titoloSize || 17, bold: true, color: opz.coloreTitolo || C.text2 }), { x: x + 0.2, y: y + 0.15, w: w - 0.4, h: 0.5, valign: "middle", fontFace: "Calibri", isTextBox: true, margin: 0 });
    ty = y + 0.7;
  }
  if (testo === "" || (Array.isArray(testo) && testo.length === 0)) return;
  const runs = Array.isArray(testo)
    ? vociElenco(testo, opz.size || 15, opz.coloreTesto || C.text1)
    : ricco(testo, { fontSize: opz.size || 15, color: opz.coloreTesto || C.text1 }, { paraSpaceAfter: 6 });
  s.addText(runs, { x: x + 0.2, y: ty, w: w - 0.4, h: y + h - ty - 0.1, valign: "top", fontFace: "Calibri", isTextBox: true, margin: 0 });
}
// Numero grande con didascalia
function statistica(s, x, y, w, valore, didascalia, colore = C.accent1) {
  s.addText(valore, { x, y, w, h: 1.1, fontFace: "Cambria", fontSize: 60, bold: true, color: colore, align: "left", valign: "bottom", isTextBox: true, margin: 0 });
  s.addText(ricco(didascalia, { fontSize: 15, color: C.accent6 }), { x, y: y + 1.15, w, h: 0.9, fontFace: "Calibri", valign: "top", isTextBox: true, margin: 0 });
}
// Tabella nativa con intestazione scura e righe alternate
function tabella(s, intestazione, righe, x, y, w, opz = {}) {
  const size = opz.size || 14;
  const head = intestazione.map((t, j) => ({ text: t, options: { bold: true, color: "FFFFFF", fill: { color: HEX.blu_notte }, align: j === 0 ? "left" : (opz.align || "right"), fontSize: size } }));
  const body = righe.map((r, i) => r.map((t, j) => {
    const evid = opz.evidenzia && opz.evidenzia(i, j);
    return { text: String(t), options: { color: HEX.inchiostro, bold: !!evid, fill: { color: i % 2 === 0 ? "FFFFFF" : HEX.zebra }, align: j === 0 ? "left" : (opz.align || "right"), fontSize: size } };
  }));
  s.addTable([head, ...body], { x, y, w, colW: opz.colW, rowH: opz.rowH || 0.42, fontFace: "Calibri", border: { type: "solid", pt: 0.75, color: HEX.griglia }, valign: "middle", margin: [0.03, 0.1, 0.03, 0.1], autoPage: false });
}
// Nota della fonte in basso
function fonte(s, testo, y = 6.62) {
  s.addText(testo, { x: 0.6, y, w: 12.13, h: 0.32, fontFace: "Calibri", fontSize: 11, color: C.accent6, italic: true, valign: "middle", isTextBox: true, margin: 0 });
}
// Opzioni comuni dei grafici
const assi = {
  catAxisLabelColor: HEX.tenue, valAxisLabelColor: HEX.tenue,
  catAxisLabelFontFace: "+mn-lt", valAxisLabelFontFace: "+mn-lt", legendFontFace: "+mn-lt",
  dataLabelFontFace: "+mn-lt", titleFontFace: "+mn-lt",
  catAxisLabelFontSize: 12, valAxisLabelFontSize: 12, legendFontSize: 12,
  valGridLine: { color: HEX.griglia, size: 0.5 }, catGridLine: { style: "none" },
  catAxisLineColor: HEX.griglia, valAxisLineColor: HEX.griglia,
  valAxisTitleColor: HEX.tenue, catAxisTitleColor: HEX.tenue,
  valAxisTitleFontSize: 12, catAxisTitleFontSize: 12,
};
// Grafici a dispersione (anche per le serie storiche, con il tempo in anni decimali):
// gli assi si incrociano nei minimi, così le etichette stanno in basso e a sinistra.
// In pptxgenjs valAxisCrossesAt è il valore di Y in cui sta l'asse orizzontale,
// catAxisCrossesAt il valore di X in cui sta l'asse verticale.
function assiXY(xmin, xmax, xstep, ymin, ymax, ystep, formatoX = "0") {
  return {
    catAxisMinVal: xmin, catAxisMaxVal: xmax, catAxisMajorUnit: xstep, catAxisLabelFormatCode: formatoX,
    valAxisMinVal: ymin, valAxisMaxVal: ymax, valAxisMajorUnit: ystep,
    valAxisCrossesAt: ymin, catAxisCrossesAt: xmin,
  };
}
const anniDecimali = (ym) => Number(ym.slice(0, 4)) + (Number(ym.slice(5, 7)) - 1) / 12;

// ---- Numeri usati in più slide --------------------------------------------------
const fsTB = R.tab_fs[0], fsAR = R.tab_fs[1], fsAR78 = R.tab_fs[2], fsMI = R.tab_fs[3];
const t = (b, se, h0) => (b - h0) / se;
const picco2022 = Math.max(...R.serie_misure.filter((d) => d.date.startsWith("2022") && d.realizzata !== null)
  .map((d) => 100 * (Math.exp(d.realizzata / 100) - 1)));
const ind = Object.fromEntries(R.tab_ind.map((d) => [d.codice, d]));
const ovb = R.proxy.ovb;
const hor = R.tab_orizzonte;

// =============================================================================
// 1. TITOLO
// =============================================================================
{
  const s = nuovaSlide("TITOLO", "Apertura", "Le azioni proteggono dall'inflazione?");
  s.addText("Fisher, Fama e Schwert e settant'anni di dati USA: teoria, econometria e un test fuori campione", { placeholder: "sottotitolo" });
  s.addText(`Seminario di econometria finanziaria · Dati: Kenneth R. French Data Library e FRED, scaricati il ${dataIt(R.meta.scaricato)}`, { placeholder: "nota" });
  s.addNotes(
`APERTURA (1 minuto)
Presentarsi e presentare la domanda: le azioni proteggono il risparmio dall'inflazione?
È una domanda che ogni risparmiatore si è posto nel 2021-22. Oggi la affrontiamo come la affronterebbe un econometrico: con un modello economico, una regressione con ipotesi verificabili, dati pubblici e codice R che chiunque può rieseguire.
Dire subito che il materiale è completo: note della lezione (lezione.html) con tutto il codice, esercizi con soluzioni, e questo deck. Le slide hanno più materiale di quanto serva: alcune si possono saltare (sono indicate nelle note).`);
}

// =============================================================================
// 2. PERCORSO
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Apertura", "Il percorso della lezione", "Sei tappe, dalla domanda economica a un test fuori campione");
  const tappe = [
    ["La domanda e la teoria", "Fatto stilizzato, Fisher, modello di Gordon, cinque spiegazioni (slide 3-8)"],
    ["Dati e aspettative", "Fonti in R, problemi dei dati, tre misure dell'inflazione attesa e il loro errore (9-15)"],
    ["Inferenza", "Errori standard di Newey-West, test di Wald, risultati (16-19)"],
    ["Instabilità", "Sottocampioni, test di Chow e di Andrews, finestre mobili, inflazione buona e cattiva (20-23)"],
    ["Perché?", "Variabile omessa (ipotesi proxy) e orizzonte temporale (24-25)"],
    ["Applicazioni", "Settori e verifica fuori campione 2021-22, che cosa protegge davvero, conclusioni (26-28)"],
  ];
  tappe.forEach(([tit, txt], i) => {
    const col = i % 3, riga = Math.floor(i / 3);
    scheda(s, 0.6 + col * 4.1, 1.8 + riga * 2.45, 3.85, 2.2, i + 1, tit, txt, { size: 15 });
  });
  s.addNotes(
`PERCORSO (1 minuto)
Gli obiettivi della lezione. Alla fine gli studenti sanno:
1) tradurre una domanda finanziaria in un modello con ipotesi verificabili;
2) distinguere componente attesa e inattesa di una variabile, sapendo che la prima non si osserva;
3) usare errori standard robusti (Newey-West) e test di Wald congiunti;
4) riconoscere e testare l'instabilità dei parametri;
5) leggere un risultato alla luce di una variabile omessa;
6) valutare fuori campione una stima storica.
Tempi indicativi su 90 minuti: tappe 1-2 circa 30 minuti, tappa 3 circa 15, tappa 4 circa 15, tappa 5 circa 12, tappa 6 circa 15, domande alla fine.
Versione da 60 minuti: saltare le slide 10, 14, 15, 17, 18, 21 e 25 (sono approfondimenti; il contenuto è nelle note per gli studenti).`);
}

// =============================================================================
// 3. LA DOMANDA
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "La domanda", "Il 2022 ha messo alla prova un'idea molto diffusa");
  statistica(s, 0.6, 1.9, 3.8, `${n1(picco2022)}%`, "picco dell'inflazione USA su 12 mesi nel 2022 (CPI destagionalizzato), il più alto dagli anni Ottanta");
  statistica(s, 4.75, 1.9, 3.8, `${n1(R.reale_2022)}%`, "rendimento reale del mercato azionario USA nel 2022");
  statistica(s, 8.9, 1.9, 3.8, n2(R.cor_annua), `correlazione tra rendimento reale annuo e inflazione, ${R.annuale[0].anno}-${R.annuale[R.annuale.length - 1].anno}`, C.accent2);
  s.addShape(pres.ShapeType.roundRect, { x: 0.6, y: 4.55, w: 12.13, h: 1.85, fill: { color: C.background2 }, line: { color: C.background2 }, rectRadius: 0.12, objectName: "domande" });
  paragrafo(s, "**L'idea diffusa:** un'azione è un diritto su attività reali (impianti, marchi, scorte), quindi il suo prezzo dovrebbe salire con il livello dei prezzi.", 0.85, 4.65, 11.6, 0.7);
  paragrafo(s, "**Le nostre domande:** le azioni compensano l'inflazione attesa? E quella inattesa? La relazione è stabile? Perché ha il segno che ha? Alcuni settori proteggono meglio, anche fuori campione?", 0.85, 5.35, 11.6, 0.95);
  s.addNotes(
`LA DOMANDA (2 minuti)
Partire dai numeri. Nel 2022 l'inflazione USA ha toccato i valori più alti dagli anni Ottanta (il dato non destagionalizzato più citato è il 9,1% di giugno 2022; sul CPI destagionalizzato che usiamo il picco è ${n1(picco2022)}%).
Nello stesso anno il mercato azionario ha perso il ${n1(Math.abs(R.reale_2022))}% in termini reali: proprio quando la "protezione" serviva.
La correlazione annua tra rendimenti reali e inflazione sul dopoguerra è ${n2(R.cor_annua)}: negativa.
Domanda alla classe (30 secondi): "Secondo voi le azioni proteggono dall'inflazione? Perché?" Raccogliere due o tre risposte: di solito emerge l'argomento delle attività reali, che riprendiamo con il modello di Gordon (slide 6).
Annunciare che una correlazione non basta: l'inflazione è in parte prevista e in parte sorpresa, e serve un modello.`);
}

// =============================================================================
// 4. FATTO STILIZZATO
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "Il fatto stilizzato", "Negli anni di inflazione alta i rendimenti reali tendono a essere più bassi");
  const pts = [...R.annuale].sort((a, b) => a.infl - b.infl);
  s.addChart(pres.ChartType.scatter, [
    { name: "X", values: pts.map((d) => d.infl) },
    { name: "Altri anni", values: pts.map((d) => (d.evidenza ? null : d.R_reale)), labels: pts.map(() => "") },
    { name: "Anni di inflazione alta", values: pts.map((d) => (d.evidenza ? d.R_reale : null)), labels: pts.map((d) => (d.evidenza ? String(d.anno) : "")) },
  ], {
    x: 0.6, y: 1.7, w: 8.2, h: 4.9, ...assi, ...assiXY(-2, 16, 2, -60, 60, 20), lineSize: 0, lineDataSymbolSize: 8,
    chartColors: [HEX.blu, HEX.ruggine], showLegend: true, legendPos: "t",
    showLabel: true, dataLabelFormatScatter: "custom", dataLabelPosition: "r", dataLabelFontSize: 12, dataLabelColor: HEX.inchiostro,
    showValAxisTitle: true, valAxisTitle: "Rendimento reale annuo (%)",
    showCatAxisTitle: true, catAxisTitle: "Inflazione dell'anno (%, dicembre su dicembre)",
    valAxisLabelFormatCode: "0",
  });
  scheda(s, 9.15, 1.8, 3.58, 4.6, null, "Come leggere il grafico", [
    `Ogni punto è un anno, ${R.annuale[0].anno}-${R.annuale[R.annuale.length - 1].anno}.`,
    `Correlazione: **${n2(R.cor_annua)}**.`,
    "Gli anni Settanta e il 2022 sono in basso a destra.",
    "**Eccezioni:** il 2021 e il 1979-80.",
    "Fatto noto da 50 anni (Bodie, 1976; Nelson, 1976; Fama e Schwert, 1977).",
  ], { size: 15 });
  fonte(s, "Fonti: Kenneth R. French Data Library (mercato USA, ponderato per capitalizzazione); FRED (CPI-U).");
  s.addNotes(
`FATTO STILIZZATO (2 minuti)
Ogni punto è un anno: sull'asse orizzontale l'inflazione dicembre su dicembre, su quello verticale il rendimento reale del mercato azionario USA.
In arancio gli anni di inflazione alta: il 1973-74 (primo shock petrolifero), il 1979-80 (secondo shock, poi Volcker), il 2021-22.
La nuvola scende verso destra: correlazione ${n2(R.cor_annua)}. È il fatto stilizzato documentato già negli anni Settanta da Bodie (1976), Nelson (1976) e Fama e Schwert (1977).
Sottolineare le eccezioni: nel 2021 l'inflazione era alta e la Borsa è salita molto; il 1980 pure. Quindi la relazione è rumorosa e forse instabile: lo verificheremo.
Precisare che è una correlazione su dati annui, senza distinguere inflazione attesa e inattesa: il modello serve proprio a questo.`);
}

// =============================================================================
// 5. FISHER
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "L'ipotesi di Fisher", "Proteggere dall'inflazione vuol dire: rendimento reale indipendente dall'inflazione");
  riquadroFormule(s, [
    "(1 + i) = (1 + r)(1 + π^e)   ⇒   i ≈ r + π^e",
    "E_{t−1}[R_{j,t}] = E_{t−1}[r_{j,t}] + E_{t−1}[π_t]",
  ], 0.6, 1.8, 6.4, 1.9, 22, "Fisher (1930), per qualsiasi attività j");
  elenco(s, [
    "**Tasso reale** determinato da fattori reali (produttività, preferenze), non dall'inflazione.",
    "**Protezione dall'inflazione attesa:** il rendimento nominale atteso sale uno a uno.",
    "**Protezione dall'inflazione inattesa:** a una sorpresa sui prezzi il prezzo dell'attività si rivaluta subito di altrettanto.",
  ], 0.6, 3.95, 6.4, 2.6, 16);
  tabella(s, ["Strumento", "Inflazione attesa", "Inflazione inattesa"], [
    ["T-bill a un mese", "sì (β = 1)", "no (γ = 0)"],
    ["Titolo indicizzato (TIPS, BTP€i, BTP Italia)", "sì", "sì"],
    ["Azioni (modello di Gordon)", "sì", "da verificare"],
    ["Azioni (dati)", "?", "?"],
  ], 7.35, 1.8, 5.38, { colW: [2.58, 1.4, 1.4], align: "center", rowH: 0.62, size: 14, evidenzia: (i) => i === 3 });
  paragrafo(s, "Il T-bill fissa il tasso a inizio mese incorporando le aspettative (Fama, 1975), ma non può reagire a una sorpresa: il rendimento è già fissato.", 7.35, 5.15, 5.38, 1.3, { size: 14, color: C.accent6 });
  s.addNotes(
`FISHER (2-3 minuti)
Equazione di Fisher: il tasso nominale è il reale più l'inflazione attesa. L'ipotesi economica è che il tasso reale sia determinato da fattori reali e non dipenda dall'inflazione.
Fama e Schwert generalizzano a qualsiasi attività: il rendimento nominale atteso è il rendimento reale atteso più l'inflazione attesa.
Definire con precisione la "protezione":
- dall'inflazione attesa: se tutti si aspettano un punto in più di inflazione, il rendimento richiesto sale di un punto (beta = 1 nel modello che vedremo);
- dall'inflazione inattesa: se l'inflazione sorprende di un punto, il prezzo si rivaluta subito di un punto (gamma = 1).
Esempio del T-bill: protegge dall'attesa ma non dall'inattesa. I titoli indicizzati (TIPS negli USA; BTP€i, indicizzati all'HICP dell'area euro, e BTP Italia, indicizzati all'inflazione italiana) proteggono da entrambe per costruzione.
Le azioni? La teoria (prossima slide) dice sì all'attesa. I dati sono la riga con i punti di domanda: è l'oggetto della lezione.`);
}

// =============================================================================
// 6. GORDON
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "Perché dovrebbero proteggere", "Nel modello di Gordon l'inflazione non cambia il prezzo reale");
  riquadroFormule(s, ["P_t = D_{t+1} / (k − g)"], 0.6, 1.8, 5.2, 1.2, 28, "Modello di Gordon");
  const passi = [
    ["Tasso di sconto nominale", "k = k_r + π"],
    ["Crescita nominale dei dividendi", "g = g_r + π"],
    ["La differenza non cambia", "k − g = k_r − g_r"],
  ];
  passi.forEach(([tit, f], i) => {
    const y = 3.25 + i * 1.08;
    s.addShape(pres.ShapeType.ellipse, { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5, fill: { color: C.accent1 }, line: { color: C.accent1 }, objectName: `passo ${i + 1}` });
    s.addText(String(i + 1), { x: 0.6, y: y + 0.12, w: 0.5, h: 0.5, align: "center", valign: "middle", fontFace: "Calibri", fontSize: 18, bold: true, color: "FFFFFF", margin: 0, isTextBox: true });
    s.addText(tit, { x: 1.3, y, w: 2.6, h: 0.75, valign: "middle", fontFace: "Calibri", fontSize: 16, color: C.text1, isTextBox: true, margin: 0 });
    s.addText(formula(f, { fontFace: "Cambria", fontSize: 22, color: C.text1 }), { x: 3.9, y, w: 2.2, h: 0.75, valign: "middle", isTextBox: true, margin: 0 });
  });
  scheda(s, 6.6, 1.8, 6.13, 2.15, null, "Conseguenza: β = 1",
    "Il prezzo **reale** non cambia; quello nominale cresce con i prezzi. Il rendimento nominale atteso diventa $k_r + π$: le azioni compensano l'inflazione attesa uno a uno.", { size: 16 });
  scheda(s, 6.6, 4.15, 6.13, 2.3, null, "Se gli investitori sbagliano: illusione monetaria",
    "Modigliani e Cohn (1979): si scontano dividendi **reali** con tassi **nominali**, $P = D / (k_r + π − g_r)$. Quando π sale il prezzo **scende**. Campbell e Vuolteenaho (2004): il livello dell'inflazione spiega gran parte della sottovalutazione delle azioni nel tempo.", { size: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  s.addNotes(
`GORDON (3 minuti)
Il modello di Gordon valuta un'azione come il valore attuale dei dividendi futuri che crescono a tasso costante g, scontati al tasso k: P = D/(k − g).
Ragionamento in tre passi (scriverlo alla lavagna se possibile):
1) se l'inflazione sale a pi, gli investitori chiedono un tasso nominale più alto: k = k_r + pi;
2) le imprese vendono a prezzi più alti, quindi utili e dividendi nominali crescono con l'inflazione: g = g_r + pi;
3) la differenza k − g non cambia, quindi il prezzo reale non cambia e quello nominale segue i prezzi.
Conseguenza: il rendimento nominale atteso è k_r + pi, cioè beta = 1. È la base teorica dell'idea "le azioni sono attività reali".
Poi la variante di Modigliani e Cohn (1979): se gli investitori confondono reale e nominale e scontano dividendi reali con un tasso nominale, il denominatore diventa k_r + pi − g_r e il prezzo scende quando l'inflazione sale. Campbell e Vuolteenaho (2004) trovano che il livello dell'inflazione spiega gran parte della sottovalutazione delle azioni nel tempo, a sostegno dell'illusione monetaria.
Domanda possibile: "ma gli investitori sono davvero così ingenui?". Risposta: non serve che lo siano tutti; basta che lo sia l'investitore marginale, e la letteratura discute ancora quanto pesi questa spiegazione rispetto alle altre.`);
}

// =============================================================================
// 7. CINQUE SPIEGAZIONI
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "Perché non lo fanno: cinque spiegazioni", "Non sono alternative: possono agire tutte insieme");
  const spieg = [
    ["Ipotesi proxy", "Fama (1981). Inflazione alta e crescita futura bassa vanno insieme (domanda di moneta). Le azioni seguono la crescita: relazione **spuria**. → slide 24"],
    ["Illusione monetaria", "Modigliani e Cohn (1979). Dividendi reali scontati con tassi nominali: con l'inflazione il prezzo scende."],
    ["Tasse", "Feldstein (1980). Imposte su plusvalenze nominali e ammortamenti al costo storico: con l'inflazione l'aliquota effettiva sale."],
    ["Causalità inversa", "Geske e Roll (1983). Borsa in calo → meno gettito → deficit → monetizzazione → inflazione."],
    ["Tipo di inflazione", "Boons et al. (2020); Cieslak e Pflueger (2023). Da offerta è una cattiva notizia, da domanda una buona. → slide 23"],
  ];
  spieg.forEach(([tit, txt], i) => {
    const x = i < 3 ? 0.6 + i * 4.1 : 2.65 + (i - 3) * 4.1;
    const y = i < 3 ? 1.75 : 4.2;
    scheda(s, x, y, 3.85, 2.3, i + 1, tit, txt, { size: 14 });
  });
  s.addNotes(
`CINQUE SPIEGAZIONI (3-4 minuti)
Il fatto stilizzato contraddice Gordon. Cinque spiegazioni, non alternative:
1) PROXY (Fama 1981): secondo la teoria della domanda di moneta, più crescita attesa aumenta la domanda di moneta; a parità di offerta, l'inflazione scende. Quindi inflazione alta = crescita futura bassa. Le azioni salgono con la crescita, quindi si osserva una relazione negativa con l'inflazione che in realtà riflette la crescita. Lo testiamo alla slide 24.
2) ILLUSIONE MONETARIA (Modigliani e Cohn 1979): visto nella slide precedente.
3) TASSE (Feldstein 1980): negli USA le plusvalenze sono tassate in termini nominali e gli ammortamenti calcolati al costo storico; con l'inflazione gli utili contabili sono gonfiati, si pagano più tasse e il rendimento reale netto scende.
4) CAUSALITÀ INVERSA (Geske e Roll 1983): la Borsa anticipa il ciclo. Un calo della Borsa segnala meno attività, quindi meno gettito e più deficit; se la banca centrale ne monetizza una parte, arriva più inflazione. La correlazione negativa nasce da una catena che parte dalla Borsa.
5) TIPO DI INFLAZIONE (Boons et al. 2020; Cieslak e Pflueger 2023): inflazione da shock di offerta (petrolio) arriva con meno crescita, cattiva notizia; inflazione da domanda arriva con più crescita, buona notizia. Prevede che il segno cambi nel tempo: slide 20-23.
Messaggio: la teoria non dà una risposta univoca; serve l'econometria.`);
}

// =============================================================================
// 8. MODELLO FAMA-SCHWERT
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "La domanda e la teoria", "Il modello di Fama e Schwert (1977)", "Una regressione che separa inflazione attesa e inattesa");
  riquadroFormule(s, ["R_t = α + β · E_{t−1}[π_t] + γ · (π_t − E_{t−1}[π_t]) + ε_t"], 0.6, 1.75, 12.13, 1.05, 26);
  scheda(s, 0.6, 3.0, 5.6, 3.45, null, "Aspettative razionali: l'errore $UI_t$", [
    "ha media zero;",
    "è **incorrelato** con l'informazione di t−1, inclusa l'aspettativa stessa;",
    "non è prevedibile.",
    "Quindi i due regressori sono **incorrelati**: β e γ si stimano separatamente.",
  ], { size: 15 });
  tabella(s, ["Ipotesi", "Vincolo"], [
    ["Protezione dall'inflazione attesa (Fisher)", "β = 1"],
    ["Protezione dall'inflazione inattesa", "γ = 1"],
    ["Copertura completa (test di Wald)", "β = γ = 1"],
    ["Nessuna relazione", "β = γ = 0"],
  ], 6.5, 3.0, 6.23, { colW: [4.43, 1.8], align: "center", rowH: 0.5 });
  paragrafo(s, "**β** misura l'adeguamento del rendimento **atteso**; **γ** la reazione del rendimento **realizzato** a una notizia. È un'associazione, non un effetto causale: inflazione e rendimenti rispondono agli stessi shock.", 6.5, 5.6, 6.23, 0.9, { size: 14, color: C.accent6 });
  s.addNotes(
`MODELLO (3 minuti)
Leggere l'equazione: R_t è il rendimento nominale del mercato nel mese t; E_{t−1}[pi_t] è l'inflazione attesa con l'informazione di fine mese precedente; la parentesi è l'inflazione inattesa (la sorpresa).
Perché separare: l'inflazione attesa è già nei prezzi e agisce sul rendimento atteso; quella inattesa è una notizia e agisce sul rendimento realizzato attraverso la rivalutazione. Beta e gamma possono quindi essere diversi.
Aspettative razionali: l'errore di previsione ha media zero, è incorrelato con tutto ciò che si sapeva (inclusa la previsione stessa) e non è prevedibile. Dalla seconda proprietà segue che i due regressori sono incorrelati: nessuno "ruba" l'effetto all'altro.
Le ipotesi: beta = 1 (Fisher), gamma = 1, e il test congiunto beta = gamma = 1 della copertura completa. Il caso beta = gamma = 0 è "le azioni ignorano l'inflazione".
Avvertenza di metodo: è un'associazione. Inflazione e rendimenti rispondono agli stessi shock (petrolio, politica monetaria). Ma risponde alla domanda pratica: l'investitore è protetto quando l'inflazione sale?
Il punto delicato: E_{t−1}[pi_t] non si osserva. Va misurata (slide 11).`);
}

// =============================================================================
// 9. DATI E R
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "I dati: due pacchetti R", "Solo fonti pubbliche, scaricate gratis e senza registrazione");
  tabella(s, ["Variabile", "Fonte", "Pacchetto", "Serie"], [
    ["Rendimento del mercato USA", "Ken French", "frenchdata", "Fama/French 3 Factors"],
    ["T-bill a un mese", "Ken French", "frenchdata", "Fama/French 3 Factors (RF)"],
    ["12 portafogli settoriali", "Ken French", "frenchdata", "12 Industry Portfolios"],
    ["Prezzi al consumo (CPI-U)", "FRED", "quantmod", "CPIAUCSL"],
    ["Inflazione attesa (sondaggio)", "FRED, Univ. del Michigan", "quantmod", "MICH"],
    ["Produzione industriale", "FRED", "quantmod", "INDPRO"],
  ], 0.6, 1.75, 7.6, { colW: [2.5, 1.9, 1.3, 1.9], align: "left", rowH: 0.48, size: 13 });
  s.addShape(pres.ShapeType.roundRect, { x: 8.5, y: 1.75, w: 4.23, h: 3.4, fill: { color: "1E2633" }, line: { color: "1E2633" }, rectRadius: 0.12, objectName: "codice R" });
  s.addText([
    { text: "library(frenchdata)", options: { breakLine: true } },
    { text: "library(quantmod)  # >= 0.4.29", options: { breakLine: true } },
    { text: " ", options: { breakLine: true } },
    { text: "ff3 <- download_french_data(", options: { breakLine: true } },
    { text: "  \"Fama/French 3 Factors\")", options: { breakLine: true } },
    { text: "cpi <- getSymbols(\"CPIAUCSL\",", options: { breakLine: true } },
    { text: "  src = \"FRED\",", options: { breakLine: true } },
    { text: "  auto.assign = FALSE)" },
  ], { x: 8.7, y: 1.9, w: 3.9, h: 3.1, fontFace: "Courier New", fontSize: 13, color: "E6EDF3", valign: "top", isTextBox: true, margin: 0 });
  elenco(s, [
    `**Campione:** ${meseIt(R.meta.inizio)} - ${meseIt(R.meta.fine)}, ${R.meta.N} mesi (dal 1953 come Fama e Schwert).`,
    "**Mercato:** $R_t$ = Mkt-RF + RF, tutte le azioni NYSE, AMEX, NASDAQ.",
    "**Inflazione:** $π_t = 100 · ln(CPI_t / CPI_{t−1})$.",
  ], 8.5, 5.3, 4.23, 1.3, 13, C.text1);
  paragrafo(s, "Il codice completo è in R/01_dati.R (download) e R/02_analisi.R (stime); lo snapshot in data/ rende i risultati riproducibili.", 0.6, 5.3, 7.6, 1.0, { size: 15, color: C.accent6 });
  s.addNotes(
`DATI (2 minuti; eventuale demo dal vivo di 1 minuto)
Due fonti pubbliche e due pacchetti R:
- la Kenneth R. French Data Library, con il pacchetto frenchdata: rendimento del mercato (Mkt-RF + RF, tutte le azioni NYSE, AMEX e NASDAQ, ponderate per capitalizzazione), tasso del T-bill a un mese (RF) e 12 portafogli settoriali;
- FRED, la banca dati della Fed di St. Louis, con quantmod: CPI-U destagionalizzato (CPIAUCSL), aspettative del sondaggio dell'Università del Michigan (MICH), produzione industriale (INDPRO).
Attenzione tecnica: serve quantmod 0.4.29 o successivo, perché FRED ha cambiato l'indirizzo di download. Lo script legge comunque il CSV di FRED se quantmod fallisce.
DEMO (facoltativa): eseguire le due righe di getSymbols in R. Se la rete non funziona, i dati sono già in data/.
Il campione: da gennaio 1953, come Fama e Schwert, a ${meseIt(R.meta.fine)}: ${R.meta.N} mesi.
Inflazione come variazione logaritmica in percentuale: per variazioni piccole coincide con quella semplice.`);
}

// =============================================================================
// 10. PROBLEMI DEI DATI
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "Dati reali, problemi reali", "Quattro cose da sapere prima di stimare (slide saltabile)");
  const prob = [
    ["Destagionalizzazione", "Usiamo il CPI destagionalizzato: la stagionalità (saldi, energia d'inverno) non deve finire nella sorpresa. Il filtro però usa anche dati successivi."],
    ["Revisioni", "Le serie di oggi sono rivedute: un investitore dell'epoca vedeva numeri diversi. Le versioni storiche sono nell'archivio ALFRED della Fed di St. Louis."],
    ["Ritardo di pubblicazione", "Il CPI del mese t−1 esce a metà del mese t: a fine t−1 non è ancora noto. Verifica di robustezza alla slide 15."],
    ["Un dato mancante", `Il CPI di ${meseIt(R.meta.mesi_imputati)} non è mai stato pubblicato (chiusura del governo federale). Lo ricostruiamo per interpolazione geometrica tra settembre e novembre.`],
  ];
  prob.forEach(([tit, txt], i) => {
    const col = i % 2, riga = Math.floor(i / 2);
    scheda(s, 0.6 + col * 6.17, 1.75 + riga * 2.42, 5.96, 2.2, i + 1, tit, txt, { size: 15 });
  });
  s.addNotes(
`PROBLEMI DEI DATI (2 minuti; saltabile nella versione da 60 minuti)
Messaggio: i dati veri hanno problemi, e un buon econometrico li conosce.
1) Destagionalizzazione: senza, la stagionalità dei prezzi finirebbe nell'inflazione "inattesa", che invece è prevedibile. Il filtro di destagionalizzazione è a due code, quindi usa anche dati futuri: un piccolo uso del futuro, di solito trascurabile.
2) Revisioni: i dati di oggi non sono quelli che vedevano gli investitori. Per un'analisi in tempo reale si usano le "vintage" di ALFRED.
3) Ritardo di pubblicazione: il CPI di un mese esce intorno alla metà del mese successivo. Se a fine t−1 usiamo pi_{t−1}, usiamo un dato che il mercato non aveva. Lo verifichiamo alla slide 15.
4) Ottobre 2025: per la chiusura del governo federale USA il CPI di ottobre 2025 non è stato pubblicato. Senza correzione, la variazione tra settembre e novembre verrebbe attribuita tutta a novembre. Interpolazione geometrica: dividiamo la variazione in parti uguali. Ottimo esempio da raccontare: anche le statistiche ufficiali hanno buchi.`);
}

// =============================================================================
// 11. TRE MISURE
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "Tre misure dell'inflazione attesa", "L'aspettativa non si osserva: ogni misura si basa su un'ipotesi");
  tabella(s, ["Misura", "Ipotesi implicita", "Quando fallisce"], [
    ["T-bill a un mese (Fama, 1975)", "tasso reale costante: tasso nominale = r + inflazione attesa", "il tasso reale si muove: Volcker; tassi a zero 2009-15 e 2020-22"],
    ["AR(3) ricorsivo", "l'inflazione dipende dal suo passato; coefficienti stimati solo con dati fino a t−1", "dati rivisti; ignora informazioni esterne all'inflazione"],
    ["Sondaggio Michigan / 12", "le famiglie prevedono correttamente; inflazione uguale nei 12 mesi", "orizzonte annuale usato per un mese; distorsioni delle famiglie"],
    ["Breakeven TIPS (non usata)", "rendimento nominale − reale = inflazione attesa", "solo dal 2003 su FRED; premi per rischio d'inflazione e liquidità (Bekaert e Wang, 2010)"],
  ], 0.6, 1.7, 12.13, { colW: [3.0, 4.6, 4.53], align: "left", rowH: 0.62, size: 13 });
  riquadroFormule(s, ["AR(3):  π_s = c + φ_1 π_{s−1} + φ_2 π_{s−2} + φ_3 π_{s−3} + u_s ,   s ≤ t − 1"], 0.6, 5.85, 12.13, 0.72, 20);
  s.addNotes(
`TRE MISURE (3 minuti)
Il cuore metodologico: E_{t−1}[pi_t] non si osserva, e ogni misura implica un'ipotesi.
1) T-bill (Fama 1975): se il tasso reale è costante, il tasso nominale a un mese è l'inflazione attesa più una costante, e la costante finisce nell'intercetta della regressione. Funzionava bene negli anni Cinquanta e Sessanta; fallisce quando il tasso reale si muove (Volcker nei primi anni Ottanta, tassi a zero dopo il 2008 e nel 2020-22).
2) AR(3) ricorsivo: si prevede l'inflazione con i suoi tre valori passati. Ricorsivo vuol dire che per il mese t i coefficienti sono stimati con i soli dati fino a t−1 (finestra crescente): previsione pseudo fuori campione, senza uso del futuro.
3) Michigan: sondaggio alle famiglie sull'inflazione dei 12 mesi successivi, diviso per 12. Problema di orizzonte: è un'aspettativa annuale.
4) Breakeven dei TIPS: la differenza tra rendimento nominale e reale. Non la usiamo perché su FRED esiste solo dal 2003 e contiene premi per il rischio d'inflazione e per la liquidità, la cui dimensione è discussa (Bekaert e Wang 2010).
Domanda alla classe: "quale vi sembra la migliore?" La risposta dipende dall'orizzonte: lo vediamo alle prossime due slide.`);
}

// =============================================================================
// 12. MISURE A CONFRONTO (grafici nativi)
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "Le tre misure a confronto", "Inflazione su 12 mesi: realizzata (grigio) e attesa secondo ciascuna misura");
  const serie = R.serie_misure;
  const tempo = serie.map((d) => anniDecimali(d.date));
  const pannelli = [["tb", "T-bill a un mese", HEX.blu], ["ar", "AR(3) ricorsivo", HEX.ruggine], ["mich", "Sondaggio Michigan", HEX.acqua]];
  pannelli.forEach(([k, nome, col], i) => {
    const x = 0.6 + i * 4.1;
    s.addChart(pres.ChartType.scatter, [
      { name: "Anno", values: tempo },
      { name: "Realizzata", values: serie.map((d) => d.realizzata) },
      { name: nome, values: serie.map((d) => d[k]) },
    ], {
      x, y: 1.75, w: 3.95, h: 4.75, ...assi, ...assiXY(1950, 2030, 20, -5, 15, 5), chartColors: [HEX.grigio_serie, col],
      lineSize: 1.25, lineDataSymbol: "none", showTitle: true, title: nome, titleFontSize: 15, titleColor: HEX.inchiostro,
      showLegend: false, valAxisLabelFormatCode: "0", displayBlanksAs: "gap",
    });
  });
  fonte(s, "Somme delle previsioni mensili sugli stessi 12 mesi della realizzata (%). Il sondaggio Michigan inizia nel 1978.");
  s.addNotes(
`MISURE A CONFRONTO (2 minuti)
Tre pannelli, stessa scala. In grigio l'inflazione realizzata su 12 mesi; a colori l'attesa secondo ciascuna misura, sommata sugli stessi 12 mesi.
T-bill: segue l'inflazione fino agli anni Settanta, poi se ne stacca. Dopo il 1980 è molto sopra (tassi reali alti di Volcker), dopo il 2008 è fermo a zero mentre l'inflazione si muove, e nel 2021-22 è ancora vicino a zero mentre l'inflazione corre.
AR(3): segue da vicino, con un leggero ritardo: è una previsione "inseguitrice".
Michigan: è più liscio e nel 2021-22 sale meno dell'inflazione realizzata.
Messaggio: le tre misure raccontano storie diverse. La prossima slide misura quale prevede meglio.`);
}

// =============================================================================
// 13. MINCER-ZARNOWITZ
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "Quale misura prevede meglio?", "La regressione di Mincer e Zarnowitz (1969), campione comune dal 1978");
  riquadroFormule(s, ["π_t = a + b · E_{t−1}[π_t] + u_t", "previsione corretta:  a = 0 ,  b = 1"], 0.6, 1.75, 5.2, 1.75, 22);
  elenco(s, [
    "**b < 1:** la previsione si muove troppo.",
    "**b > 1:** la previsione si muove troppo poco.",
    "Il test a = 0, b = 1 è un test di Wald con errori di Newey-West (slide 18).",
  ], 0.6, 3.75, 5.2, 2.6, 16);
  tabella(s, ["Misura", "Errore medio", "RMSE", "Pendenza b", "p (a=0, b=1)"],
    R.tab_misure.map((d) => [d.Misura, n3(d["Errore medio"]), n3(d.RMSE), n3(d["Pendenza MZ"]), pv(d["p (a=0, b=1)"])]),
    6.1, 1.75, 6.63, { colW: [2.23, 1.1, 0.9, 1.2, 1.2], rowH: 0.55, size: 14, evidenzia: (i) => i === 1 });
  paragrafo(s, "A un mese vince il modello AR(3). Su orizzonte annuale vince il sondaggio, come in Ang, Bekaert e Wei (2007): esercizio 4.", 6.1, 4.25, 6.63, 1.0, { size: 15 });
  paragrafo(s, "RMSE: radice dell'errore quadratico medio, in punti percentuali mensili.", 6.1, 5.4, 6.63, 0.5, { size: 13, color: C.accent6 });
  s.addNotes(
`MINCER-ZARNOWITZ (3 minuti)
Come si valuta una previsione? Oltre a errore medio e RMSE, la regressione di Mincer e Zarnowitz: si regredisce il valore realizzato sulla previsione. Una previsione corretta ha intercetta zero e pendenza uno.
Interpretazione della pendenza: se b < 1 la previsione oscilla più della realtà (quando prevede un punto in più, l'inflazione sale meno di un punto); se b > 1 la previsione è troppo piatta.
Risultati sul campione comune dal 1978:
- T-bill: pendenza ${n3(R.tab_misure[0]["Pendenza MZ"])}, rifiutata. Il tasso si muove molto più dell'inflazione.
- AR(3): pendenza ${n3(R.tab_misure[1]["Pendenza MZ"])} e p = ${pv(R.tab_misure[1]["p (a=0, b=1)"])}: non si rifiuta; RMSE più basso (${n3(R.tab_misure[1].RMSE)}).
- Michigan / 12: pendenza ${n3(R.tab_misure[2]["Pendenza MZ"])}, troppo piatta.
Attenzione a non generalizzare: Ang, Bekaert e Wei (2007) trovano che i sondaggi prevedono meglio dei modelli, ma su orizzonti trimestrali e annuali. Sull'orizzonte annuale lo confermiamo anche noi (esercizio 4: RMSE del Michigan circa 1,7 contro 2,9 del T-bill).
Il modello AR inoltre ha un vantaggio sleale: usa dati rivisti e il dato di t−1 non ancora pubblicato (slide 15).`);
}

// =============================================================================
// 14. ERRORE DI MISURA
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "L'errore di misura distorce entrambi i coefficienti", null);
  s.addText("Se misuriamo male l'attesa, sbagliamo anche la sorpresa (slide saltabile)", { placeholder: "messaggio" });
  riquadroFormule(s, [
    "EI_t = EI^*_t + v_t   ⇒   UI_t = π_t − EI_t = UI^*_t − v_t",
    "R_t = α + β·EI_t + γ·UI_t + [(γ − β)·v_t + ε_t]",
  ], 0.6, 1.75, 7.2, 1.85, 21, "Derivazione");
  elenco(s, [
    "L'errore composito è correlato con **entrambi** i regressori.",
    "La stima di β è attratta verso γ, quella di γ verso β.",
    "La distorsione **sparisce se β = γ** (il modello diventa R su π, senza errore): esercizio 6.",
  ], 0.6, 3.85, 7.2, 1.9, 16);
  tabella(s, ["Errore di misura", "β stimato (vero 1)", "γ stimato (vero −2)"],
    R.tab_mc.map((d) => [n2(d["Errore di misura (dev. std.)"]), n2(d["beta stimato"]), n2(d["gamma stimato"])]),
    8.1, 1.75, 4.63, { colW: [1.43, 1.6, 1.6], rowH: 0.5, size: 14, evidenzia: (i) => i === 3 });
  paragrafo(s, "Monte Carlo: 500 campioni di 600 mesi; l'attesa vera ha deviazione standard 0,2.", 8.1, 4.4, 4.63, 0.8, { size: 13, color: C.accent6 });
  scheda(s, 0.6, 5.85, 12.13, 0.75, null, "Lo stesso problema dei rating ESG rumorosi: Berg, Kölbel, Pavlova e Rigobon (NBER WP 30562) lo correggono con variabili strumentali.", "", { titoloSize: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  s.addNotes(
`ERRORE DI MISURA (3-4 minuti; saltabile, ma è la slide più "econometrica")
Derivazione da fare alla lavagna:
- la vera aspettativa EI* non si osserva; osserviamo EI = EI* + v, con v errore di misura;
- l'inflazione pi si osserva senza errore, quindi la sorpresa misurata è UI = pi − EI = UI* − v: l'errore entra con segno opposto;
- sostituendo nel modello vero si ottiene un errore composito (gamma − beta)·v + epsilon.
Conseguenze: l'errore composito è correlato positivamente con EI e negativamente con UI, quindi ENTRAMBE le stime sono distorte, non solo quella del regressore misurato male. Le stime si "avvicinano" tra loro. Se beta = gamma la distorsione sparisce: il modello si riduce a R su pi.
Monte Carlo (tabella): beta vero 1, gamma vero −2. Senza errore si stimano bene. Con errore pari alla variabilità della vera aspettativa (0,2), beta stimato diventa ${n2(R.tab_mc[3]["beta stimato"])}: cambia segno! Gamma stimato passa a ${n2(R.tab_mc[3]["gamma stimato"])}.
Collegamento: è lo stesso problema dei rating ESG, che sono misure rumorose della "vera" performance ESG. Berg, Kölbel, Pavlova e Rigobon (NBER WP 30562) usano i rating di altre agenzie come strumenti per correggere l'attenuazione.
Messaggio: la scelta della misura dell'aspettativa è parte del modello.`);
}

// =============================================================================
// 15. RITARDO DI PUBBLICAZIONE
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Dati e aspettative", "Il ritardo di pubblicazione", "Usare solo dati davvero disponibili non cambia le conclusioni (slide saltabile)");
  // linea del tempo
  const y0 = 2.55;
  s.addShape(pres.ShapeType.line, { x: 0.9, y: y0, w: 11.5, h: 0, line: { color: HEX.tenue, width: 2 }, objectName: "linea del tempo" });
  const tappe = [[0.9, "inizio mese t−1"], [4.7, "fine t−1: si forma l'attesa per t"], [7.6, "metà t: esce il CPI di t−1"], [11.4, "fine t: rendimento R_t"]];
  tappe.forEach(([x, lab], i) => {
    s.addShape(pres.ShapeType.ellipse, { x: x - 0.12, y: y0 - 0.12, w: 0.24, h: 0.24, fill: { color: i === 2 ? C.accent1 : C.text2 }, line: { color: i === 2 ? C.accent1 : C.text2 }, objectName: `tappa ${i + 1}` });
    const allinea = i === 0 ? "left" : (i === tappe.length - 1 ? "right" : "center");
    const xt = i === 0 ? x - 0.12 : (i === tappe.length - 1 ? x + 0.12 - 2.4 : x - 1.2);
    s.addText(formula(lab, { fontSize: 15, color: C.text1 }), { x: xt, y: y0 + 0.25, w: 2.4, h: 0.7, align: allinea, valign: "top", fontFace: "Calibri", isTextBox: true, margin: 0 });
  });
  paragrafo(s, "L'AR(3) della lezione usa $π_{t−1}$ per prevedere $π_t$, ma a fine t−1 quel dato non è ancora uscito. Correzione: previsione **diretta a due passi**, solo con dati fino a t−2.", 0.6, 1.7, 12.13, 0.6, { size: 15 });
  tabella(s, ["Previsione", "β (attesa)", "γ (inattesa)", "p: β = γ = 1", "RMSE"],
    R.tab_ritardo.map((d) => [d.Specificazione, cse(d.beta, d.se_beta), cse(d.gamma, d.se_gamma), pv(d.p_copertura), n3(d.RMSE)]),
    0.6, 3.75, 12.13, { colW: [4.13, 2.0, 2.0, 2.0, 2.0], rowH: 0.55, size: 15 });
  paragrafo(s, "La previsione peggiora (RMSE più alto), ma β e γ restano negativi e la copertura completa resta rifiutata.", 0.6, 5.6, 12.13, 0.6, { size: 16 });
  fonte(s, `Campione ${R.meta.inizio.slice(0, 4)}-${R.meta.fine.slice(0, 4)}; errori standard di Newey-West tra parentesi.`);
  s.addNotes(
`RITARDO DI PUBBLICAZIONE (2 minuti; saltabile)
La linea del tempo: a fine mese t−1 si forma l'aspettativa per il mese t, ma il CPI di t−1 esce solo verso la metà del mese t. Quindi il nostro AR(3), che usa pi_{t−1}, usa un'informazione che il mercato non aveva: un piccolo uso del futuro (look-ahead bias).
Correzione: previsione diretta a due passi. Per il mese t si stima pi_s su pi_{s−2}, pi_{s−3}, pi_{s−4} con i soli dati fino a t−2, e si prevede con gli ultimi dati disponibili.
Risultato: l'RMSE sale da ${n3(R.tab_ritardo[0].RMSE)} a ${n3(R.tab_ritardo[1].RMSE)} (prevedere più lontano è più difficile), ma beta e gamma restano negativi e la copertura resta rifiutata (p = ${pv(R.tab_ritardo[1].p_copertura)}).
Messaggio di metodo: una buona analisi verifica che i risultati non dipendano da informazioni non disponibili all'epoca.`);
}

// =============================================================================
// 16. HAC: PERCHÉ E COME
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Inferenza", "Errori standard di Newey e West", "Le stime OLS restano valide; vanno corretti gli errori standard");
  scheda(s, 0.6, 1.75, 5.2, 4.7, null, "Perché non bastano quelli classici", [
    "**Eteroschedasticità:** la varianza dei rendimenti cambia nel tempo, più alta nelle crisi.",
    "**Autocorrelazione:** i residui di mesi vicini possono essere correlati, soprattutto con dati sovrapposti (slide 25).",
    "L'OLS resta **consistente** se i regressori non sono correlati con l'errore dello stesso periodo: cambia solo l'inferenza.",
  ], { size: 15 });
  riquadroFormule(s, [
    "Var(b) = (X'X)^{−1} Ŝ (X'X)^{−1}",
    "Ŝ = Σ_t û_t^2 x_t x_t' + Σ_{j=1}^{L} w_j Σ_t û_t û_{t−j} (x_t x_{t−j}' + x_{t−j} x_t')",
    "w_j = 1 − j / (L + 1)     (pesi di Bartlett)",
  ], 6.1, 1.75, 6.63, 2.9, 19, "Newey e West (1987): matrice \"a sandwich\"");
  elenco(s, [
    "Primo termine: correzione per l'eteroschedasticità (White).",
    "Secondo termine: autocorrelazione fino a L ritardi, con pesi decrescenti che garantiscono una varianza positiva.",
  ], 6.1, 4.85, 6.63, 1.6, 15);
  s.addNotes(
`HAC (3 minuti)
Perché gli errori standard classici sono sbagliati: assumono varianza costante e residui indipendenti. I rendimenti mensili hanno varianza che cambia nel tempo (crisi del 1974, 1987, 2008, 2020) e residui che possono essere correlati, soprattutto quando i dati si sovrappongono.
Punto chiave da chiarire: le STIME dei coefficienti restano consistenti (basta l'esogeneità contemporanea); cambia solo l'INFERENZA.
La matrice di Newey e West (1987) ha la forma a sandwich: il "pane" è (X'X)^{-1}, il "ripieno" è S.
- Il primo termine di S è la correzione di White per l'eteroschedasticità: pesa ogni osservazione con il suo residuo al quadrato.
- Il secondo aggiunge le covarianze tra residui fino a L mesi di distanza, con pesi di Bartlett 1 − j/(L+1) che decrescono e garantiscono che la varianza stimata sia positiva.
In R: sandwich::NeweyWest(modello, lag = 12, prewhite = FALSE), poi lmtest::coeftest per i test t.`);
}

// =============================================================================
// 17. HAC IN PRATICA
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Inferenza", "Quanti ritardi? La scelta in pratica", "Gli errori classici sono troppo piccoli; quelli robusti sono simili tra loro (slide saltabile)");
  tabella(s, ["Matrice di covarianza", "e.s. β", "e.s. γ", "p: β = γ = 1"],
    R.tab_hac.map((d) => [d.Covarianza, n2(d.se_beta), n2(d.se_gamma), pv(d.p_copertura)]),
    0.6, 1.75, 7.6, { colW: [4.0, 1.1, 1.1, 1.4], rowH: 0.55, size: 15, evidenzia: (i) => i === 3 });
  fonte(s, "Modello con il T-bill, 1953-2026.", 5.15);
  const regole = Object.values(R.regole_lag);
  statistica(s, 8.6, 1.7, 2.0, String(regole[0]), "ritardi: $0,75 · T^{1/3}$ (Stock e Watson)", C.accent2);
  statistica(s, 10.75, 1.7, 2.0, String(regole[1]), "ritardi: $4 · (T/100)^{2/9}$ (Newey e West, 1994)", C.accent2);
  scheda(s, 8.6, 4.0, 4.13, 2.45, null, "La nostra scelta: L = 12",
    "Prudente: più ritardi proteggono da un'autocorrelazione più lunga, al costo di stime più rumorose. Con dati sovrapposti su h mesi serve L ≥ h − 1.", { size: 15 });
  s.addNotes(
`QUANTI RITARDI (2 minuti; saltabile)
La tabella mostra gli errori standard dello stesso modello con matrici diverse.
- OLS classico: ${n2(R.tab_hac[0].se_beta)} e ${n2(R.tab_hac[0].se_gamma)}, troppo piccoli; con questi il test congiunto darebbe p ${pv(R.tab_hac[0].p_copertura)}.
- Robusta all'eteroschedasticità (HC1): già vicina alle HAC. In questo modello conta soprattutto l'eteroschedasticità, perché i rendimenti mensili sono poco autocorrelati.
- Newey-West con 6, 12, 24 ritardi: risultati simili, p sempre intorno a 0,01.
Le regole pratiche per T = ${R.meta.N} danno ${regole[0]} ritardi (0,75·T^{1/3}, Stock e Watson) o ${regole[1]} (4·(T/100)^{2/9}, Newey e West 1994). Scegliamo 12, cioè un anno: prudente.
Regola importante per dopo: con osservazioni sovrapposte su h mesi (rendimenti a 12 o 60 mesi calcolati ogni mese) i residui sono autocorrelati per costruzione fino a h − 1: servono almeno h − 1 ritardi.`);
}

// =============================================================================
// 18. WALD
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Inferenza", "Il test di Wald su più vincoli", "β = 1 e γ = 1 vanno verificati insieme (slide saltabile)");
  riquadroFormule(s, [
    "Vincoli:  R b = r ,   b = (α, β, γ)' ,   r = (1, 1)'",
    "R = [ 0  1  0 ;  0  0  1 ]",
    "W = (R b − r)' [ R V R' ]^{−1} (R b − r)  ~  χ^2_q ,   F = W / q",
  ], 0.6, 1.75, 7.4, 2.9, 21, "Test di Wald: b sono le stime OLS, V la loro covarianza di Newey-West, q = 2");
  scheda(s, 8.3, 1.75, 4.43, 2.9, null, "Perché congiunto",
    "Il test tiene conto della **correlazione tra le stime di β e γ**. Due test t separati possono non rifiutare singolarmente vincoli che insieme sono rifiutati, o viceversa.", { size: 15 });
  elenco(s, [
    "In R: car::linearHypothesis(m, c(\"attesa = 1\", \"inattesa = 1\"), vcov. = NeweyWest(m, lag = 12)).",
    "Lo stesso test valuta la previsione di Mincer e Zarnowitz (a = 0, b = 1) e la stabilità nel test di Chow (slide 20).",
  ], 0.6, 4.95, 12.13, 1.5, 16);
  s.addNotes(
`WALD (2 minuti; saltabile)
Scriviamo i vincoli in forma matriciale: R b = r. La matrice R seleziona beta e gamma; r = (1, 1) è la copertura completa.
La statistica W pesa la distanza tra stime e vincoli con l'inversa della loro varianza, R V R'. Sotto l'ipotesi nulla W segue una chi quadro con q = 2 gradi di libertà; R riporta la versione F = W/q.
Perché un test congiunto: le stime di beta e gamma sono correlate; il test congiunto ne tiene conto. Due test t separati possono dare conclusioni diverse dal test congiunto.
Si usa la matrice di Newey-West, non quella classica: il test eredita la robustezza.
Lo stesso strumento serve per Mincer-Zarnowitz (a = 0, b = 1) e per il test di Chow.`);
}

// =============================================================================
// 19. RISULTATI
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Inferenza", "Risultati", "Le azioni non proteggono dall'inflazione: la copertura completa è rifiutata");
  tabella(s, ["Specificazione", "Campione", "β (e.s.)", "t (β = 1)", "γ (e.s.)", "t (γ = 1)", "p: β = γ = 1", "R²"],
    R.tab_fs.map((d) => [d.Specificazione, d.Campione, cse(d.beta, d.se_beta), n2(t(d.beta, d.se_beta, 1)), cse(d.gamma, d.se_gamma), n2(t(d.gamma, d.se_gamma, 1)), pv(d.p_copertura), n2(d.R2)]),
    0.6, 1.75, 12.13, { colW: [1.75, 1.35, 1.75, 1.25, 1.75, 1.25, 1.73, 1.3], rowH: 0.52, size: 14 });
  scheda(s, 0.6, 4.6, 3.9, 1.85, null, "Copertura rifiutata", `Su tutto il campione t(β = 1) ≈ ${n1(t(fsTB.beta, fsTB.se_beta, 1))} e test congiunto p = ${pv(fsTB.p_copertura)}.`, { size: 15 });
  scheda(s, 4.72, 4.6, 3.9, 1.85, null, "Ma il segno negativo…", `…non è significativo su tutto il campione: t(β = 0) = ${n2(t(fsTB.beta, fsTB.se_beta, 0))}, t(γ = 0) = ${n2(t(fsTB.gamma, fsTB.se_gamma, 0))}.`, { size: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  scheda(s, 8.83, 4.6, 3.9, 1.85, null, "R² circa 1%", "Normale per i rendimenti mensili: l'inflazione è una notizia tra tante. Non invalida l'inferenza.", { size: 15 });
  fonte(s, "Errori standard di Newey-West (12 ritardi). Valore critico al 5%: |t| > 1,96.");
  s.addNotes(
`RISULTATI (4 minuti: è la slide centrale)
Quattro specificazioni: T-bill e AR(3) su tutto il campione; AR(3) e Michigan dal 1978, quando inizia il sondaggio.
Su tutto il campione: beta circa ${n2(fsTB.beta)} e gamma circa ${n2(fsTB.gamma)} con il T-bill; simili con l'AR(3). Statistiche t rispetto a 1 intorno a −2,5/−2,9: la protezione è rifiutata. Il test congiunto dà p = ${pv(fsTB.p_copertura)}.
ATTENZIONE, distinzione importante: rispetto a zero le t sono intorno a −1,3/−1,5. Quindi possiamo dire che le azioni NON PROTEGGONO, non che PERDANO sistematicamente con l'inflazione. Il segno negativo diventa significativo nei campioni più vecchi: nel 1953-1971 di Fama e Schwert beta = ${n2(R.fs_1953_1971[0].beta)} (${n2(R.fs_1953_1971[0].se_beta)}), esercizio 1.
Dal 1978 tutto è vicino a zero e impreciso: non si rifiuta né la copertura né l'assenza di relazione (p = ${pv(fsMI.p_copertura)} con il Michigan). Poca potenza con ${fsMI.N} mesi di rendimenti molto variabili.
R² dell'1%: i rendimenti mensili rispondono a moltissime notizie; un R² basso non invalida l'inferenza sui coefficienti.
Possibile domanda: "allora bisogna vendere azioni quando sale l'inflazione?" No: l'inflazione inattesa per definizione non si prevede, l'effetto è instabile (prossima sezione) e l'R² è minimo. Non è una regola di trading.`);
}

// =============================================================================
// 20. SOTTOCAMPIONI E CHOW
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Instabilità", "Una relazione instabile", "γ è fortemente negativo fino al 1999, poi cambia segno");
  tabella(s, ["Campione", "β (e.s.)", "γ (e.s.)", "p: γ = 0", "N"],
    R.tab_sotto.map((d) => [d.Campione, cse(d.beta, d.se_beta), cse(d.gamma, d.se_gamma), pv(d.p_gamma), String(d.N)]),
    0.6, 1.75, 6.4, { colW: [1.5, 1.6, 1.6, 1.0, 0.7], rowH: 0.52, size: 15, evidenzia: (i, j) => i === 0 && j === 2 });
  riquadroFormule(s, ["R_t = α + β·EI_t + γ·UI_t + D_t (α' + β'·EI_t + γ'·UI_t) + ε_t", "D_t = 1 dal gennaio 2000"], 0.6, 4.05, 6.4, 1.4, 17, "Test di Chow (1960) con variabili dummy");
  const rt = R.rottura_2000;
  statistica(s, 7.4, 1.6, 5.3, `+${n2(rt.delta).replace("−", "")}`, `variazione di γ dal 2000 (e.s. ${n2(rt.se_delta)}; p = ${pv(rt.p_delta)})`);
  scheda(s, 7.4, 3.85, 5.33, 2.6, null, "Attenzione: distorsione da pre-test",
    "La data del 2000 viene dalla letteratura e dal grafico. Scegliere la data guardando i dati e poi testarla come se fosse fissata prima **gonfia la significatività**. Serve un test che cerchi la data: Andrews.", { size: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  fonte(s, "Inflazione attesa: AR(3) ricorsivo; errori standard di Newey-West.");
  s.addNotes(
`INSTABILITÀ (3 minuti)
Stessa regressione su tre periodi.
- 1953-1999: gamma = ${n2(R.tab_sotto[0].gamma)}, molto significativo. In parole: ogni 0,1 punti di inflazione mensile inattesa, il mercato rende circa ${n2(Math.abs(R.tab_sotto[0].gamma) / 10)} punti in meno nel mese.
- 2000-2020: gamma positivo (${n2(R.tab_sotto[1].gamma)}) ma non significativo.
- Dal 2021: solo ${R.tab_sotto[2].N} mesi, troppo pochi.
Test formale: si interagiscono tutti i regressori con una dummy che vale 1 dal 2000. Il test F su tutte le interazioni è il test di Chow (1960); il t su gamma' misura il cambiamento di gamma: +${n2(rt.delta).replace("−", "")}, p = ${pv(rt.p_delta)}. Significativo.
Ma attenzione alla distorsione da pre-test: abbiamo scelto il 2000 anche guardando i dati. Se cerco la data dove la differenza è massima e poi uso valori critici standard, troverò quasi sempre una "rottura". Il test di Andrews (prossima slide) tiene conto della ricerca.`);
}

// =============================================================================
// 21. ANDREWS (grafico nativo)
// =============================================================================
{
  const a = R.andrews;
  const s = nuovaSlide("CONTENUTO", "Instabilità", "Rottura con data ignota: il test di Andrews", "Il massimo dei test di Chow supera di molto il valore critico (slide saltabile)");
  s.addChart(pres.ChartType.scatter, [
    { name: "Anno", values: a.traiettoria.map((d) => anniDecimali(d.date)) },
    { name: "Statistica F per data candidata", values: a.traiettoria.map((d) => d.F) },
    { name: "Valore critico al 5% del sup-F", values: a.traiettoria.map(() => a.critico) },
  ], {
    x: 0.6, y: 1.7, w: 8.2, h: 4.85, ...assi, ...assiXY(1960, 2020, 10, 0, 25, 5), chartColors: [HEX.blu, HEX.ruggine],
    lineSize: 2, lineDataSymbol: "none", showLegend: true, legendPos: "t", valAxisLabelFormatCode: "0",
    showValAxisTitle: true, valAxisTitle: "Statistica F",
  });
  statistica(s, 9.15, 1.6, 3.58, n1(a.supF), `sup-F a ${meseIt(a.data)}; valore critico al 5%: ${n1(a.critico)}; p ${a.p < 0.001 ? "< 0,001" : "= " + n3(a.p)}`);
  scheda(s, 9.15, 3.95, 3.58, 2.5, null, "Come funziona", "Test di Chow per ogni data nel 70% centrale del campione; si prende il **massimo**. I valori critici sono più alti di quelli di F (Andrews, 1993).", { size: 14 });
  fonte(s, "Stabilità di intercetta, β e γ; covarianza di Newey-West; 15% del campione escluso a ciascun estremo (strucchange::Fstats).");
  s.addNotes(
`ANDREWS (3 minuti; saltabile)
Il test sup-F di Andrews (1993) non fissa la data: calcola il test di Chow per ogni data candidata nel 70% centrale del campione (si esclude il 15% iniziale e finale, dove ci sono troppo pochi dati per stimare due regimi) e prende il massimo.
Il massimo di tante statistiche F non ha una distribuzione F: i valori critici sono più alti (tabulati da Andrews). Qui il valore critico al 5% è ${n1(a.critico)}.
Risultato: massimo ${n1(a.supF)} a ${meseIt(a.data)}, p ${a.p < 0.001 ? "< 0,001" : "= " + n3(a.p)}. La stabilità è rifiutata anche tenendo conto della ricerca della data.
Perché la data è il 1974 e non il 2000? Il test verifica TUTTI i coefficienti, intercetta compresa: la crisi del 1973-74 cambia soprattutto il rendimento medio. Inoltre la curva resta sopra il valore critico per decenni: una sola data di rottura è una semplificazione, la relazione cambia gradualmente.
In R: strucchange::Fstats con covarianza di Newey-West, poi sctest(type = "supF").`);
}

// =============================================================================
// 22. FINESTRE MOBILI (grafico nativo)
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Instabilità", "γ su finestre mobili di 10 anni", "Negativo per tutto il Novecento, vicino a zero intorno al 2000, poi positivo");
  const rr = R.rolling;
  s.addChart(pres.ChartType.scatter, [
    { name: "Anno", values: rr.map((d) => anniDecimali(d.date)) },
    { name: "γ stimato", values: rr.map((d) => d.gamma) },
    { name: "Intervallo al 95% (inferiore)", values: rr.map((d) => d.basso) },
    { name: "Intervallo al 95% (superiore)", values: rr.map((d) => d.alto) },
    { name: "Copertura completa (γ = 1)", values: rr.map(() => 1) },
  ], {
    x: 0.6, y: 1.7, w: 8.2, h: 4.85, ...assi, ...assiXY(1960, 2030, 10, -20, 15, 5), chartColors: [HEX.blu, HEX.banda, HEX.banda, HEX.ruggine],
    lineSize: 1.5, lineDataSymbol: "none", showLegend: true, legendPos: "t", valAxisLabelFormatCode: "0",
    showValAxisTitle: true, valAxisTitle: "γ (fine della finestra in ascissa)",
  });
  scheda(s, 9.15, 1.75, 3.58, 4.7, null, "Cautele", [
    "Finestre consecutive condividono **119 mesi su 120**: le oscillazioni brevi non vanno lette.",
    "Le bande sono **puntuali**, non per l'intera curva.",
    "Finestra corta = più reattiva ma più rumorosa.",
    "È un grafico **descrittivo**: i test sono Chow e Andrews.",
  ], { size: 14 });
  fonte(s, "Inflazione attesa: AR(3) ricorsivo; intervalli con errori standard di Newey-West.");
  s.addNotes(
`FINESTRE MOBILI (2 minuti)
Stimiamo gamma su finestre di 120 mesi che scorrono di un mese alla volta; in ascissa la fine della finestra.
Lettura: gamma è negativo per tutta la seconda metà del Novecento, con un minimo di ${n1(Math.min(...rr.map((d) => d.gamma)))} nella finestra che termina nel ${rr.reduce((m, d) => (d.gamma < m.gamma ? d : m)).date.slice(0, 4)}; risale verso zero intorno al 2000 e diventa positivo nel decennio successivo. L'ultima stima è ${n2(rr[rr.length - 1].gamma)}.
Tre cautele da dire esplicitamente:
1) due finestre consecutive condividono 119 mesi su 120: le stime sono fortemente correlate e i piccoli zig-zag non significano nulla;
2) le bande sono intervalli puntuali: non dicono con che probabilità l'intera curva sta dentro;
3) la lunghezza della finestra è un compromesso tra reattività e rumore.
È descrittivo; i test formali sono quelli delle due slide precedenti.`);
}

// =============================================================================
// 23. INFLAZIONE BUONA E CATTIVA
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Instabilità", "Perché il segno cambia", "Conta che cosa l'inflazione segnala sulla crescita reale");
  scheda(s, 0.6, 1.75, 5.95, 2.75, null, "Inflazione \"cattiva\": shock di offerta", [
    "Petrolio, catene di fornitura: prezzi su, produzione giù.",
    "Margini compressi, banca centrale che alza i tassi.",
    "**Cattiva notizia** per le azioni: γ < 0. Anni Settanta; in parte 2021-22.",
  ], { size: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  scheda(s, 6.78, 1.75, 5.95, 2.75, null, "Inflazione \"buona\": domanda", [
    "Economia in espansione: prezzi su insieme alla crescita.",
    "Utili attesi in aumento.",
    "**Buona notizia** per le azioni: γ > 0. Primi anni Duemila.",
  ], { size: 15, fill: "E6F0FB", coloreTitolo: C.accent2 });
  elenco(s, [
    "**Boons, Duarte, de Roon e Szymanowska (2020):** il prezzo del rischio d'inflazione cambia segno nei primi anni Duemila, quando cambia il legame tra inflazione e crescita futura.",
    "**Cieslak e Pflueger (2023):** rassegna sull'inflazione \"buona\" (domanda) e \"cattiva\" (offerta) nei prezzi delle attività.",
    "**Campbell, Pflueger e Viceira (2020):** lo stesso cambiamento spiega perché dai primi anni Duemila azioni e titoli di Stato si muovono in direzioni opposte.",
  ], 0.6, 4.7, 12.13, 1.9, 15);
  s.addNotes(
`INFLAZIONE BUONA E CATTIVA (3 minuti)
Spiegazione economica del cambio di segno.
Inflazione da offerta (shock petroliferi, catene di fornitura): i prezzi salgono mentre la produzione scende, i margini delle imprese si comprimono e la banca centrale alza i tassi. Cattiva notizia per le azioni: gamma negativo. È il caso degli anni Settanta.
Inflazione da domanda: l'economia si espande, i prezzi salgono con la crescita. Buona notizia: gamma positivo. È il caso dei primi anni Duemila.
Boons, Duarte, de Roon e Szymanowska (2020, JFE) mostrano che il premio per il rischio d'inflazione nelle azioni cambia segno nei primi anni Duemila, perché cambia la relazione tra inflazione e crescita futura dei consumi.
Cieslak e Pflueger (2023, Annual Review) organizzano la letteratura proprio intorno a questa distinzione.
Collegamento interessante per gli studenti: Campbell, Pflueger e Viceira (2020, JPE) spiegano con lo stesso cambiamento macroeconomico perché la correlazione tra azioni e titoli di Stato è passata da positiva a negativa intorno al 2000; nel 2022 azioni e obbligazioni sono scese insieme, segno del ritorno dell'inflazione "cattiva".
Il 2021-22 è misto: domanda forte dopo la pandemia e shock di offerta (energia, catene di fornitura).`);
}

// =============================================================================
// 24. IPOTESI PROXY
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Perché?", "Una variabile omessa: l'ipotesi proxy", "Controllando per la crescita futura, β passa praticamente a zero");
  riquadroFormule(s, [
    "Modello lungo:  R_t = α + β·EI_t + γ·UI_t + δ·g_t + ε_t",
    "Ausiliaria:  g_t = c + θ_β·EI_t + θ_γ·UI_t + e_t",
    "β_{corto} = β_{lungo} + δ · θ_β",
  ], 0.6, 1.75, 6.4, 2.45, 19, "Formula della variabile omessa");
  elenco(s, [
    "**δ > 0:** le azioni salgono con la crescita.",
    "**$θ_β$ < 0:** inflazione attesa alta, crescita bassa.",
    "Il prodotto è negativo: la relazione con l'inflazione è in parte **spuria**.",
  ], 0.6, 4.4, 6.4, 1.7, 15);
  tabella(s, ["", "Modello corto", "Modello lungo", "θ", "δ·θ"],
    ovb.map((d) => [d.Coefficiente, n2(d["Modello corto"]), n2(d["Modello lungo"]), n2(d.theta), n2(d["delta x theta"])]),
    7.3, 1.75, 5.43, { colW: [1.63, 1.0, 1.0, 0.8, 1.0], rowH: 0.55, size: 14, evidenzia: (i, j) => i === 0 && j === 2 });
  paragrafo(s, `δ = ${n2(R.proxy.delta)} (e.s. ${n2(R.proxy.se_delta)}); R² da ${n2(R.proxy.R2_base)} a ${n2(R.proxy.R2_proxy)}. Crescita = produzione industriale nei 12 mesi successivi.`, 7.3, 3.6, 5.43, 0.9, { size: 14, color: C.accent6 });
  scheda(s, 7.3, 4.55, 5.43, 1.9, null, "Attenzione", "La crescita **futura** non è nota quando si investe: la regressione **spiega** la relazione, non dà una strategia.", { size: 15, fill: "FBEDE6", coloreTitolo: C.accent1 });
  s.addNotes(
`IPOTESI PROXY (4 minuti)
Fama (1981): l'inflazione è una proxy della crescita futura. In termini econometrici: una variabile omessa.
Formula della variabile omessa (scriverla): se il modello vero contiene la crescita g con coefficiente delta e la omettiamo, il coefficiente del modello corto è quello del lungo più delta per theta, dove theta è il coefficiente dell'inflazione nella regressione ausiliaria di g sui regressori inclusi. Con le stime OLS sullo stesso campione l'identità vale esattamente.
Numeri:
- delta = ${n2(R.proxy.delta)}: un punto di crescita della produzione nei 12 mesi successivi si associa a un rendimento mensile più alto di ${n2(R.proxy.delta)} punti; molto significativo.
- theta_beta = ${n2(ovb[0].theta)}: un'inflazione attesa più alta anticipa una crescita molto più bassa.
- Il prodotto ${n2(ovb[0]["delta x theta"])} spiega quasi tutta la differenza tra beta corto (${n2(ovb[0]["Modello corto"])}) e lungo (${n2(ovb[0]["Modello lungo"])}).
- Per gamma la variazione è minore: da ${n2(ovb[1]["Modello corto"])} a ${n2(ovb[1]["Modello lungo"])}.
Conclusione: la relazione negativa con l'inflazione ATTESA è quasi tutta spiegata dalla crescita futura, come prevede Fama. Per l'inflazione inattesa resta una parte non spiegata.
Avvertenza: la crescita futura non è nota quando si investe; serve a capire, non a investire.`);
}

// =============================================================================
// 25. ORIZZONTE (grafico nativo combinato)
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Perché?", "L'orizzonte conta", "Allungando l'orizzonte la pendenza si avvicina a zero, ma resta lontana da 1 (slide saltabile)");
  const cat = hor.map((d) => `${d["Orizzonte (mesi)"]} ${d["Orizzonte (mesi)"] === 1 ? "mese" : "mesi"}`);
  s.addChart([
    { type: pres.ChartType.bar, data: [{ name: "Pendenza stimata", labels: cat, values: hor.map((d) => d.Pendenza) }], options: { chartColors: [HEX.blu], barGapWidthPct: 60, showValue: true, dataLabelFormatCode: "0.00", dataLabelPosition: "outEnd", dataLabelFontSize: 12, dataLabelColor: HEX.inchiostro, dataLabelFontFace: "+mn-lt" } },
    { type: pres.ChartType.line, data: [{ name: "Protezione completa (pendenza 1)", labels: cat, values: hor.map(() => 1) }], options: { chartColors: [HEX.ruggine], lineSize: 2, lineDataSymbol: "none" } },
  ], {
    x: 0.6, y: 1.7, w: 6.8, h: 4.85, ...assi, showLegend: true, legendPos: "t",
    valAxisMinVal: -1.5, valAxisMaxVal: 1.5, valAxisLabelFormatCode: "0.0",
  });
  tabella(s, ["Orizzonte", "Pendenza (e.s.)", "Periodi indip."],
    hor.map((d, i) => [cat[i], cse(d.Pendenza, d.se), String(d["Periodi indipendenti"])]),
    7.75, 1.75, 4.98, { colW: [1.5, 1.98, 1.5], rowH: 0.5, size: 14 });
  elenco(s, [
    "**Boudoukh e Richardson (1993)**, con due secoli di dati: a 5 anni la pendenza è positiva, ma meno di 1.",
    "Nel nostro campione resta negativa; nell'esercizio 7 è negativa nel 1953-89 e positiva dal 1990.",
    `A 60 mesi ci sono solo **${hor[3]["Periodi indipendenti"]} periodi indipendenti**: stime molto imprecise.`,
  ], 7.75, 4.4, 4.98, 2.1, 14);
  fonte(s, "Rendimento nominale cumulato su h mesi regredito sull'inflazione cumulata; errori di Newey-West con almeno 1,5·h ritardi.");
  s.addNotes(
`ORIZZONTE (3 minuti; saltabile)
Tutte le spiegazioni viste riguardano soprattutto il breve periodo. Che succede su orizzonti lunghi?
Regrediamo il rendimento nominale cumulato su h mesi sull'inflazione cumulata sugli stessi mesi. Pendenza 1 = protezione completa.
Risultati: a 1 mese ${n2(hor[0].Pendenza)}, a 12 mesi ${n2(hor[1].Pendenza)}, a 36 mesi ${n2(hor[2].Pendenza)}, a 60 mesi ${n2(hor[3].Pendenza)}. La pendenza si avvicina a zero ma resta negativa e lontana da 1.
Boudoukh e Richardson (1993, AER), con due secoli di dati, trovano pendenze positive a 5 anni; come riassumono Cieslak e Pflueger (2023), la crescita dei rendimenti nominali è comunque meno che proporzionale, quindi i rendimenti reali restano più bassi con inflazione alta.
Perché i risultati differiscono? Il campione. Nell'esercizio 7 la pendenza a 60 mesi è negativa nel 1953-1989 e positiva dal 1990.
Problema econometrico chiave: con finestre sovrapposte di 60 mesi su 74 anni ci sono solo ${hor[3]["Periodi indipendenti"]} periodi indipendenti. Le osservazioni sovrapposte non aggiungono informazione; gli errori standard, corretti per la sovrapposizione (Newey-West con almeno h ritardi), sono ampi.`);
}

// =============================================================================
// 26. SETTORI (scatter nativo)
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Applicazioni", "Settori: la prova fuori campione del 2021-22", "L'energia, unico settore con γ positivo fino al 2020, ha dominato il 2021-22");
  const daEtichettare = new Set(["Enrgy", "Utils", "Money", "Durbl", "Telcm", "BusEq", "Shops"]);
  const pts = [...R.tab_ind].sort((a, b) => a.gamma - b.gamma);
  s.addChart(pres.ChartType.scatter, [
    { name: "X", values: pts.map((d) => d.gamma) },
    { name: "Settori", values: pts.map((d) => d.reale_2021_22), labels: pts.map((d) => (daEtichettare.has(d.codice) ? d.Settore : "")) },
  ], {
    x: 0.6, y: 1.7, w: 7.6, h: 4.85, ...assi, ...assiXY(-3, 2, 1, -60, 150, 30), lineSize: 0, lineDataSymbolSize: 9, chartColors: [HEX.blu], showLegend: false,
    showLabel: true, dataLabelFormatScatter: "custom", dataLabelPosition: "r", dataLabelFontSize: 12, dataLabelColor: HEX.inchiostro,
    showValAxisTitle: true, valAxisTitle: "Rendimento reale 2021-22 (%)",
    showCatAxisTitle: true, catAxisTitle: "γ stimato 1953-2020",
    valAxisLabelFormatCode: "0",
  });
  tabella(s, ["Correlazione", "Valore", "p"], [
    ["Pearson", n2(R.cor_ind.pearson), pv(R.p_cor.pearson)],
    ["Spearman (ranghi)", n2(R.cor_ind.spearman), pv(R.p_cor.spearman)],
    ["Spearman senza energia", n2(R.cor_ind.spearman_senza_energia), pv(R.p_cor.spearman_senza_energia)],
  ], 8.5, 1.75, 4.23, { colW: [2.23, 1.0, 1.0], rowH: 0.5, size: 14 });
  scheda(s, 8.5, 3.95, 4.23, 2.5, null, "Un'osservazione influente", `Energia: γ = ${n2(ind.Enrgy.gamma)} (e.s. ${n2(ind.Enrgy.se)}), rendimento reale ${n1(ind.Enrgy.reale_2021_22)}%. Da sola crea la correlazione di Pearson; senza, la relazione sparisce.`, { size: 14, fill: "FBEDE6", coloreTitolo: C.accent1 });
  fonte(s, `Inflazione cumulata 2021-22: ${n1(R.infl_cum)}%; mercato ${n1(R.mercato_2021_22)}% reale. Etichette per 7 settori su 12; elenco completo nelle note.`);
  s.addNotes(
`SETTORI (4 minuti)
Il mercato non protegge, ma forse alcuni settori sì. Esperimento fuori campione: stimiamo gamma per i 12 settori di Ken French con i dati fino al 2020, poi guardiamo i rendimenti reali del 2021-22, quando l'inflazione cumulata è stata del ${n1(R.infl_cum)}% e il mercato ha perso il ${n1(Math.abs(R.mercato_2021_22))}% reale.
Valori per settore (gamma 1953-2020; rendimento reale 2021-22):
${R.tab_ind.map((d) => `- ${d.Settore}: ${n2(d.gamma)}; ${n1(d.reale_2021_22)}%`).join("\n")}
L'energia è l'unico settore con gamma positivo, anche se non significativo, ed è stato di gran lunga il migliore.
Pearson ${n2(R.cor_ind.pearson)} (p ${pv(R.p_cor.pearson)}): sembra un grande successo. Ma Spearman, sui ranghi, è ${n2(R.cor_ind.spearman)} (p ${pv(R.p_cor.spearman)}); senza l'energia ${n2(R.cor_ind.spearman_senza_energia)}.
Lezione di metodo: un'osservazione influente può costruire da sola una correlazione. Fuori dall'energia, la sensibilità storica non ha previsto nulla. E un solo episodio con 12 settori è un caso interessante, non una prova.`);
}

// =============================================================================
// 27. CHE COSA PROTEGGE
// =============================================================================
{
  const s = nuovaSlide("CONTENUTO", "Applicazioni", "Che cosa protegge davvero?", "Oltre le azioni: quello che dice la letteratura");
  const ae = R.area_euro;
  const voci = [
    ["Titoli indicizzati", "TIPS, BTP€i (inflazione dell'area euro), BTP Italia (inflazione italiana): proteggono per costruzione, salvo rischio di credito e liquidità."],
    ["Materie prime", "Gorton e Rouwenhorst (2006): future correlati positivamente con l'inflazione. Neville et al. (2021): nelle fasi di inflazione USA in forte aumento circa **+14%** reale annuo; un portafoglio 60/40 circa **−6%**."],
    ["Settore energetico", `Unico con γ positivo nel nostro campione e migliore nel 2021-22 (${n1(ind.Enrgy.reale_2021_22)}% reale), ma con stime imprecise.`],
    ["Area euro (esercizio 5)", `Dal ${ae.inizio.slice(0, 4)}: rendimento reale a 12 mesi −${n2(Math.abs(ae.pendenza))} punti per punto di inflazione (p = ${pv(ae.p)}); USA nello stesso periodo ${n2(ae.pendenza_us)} (p = ${pv(ae.p_us)}).`],
  ];
  voci.forEach(([tit, txt], i) => {
    const col = i % 2, riga = Math.floor(i / 2);
    scheda(s, 0.6 + col * 6.17, 1.75 + riga * 2.42, 5.96, 2.2, i + 1, tit, txt, { size: 15 });
  });
  s.addNotes(
`CHE COSA PROTEGGE (3 minuti)
Domanda frequente degli studenti: "allora che cosa compro?" Risposta da economisti, non da consulenti:
1) Titoli indicizzati all'inflazione: proteggono per costruzione. In Italia i BTP€i (indicizzati all'HICP dell'area euro) e i BTP Italia (all'inflazione italiana FOI). Restano rischio di credito e di liquidità.
2) Materie prime: Gorton e Rouwenhorst (2006) trovano che i future sulle materie prime sono correlati positivamente con inflazione attesa, inattesa e variazioni dell'attesa. Neville, Draaisma, Funnell, Harvey e Van Hemert (2021, JPM) studiano le fasi di inflazione USA in forte aumento: materie prime circa +14% reale annuo, portafoglio 60% azioni e 40% obbligazioni circa −6%.
3) Il settore energetico, come visto, ma con molta cautela statistica.
4) Area euro (esercizio 5): rendimento azionario reale a 12 mesi più basso di ${n2(Math.abs(ae.pendenza))} punti per punto di inflazione, significativo; negli USA nello stesso periodo stima vicina a zero. Attenzione alle finestre sovrapposte: servono errori HAC con almeno 12 ritardi (qui 18).
Chiudere: nessuna attività protegge gratis; chi porta rischio d'inflazione chiede un premio, la cui dimensione varia nel tempo (Bekaert e Wang 2010).`);
}

// =============================================================================
// 28. COSA PORTARE A CASA
// =============================================================================
{
  const s = nuovaSlide("CHIUSURA", "Applicazioni", "Cosa portare a casa", "Sei messaggi, tre di economia e tre di metodo");
  const msg = [
    ["Niente protezione", "Su 70 anni di dati USA la copertura completa è rifiutata; il segno negativo è significativo solo in alcuni periodi."],
    ["Aspettative non osservate", "Tassi, modelli e sondaggi sono misure rumorose: l'errore di misura distorce entrambi i coefficienti."],
    ["Inferenza robusta", "Con le serie storiche servono errori di Newey-West e test di Wald congiunti."],
    ["Relazione instabile", "Il segno cambia nel tempo: conta se l'inflazione viene dall'offerta o dalla domanda."],
    ["Variabile omessa", "Il segno negativo dipende in buona parte dalla crescita futura (Fama, 1981)."],
    ["Fuori campione", "Le stime storiche vanno messe alla prova, e le correlazioni controllate contro le osservazioni influenti."],
  ];
  msg.forEach(([tit, txt], i) => {
    const col = i % 3, riga = Math.floor(i / 3);
    scheda(s, 0.6 + col * 4.1, 1.75 + riga * 2.42, 3.85, 2.2, i + 1, tit, txt, { size: 14, fill: "2B4A73", coloreTitolo: "FFFFFF", coloreTesto: "E6EDF3" });
  });
  s.addNotes(
`COSA PORTARE A CASA (2 minuti)
Riprendere i sei messaggi: i primi tre di economia (niente protezione; relazione instabile legata al tipo di inflazione; ruolo della crescita futura) e tre di metodo (variabili non osservate e errore di misura; inferenza robusta; verifica fuori campione e osservazioni influenti).
Esercizi per casa (nelle note, con soluzioni in R/03_soluzioni_esercizi.R):
1) replica del campione di Fama e Schwert 1953-1971;
2) sensibilità all'ordine del modello AR;
3) inflazione di fondo (CPI core);
4) orizzonte annuale: Michigan contro T-bill;
5) area euro con i fattori europei di Ken French;
6) errore di misura con beta = gamma (Monte Carlo);
7) orizzonti lunghi per sottoperiodo.
Domande finali. Ricordare dove trovare note, codice e dati.`);
}

// =============================================================================
// 29-30. RIFERIMENTI
// =============================================================================
function slideRiferimenti(titolo, colonne, nota) {
  const s = nuovaSlide("CONTENUTO", "Riferimenti", titolo, null);
  colonne.forEach(([intestazione, voci], i) => {
    const x = 0.6 + i * 6.17;
    s.addText(intestazione, { x, y: 1.2, w: 5.96, h: 0.45, fontFace: "Calibri", fontSize: 16, bold: true, color: C.accent1, isTextBox: true, margin: 0 });
    const runs = [];
    voci.forEach((v, j) => {
      const parti = ricco(v, { fontSize: 12, color: C.text1 });
      parti[0].options.paraSpaceAfter = 6;
      if (j < voci.length - 1) parti[parti.length - 1].options.breakLine = true;
      runs.push(...parti);
    });
    s.addText(runs, { x, y: 1.7, w: 5.96, h: 5.1, valign: "top", fontFace: "Calibri", isTextBox: true, margin: 0 });
  });
  s.addNotes(nota);
}
slideRiferimenti("Riferimenti (1/2)", [
  ["Lavori fondamentali", [
    "Bodie, Z. (1976). Common stocks as a hedge against inflation. *Journal of Finance*, 31(2), 459-470.",
    "Boudoukh, J., & Richardson, M. (1993). Stock returns and inflation: A long-horizon perspective. *American Economic Review*, 83(5), 1346-1355.",
    "Fama, E. F. (1975). Short-term interest rates as predictors of inflation. *American Economic Review*, 65(3), 269-282.",
    "Fama, E. F. (1981). Stock returns, real activity, inflation, and money. *American Economic Review*, 71(4), 545-565.",
    "Fama, E. F., & Schwert, G. W. (1977). Asset returns and inflation. *Journal of Financial Economics*, 5(2), 115-146.",
    "Feldstein, M. (1980). Inflation and the stock market. *American Economic Review*, 70(5), 839-847.",
    "Fisher, I. (1930). *The Theory of Interest*. Macmillan.",
    "Geske, R., & Roll, R. (1983). The fiscal and monetary linkage between stock returns and inflation. *Journal of Finance*, 38(1), 1-33.",
    "Modigliani, F., & Cohn, R. A. (1979). Inflation, rational valuation and the market. *Financial Analysts Journal*, 35(2), 24-44.",
    "Nelson, C. R. (1976). Inflation and rates of return on common stocks. *Journal of Finance*, 31(2), 471-483.",
  ]],
  ["Sviluppi successivi e recenti", [
    "Bekaert, G., & Wang, X. (2010). Inflation risk and the inflation risk premium. *Economic Policy*, 25(64), 755-806.",
    "Berg, F., Kölbel, J. F., Pavlova, A., & Rigobon, R. (2022, rev. 2024). ESG confusion and stock returns: Tackling the problem of noise. NBER WP 30562.",
    "Boons, M., Duarte, F., de Roon, F., & Szymanowska, M. (2020). Time-varying inflation risk and stock returns. *Journal of Financial Economics*, 136(2), 444-470.",
    "Campbell, J. Y., Pflueger, C., & Viceira, L. M. (2020). Macroeconomic drivers of bond and equity risks. *Journal of Political Economy*, 128(8), 3148-3185.",
    "Campbell, J. Y., & Vuolteenaho, T. (2004). Inflation illusion and stock prices. *American Economic Review*, 94(2), 19-23.",
    "Cieslak, A., & Pflueger, C. (2023). Inflation and asset returns. *Annual Review of Financial Economics*, 15, 433-448.",
    "Gorton, G., & Rouwenhorst, K. G. (2006). Facts and fantasies about commodity futures. *Financial Analysts Journal*, 62(2), 47-68.",
    "Neville, H., Draaisma, T., Funnell, B., Harvey, C. R., & Van Hemert, O. (2021). The best strategies for inflationary times. *Journal of Portfolio Management*, 47(8), 8-37.",
  ]],
].map(([h, v]) => [h, v.map((x) => x.replace(/\*([^*]+)\*/g, "$1"))]),
`RIFERIMENTI (non da presentare)
Per prepararsi, in ordine di priorità: Fama e Schwert (1977), la parte sulle azioni; Fama (1981); Cieslak e Pflueger (2023), rassegna breve; Boons et al. (2020), introduzione e figure.
Per le domande: Modigliani e Cohn (1979), Feldstein (1980), Geske e Roll (1983), Boudoukh e Richardson (1993), Ang, Bekaert e Wei (2007).`);
slideRiferimenti("Riferimenti (2/2)", [
  ["Metodi", [
    "Andrews, D. W. K. (1993). Tests for parameter instability and structural change with unknown change point. *Econometrica*, 61(4), 821-856.",
    "Ang, A., Bekaert, G., & Wei, M. (2007). Do macro variables, asset markets, or surveys forecast inflation better? *Journal of Monetary Economics*, 54(4), 1163-1212.",
    "Chow, G. C. (1960). Tests of equality between sets of coefficients in two linear regressions. *Econometrica*, 28(3), 591-605.",
    "Mincer, J., & Zarnowitz, V. (1969). The evaluation of economic forecasts. In J. Mincer (Ed.), *Economic Forecasts and Expectations*. NBER.",
    "Newey, W. K., & West, K. D. (1987). A simple, positive semi-definite, heteroskedasticity and autocorrelation consistent covariance matrix. *Econometrica*, 55(3), 703-708.",
    "Newey, W. K., & West, K. D. (1994). Automatic lag selection in covariance matrix estimation. *Review of Economic Studies*, 61(4), 631-653.",
    "Stock, J. H., & Watson, M. W. *Introduction to Econometrics*. Pearson (regressione con serie storiche; effetti causali dinamici).",
    "Wooldridge, J. M. *Introductory Econometrics: A Modern Approach*. Cengage (capitoli 10-12).",
  ]],
  ["Dati e software", [
    "Kenneth R. French Data Library: mba.tuck.dartmouth.edu/pages/faculty/ken.french/data_library.html",
    "FRED, Federal Reserve Bank of St. Louis: fred.stlouisfed.org (CPIAUCSL, MICH, INDPRO, CPILFESL, CP0000EZ19M086NEST, EXUSEU).",
    "University of Michigan, Surveys of Consumers (serie MICH su FRED).",
    "ALFRED, archivio delle versioni storiche dei dati: alfred.stlouisfed.org",
    "Pacchetti R: frenchdata, quantmod (≥ 0.4.29), sandwich, lmtest, car, strucchange, ggplot2, dplyr.",
    "Materiale del seminario: note della lezione (lezione.html), codice in R/ ed esercizi con soluzioni (R/03_soluzioni_esercizi.R).",
  ]],
].map(([h, v]) => [h, v.map((x) => x.replace(/\*([^*]+)\*/g, "$1"))]),
`RIFERIMENTI DI METODO E DATI (non da presentare)
Manuali per ripassare: Wooldridge, capitoli 10-12 (serie storiche e autocorrelazione); Stock e Watson, capitoli sulla regressione con serie storiche e sugli effetti causali dinamici (errori HAC).`);

// ---- Scrittura e rifinitura del file -------------------------------------------------
// 1. pptxgenjs scrive i colori di Office nel tema: li sostituiamo con quelli del deck.
// 2. Per un paragrafo con più run pptxgenjs scrive una <a:pPr> per ogni run: si tiene
//    solo la prima (quella con l'elenco puntato), come prevede lo schema OOXML.
// 3. Si corregge un attributo dei grafici che PowerPoint segnalerebbe come da riparare.
async function applicaTema(file, tema) {
  const JSZip = require(require.resolve("jszip", { paths: [require.resolve("pptxgenjs")] }));
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const parte = "ppt/theme/theme1.xml";
  const slot = ["dk1", "lt1", "dk2", "lt2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"];
  const schema = `<a:clrScheme name="${tema.name}">` + slot.map((k) => `<a:${k}><a:srgbClr val="${tema.colors[k]}"/></a:${k}>`).join("") + "</a:clrScheme>";
  let xml = await zip.file(parte).async("string");
  xml = xml.replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => schema)
    .replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, (_, testa) => `${testa}${tema.name}"`);
  zip.file(parte, xml, { createFolders: false });
  for (const nome of Object.keys(zip.files)) {
    if (zip.files[nome].dir) { delete zip.files[nome]; continue; }
    if (!nome.endsWith(".xml")) continue;
    const x = await zip.file(nome).async("string");
    let y = x.replaceAll('<c:crossesAt val="autoZero"/>', '<c:crosses val="autoZero"/>');
    if (nome.startsWith("ppt/slides/slide")) {
      y = y.replace(/<a:p>([\s\S]*?)<\/a:p>/g, (_, interno) => {
        let prima = true;
        const pulito = interno.replace(/<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*>[\s\S]*?<\/a:pPr>/g, (pp) => {
          if (prima) { prima = false; return pp; }
          return "";
        });
        return `<a:p>${pulito}</a:p>`;
      });
    }
    if (y !== x) zip.file(nome, y, { createFolders: false });
  }
  for (const nome of Object.keys(zip.files)) if (zip.files[nome].dir) delete zip.files[nome];
  fs.writeFileSync(file, await zip.generateAsync({ type: "nodebuffer", compression: "DEFLATE" }));
}

pres.writeFile({ fileName: FILE_OUT })
  .then(() => applicaTema(FILE_OUT, TEMA))
  .then(() => console.log(`Scritto ${FILE_OUT}`));
