Canonical: https://empv.it/it/research-notes/cloudflare-tepd-disaggregazione-llm-multimodali/
Language: it
Type: note
Last updated: 2026-12-25

EMPV / RESEARCH NOTES NOTE / 051

NEWS NOTE / INFRASTRUTTURA AI

# Cloudflare TEPD: disaggregare tokenizer e vision encoder per scalare LLM multimodali open-weight

Cloudflare ha pubblicato l'architettura TEPD, separando tokenizzazione ed encoding visivo dalla classica pipeline prefill-decode per LLM multimodali open-weight. Su DeepSeek-V4.1-Flash-1214 il p95 del TTFT cala del 51,9%, ma la complessità si sposta su routing e orchestrazione multi-pool.

Pubblicata 2026-12-25 · 6 min

Cloudflare Workers AI LLM Multimodali Infrastruttura AI Disaggregazione TEPD KV Cache

01 / Il fatto

## Perché la disaggregazione prefill-decode non basta sui carichi multimodali

Il 23 dicembre 2026 [Cloudflare](<https://blog.cloudflare.com/tepd-disaggregation>) ha pubblicato un approfondimento tecnico firmato da Kaushik Chatterjee e Kevin Flansburg sulla propria architettura TEPD (Tokenize-Encode-Prefill-Decode) . Il sistema opera su Workers AI, dove Cloudflare espone endpoint serverless per modelli open-weight come GLM 5.3, Inkling 2 Small, Gemma 4 26B e DeepSeek-V4.1-Flash-1214.

La classica disaggregazione prefill-decode (PD)  separa il prefill (limitato dal calcolo) dal decode (limitato dalla banda di memoria). Secondo Cloudflare, questa divisione a due stadi non basta più quando entrano in produzione carichi multimodali nativi su larga scala.

Il team ha implementato e misurato TEPD inizialmente sul deployment in produzione di DeepSeek-V4.1-Flash-1214, con l'obiettivo dichiarato di estendere la stessa architettura a tutti i modelli ospitati su Workers AI.

- -51,9% sul p95 del TTFT in produzione: il Time to First Token è sceso da 10,31 secondi a 4,96 secondi dopo la migrazione del traffico su TEPD.

- +24,2% di throughput sui token di prompt: maggiore capacità di elaborazione dei prompt al secondo sul traffico reale.

- Fino a 4,2x di throughput richieste: misurato con 32 richieste concorrenti su benchmark documentali (3,1x per GPU attiva) rispetto alla disaggregazione PD standard.

- Quattro repliche encoder su singola GPU: bastano quattro pod 1xH200 per sostenere l'intero deployment in produzione di DeepSeek-V4.1-Flash-1214.

02 / Come funziona TEPD

## Quattro pool scalabili indipendentemente e routing consapevole della cache

Prima che il prefill possa iniziare, due fasi lavorano su profili hardware molto diversi. La tokenizzazione del testo gira su CPU e crea blocchi in coda quando richieste molto lunghe competono con richieste brevi, alzando il Time to First Token (TTFT) .

Allo stesso tempo, i vision encoder girano su GPU insieme al modello linguistico. Riservare memoria GPU al preprocessing visivo riduce lo spazio disponibile per la KV cache  e aumenta il rischio di errori out-of-memory (OOM) in presenza di immagini o documenti pesanti.

Spostando tokenizzazione ed encoding visivo in pod separati, Cloudflare scala ogni livello in modo indipendente. Tokenizzare a monte espone inoltre i token ID esatti al load balancer, abilitando un routing consapevole della KV cache  senza affinity hints ed evitando di ricodificare immagini già coperte dalla cache.

- Tokenize (pool CPU): repliche dedicate su sola CPU convertono il testo grezzo in token ID a monte, eliminando le code CPU dai worker GPU.

- Encode (pool GPU dedicato): repliche leggere su singola GPU eseguono i vision encoder in modo isolato, evitando di sottrarre memoria alla KV cache del modello linguistico.

- Prefill (GPU compute-bound): riceve token ID esatti ed embedding visivi senza competere con picchi di encoding o code di tokenizzazione.

- Decode (GPU memory-bound): genera i token di output in modo autoregressivo a partire dallo stato KV trasferito.

03 / Il contesto infrastrutturale

## L'inferenza modulare si sposta fuori dal motore centrale

L'articolo di Cloudflare si inserisce in una tendenza più ampia verso stack di inferenza modulari. Su flotte GPU e TPU, i team stanno separando gestione delle richieste, preprocessing, routing ed esecuzione invece di trattare il motore di inferenza come un monolite.

Pochi giorni prima, [NVIDIA](<https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo>) ha introdotto un sidecar disaccoppiato in Rust per Dynamo 1.8.0, mentre [Google Developers](<https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/>) ha pubblicato i risultati del serving disaggregato di GLM-5.3-Flash su Ironwood TPU.

Nel complesso emerge un punto tecnico chiaro: la velocità dei kernel non è più l'unica leva. Quando gli acceleratori generano decine di migliaia di token al secondo, i colli di bottiglia reali si spostano su tokenizzazione CPU, loop Python, vision encoder e politiche di routing.

- NVIDIA Dynamo 1.8.0 (18 dicembre 2026): introduce un sidecar in Rust che comunica via gRPC versionato con container vLLM, SGLang e TensorRT-LLM non modificati. Su GB200 NVL72 (benchmark AgentX), rimuovere il GIL Python dal percorso di richiesta produce +20% di token ad alta concorrenza con +2 ms di latenza aggiuntiva per richiesta.

- Google e RadixArk su Ironwood TPU (22 dicembre 2026): il serving disaggregato P/D di GLM-5.3-Flash con SGLang-TorchTPU raggiunge 45.481 tok/s per chip a 71,6 di interattività p90 su 1P2D (12 chip), superando il setup collocato TP8/EP1 dal +15% al +62% di throughput per chip.

04 / Limiti e compromessi

## Dove si sposta la complessità e cosa resta da verificare

Tutti i dati su TEPD provengono dai benchmark interni di Cloudflare su Workers AI e non hanno ancora una verifica indipendente. Riflettono inoltre un ambiente serverless multi-tenant con traffico multimodale intenso e alta concorrenza.

Disaggregare su quattro livelli aumenta la complessità operativa. Occorre monitorare, scalare automaticamente e diagnosticare quattro pool distinti più un router cache-aware, introducendo nuove superfici di guasto rispetto a un deployment unificato.

Su cluster aziendali piccoli o medi con poche GPU, l'overhead di serializzazione in rete e la gestione di pod separati possono annullare facilmente il risparmio di memoria ottenuto isolando il vision encoder.

- Dati finora su un solo modello: i numeri pubblicati riguardano solo DeepSeek-V4.1-Flash-1214; mancano ancora benchmark pubblici su Gemma 4, GLM 5.4 o Inkling 2 Small.

- Overhead di rete e orchestrazione: spezzare una richiesta su quattro servizi aggiunge hop di rete, trasferimento di embedding e logica di routing che si ripagano solo con concorrenza sostenuta.

- Tassa da frammentazione cache su scala: come mostra lo studio Google su Ironwood TPU per carichi agentici da 1M di token, scalare oltre un singolo host di prefill può comunque introdurre una penalità di circa il 20% legata allo split della cache.

- Nessun dettaglio completo sul TCO: Cloudflare documenta latenza e throughput, ma non pubblica il costo complessivo includendo la flotta CPU per la tokenizzazione e la rete interna tra pod.

05 / Cosa valutare in azienda

## Come applicare la lezione senza sovra-ingegnerizzare

Per chi gestisce in casa modelli multimodali open-weight, la lezione principale è architetturale e non legata a un singolo provider. Le assunzioni del serving solo testo cedono quando documenti, schermate e immagini condividono la memoria GPU con KV cache a contesto lungo.

Non serve replicare integralmente la topologia a quattro pool di Cloudflare per trarne beneficio. Misurare dove si fermano le richieste prima del prefill — tra code CPU e vision encoder — permette di intervenire in modo mirato senza sovra-ingegnerizzare il cluster.

Per dimensionare pipeline multimodali open-weight senza sovra-ingegnerizzare il routing, EMPV affianca i team su architetture di [AI locale e on-premise](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e progetti di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

- Profilare prima di separare: verificare se i picchi di TTFT derivino da code CPU di tokenizzazione, OOM del vision encoder o saturazione del prefill prima di introdurre nuovi tier di servizio.

- Isolare prima il lavoro CPU: anche senza adottare TEPD completo, spostare tokenizzazione o streaming fuori dai worker Python su GPU (come nel sidecar Rust di NVIDIA Dynamo) è spesso un primo passo meno rischioso.

- Allineare la disaggregazione alla taglia del cluster: una pipeline TEPD a quattro stadi ha senso su cluster multi-nodo con carichi pesanti su immagini e documenti; su impianti aziendali più contenuti rendono spesso di più prefix caching e pool PD dimensionati bene.

EMPV / TAKEAWAY

TEPD mostra che su scala multimodale separare solo prefill e decode non basta più: tokenizzazione su CPU ed encoding visivo su GPU vanno profilati e isolati prima che saturino la KV cache o gonfino il TTFT, ma l'orchestrazione a quattro stadi conviene solo su flotte multi-nodo ad alta concorrenza.

[Research Notes](<https://empv.it/it/research-notes/>)
