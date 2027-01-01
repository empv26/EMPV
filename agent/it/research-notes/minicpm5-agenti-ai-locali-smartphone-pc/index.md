Canonical: https://empv.it/it/research-notes/minicpm5-agenti-ai-locali-smartphone-pc/
Language: it
Type: note
Last updated: 2026-12-07

EMPV / RESEARCH NOTES NOTE / 034

TECH NOTE / LOCAL AI

# MiniCPM5: agenti AI locali su smartphone e PC

OpenBMB pubblica un modello da 15 miliardi di parametri con 2,5 miliardi attivi. L'inferenza su iPhone usa la memoria flash per ridurre la RAM occupata; integrare strumenti aziendali richiede un livello applicativo separato.

Pubblicata 2026-12-07 · 4 min

MiniCPM5 OpenBMB AI locale Agenti AI iPhone MoE

01 / Modello

## Un modello progettato per gli agenti sul dispositivo

Il 3 dicembre 2026 [OpenBMB](<https://github.com/OpenBMB/MiniCPM/>) ha pubblicato MiniCPM5-15B-A2.5B, un modello linguistico a pesi aperti con licenza Apache 2.0. Il nome distingue i 15 miliardi di parametri complessivi dai circa 2,5 miliardi utilizzati per elaborare ciascun token. Questa variante lavora su testo e supporta un contesto dichiarato di 524.288 token.

Nei livelli Mixture of Experts (MoE), una rete di instradamento seleziona 16 esperti tra 160, affiancati da un esperto condiviso. La selezione riduce il calcolo necessario a ogni passaggio. Per eseguire il modello occorre comunque rendere accessibili tutti i pesi, in memoria oppure attraverso il caricamento da disco.

02 / Smartphone

## Come funziona l'inferenza su iPhone

La [guida iOS di OpenBMB](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/minicpm5_on_ios.md>) descrive due modalità che utilizzano lo stesso file quantizzato da circa 6,8 GB. La modalità Memory saver recupera dalla memoria flash gli esperti necessari e anticipa parte dei caricamenti. La modalità Fastest mappa il file e sfrutta la cache di sistema.

Su iPhone 18 Pro Max con 12 GB di RAM, OpenBMB riporta circa 30 token al secondo in modalità Memory saver e 52 in modalità Fastest, con richieste brevi. Il primo test registra un picco di memoria dell'app di 3,1 GB; nel secondo, oltre alla memoria contabilizzata per l'app, bisogna considerare il file da 6,8 GB mappato in memoria. Questi numeri non descrivono il consumo complessivo del telefono.

L'app è distribuita tramite TestFlight. La documentazione indica almeno 8 GB di RAM per Memory saver, 12 GB consigliati per Fastest e 10 GB di spazio libero. Su iPhone 17 da 8 GB il produttore riporta circa 10 token al secondo. Il contesto dell'app è limitato a circa 8.000 token, molto meno del massimo dichiarato per il modello.

03 / PC

## Requisiti e compatibilità dei runtime

La [guida llama.cpp](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/llama_cpp.md>) indica file GGUF da 27,97 GiB in BF16, 14,87 GiB in Q8\_0 e 8,49 GiB in Q4\_K\_M. Il formato a precisione ridotta permette di ridurre il fabbisogno hardware, ma cache e buffer di calcolo richiedono memoria aggiuntiva. Per il Q4\_K\_M la [guida Ollama](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/ollama.md>) propone un computer da 16 GB con contesto iniziale di 8.192 token.

Il supporto dell'architettura è arrivato in llama.cpp il 29 novembre. OpenBMB segnala che le versioni di Ollama fino alla 0.40.19 non incorporano ancora il motore necessario: scaricare il file non garantisce quindi che il programma installato possa caricarlo. Sono disponibili anche formati MLX e GPTQ.

04 / Operazioni

## Dalla conversazione all'attività aziendale

Il [repository del modello](<https://github.com/OpenBMB/MiniCPM/#tool-usage--agentic-integration>) documenta integrazioni con strumenti di coding e orchestrazione. Il modello può proporre chiamate a funzioni; è l'applicazione che deve eseguirle, controllare le autorizzazioni e restituire i risultati. La demo mobile non dimostra che tutte queste integrazioni funzionino direttamente su iOS.

Un possibile utilizzo è preparare un riepilogo di intervento a partire dagli appunti testuali di un tecnico, anche senza connettività. Il salvataggio nel gestionale quando torna la rete richiederebbe un connettore dedicato, validazione dei campi e regole per evitare duplicazioni. È un esempio di architettura, non una funzionalità già collaudata da EMPV.

L'inferenza locale può evitare l'invio del testo a un servizio di modelli remoto. Eventuali strumenti web, sincronizzazioni, telemetria e API aziendali vanno però valutati separatamente. Prima di adottare MiniCPM5 occorre misurare qualità in italiano, correttezza delle chiamate, latenza completa, autonomia e temperatura del dispositivo, seguendo i criteri della nota [sulla valutazione degli LLM locali](<https://empv.it/it/research-notes/valutare-llm-locale-prima-produzione/>). EMPV non ha ancora effettuato questi test.

Per portare modelli leggeri in esecuzione locale a interagire in modo sicuro con i gestionali, EMPV affianca valutazioni di [AI locale per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) allo sviluppo del livello applicativo per l'[automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

MiniCPM5 rende plausibile l'inferenza agentica sul dispositivo; per trasformarla in automazione aziendale servono strumenti autorizzati, integrazioni e verifiche sul carico di lavoro.

[Research Notes](<https://empv.it/it/research-notes/>)
