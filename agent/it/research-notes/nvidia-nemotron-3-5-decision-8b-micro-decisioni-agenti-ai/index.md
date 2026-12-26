Canonical: https://empv.it/it/research-notes/nvidia-nemotron-3-5-decision-8b-micro-decisioni-agenti-ai/
Language: it
Type: note
Last updated: 2026-12-15

EMPV / RESEARCH NOTES NOTE / 042

NEWS NOTE / AI INFRASTRUCTURE

# NVIDIA Nemotron 3.5 Decision: un modello open da 8B per le micro-decisioni degli agenti AI in 18 ms

Invece di generare testo, il nuovo modello open-weight da 8B di NVIDIA valuta stato, domanda e opzioni chiuse in un singolo passaggio restituendo probabilità esplicite. Come funziona e cosa cambia per gli agenti in produzione.

Pubblicata 2026-12-15 · 4 min

NVIDIA Nemotron 3.5 Decision Agenti AI Decision Models Open Weight Inferenza

01 / Il rilascio

## Perché NVIDIA ha sviluppato un modello dedicato alle decisioni

Il 15 dicembre 2026 [NVIDIA](<https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents>) ha rilasciato Nemotron 3.5 Decision, il suo primo decision model open-weight da 8 miliardi di parametri. I pesi sono distribuiti su Hugging Face con licenza OpenMDW 1.1 in due versioni: [BF16](<https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16>) per personalizzazione e post-training, e [NVFP4](<https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4>) per l'inferenza a bassa latenza.

Il rilascio affronta un collo di bottiglia preciso degli agenti AI multi-step: le micro-decisioni a opzioni chiuse. Scegliere quale tool invocare, verificare che un'azione non sia esposta a prompt injection, valutare la pertinenza di un documento recuperato o decidere se inoltrare una richiesta a un modello più grande o a un operatore umano sono scelte che si moltiplicano a ogni passaggio. Secondo i dati citati da NVIDIA, tra metà settembre e fine ottobre 2026 i decision model sono passati dall'essere una categoria emergente a superare il 20% di tutte le richieste su OpenRouter, secondi per volume solo ai modelli di generazione testuale.

02 / Architettura

## Valutazione bidirezionale in un singolo passaggio invece della generazione di testo

I modelli conversazionali tradizionali rispondono a compiti di classificazione o routing generando testo token per token: l'applicazione deve poi estrarre un sì, un no o un'etichetta dal paragrafo generato, senza sapere quanto il modello fosse certo della scelta. Nemotron 3.5 Decision elimina del tutto la generazione di testo. Riceve tre input strutturati in testo semplice o JSON — uno stato (documento, ticket o traccia di esecuzione), una domanda e un insieme chiuso di opzioni — e li valuta in un singolo passaggio bidirezionale (single forward pass).

Il risultato è una distribuzione di probabilità esplicita sulle opzioni definite. Non dovendo generare testo né token di formattazione, il tempo di risposta resta contenuto e prevedibile anche quando un agente esegue più controlli di sicurezza e pertinenza prima di ogni azione esterna.

- Architettura e contesto: modello denso da 8B basato su backbone Ministral 3 con attenzione bidirezionale e finestra di contesto fino a 128K token supportata da scaling YaRN RoPE.

- Modalità operative: in Fast Mode legge lo stato una sola volta per rispondere in parallelo a più domande o verifiche di policy sullo stesso payload; in Accurate Mode rilegge lo stato insieme a ciascuna domanda per preservare l'accuratezza su documenti lunghi.

- Prestazioni e benchmark dichiarati: NVIDIA riporta una latenza mediana di circa 18 ms per decisione su una singola RTX PRO 6000, il tempo più basso nella fascia 5B–10B sul Decision Index di Hugging Face, e colloca il modello sulla frontiera velocità-accuratezza del benchmark local.ai di EXO Labs su NVIDIA DGX Spark.

- Stack di distribuzione: eseguibile tramite NVIDIA NIM, vLLM, SGLang e llama.cpp, con integrazione nativa in architetture di routing come NVIDIA NeMo Switchyard.

03 / Agenti aziendali

## Separare il piano di controllo dal ragionamento generativo

Nei flussi agentici aziendali in produzione una quota rilevante di costi e latenza deriva dal piano di controllo più che dalla risposta finale. Spostare routing, validazione dei tool, filtro del retrieval e guardrail su un modello da 8B specializzato consente di riservare i modelli frontier alle fasi in cui serve ragionamento aperto o sintesi.

La disponibilità di probabilità esplicite cambia anche il modo in cui si progetta l'escalation. Invece di affidarsi a istruzioni nel prompt per intercettare l'incertezza, l'applicazione può applicare soglie deterministiche: esecuzione automatica sopra una confidenza elevata, passaggio a un modello frontier nella fascia intermedia e invio a un operatore umano nei casi incerti o sensibili. Inoltre, i pesi aperti in formato NVFP4 permettono di ospitare il livello decisionale on-premise accanto a database interni o gestionali, mantenendo in sede i dati usati per triage e controlli di sicurezza.

04 / Limiti

## Cosa resta da verificare in produzione

I numeri pubblicati da NVIDIA mostrano un riferimento chiaro su hardware workstation di fascia alta, ma diversi aspetti operativi restano da verificare sul campo prima di assumere i 18 ms come valore standard per ambienti aziendali ordinari.

Per flussi a basso volume o prototipi in cui la latenza non è il vincolo principale, introdurre un secondo modello e curarne la calibrazione può richiedere più lavoro ingegneristico rispetto a regole deterministiche o a una singola chiamata LLM. Il ritorno architetturale diventa evidente quando un agente esegue decine di controlli di sicurezza, pertinenza e selezione dei tool per ciascuna operazione.

Quando l'azienda valuta modelli compatti da 8B per classificazioni locali a bassa latenza, il dimensionamento rientra nelle verifiche di [AI locale per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

- Hardware di riferimento del benchmark: la latenza mediana di circa 18 ms è misurata da NVIDIA su una RTX PRO 6000 (96 GB di VRAM GDDR7) in formato NVFP4. Mancano ancora dati indipendenti su GPU aziendali più diffuse (come L4, L40S o A100) e su deploy locali via llama.cpp.

- Calibrazione delle probabilità fuori dominio: l'escalation basata su soglie funziona solo se le probabilità restano ben calibrate su input reali di produzione, inclusi documenti aziendali in italiano e lessico di settore non coperto in modo uniforme dal pre-training.

- Impegno operativo del post-training: NVIDIA prevede l'adattamento tramite stack NeMo sul checkpoint BF16, ma addestrare, versionare e monitorare un secondo modello dedicato accanto all'LLM principale introduce complessità che si ripaga soprattutto con volumi sostenuti di chiamate decisionali.

EMPV / TAKEAWAY

Nemotron 3.5 Decision trasforma le micro-decisioni degli agenti — routing, scelta dei tool, filtro del retrieval e guardrail — in un singolo passaggio da 8B con probabilità esplicite. Per le aziende che gestiscono agenti ad alto volume il vantaggio concreto sta nelle soglie deterministiche di escalation e nell'esecuzione on-premise, a patto di verificare latenza reale e calibrazione delle probabilità sul proprio hardware e sui propri documenti.

[Research Notes](<https://empv.it/it/research-notes/>)
