Canonical: https://empv.it/it/research-notes/github-qubot-season-2-agenti-analytics-apprendimento-asincrono/
Language: it
Type: note
Last updated: 2026-12-29

EMPV / RESEARCH NOTES NOTE / 054

NEWS NOTE / AI AGENTS

# GitHub Qubot Season 2: come un agente di data analytics apprende tra una richiesta e l'altra senza gonfiare il contesto

Il 22 dicembre 2026 GitHub ha descritto due cicli di apprendimento asincroni per Qubot, il proprio agente interno di data analytics basato su Copilot: una libreria notturna di query indicizzata per intento (+20 punti percentuali dichiarati su domande complesse) e una revisione settimanale che apre pull request per correggere cataloghi e istruzioni. Il dato è interno e i costi restano non pubblici, ma l'architettura è concreta e replicabile.

Pubblicata 2026-12-29 · 5 min

GitHub Qubot Agenti AI Data Analytics Context Engineering GitHub Copilot

01 / Il fatto

## Spostare il contesto analitico fuori dal prompt live

Il 22 dicembre 2026 [GitHub](<https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/>) ha pubblicato un articolo tecnico firmato da Tobias Tschuemperlin sulla seconda fase di Qubot , il proprio agente interno di data analytics basato su GitHub Copilot. Qubot permette ai dipendenti di interrogare in linguaggio naturale motori dati interni come Trino (SQL) e Kusto (KQL).

Nelle prime versioni, Qubot si appoggiava soprattutto a un catalogo dati curato manualmente. Il team ha però riscontrato un collo di bottiglia ricorrente: gran parte del contesto operativo reale non vive nei cataloghi statici, ma nelle query ad hoc scritte ogni giorno dagli analisti e nei log delle sessioni passate dell'agente.

Cercare in mesi di query grezze e log durante ogni richiesta live avrebbe introdotto latenza e costi in token insostenibili. GitHub ha quindi spostato l'apprendimento offline, introducendo due cicli asincroni che girano tra una richiesta e l'altra e producono artefatti distillati.

- Libreria notturna di query: Filtra lo storico SQL/KQL, rimuove le pipeline automatiche, deduplica tramite fingerprint e indicizza le query di riferimento per intento di business.

- Revisione settimanale delle sessioni: Analizza passaggi di ragionamento, chiamate ai tool, retry e correzioni degli utenti per individuare errori ricorrenti e aprire pull request di correzione su cataloghi e istruzioni.

- Impatto dichiarato: Circa +20 punti percentuali di accuratezza sulle domande analitiche complesse nelle valutazioni offline interne, con impatto trascurabile sulla latenza live.

02 / I due cicli asincroni

## Come funzionano la libreria notturna e le PR settimanali

Il primo ciclo è una libreria notturna di query  che apprende dal lavoro quotidiano dei dipendenti. Il job estrae lo storico delle query da Trino e Kusto su una finestra mobile e applica filtri rigidi per escludere il traffico automatico.

Nelle valutazioni offline di GitHub, questa libreria indicizzata per intento ha aumentato l'accuratezza di Qubot sulle domande complesse di circa 20 punti percentuali , senza degradare i tempi di risposta. Anziché ricostruire da zero join articolati, l'agente parte da pattern interni già validati.

Il secondo ciclo è una revisione settimanale delle sessioni  dedicata agli errori che gli utenti spesso non segnalano. Qubot riesce frequentemente a recuperare un errore durante la sessione (per esempio aggirando una voce di catalogo obsoleta), ma il problema di fondo resta aperto per la richiesta successiva.

Analizzando in aggregato tracce di ragionamento, chiamate ai tool, tentativi falliti e correzioni degli utenti, il job settimanale trasforma gli attriti ripetuti in pull request  concrete. Gli ingegneri mantengono il controllo approvando o respingendo le modifiche prima che tocchino cataloghi o istruzioni.

- Rimozione del rumore: Scarta dashboard schedulate e traffico di orchestrazione (come le pipeline Airflow) per conservare solo query ad hoc avviate da umani con join, CTE, window function e raggruppamenti.

- Fingerprint e ranking: Elimina date, valori letterali e formattazione per accorpare i quasi-duplicati, poi classifica le query per adozione tra più utenti, freschezza, costo e ricchezza analitica, con tetti per utente per evitare distorsioni.

- Indicizzazione per intento: Un agente scrive descrizioni in linguaggio naturale per le query selezionate, così Qubot può cercare pattern SQL e KQL collaudati per intento di business e non per sintassi grezza.

- Dagli errori alle pull request: Ogni settimana un flusso Copilot esamina i log storici di Qubot per intercettare attriti ricorrenti (come percorsi tabella obsoleti o tipi colonna KQL diversi tra database) e apre pull request per la revisione umana.

03 / I filtri anti-rumore e il parallelo enterprise

## Tre regole contro il rumore e una convergenza architetturale

I cicli automatici in background hanno un rischio noto: accumulare note obsolete, istruzioni contraddittorie e rumore che degrada le risposte. Per contrastare questo fenomeno ("context rot"), GitHub impone tre criteri espliciti a ogni artefatto generato prima di ammetterlo nel sistema.

Tutto ciò che non supera i tre filtri viene scartato invece di essere accodato ai prompt o alla documentazione. L'obiettivo è mantenere leggera la finestra di contesto live migliorando progressivamente la base di riferimento sottostante.

Questa architettura riflette un pattern enterprise più ampio descritto quattro giorni prima sul [Google Developers Blog](<https://developers.googleblog.com/self-evolving-ai-in-practice-six-emerging-enterprise-patterns/>) (18 dicembre 2026). Lo schema di Google per agenti che evolvono in modo governato separa l'agente runtime  da un ciclo offline che propone modifiche, le valuta contro verifiche rigide e promuove solo miglioramenti verificati.

L'approccio è inoltre complementare a quanto analizzato nella nostra Research Note #044 su NVIDIA Auto-Ontology. Se la certificazione dello strato semantico serve a definire a monte il dizionario aziendale, i cicli di Qubot mostrano come tenerlo vivo mentre schemi, tabelle e abitudini degli analisti cambiano nel tempo.

- Actionable: L'artefatto deve migliorare in modo concreto il comportamento futuro dell'agente o l'accuratezza delle query.

- Generalizable: Deve applicarsi a una classe più ampia di attività future e non memorizzare un singolo caso isolato.

- Non-obvious: Deve aggiungere informazioni realmente nuove rispetto a quanto il catalogo base o il modello già conoscono.

04 / Cosa implica per aziende e PMI

## Migliorare agenti su ERP e data warehouse senza addestrare modelli custom

Per team tecnici e PMI che costruiscono assistenti di analytics sopra un ERP o un data warehouse, l'indicazione operativa di Qubot è chiara: migliorare l'affidabilità richiede raramente di addestrare un modello custom. La maggior parte degli errori nasce da conoscenza implicita mancante, join non documentati e derive silenziose degli schemi.

Replicare il nucleo dell'architettura non richiede la scala di GitHub. Qualsiasi azienda che dispone dei log delle query su PostgreSQL, SQL Server, BigQuery o Snowflake e di una cartella Git con descrizioni Markdown può schedulare uno script offline per estrarre le query ricorrenti e rivedere i log di errore una volta a settimana.

Mantenere l'approvazione umana tramite pull request è ancora più prezioso nelle organizzazioni medio-piccole. Evita che un ciclo automatico fissi silenziosamente nelle istruzioni di produzione una formula di margine errata o una tabella dismessa.

- Separare esecuzione live e apprendimento: Mantenere l'agente runtime rapido con una superficie di recupero ridotta, spostando distillazione delle query e audit dei log su job notturni o settimanali.

- Valorizzare le query umane esistenti: Anche in una PMI, report ERP, viste BI e script SQL salvati contengono già regole di business che raramente finiscono nella documentazione ufficiale.

- Passare sempre dal versionamento: Richiedere pull request o approvazione umana esplicita prima che un agente modifichi descrizioni di catalogo, definizioni di metriche o istruzioni di sistema.

- Partire da un dominio ristretto: Avviare il ciclo su un'area ben tracciata (come ordini, magazzino o marginalità) prima di estenderlo a database legacy con nomenclature incoerenti.

05 / Limiti e punti aperti

## Cosa resta da verificare fuori dallo stack di GitHub

Il post di GitHub chiarisce bene la logica architetturale, ma diversi aspetti operativi restano impossibili da verificare dall'esterno. Trattare il +20 punti percentuali come un guadagno garantito in altri contesti sarebbe fuorviante.

Restano aperti soprattutto l'economia di scala e il carico di governance dei cicli in background. Se la revisione settimanale apre troppe pull request rumorose, i revisori umani rischiano di affaticarsi e iniziare ad approvare meccanicamente o ignorare le correzioni.

Infine, la libreria notturna eredita la qualità delle query umane da cui apprende. In aziende dove gli analisti copiano spesso SQL legacy imperfetti, una pipeline di distillazione poco selettiva rischia di promuovere cattive abitudini a esempi ufficiali.

- Benchmark autodichiarato: Il guadagno di circa 20 punti percentuali deriva da valutazioni offline interne di GitHub su domande complesse; non sono stati pubblicati dataset, tipologie di query né baseline riproducibili.

- Costi operativi non pubblici: L'articolo non riporta il consumo di token, il costo computazionale né lo sforzo di manutenzione dei job notturni e settimanali su larga scala.

- Tasso di accettazione delle PR assente: GitHub non indica quante pull request aperte dall'agente vengano approvate rispetto a quelle scartate, né il carico di revisione aggiunto ai data engineer.

- Prerequisiti infrastrutturali elevati: GitHub opera su telemetria strutturata (Trino e Kusto), flussi Git maturi e cataloghi già curati; aziende con ERP legacy poco documentati devono affrontare prima un lavoro di pulizia significativo.

EMPV / TAKEAWAY

L'aggiornamento di Qubot mostra che gli agenti di analytics aziendali raramente hanno bisogno di modelli addestrati su misura: servono piuttosto cicli asincroni che distillino query reali ed errori passati in artefatti versionati e approvati da umani, mantenendo snello il prompt live.

[Research Notes](<https://empv.it/it/research-notes/>)
