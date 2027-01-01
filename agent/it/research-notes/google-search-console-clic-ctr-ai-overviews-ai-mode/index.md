Canonical: https://empv.it/it/research-notes/google-search-console-clic-ctr-ai-overviews-ai-mode/
Language: it
Type: note
Last updated: 2026-12-27

EMPV / RESEARCH NOTES NOTE / 053

NEWS NOTE / AI SEARCH

# Google Search Console apre clic e CTR su AI Overviews e AI Mode: cosa misura davvero

Dal 1° dicembre 2026 Google porta clic, CTR medio, query group e impression share delle risposte AI dentro Search Console e API, insieme a Favorites e Search Profiles globali. Il traffico AI diventa finalmente misurabile in prima parte, ma resta aggregato tra AI Overviews e AI Mode e privo di query puntuali.

Pubblicata 2026-12-27 · 5 min

Google Search Console AI Overviews AI Mode SEO Analytics

01 / Il fatto

## Dalle sole impression a clic e CTR nell'AI Search

Il 1° dicembre 2026 [Google](<https://blog.google/products-and-platforms/products/search/discovery-updates-insights/>) ha annunciato un aggiornamento esteso di Google Search Console e degli strumenti di fidelizzazione in un post firmato da Mrinalini Loew, General Manager del Google Search Ecosystem. La novità centrale è l'introduzione di clic e CTR medio  per le funzioni di AI generativa su Ricerca e Discover.

Fino a questo rilascio, i report dedicati all'AI generativa in Search Console (introdotti nei mesi precedenti del 2026) mostravano solo le impression. I proprietari dei siti sapevano di essere citati in AI Overviews o AI Mode, ma dovevano affidarsi a studi esterni o a stime indirette per capire se quelle citazioni portassero visite.

L'aggiornamento arriva a ridosso del dibattito sul calo del traffico da AI Search documentato nella nostra Research Note #049. Nello stesso pacchetto Google ha introdotto una dashboard consolidata tra web, social e video, ha lanciato Favorites  e ha esteso globalmente i Search Profiles .

- Clic e CTR per l'AI generativa: Aggiunti ai report Rendimento di Search Console per Ricerca (AI Overviews e AI Mode) e Discover, superando i dati limitati alle sole impression.

- AI query group e impression share: Introdotti in Search Console Insights per raggruppare richieste AI semanticamente simili e stimare la frequenza con cui il sito viene citato.

- Favorites e Search Profiles globali: Preferred Sources e i Follow di Discover confluiscono in Favorites, mentre i Search Profiles si aprono a livello globale per editori e creator idonei.

02 / Come funzionano i nuovi dati

## Filtri in interfaccia, parametro API e visibilità per temi

Nell'interfaccia di Search Console i nuovi dati compaiono in Rendimento &gt; Risultati di ricerca tramite il filtro AI generativa , con vista analoga per Discover. I team possono segmentare clic, impression e CTR per pagina, paese, dispositivo e data.

L'accesso programmatico è altrettanto rilevante per i team tecnici e di analytics. Usando scope: "generativeAi" nella Search Analytics API è possibile recuperare lo storico dal 18 maggio 2026 e alimentare direttamente BigQuery o dashboard BI interne senza esportazioni CSV manuali.

Per ragioni di privacy legate a richieste AI lunghe e conversazionali, Google non mostra le singole query nel report generativo. Al loro posto intervengono gli AI query group  e l'AI impression share  dentro Search Console Insights per offrire visibilità a livello di tema.

- Regola anti doppio conteggio: Clic e impression dell'AI generativa sono già inclusi nei totali Web complessivi. Sommarli gonfia il traffico: vanno letti come sottoinsieme e quota sul totale Web.

- Supporto Search Analytics API: L'endpoint searchanalytics.query introduce il parametro opzionale scope (overall di default oppure generativeAi) per i tipi web, webMultimodal e discover, con storico disponibile dal 18 maggio 2026 .

- AI query group: In Search Console Insights, una scheda dedicata all'AI generativa aggrega le query conversazionali in argomenti principali, in crescita e in calo, senza esporre le singole query.

- Impression share a cinque fasce: Per i gruppi di query con oltre 100 impression , Search Console indica la quota di risposte AI che includono almeno un link al sito in fasce da 20 punti (0-20%, 20-40%, 40-60%, 60-80%, 80-100%).

03 / Impatto operativo per B2B e PMI

## Misurazione di prima parte e nuovi KPI realistici

L'arrivo di metriche ufficiali di prima parte coincide con nuove restrizioni allo scraping esterno. Come riportato nel [riepilogo di dicembre di GoEpps](<https://www.goepps.com/blog/decembers-digital-marketing-must-knows-google-search-console-updates-ai-overview-insights-and-spam-prevention>), dal 16 dicembre 2026 Google richiede il login agli utenti desktop per vedere risultati oltre la terza pagina, rendendo instabili i rank tracker di terze parti sulle posizioni 31-100.

Per aziende B2B e PMI questo riporta il baricentro sulla misurazione di prima parte in Search Console. Invece di attribuire a sensazione un calo organico a perdita di posizionamento o a sintesi AI, ora è possibile separare il traffico Web classico (overall meno generativeAi) dai clic mediati dall'AI pagina per pagina.

Le pagine con molte impression AI e clic quasi nulli segnalano che Google esaurisce la risposta in SERP senza spingere alla visita. Su questi URL conviene introdurre elementi non riassumibili — configuratori, schede tecniche scaricabili, benchmark proprietari — oppure riclassificarli come visibilità di marca anziché acquisizione lead.

- Segnale di fedeltà unificato: Favorites fonde Preferred Sources su Ricerca e i Follow di Discover in un'unica lista utente, migrando automaticamente le scelte esistenti tra Notizie principali, Discover e AI Search.

- Search Profiles globali: Dopo test limitati a mercati come Stati Uniti, Canada, India e Brasile, i profili Search diventano disponibili a livello mondiale per creator ed editori idonei, raccogliendo articoli, video e post social.

- KPI separati per URL: Confrontare il CTR Web classico con il CTR generativeAi sulla stessa landing page e incrociare il dato con le conversioni CRM, evitando di ottimizzare sulle sole impression.

04 / Limiti e punti aperti

## Superfici aggregate, fasce larghe e benchmark da verificare

L'aggiornamento colma una lacuna operativa evidente, ma il modello dati lascia aperti diversi limiti tecnici. Il principale è l'aggregazione di AI Overviews  e AI Mode  sotto un'unica etichetta, nonostante l'intento di ricerca e la propensione al clic cambino sensibilmente tra un box sintetico in SERP e una chat multi-turno.

Anche il dato citato da Google — metà dei siti con impression AI giornaliere avrebbe un CTR superiore alla media tradizionale — va trattato come affermazione aggregata della fonte, non come benchmark valido per ogni dominio. Editori generalisti e brand commerciali rispondono in modo molto diverso dai blog informativi B2B, più esposti alle risposte zero-click.

Prima di costruire report direzionali stabili in Italia, conviene verificare proprietà per proprietà l'effettiva attivazione dei query group in Search Console Insights e i requisiti di idoneità per i Search Profiles, tenendo separati i KPI di visibilità AI da quelli di conversione.

- AI Overviews e AI Mode restano uniti: Né l'interfaccia né scope: "generativeAi" separano un clic proveniente da un box AI Overview in SERP da un clic generato dentro una sessione conversazionale in AI Mode.

- Niente query puntuali né posizione media: Con il filtro AI generativa non sono disponibili le righe per singola query né la posizione media; le dimensioni restano limitate a pagina, paese, dispositivo e data.

- Soglie e fasce larghe per le nicchie: La soglia di 100 impression e le fasce da 20 punti percentuali dell'impression share riducono la sensibilità per siti B2B verticali con volumi contenuti.

- Benchmark CTR non segmentato: Google dichiara che circa il 50% dei siti con impression AI giornaliere registra un CTR più alto dall'AI rispetto alla ricerca tradizionale, ma è un dato aggregato privo di spaccato per settore o intento.

- Rollout graduale e idoneità in Italia: I query group vengono attivati progressivamente dal 1° dicembre 2026 e i Search Profiles sono rivolti a editori e creator idonei, lasciando aperto il reale beneficio per siti aziendali B2B tradizionali.

EMPV / TAKEAWAY

Google Search Console trasforma il traffico da AI Search da stima indiretta a telemetria di prima parte, con accesso API (scope: "generativeAi") retroattivo al 18 maggio 2026. Per i team B2B la mossa concreta è leggere i clic AI come sottoinsieme del traffico Web, analizzare gli URL con molte impression e pochi clic e tenere conto che AI Overviews e AI Mode restano uniti e senza dettaglio per singola query.

[Research Notes](<https://empv.it/it/research-notes/>)
