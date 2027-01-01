Canonical: https://empv.it/it/research-notes/tokedex-router-modelli-ai-costi/
Language: it
Type: note
Last updated: 2026-12-03

EMPV / RESEARCH NOTES NOTE / 032

TECH NOTE / AI INFRASTRUCTURE

# Tokedex: come scegliere il modello AI e controllare i costi

Artificial Analysis presenta un gateway open source che usa benchmark e prezzi per selezionare i modelli. La convenienza va misurata sul processo aziendale, non soltanto sui token.

Pubblicata 2026-12-03 · 3 min

Tokedex Artificial Analysis Routing LLM Costi AI

01 / Gateway

## Un punto di accesso per più modelli

Il 3 dicembre [Artificial Analysis](<https://www.linkedin.com/posts/artificial-analysis_announcing-tokedex-artificial-analysis-activity-7534292561721733121-a2UT>) ha annunciato Tokedex, un router e gateway per richieste ai modelli linguistici distribuito con licenza MIT. La [documentazione ufficiale](<https://tokedex.artificialanalysis.ai/>) indica la versione 0.1.1; il pacchetto Python 0.1.0 era già [disponibile dal 24 novembre](<https://pypi.org/project/tokedex/0.1.0/>).

Il gateway si colloca tra applicazioni e fornitori dei modelli, conserva le credenziali dei provider ed espone chiavi di accesso proprie. Supporta diverse interfacce API, tra cui OpenAI Responses e Anthropic Messages. È possibile eseguirlo sulla propria infrastruttura o usare gli SDK direttamente nel codice.

02 / Routing

## Selezionare per qualità, costo e vincoli

La [documentazione delle strategie](<https://tokedex.artificialanalysis.ai/gateway/router>) descrive regole basate sull'ordine dei modelli, sul prezzo di listino, sull'Intelligence Index o su condizioni personalizzate. Una strategia predefinita, per esempio, esclude i modelli con un punteggio inferiore a 40 e ordina gli altri per costo medio delle attività del benchmark.

Il costo usato per questa graduatoria deriva dalle prove di Artificial Analysis, non dall'elaborazione dei documenti di una specifica azienda. In caso di alcuni errori il router può passare al modello successivo; questo non equivale a riconoscere automaticamente una risposta sbagliata.

03 / Costi

## Dal prezzo dei token al costo del lavoro

Consideriamo un flusso che estrae righe da richieste di preventivo ricevute per email. Un modello economico potrebbe bastare per le email con una struttura regolare, mentre i casi ambigui potrebbero richiedere un modello diverso oppure una verifica umana. Questa è un'ipotesi di progettazione, non un test svolto da EMPV.

Per confrontare le alternative serve un campione di richieste rappresentative: misurare la correttezza dei campi estratti, i tempi, i tentativi aggiuntivi e le correzioni dell'operatore. Il costo per preventivo correttamente acquisito è più informativo del solo prezzo per milione di token. La distinzione tra prezzo e costo per attività emerge anche nella [Research Note su Qwen4-Max](<https://empv.it/it/research-notes/qwen4-max-alibaba-agenti-ai-architettura-costi/>).

Tokedex documenta budget per team e [tracce delle richieste](<https://tokedex.artificialanalysis.ai/gateway/requests-and-sessions>) con modello, token, latenza e costo stimato. Questi dati possono contribuire alla misurazione; non sostituiscono il controllo della qualità dell'output.

04 / Dati e limiti

## Gestire il gateway non significa eseguire i modelli in locale

Il self-hosting permette di controllare l'infrastruttura del gateway. Se una richiesta viene inoltrata a un modello ospitato da un provider esterno, i dati necessari all'inferenza vengono comunque trasmessi a quel provider. Vanno valutati accessi, registrazione del contenuto, conservazione e destinazioni consentite.

La documentazione dichiara che il progetto non accetta pull request esterne, pur consentendo segnalazioni e richieste tramite issue. Non abbiamo effettuato test indipendenti di affidabilità o risparmio su Tokedex. Prima dell'adozione conviene confrontare le regole del router con un modello fisso su attività aziendali reali.

La scelta tra routing multi-modello in cloud e inferenza privata dipende dai costi reali per workload e dai vincoli sui dati, aspetti che affrontiamo nella [consulenza AI aziendale](<https://empv.it/it/consulenza-intelligenza-artificiale/>) e negli studi di fattibilità su [AI locale per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>).

EMPV / TAKEAWAY

Per scegliere un modello AI, misura il costo per attività completata correttamente, con vincoli espliciti su qualità e trattamento dei dati.

[Research Notes](<https://empv.it/it/research-notes/>)
