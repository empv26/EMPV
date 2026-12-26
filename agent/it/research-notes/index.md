Canonical: https://empv.it/it/research-notes/
Language: it
Type: notesIndex
Last updated: 2026-12-25

EMPV / RESEARCH NOTES

# Note su sistemi, AI e operazioni.

Appunti tecnici e operativi su ciò che costruiamo, testiamo e impariamo: architetture, automazioni, AI locale, integrazioni e decisioni di prodotto.

NOTE / 051

NEWS NOTE / INFRASTRUTTURA AI

## [Cloudflare TEPD: disaggregare tokenizer e vision encoder per scalare LLM multimodali open-weight](<https://empv.it/it/research-notes/cloudflare-tepd-disaggregazione-llm-multimodali/>)

Cloudflare ha pubblicato l'architettura TEPD, separando tokenizzazione ed encoding visivo dalla classica pipeline prefill-decode per LLM multimodali open-weight. Su DeepSeek-V4.1-Flash-1214 il p95 del TTFT cala del 51,9%, ma la complessità si sposta su routing e orchestrazione multi-pool.

25/12/2026 6 min Cloudflare Workers AI LLM Multimodali

NOTE / 050

NEWS NOTE / SICUREZZA AGENTI

## [Supervisione di sicurezza in tempo reale per agenti AI: cosa mostra il modello ibrido di Google DeepMind](<https://empv.it/it/research-notes/google-deepmind-sicurezza-tempo-reale-agenti-ai/>)

Google DeepMind ha pubblicato la prima valutazione del proprio agente integrato di supervisione della sicurezza, che combina regole deterministiche, strumenti di sicurezza e ragionamento AI selettivo per ispezionare le azioni prima dell'esecuzione. Per chi porta agenti in produzione, il nodo resta dividere bene i controlli in codice da quelli affidati a un modello.

24/12/2026 6 min Google DeepMind Agenti AI Sicurezza Runtime

NOTE / 049

NEWS NOTE / AI SEARCH

## [Google ammette in un post poi rimosso che l'AI Search porta «molte meno persone» sui siti web](<https://empv.it/it/research-notes/google-ai-search-calo-traffico-siti-web/>)

In un post del 15 dicembre sul blog di Google Cloud poi rimosso con errore 404, due rappresentanti di Google hanno scritto che i motori di risposta AI portano «molte meno persone» sui siti fonte. Google ha ritirato il testo parlando di «svista editoriale», ma il caso espone il divario tra la narrativa Search e le ricadute reali sul traffico aziendale.

23/12/2026 5 min Google AI Search AI Overviews

NOTE / 048

NEWS NOTE / CYBERSECURITY

## [Attacchi cyber guidati da agenti AI e Autonomous WAF di Cloudflare: perché contano staging e pattern di traffico](<https://empv.it/it/research-notes/cloudflare-attacchi-cyber-agenti-ai-autonomous-waf/>)

Cloudflare registra un aumento del 3.000% delle richieste di incident response dal 1° dicembre per attacchi guidati da framework offensivi agentici contro ambienti staging, API e logica applicativa, e introduce Autonomous WAF in beta chiusa Enterprise per rilevare pattern su finestre di circa 10 minuti.

23/12/2026 6 min Cloudflare Autonomous WAF Attacchi Agentici

NOTE / 047

NEWS NOTE / FRONTIER MODELS

## [Claude Opus 5.6 e Sonnet 5.6: ragionamento sempre attivo, costi API e safeguard aziendali](<https://empv.it/it/research-notes/claude-opus-5-6-sonnet-5-6-ragionamento-sempre-attivo-safeguard/>)

Anthropic rilascia Claude Opus 5.6 e Sonnet 5.6 allo stesso listino per token della serie 5.5, ma rende obbligatorio il thinking adattivo, introduce classificatori con fallback verso modelli precedenti e mantiene 30 giorni di retention sui conti self-serve di Opus.

22/12/2026 6 min Anthropic Claude Opus 5.6 Claude Sonnet 5.6

NOTE / 046

NEWS NOTE / MULTIMODAL SYSTEMS

## [GPT-Live-1.2 con video full-duplex: supporto operativo, privacy in inquadratura e tracciabilità](<https://empv.it/it/research-notes/gpt-live-1-2-video-full-duplex-supporto-operativo/>)

OpenAI rilascia GPT-Live-1.2 su ChatGPT e OpenAI API con video full-duplex nativo su WebRTC a 0,07 dollari al minuto. Portarlo in assistenza tecnica e affiancamento operativo richiede di separare il canale vocale dalla delega al backend, mascherare i dati in inquadratura e registrare un audit trail delle istruzioni.

21/12/2026 5 min OpenAI GPT-Live-1.2 Video Full-Duplex

NOTE / 045

NEWS NOTE / AI INFRASTRUCTURE

## [Mistral 5 Nano e Flash: modelli aperti MoE con contesto da 1 milione di token](<https://empv.it/it/research-notes/mistral-5-nano-flash-modelli-aperti-efficienza/>)

Mistral AI e NVIDIA pubblicano in anteprima Mistral 5 Nano (95B totali, 7B attivi) e Flash (422B totali, 24B attivi): due modelli MoE multimodali con finestra di contesto da 1 milione di token, risultati mirati nella difesa cyber e una licenza open-weight con soglia a 1 miliardo di dollari di fatturato.

18/12/2026 5 min Mistral AI Mistral 5 NVIDIA

NOTE / 044

NEWS NOTE / AI INFRASTRUCTURE

## [NVIDIA Auto-Ontology: dare contesto aziendale certificato agli agenti AI di analytics](<https://empv.it/it/research-notes/nvidia-auto-ontology-contesto-aziendale-agenti-ai/>)

NVIDIA rilascia Auto-Ontology con licenza Apache 2.0: un framework open source che genera bozze di ontologie dai metadati dei database, le sottopone alla certificazione degli esperti di dominio e le espone agli agenti di analytics tramite MCP, REST e CLI.

18/12/2026 5 min NVIDIA Auto-Ontology Agenti AI

NOTE / 043

TECH NOTE / AI INFRASTRUCTURE

## [Gemini Decision 2: classificazione e micro-decisioni multimodali senza generare testo](<https://empv.it/it/research-notes/gemini-decision-2-decisioni-multimodali-senza-testo/>)

Il nuovo decision model di Google DeepMind valuta fino a 1.000 domande tipizzate su testo, immagini, audio, video e PDF in un singolo passaggio fino a 262.144 token, restituendo probabilità calibrate a 0,10 dollari per milione di token di input.

16/12/2026 5 min Google DeepMind Gemini Decision 2 Decision Models

NOTE / 042

NEWS NOTE / AI INFRASTRUCTURE

## [NVIDIA Nemotron 3.5 Decision: un modello open da 8B per le micro-decisioni degli agenti AI in 18 ms](<https://empv.it/it/research-notes/nvidia-nemotron-3-5-decision-8b-micro-decisioni-agenti-ai/>)

Invece di generare testo, il nuovo modello open-weight da 8B di NVIDIA valuta stato, domanda e opzioni chiuse in un singolo passaggio restituendo probabilità esplicite. Come funziona e cosa cambia per gli agenti in produzione.

15/12/2026 4 min NVIDIA Nemotron 3.5 Decision Agenti AI

[1](<https://empv.it/it/research-notes/>) [2](<https://empv.it/it/research-notes/page/2/>) [3](<https://empv.it/it/research-notes/page/3/>) [4](<https://empv.it/it/research-notes/page/4/>) [5](<https://empv.it/it/research-notes/page/5/>) [6](<https://empv.it/it/research-notes/page/6/>) [Successiva](<https://empv.it/it/research-notes/page/2/>)
