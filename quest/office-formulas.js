// AFC recall cards: [question, formula, interpretation]. Amounts and rates
// follow the conventions used by the corresponding PolimiAFC exercise.
window.OfficeFormulas = [
  ["Bilancio e consolidamento", [
    ["Come ricavi l’equity dallo stato patrimoniale?", "Equity = attività − passività", "Se le attività sono 150 e le passività 90, ai soci spettano 60."],
    ["Come passi dall’EBITDA all’EBIT?", "EBIT = EBITDA − D&A", "D&A indica depreciation and amortisation. Con EBITDA 50 e ammortamenti 8, l’EBIT è 42."],
    ["Come varia la partecipazione con l’equity method?", "Valore finale = valore iniziale + quota di utile − quota di dividendi", "Con una quota del 30%, un utile di 100 e dividendi di 20, la partecipazione cresce di 24, a parità di altre variazioni."],
    ["Come calcoli il goodwill con il metodo parziale?", "Goodwill = prezzo pagato − quota acquisita × fair value delle attività nette identificabili", "Paghi 90 per l’80% di attività nette che valgono 100. Il goodwill è 10."]
  ]],
  ["Redditività e leva", [
    ["ROE: qual è il rendimento dei soci?", "ROE = utile netto / equity", "Numeratore e denominatore si riferiscono entrambi agli azionisti."],
    ["ROA: quanto rendono tutte le attività?", "ROA = EBIT / attività totali", "È anche EBIT margin × asset turnover, se usi gli stessi ricavi e le stesse attività."],
    ["ROI: quale capitale metti sotto l’EBIT?", "ROI = EBIT / (equity + debiti finanziari)", "Nel gioco il denominatore include i debiti finanziari sia correnti sia non correnti."],
    ["ROCE: cosa cambia rispetto al ROI?", "ROCE = EBIT / (equity + debiti finanziari non correnti)", "La convenzione AFC usa il capitale a lungo termine. Con EBIT 30, equity 200 e debito a lungo 100, il ROCE è 10%."],
    ["EBIT margin: quanto resta di ogni euro di ricavi?", "EBIT margin = EBIT / ricavi operativi", "Un EBIT di 12 su ricavi di 100 dà un margine del 12%."],
    ["Quando la leva finanziaria aumenta il ROE?", "ROE = [ROI + (D/E) × (ROI − r)] × s", "D è il debito finanziario, r il suo costo, s la quota di utile ante imposte trattenuta dopo le imposte. Se ROI supera r, lo spread è positivo."],
    ["Come misuri il residual income nel gioco?", "RI = EBIT − k × capitale investito", "Con EBIT 12, capitale investito 100 e costo del capitale k dell’8%, il risultato residuo è 4 in unità monetarie."]
  ]],
  ["Circolante e liquidità", [
    ["DSO: in quanti giorni incassi dai clienti?", "DSO = crediti commerciali / ricavi annui × 365", "Crediti 20 su ricavi annui 200 equivalgono a 36,5 giorni."],
    ["DPO: in quanti giorni paghi i fornitori?", "DPO = debiti commerciali / acquisti annui × 365", "Abbina i debiti verso fornitori agli acquisti che li hanno generati."],
    ["Come calcoli i giorni di magazzino?", "Giorni di magazzino = 365 / inventory turnover", "Nel caso ENI del corso, turnover = ricavi / rimanenze. Usa la base indicata dalla traccia."],
    ["Come calcoli il cash conversion cycle?", "CCC = giorni di magazzino + DSO − DPO", "I giorni concessi dai fornitori riducono il tempo per cui devi finanziare il ciclo."],
    ["Come cambia la liquidità passando dal current al quick ratio?", "Current ratio = attività correnti / passività correnti. Quick ratio = (cassa + investimenti a breve + crediti) / passività correnti", "Il quick ratio considera le risorse disponibili senza vendere il magazzino."],
    ["Quale segno ha un aumento del NOWC nel cash flow?", "ΔNOWC = NOWC finale − NOWC iniziale. Effetto sul flusso = −ΔNOWC", "Nel DCF semplificato, NOWC = crediti commerciali + rimanenze − debiti commerciali. Un aumento da 20 a 27 assorbe 7 di cassa."]
  ]],
  ["DCF e costo del capitale", [
    ["Come passi dall’EBIT al flusso per tutti i finanziatori?", "FCFF = EBIT × (1 − t) + D&A − ΔNOWC − capex netto", "t è l’aliquota fiscale. Aggiungi gli ammortamenti e sottrai gli investimenti netti e l’aumento del circolante."],
    ["Come passi dal FCFF al FCFE nello schema AFC?", "FCFE = FCFF + (proventi finanziari − oneri finanziari) × (1 − t) + debito netto raccolto + apporti netti di capitale − dividendi", "Usa questo ponte nelle tracce AFC che includono i movimenti di capitale e i dividendi. Debito netto raccolto = nuovi prestiti − rimborsi."],
    ["CAPM: quanto rendimento chiedono gli azionisti?", "kₑ = rf + βL × (rₘ − rf)", "Con tasso privo di rischio 3%, beta 1,5 e premio di mercato 4%, il costo dell’equity è 9%."],
    ["Come trasferisci il beta di un peer al target?", "βU = βL,peer / [1 + (1 − tpeer) × (D/E)peer]. Poi βL,target = βU × [1 + (1 − ttarget) × (D/E)target]", "Prima rimuovi la leva del peer. Se hai più peer, fai la media dei beta unlevered prima di applicare la leva del target."],
    ["WACC: come combini capitale proprio e debito?", "WACC = kₑ × E/(D + E) + kd × (1 − t) × D/(D + E)", "E è l’equity e D il debito finanziario. Applica lo scudo fiscale una sola volta e usa i pesi richiesti dalla traccia."],
    ["Quale flusso entra nel terminal value a crescita costante?", "TV al tempo T = flusso di T+1 / (k − g)", "Usa il primo flusso dopo il piano. Per una perpetuità serve k > g. Per riportare il TV a oggi dividilo per (1 + k) elevato a T."],
    ["Come passi dal piano industriale all’enterprise value di oggi?", "EV oggi = Σ [FCFF(t) / (1 + WACC)^t] + TV(T) / (1 + WACC)^T", "La somma va dall’anno 1 a T. Sconta ciascun FCFF fino a oggi. Per una valutazione diretta dell’equity usa invece FCFE, terminal value dell’equity e costo dell’equity."]
  ]],
  ["Valutazione relativa", [
    ["Quale valore ottieni applicando EV/EBITDA?", "EV del target = multiplo EV/EBITDA dei peer × EBITDA del target", "Con un multiplo di 6× e EBITDA di 10 milioni, l’enterprise value è 60 milioni."],
    ["Come passi dall’enterprise value all’equity value?", "Equity value = EV − debito finanziario netto", "È il ponte semplificato. Da EV 60 e debito netto 15 ottieni equity 45, a parità di altre rettifiche."],
    ["Quale valore ottieni applicando il P/E?", "Equity value = P/E dei peer × utile netto del target", "Su base per azione la stessa relazione è prezzo = P/E × EPS. Evita il P/E quando una perdita rende il confronto poco significativo."]
  ]],
  ["Budget e controllo", [
    ["Quante unità devi produrre?", "Produzione = vendite previste + scorte finali desiderate − scorte iniziali", "Con vendite 100 e magazzino prodotti finiti che sale da 20 a 30 devi produrre 110 pezzi."],
    ["Quanta materia prima devi acquistare?", "Acquisti = produzione × consumo unitario + scorte finali di materia − scorte iniziali di materia", "Fabbisogno e scorte devono essere nella stessa unità fisica, per esempio kg."],
    ["Quanta cassa rimane prima del finanziamento?", "Cassa finale = cassa iniziale + incassi − pagamenti", "Una vendita di dicembre incassata a gennaio entra nel budget di cassa di gennaio."],
    ["Come adegui il budget al volume effettivo?", "Costo a budget flessibile = costi fissi di budget + costo variabile standard unitario × volume effettivo", "Confrontalo con il costo effettivo allo stesso volume. I costi fissi devono restare nel loro intervallo di validità."],
    ["Come ripartisci i costi corporate con un driver?", "Costo allocato alla BU = costo del pool × driver della BU / driver totale", "Se una business unit usa il 25% dei ticket, assorbe 30 mila euro di un servizio da 120 mila."],
    ["Qual è il transfer price minimo per la BU venditrice?", "Prezzo minimo unitario = costo incrementale unitario + costo opportunità unitario", "Con capacità libera e nessun impiego alternativo il costo opportunità è zero. Con capacità satura aggiungi il margine di contribuzione perso."]
  ]],
  ["KPI e sostenibilità", [
    ["Come misuri il tasso di consegne puntuali?", "On-time delivery = consegne puntuali / totale consegne considerate × 100", "Confronta siti diversi usando la stessa scadenza, lo stesso periodo e lo stesso evento di consegna."],
    ["Come misuri l’intensità delle emissioni?", "Intensità = emissioni di CO₂ equivalente / unità di attività", "Se le emissioni crescono del 10% e la produzione del 25%, l’intensità per pezzo diventa 1,10 / 1,25 = 88% di prima."]
  ]]
];
