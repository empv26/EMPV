Canonical: https://empv.it/it/research-notes/nvidia-auto-ontology-contesto-aziendale-agenti-ai/
Language: it
Type: note
Last updated: 2026-12-18

EMPV / RESEARCH NOTES NOTE / 044

NEWS NOTE / AI INFRASTRUCTURE

# NVIDIA Auto-Ontology: dare contesto aziendale certificato agli agenti AI di analytics

NVIDIA rilascia Auto-Ontology con licenza Apache 2.0: un framework open source che genera bozze di ontologie dai metadati dei database, le sottopone alla certificazione degli esperti di dominio e le espone agli agenti di analytics tramite MCP, REST e CLI.

Pubblicata 2026-12-18 · 5 min

NVIDIA Auto-Ontology Agenti AI Text-to-SQL MCP Strato semantico

01 / Il rilascio

## Perché dare lo schema SQL a un agente di analytics non basta

Il 17 dicembre 2026 [NVIDIA](<https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology>) ha pubblicato NVIDIA Auto-Ontology , un framework open source in Python rilasciato con licenza Apache 2.0 nel repository [NVIDIA/auto-ontology](<https://github.com/NVIDIA/auto-ontology>).

Il progetto fa parte della NVIDIA Agent Knowledge Foundation , l'insieme di modelli aperti e toolkit con cui NVIDIA punta a collegare i foundation model ai dati aziendali.

Il rilascio affronta uno dei fallimenti più ricorrenti negli agenti AI di analytics e text-to-SQL. Anche quando un agente accede allo schema completo del database, scrive spesso query sintatticamente corrette ma semanticamente sbagliate rispetto alle regole aziendali.

In molte imprese vendite, finanza e operations usano criteri diversi per contare i clienti attivi, escludere ordini annullati, trattare i resi o distinguere i ricavi fatturati da quelli riconosciuti: regole che lo schema SQL da solo non contiene.

Invece di inserire la logica di business dentro prompt di sistema fragili e difficili da governare, Auto-Ontology introduce uno strato semantico intermedio tra database e agenti.

Il flusso separa in modo netto la generazione automatica di una bozza dai metadati, la certificazione umana da parte degli esperti di dominio e l'esposizione programmatica delle definizioni agli agenti.

02 / Come funziona

## Bozza automatica, certificazione umana ed esposizione via MCP

Auto-Ontology organizza il contesto aziendale in tre elementi fondamentali: Terms  (concetti di business con descrizioni e sinonimi mappati direttamente sulle colonne del database), SQL Attributes  (espressioni SQL verificate per metriche ricorrenti, come margini netti o calcolo dei ricavi) e Relationships  (percorsi espliciti di join tra tabelle, incluse le tabelle ponte, dedotti da chiavi e profilazione dei dati).

Il ciclo operativo si articola in quattro passaggi. Nel primo, il toolkit analizza schemi, metadati del catalogo e query storiche — ad esempio i log QUERY\_HISTORY nei data warehouse cloud — per ricostruire come gli analisti uniscono e aggregano i dati, generando una bozza di ontologia.

Nel secondo passaggio, gli esperti di dominio (data engineer, finanza, controllo di gestione) rivedono, correggono e certificano le definizioni prima che vengano rese disponibili agli agenti.

Nel terzo passaggio, l'ontologia certificata viene servita agli agenti tramite Model Context Protocol (MCP) , API REST  o CLI : quando riceve una domanda analitica, l'agente interroga prima l'ontologia per recuperare metriche e join approvati, poi genera e valida la query SQL sul database.

Il quarto passaggio integra un toolkit di valutazione per confrontare le risposte con una baseline basata sul solo schema e supporta lo scambio delle definizioni tra piattaforme tramite [Apache Ossie](<https://ossie.apache.org/>) (in incubazione, codice su [apache/ossie](<https://github.com/apache/ossie>)), la specifica aperta precedentemente nota come Open Semantic Interchange (OSI).

03 / Benchmark e stack

## I numeri dei benchmark e i requisiti infrastrutturali

Nell'esempio documentato sul database di prova Wide World Importers, NVIDIA mostra l'ontologia restituire 588,80 dollari  di ricavi per uno specifico prodotto insieme alla query SQL di supporto e ai passaggi di esecuzione.

Sui benchmark pubblici citati nel [post tecnico del 17 dicembre](<https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology>), Auto-Ontology abbinato a Claude Opus 5.5  si è classificato secondo su BIRD-Interact  con un tasso di successo del 24,9%  e primo su BEAVER  — un benchmark enterprise di text-to-SQL costruito su data warehouse reali — con 14,1% di execution accuracy .

Sul piano infrastrutturale, lo stack open source si distribuisce tramite Docker Compose o Helm chart su Kubernetes. Internamente Auto-Ontology utilizza PostgreSQL con estensione pgvector  come archivio di stato e vettoriale per grafi di entità, definizioni ontologiche ed embedding dei metadati.

La pipeline richiede endpoint separati per il modello di ragionamento (di default su NVIDIA NIM come nvidia/nemotron-3-nano-30b-a3b, oppure endpoint compatibili OpenAI), per gli embedding e per il reranker.

Lato sorgenti dati, il framework supporta motori locali come SQLite e PostgreSQL per sviluppo e test, insieme a data warehouse enterprise tra cui Snowflake, Databricks, BigQuery e ClickHouse. L'estrazione dallo storico delle query risulta utile soprattutto su ambienti come Snowflake e BigQuery, dove i log degli analisti racchiudono già gran parte dei pattern di join reali.

04 / Implicazioni per le aziende

## Spostare la logica di business fuori dai prompt verso uno strato governato

Per i team tecnici e di data engineering che costruiscono assistenti analitici interni, il valore principale del rilascio è architetturale.

Scrivere le definizioni dei KPI nei prompt di sistema genera deriva silenziosa: basta affiancare due agenti diversi o cambiare modello per ottenere numeri incompatibili sulla stessa metrica. Esporre un'unica ontologia certificata via MCP disaccoppia la semantica aziendale sia dal prompt sia dal fornitore del modello.

Altrettanto rilevante è la distinzione tra bozza automatica e approvazione umana. Generare una prima mappatura da schemi e log riduce il costo iniziale di documentazione su ERP e database stratificati negli anni, mentre la fase di certificazione mantiene in capo alle funzioni aziendali la responsabilità su definizioni sensibili come fatturato, marginalità o clienti attivi.

Per chi usa già strumenti di BI e semantic layer, il supporto a [Apache Ossie](<https://ossie.apache.org/>) indica il tentativo di rendere portabili le definizioni senza creare un altro catalogo proprietario isolato.

05 / Limiti e nodi aperti

## Accuratezza assoluta ancora bassa, costi di governance e sovrapposizioni di stack

I risultati pubblicati dalla stessa NVIDIA impongono realismo. Arrivare primi su BEAVER con il 14,1% di execution accuracy  e secondi su BIRD-Interact con il 24,9%  indica che uno strato semantico migliora rispetto al solo schema SQL, ma conferma che anche le configurazioni migliori falliscono ancora sulla grande maggioranza delle query enterprise complesse.

Mancano inoltre benchmark indipendenti di terze parti che verifichino questi miglioramenti su basi dati di produzione.

Il secondo nodo è il costo operativo di manutenzione. Generare la bozza iniziale è automatico, ma aggiornare l'ontologia quando cambiano le tabelle del gestionale, le politiche di sconto o i criteri contabili richiede un processo di governance continuo tra IT, finanza e vendite. Senza una proprietà organizzativa chiara, anche un'ontologia certificata invecchia rapidamente.

Resta infine da valutare il peso infrastrutturale e la sovrapposizione con lo stack esistente. Gestire un servizio dedicato con PostgreSQL, pgvector, modelli di reasoning/embedding/reranking e server MCP introduce componenti aggiuntivi da presidiare.

Le aziende che mantengono già un semantic layer consolidato su dbt, Snowflake o strumenti di BI dovranno verificare nella pratica la maturità dell'interoperabilità via Apache Ossie prima di aggiungere un ulteriore livello.

Nelle PMI il primo passo prima di introdurre layer semantici complessi resta consolidare definizioni, permessi e flussi tra ERP e reparti attraverso [software su misura integrato](<https://empv.it/it/sviluppo-software-su-misura/>) e [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

Dare a un agente di analytics l'accesso diretto allo schema SQL non basta in produzione: NVIDIA Auto-Ontology separa bozza automatica dai metadati, certificazione umana delle metriche ed esposizione via MCP, ma i risultati sui benchmark enterprise (24,9% su BIRD-Interact, 14,1% su BEAVER) confermano che il text-to-SQL complesso richiede ancora supervisione stretta.

[Research Notes](<https://empv.it/it/research-notes/>)
