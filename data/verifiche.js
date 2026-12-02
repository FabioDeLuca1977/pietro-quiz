// ============================================================
//  data/verifiche.js
//  «Verifiche in arrivo»: in cima alla home, una scheda per ogni verifica
//  o interrogazione, con il ripasso e gli esercizi in ordine.
//  - date: il giorno della verifica (la scheda sparisce il giorno dopo);
//    senza date resta finché non si toglie da qui
//  - steps: passi in ordine; items = id di data/ripasso.js, tests = id dei quiz
// ============================================================

window.VERIFICHE = [
  {
    id:      "fis-cap2",
    subject: "fisica",
    date:    "2026-12-03",
    title:   "Fisica: capitolo 2",
    what:    "La misura di una grandezza: studiare fino a p. 59; esercizi p. 73 n. 19, 20, 26, 29",
    when:    "per giovedì 3 dicembre",
    steps: [
      { k: "1 · Scorri le slide", d: "Una idea alla volta, con la domanda ✋",
        items: ["fis-slide-m1"] },
      { k: "2 · Con il tutor", d: "Studia con lui un pezzo alla volta, oppure fatti interrogare",
        items: ["fis-interr-m1"] },
      { k: "Sul libro", d: "Esercizi di p. 73: n. 19, 20, 26 e 29." }
    ]
  },
  {
    id:      "ita-nomi",
    subject: "italiano",
    date:    "2026-12-03",
    title:   "Grammatica: nomi concreti e astratti",
    what:    "La grammatica bella A, § 2.2, pp. 241-243; esercizi p. 243 n. 9, 10, 11 e 13",
    when:    "per giovedì 3 dicembre",
    steps: [
      { k: "1 · La scheda", d: "La regola del libro in 8 schermate, poi i suggerimenti per gli esercizi",
        items: ["gram-nomi-ca"] },
      { k: "Sul libro", d: "Esercizi di p. 243: n. 9, 10, 11 e 13." }
    ]
  },
  {
    id:      "en-wordlist",
    subject: "inglese",
    date:    "2026-12-04",
    title:   "Inglese: word list",
    what:    "Studiare e completare la word list di p. 146 (tradurre i vocaboli) + esercizio n. 1",
    when:    "per venerdì 4 dicembre",
    steps: [
      { k: "Sul libro", d: "Word list di p. 146: scrivi la traduzione di ogni parola, poi fai l'esercizio 1. Ripeti le parole a voce: copri la colonna dell'italiano e prova a dirle." }
    ]
  },
  {
    id:      "sto-cap5-6",
    subject: "storia",
    title:   "Storia: capitoli 5 e 6",
    what:    "Minoici, Micenei, Medioevo ellenico, Grecia delle poleis. Assegnate: pp. 132-142 e 158-165",
    when:    "data della verifica da fissare",
    steps: [
      { k: "1 · La sintesi", d: "Tutto in breve, con 3 domande a voce per ogni parte",
        items: ["sto-sintesi-html", "sto-sintesi-pdf"] },
      { k: "2 · Le slide", d: "Una idea alla volta",
        items: ["sto-slide-5"] },
      { k: "3 · Con il tutor", d: "Studia con lui un pezzo alla volta, poi fatti interrogare",
        items: ["sto-interr-5"] }
    ]
  },
  {
    id:      "arte-creta",
    subject: "arte",
    date:    "2026-12-04",
    title:   "Interrogazione di arte",
    what:    "Arte cicladica e cretese, pp. 48-55 senza Micene; ripassare l'arte egizia (pp. 20-36)",
    when:    "venerdì 4 dicembre, prima ora",
    steps: [
      { k: "1 · Leggi la sintesi", d: "Un blocco alla volta, con le 3 domande a voce alla fine di ogni parte",
        items: ["arte-mappa-html", "arte-mappa-pdf", "arte-sintesi-html", "arte-sintesi-pdf"] },
      { k: "2 · Con il tutor", d: "Studia con lui un pezzo alla volta, poi fatti interrogare. Allenati a presentare un'opera: titolo, data, materiale, che cosa rappresenta, come è fatta",
        items: ["arte-tutor"] },
      { k: "Sul libro", d: "pp. 48-54 da studiare; pp. 20-36 da ripassare. Porta il materiale da disegno e completa il pentagono nella Tavola 01 (p. 50, lato 5 cm)." }
    ]
  },
  {
    id:      "sci-chimica",
    subject: "scienze",
    date:    "2026-12-01",
    title:   "Interrogazione di chimica",
    what:    "Separazione, trasformazioni fisiche e chimiche, teorie della materia (prof Flaccavento)",
    when:    "iniziata venerdì 20 novembre; martedì 24 «ripassare per l'interrogazione»",
    steps: [
      { k: "1 · La mappa", d: "Il video di 45 secondi e la sintesi a piccoli passi letta tutta di seguito",
        items: ["chim-v1", "chim-pdf-1", "chim-html"] },
      { k: "2 · Studia", d: "Il programma completo, un blocco alla volta, con la domanda ✋ alla fine di ogni blocco",
        items: ["chim-pdf-2"] },
      { k: "3 · Ripassa a slide", d: "Quattro lezioni, una per argomento",
        items: ["chim-l1", "chim-l2", "chim-l3", "chim-l4"] },
      { k: "4 · Verificati", d: "Un test per parte, i problemi, poi la prova mista con domande sempre nuove",
        tests: ["chim-fisiche", "chim-chimiche", "chim-problemi", "chim-verifica", "materia-cap2-problemi"] },
      { k: "5 · Con il tutor", d: "Studia con lui un pezzo alla volta, dall'inizio alla fine; poi fatti interrogare. Rifallo nei giorni prima: ti dice che cosa è migliorato",
        items: ["chim-interr"] },
      { k: "Sul libro", d: "Ripassa p. 40-63 e studia p. 76-88; esercizi p. 99 n. 24 e 25, copiando i testi." }
    ]
  },
  {
    id:      "mat-criteri",
    subject: "matematica",
    title:   "Interrogazione di geometria",
    what:    "Assiomi e criteri di congruenza",
    when:    "venerdì 13 novembre, ore 10",
    date:    "2026-11-13",
    steps: [
      { k: "1 · Capisci",   d: "Le spiegazioni con i disegni e le animazioni",
        items: ["cri-1", "cri-4", "ass-1", "ass-4"] },
      { k: "2 · Studia",    d: "Un assioma per schermata, poi le carte da girare e ChatGPT che ti interroga",
        items: ["html-1", "pdf-2"] },
      { k: "3 · Verificati", d: "Fai gli esercizi finché arrivi sopra l'80%",
        tests: ["assiomi-g1-enunciati", "assiomi-g1", "criteri-1", "criteri-2", "criteri-3", "bma-1"] }
    ]
  },
  {
    id:      "en-grammar",
    subject: "inglese",
    title:   "Grammar test",
    what:    "To be, have got, possessive 's, there is/are, articles, possessive pronouns, can, this/that/these/those",
    when:    "venerdì 27 novembre, ore 11",
    date:    "2026-11-27",
    steps: [
      { k: "1 · Le regole", d: "Una scheda per argomento: leggila, poi ripetila a voce senza guardare",
        items: ["en-gt-1", "en-gt-2"] },
      { k: "2 · Il quiz rossonero", d: "Come la verifica: scelta multipla, completa le frasi, riordina le parole con il verbo giusto",
        items: ["en-gt-3", "en-gt-4"] },
      { k: "Compiti (dal registro)", d: "Studiare le regole di p. 136 e fare tutti gli esercizi delle pp. 142-143." }
    ]
  },
  {
    id:      "en-verifica",
    subject: "inglese",
    title:   "Reading comprehension test",
    what:    "Test di comprensione del testo (prof Grossi)",
    when:    "venerdì 13 novembre, ore 11",
    date:    "2026-11-13",
    steps: [
      { k: "1 · Allenati a leggere", d: "Tre testi brevi: leggi, poi rispondi. Con il tasto 📄 riapri il testo",
        tests: ["en-read-1", "en-read-2", "en-read-3"] },
      { k: "2 · Ripassa la grammatica", d: "Le lezioni a slide: aiutano a capire i testi",
        items: ["en-l1", "en-l2", "en-l3", "en-l4"] },
      { k: "3 · Esercitati", d: "Un test per argomento, poi la verifica mista con domande sempre nuove",
        tests: ["en-be-have", "en-plurali", "en-possessivi", "en-present-simple", "en-avverbi", "en-continuous", "en-verifica"] },
      { k: "4 · Sul foglio", d: "Le schede da stampare e le soluzioni per correggerle",
        items: ["en-pdf-1", "en-pdf-2"] },
      { k: "Se servono: gli argomenti delle mappe", d: "Quantità, passato, futuro, comparativi, modali, present perfect, passivo",
        items: ["en-l5", "en-l6", "en-l7", "en-l8", "en-l9", "en-l10", "en-l11"] }
    ]
  },
  {
    id:      "ita-antologia",
    subject: "italiano",
    title:   "Interrogazione di antologia",
    what:    "Il testo narrativo (prof Remoli)",
    when:    "mercoledì 18 novembre",
    date:    "2026-11-18",
    steps: [
      { k: "1 · Leggi la sintesi", d: "La sintesi e il riassunto, anche nella versione spiegata semplice",
        items: ["ant-pdf-3", "ant-pdf-4", "ant-pdf-2", "ant-pdf-1"] },
      { k: "2 · Studia a slide", d: "Un argomento per lezione, con le definizioni del libro",
        items: ["ant-l0", "ant-l1", "ant-l2", "ant-l3", "ant-l4", "ant-l5", "ant-l6"] },
      { k: "3 · Verificati", d: "Un test per argomento, poi la prova mista con domande sempre nuove",
        tests: ["ant-modello", "ant-sequenze", "ant-spazio-personaggi", "ant-voce", "ant-parole", "ant-stili", "ant-verifica"] },
      { k: "Sul libro", d: "Ripassa i brani assegnati (p. 61, 69, 84, 96, 113) e gli esercizi di p. 12, 31, 72 e 118. In classe: «Una barca nel bosco» e «Il viaggiatore dalla voce profonda». Per lo stesso giorno, epica p. 95-96." }
    ]
  },
  {
    id:      "ita-verbi",
    subject: "italiano",
    title:   "Verifica di grammatica",
    what:    "I verbi (prof Remoli)",
    when:    "mercoledì 25 novembre, ore 8",
    date:    "2026-11-25",
    steps: [
      { k: "0 · Lo schema", d: "Tutto quello da sapere in 2 pagine: da qui si parte",
        items: ["gram-html-0", "gram-pdf-0", "gram-pdf-5"] },
      { k: "1 · Le tabelle", d: "Tutti i modi e i tempi di essere, avere e mangiare; i complementi con la loro domanda",
        items: ["gram-html-1", "gram-pdf-1", "gram-pdf-3", "gram-html-2", "gram-pdf-2"] },
      { k: "2 · Ridillo a voce", d: "ChatGPT ti chiede i tempi e li ridici corretti; alla fine la prova con il voto",
        items: ["gram-gpt-2", "gram-gpt-1"] },
      { k: "3 · Le altre cose da sapere", d: "Transitivi e intransitivi, la forma del verbo, impersonali e copulativi, i verbi di servizio, l'analisi del verbo: dal libro",
        items: ["gram-html-3", "gram-pdf-4"] },
      { k: "Da studiare (dal registro)", d: "Libro di grammatica: p. 141-143 (le forme del verbo) e p. 175-176. Nessun materiale della prof sul registro. Le schede sono controllate sulle foto del libro, pp. 140-235." },
      { k: "Lezioni sul verbo", d: "Modo e tempo; indicativo e congiuntivo; condizionale e imperativo; modi indefiniti e gerundio; transitivi e intransitivi; la forma del verbo; impersonali, copulativi e predicativi; ausiliari, servili, fraseologici, causativi; analisi dei verbi; riepilogo (12 novembre)." },
      { k: "Esercizi già assegnati", d: "p. 144, 146, 158, 162, 164, 174, 177, 180, 187, 189, 195, 203, 207 e 210 (questi per martedì 17)." }
    ]
  },
  {
    id:      "sto-geo",
    subject: "storia",
    title:   "Verifica di geostoria",
    what:    "Egizi, Ebrei, Fenici, demografia",
    when:    "da recuperare: data da fissare",
    steps: [
      { k: "1 · Fai la verifica", d: "Ogni volta domande nuove, con 4 domande aperte alla fine come nel compito",
        tests: ["geostoria-unico"] },
      { k: "2 · Se sbagli, ripassa", d: "Presentazione, mappe e domande aperte con la traccia",
        items: ["sto-pdf-1", "sto-pdf-2", "sto-pdf-4"] }
    ]
  }
];
