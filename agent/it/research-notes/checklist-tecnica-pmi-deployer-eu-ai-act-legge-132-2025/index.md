Canonical: https://empv.it/it/research-notes/checklist-tecnica-pmi-deployer-eu-ai-act-legge-132-2025/
Language: it
Type: note
Last updated: 2026-12-31

EMPV / RESEARCH NOTES NOTE / 055

FIELD NOTE / AI GOVERNANCE

# EU AI Act e Legge 132/2025: checklist tecnica per le PMI che usano sistemi AI

AI Act, Digital Omnibus 2026 e Legge italiana 132/2025: l'alfabetizzazione AI richiede misure adeguate, mentre trasparenza, informativa e controllo umano dipendono da ruolo e uso. Quattro strumenti tecnici aiutano le PMI a documentare i processi, distinguendo gli obblighi già attivi dalle scadenze future.

Pubblicata 2026-12-31 · 6 min

EU AI Act Legge 132/2025 AI Governance Shadow AI PMI AgID e ACN

01 / Il quadro a fine 2026

## Cosa è già in vigore e cosa è slittato a dicembre 2027

A fine 2026 le PMI italiane che usano strumenti AI lavorano dentro due livelli normativi sovrapposti: il [Regolamento (UE) 2024/1689 (AI Act)](<https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32024R1689>) e la [Legge 23 settembre 2025, n. 132](<https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025;132>), pubblicata in Gazzetta Ufficiale il 25 settembre 2025 ed entrata in vigore il 10 ottobre 2025.

Nel luglio 2026 l'Unione europea ha adottato il [Regolamento (UE) 2026/1744](<https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32026R1744>), che rinvia al 2 dicembre 2027 l'applicazione degli obblighi sui sistemi ad alto rischio dell'Allegato III, secondo le classificazioni e le disposizioni transitorie applicabili. Non sospende gli obblighi già applicabili né le distinte tutele italiane sul lavoro.

Sul piano nazionale, l'Art. 20 della Legge 132/2025 e i decreti attuativi del 2026 dividono i ruoli tra AgID  (promozione, notifica organismi di conformità, sandbox) e ACN  (vigilanza di mercato, ispezioni, sanzioni e cybersicurezza), ferme restando le competenze di Garante Privacy e autorità di settore.

- 2 febbraio 2025 (attivo): Si applicano i divieti sulle pratiche AI dell'Art. 5 e l'Art. 4. Come modificato nel 2026, l'Art. 4 richiede a fornitori e deployer misure per sostenere lo sviluppo dell'alfabetizzazione AI del personale e di chi usa o gestisce i sistemi per loro conto, tarate su conoscenze, esperienza e contesto d'uso; non prescrive un corso o un certificato specifico.

- 10 ottobre 2025 (attivo): Entra in vigore la Legge 132/2025. L'Art. 11 rinvia per l'informativa sul lavoro ai casi e alle modalità dell'Art. 1-bis del D.Lgs. 152/1997; l'Art. 12 istituisce un osservatorio. La legge disciplina anche le professioni intellettuali (Art. 13), la diffusione illecita di deepfake (Art. 612-quater c.p.) e le autorità nazionali (Art. 20).

- 2 agosto 2026 (attivo): Si applica l'Art. 50 dell'AI Act: le misure di trasparenza dipendono dal ruolo (fornitore o deployer) e dalle specifiche condizioni d'uso; si vedano le [linee guida della Commissione](<https://eur-lex.europa.eu/eli/C/2026/6005/oj/eng>).

- 23 ottobre 2026 (attivo): Entra in vigore il [D.Lgs. 179/2026](<https://www.gazzettaufficiale.it/eli/id/2026/10/08/26G00200/sg>). L'[Art. 41](<https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00200&art.dataPubblicazioneGazzetta=2026-10-08&art.flagTipoArticolo=0&art.idArticolo=41&art.idGruppo=10&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1>) riserva a una persona fisica con potere effettivo e autonomo le decisioni finali coperte sul rapporto di lavoro, comprese valutazioni delle prestazioni e provvedimenti disciplinari. Le attività di ricerca e selezione delle candidature sono escluse da questa definizione di decisione finale di assunzione, non da tutte le norme applicabili.

- 2 dicembre 2027 (in arrivo): Applicazione degli obblighi per i sistemi AI ad alto rischio dell'Allegato III (incluso l'Art. 26 per i deployer); per i sistemi ad alto rischio collegati ai prodotti dell'Allegato I, la data è il 2 agosto 2028, secondo i relativi presupposti e le transizioni. Le tutele italiane già in vigore non sono rinviate.

02 / Il perimetro del deployer

## Perché l'adeguamento delle PMI fallisce senza artefatti tecnici

Una PMI che usa sistemi AI di terzi sotto la propria autorità in ambito professionale opera normalmente come deployer . Il ruolo può cambiare se sviluppa, commercializza o modifica un sistema nelle circostanze previste dall'AI Act, incluso l'Art. 25.

Conoscere gli strumenti in uso aiuta IT e direzione a stabilire, insieme a chi cura la conformità, se e come siano dovute le informative sul lavoro o le misure di trasparenza dell'Art. 50.

Trattare l'adeguamento come un puro esercizio documentale crea uno scollamento tra quanto dichiara la carta e come transitano i dati tra browser, connettori SaaS e script interni. Per colmarlo servono artefatti tecnici concreti.

- AI nascosta nei SaaS esistenti: CRM, ERP, helpdesk e suite d'ufficio attivano funzioni generative tramite aggiornamenti automatici, senza passare da un nuovo contratto o da un ticket IT.

- Shadow AI dal browser: Dipendenti e collaboratori incollano dati clienti, contratti o codice sorgente in account personali su web app esterne mai censite dall'azienda.

- Retention opaca dei dati: I termini e le impostazioni possono variare tra account personali, piani enterprise e API; occorre verificare il prodotto e il contratto effettivamente utilizzati.

- Assenza di prove operative: Se un processo richiede registri, tracciabilità o supervisione, l'assenza di evidenze rende più difficile dimostrare l'attuazione dei controlli.

03 / La checklist tecnica

## Quattro artefatti tecnici da costruire e tenere aggiornati

Senza costruire portali di governance sovradimensionati, una PMI può partire da quattro artefatti pratici  mantenuti accanto alla documentazione IT. Non sono quattro obblighi universali: la loro necessità e profondità dipendono da ruolo, rischio e trattamento dei dati.

Ogni artefatto corrisponde a un controllo operativo che IT manager, CTO o partner tecnici possono aggiornare con cadenza trimestrale, man mano che i fornitori introducono nuove funzioni.

Il quarto serve anche oggi nei processi lavorativi coperti dall'Art. 41 italiano; per gli obblighi europei specifici dei sistemi ad alto rischio occorre invece considerare le date e le condizioni applicabili.

Esempio pratico: per un assistente che legge una richiesta di preventivo e suggerisce un codice ERP, si possono registrare il documento di origine, il codice proposto e la decisione del revisore con data e ora, senza conservare tutti i prompt. È un controllo tecnico utile, distinto dalle regole specifiche per le decisioni sul personale.

- 1. Registro tecnico AI e Shadow AI: Partire da fatture SaaS, inventari IT e confronti con i reparti. Registrare referente, fornitore, funzione, scopo e impatto possibile su HR, credito o clienti. Prima di analizzare log SSO, estensioni browser o traffico DNS/proxy, valutare con le figure competenti privacy, disciplina del controllo dei lavoratori, necessità e minimizzazione.

- 2. Mappa dei flussi dati e clausole API: Documentare quali dati entrano nello strumento e dove vengono elaborati. Verificare le effettive condizioni di retention, residenza dei dati e uso per addestramento. Fornire evidenze per la valutazione GDPR e, quando necessaria, la DPIA.

- 3. Controlli di trasparenza e informativa: Verificare separatamente gli obblighi del fornitore (ad esempio informare dell'interazione con AI e marcare i contenuti generati nei casi previsti) e quelli del deployer per le divulgazioni specifiche dell'Art. 50. Per il lavoro, verificare Art. 11 L. 132/2025, Art. 1-bis D.Lgs. 152/1997 e gli obblighi dell'Art. 41 D.Lgs. 179/2026, ove applicabili.

- 4. Log di audit e punti di controllo umano: Nei processi di lavoro coperti dall'Art. 41 prevedere una decisione finale umana effettiva, non una conferma automatica. Per i sistemi ad alto rischio, l'Art. 26 disciplina supervisione e conservazione dei log generati automaticamente sotto il controllo del deployer, quando applicabile; non impone di conservare ogni prompt e risposta in modo immutabile. Progettare registrazioni proporzionate, accessi limitati, tempi di conservazione definiti e procedure di intervento.

04 / Divisione dei compiti

## Dove finisce il lavoro tecnico e inizia quello legale

Un errore frequente nelle PMI è chiedere all'IT manager di interpretare eccezioni normative, oppure chiedere a un avvocato di verificare flag di retention API e traffico browser. I due ruoli non si sostituiscono.

Nel lavoro di [consulenza tecnica AI Act](<https://empv.it/it/consulenza-ai-act/>) i tempi si riducono quando l'ingegneria consegna prima evidenze pulite sui sistemi attivi, permettendo ad avvocati e DPO di qualificare flussi reali invece di ipotesi astratte.

Separare l'accertamento tecnico dal parere legale consente di rendere più prevedibile il lavoro, riesaminando configurazioni e controlli quando cambiano i sistemi o i casi d'uso.

- Perimetro tecnico e IT: Censimento sistemi, rilevazione Shadow AI, configurazione API e SaaS, gestione accessi, minimizzazione PII, logging tecnico, tracciamento versioni dei modelli e sessioni pratiche sugli strumenti per l'alfabetizzazione Art. 4.

- Perimetro legale, privacy e figure aziendali competenti: Supportare la classificazione del rischio, le basi giuridiche GDPR e l'eventuale DPIA, i contratti, le informative e gli adempimenti applicabili. Il soggetto tenuto agli obblighi conserva la responsabilità delle decisioni; il DPO svolge il proprio ruolo consultivo e di sorveglianza.

- Artefatto di raccordo: Un unico registro strutturato (foglio condiviso o file YAML/CSV versionato) in cui l'IT aggiorna i fatti tecnici e il legale registra classe di rischio, informative dovute e date di approvazione.

05 / Limiti e punti aperti

## Cosa resta da verificare nei prossimi mesi

La conformità in ambito AI resta un quadro in evoluzione anche dopo l'entrata in vigore delle norme principali. A fine 2026 diversi dettagli attuativi restano aperti e vanno monitorati prima di sovrastrutturare i controlli interni.

Per una PMI ha senso investire subito sull'igiene ingegneristica di base: sapere cosa gira, controllare dove vanno i dati e tracciare le decisioni critiche. Sono misure utili a prescindere da come evolveranno le linee guida secondarie.

- Standard armonizzati ancora in maturazione: Le norme tecniche europee (CEN-CENELEC) di dettaglio per i sistemi ad alto rischio sono ancora in consolidamento in vista del 2 dicembre 2027.

- Prassi ispettiva e tutele sul lavoro: Il D.Lgs. 179/2026 disciplina diversi aspetti attuativi, incluse tutele dei lavoratori. Verificare i provvedimenti applicabili e, per sistemi che incidono su organizzazione, ritmo o sicurezza del lavoro, anche l'Art. 42 con le figure aziendali competenti.

- Semplificazioni PMI da verificare caso per caso: Il Regolamento (UE) 2026/1744 ha esteso alcune agevolazioni amministrative alle small mid-cap, ma l'applicabilità a un singolo processo richiede sempre conferma legale.

- Perimetro di questa nota: Questa Field Note riguarda esclusivamente il supporto tecnico-architetturale e non costituisce consulenza legale formale, che resta basata sui testi ufficiali su [Normattiva](<https://www.normattiva.it/>) ed EUR-Lex.

EMPV / TAKEAWAY

Il rinvio degli obblighi europei sui sistemi ad alto rischio dell'Allegato III al 2 dicembre 2027 non sospende gli obblighi già applicabili: misure per l'alfabetizzazione AI, trasparenza secondo ruolo e uso e, nei casi previsti in Italia, informativa e decisioni finali di lavoro riservate a una persona con potere effettivo. Registro AI, mappa dati, controlli di trasparenza e log proporzionati sono strumenti pratici per costruire un perimetro verificabile con le figure competenti.

[Research Notes](<https://empv.it/it/research-notes/>)
