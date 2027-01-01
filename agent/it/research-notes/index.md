Canonical: https://empv.it/it/research-notes/
Language: it
Type: notesIndex
Last updated: 2026-12-31

EMPV / RESEARCH NOTES

# Note su sistemi, AI e operazioni.

Appunti tecnici e operativi su ciò che costruiamo, testiamo e impariamo: architetture, automazioni, AI locale, integrazioni e decisioni di prodotto.

NOTE / 055

FIELD NOTE / AI GOVERNANCE

## [EU AI Act e Legge 132/2025: checklist tecnica per le PMI che usano sistemi AI](<https://empv.it/it/research-notes/checklist-tecnica-pmi-deployer-eu-ai-act-legge-132-2025/>)

AI Act, Digital Omnibus 2026 e Legge italiana 132/2025: l'alfabetizzazione AI richiede misure adeguate, mentre trasparenza, informativa e controllo umano dipendono da ruolo e uso. Quattro strumenti tecnici aiutano le PMI a documentare i processi, distinguendo gli obblighi già attivi dalle scadenze future.

31/12/2026 6 min EU AI Act Legge 132/2025 AI Governance

NOTE / 054

NEWS NOTE / AI AGENTS

## [GitHub Qubot Season 2: come un agente di data analytics apprende tra una richiesta e l'altra senza gonfiare il contesto](<https://empv.it/it/research-notes/github-qubot-season-2-agenti-analytics-apprendimento-asincrono/>)

Il 22 dicembre 2026 GitHub ha descritto due cicli di apprendimento asincroni per Qubot, il proprio agente interno di data analytics basato su Copilot: una libreria notturna di query indicizzata per intento (+20 punti percentuali dichiarati su domande complesse) e una revisione settimanale che apre pull request per correggere cataloghi e istruzioni. Il dato è interno e i costi restano non pubblici, ma l'architettura è concreta e replicabile.

29/12/2026 5 min GitHub Qubot Agenti AI

NOTE / 053

NEWS NOTE / AI SEARCH

## [Google Search Console apre clic e CTR su AI Overviews e AI Mode: cosa misura davvero](<https://empv.it/it/research-notes/google-search-console-clic-ctr-ai-overviews-ai-mode/>)

Dal 1° dicembre 2026 Google porta clic, CTR medio, query group e impression share delle risposte AI dentro Search Console e API, insieme a Favorites e Search Profiles globali. Il traffico AI diventa finalmente misurabile in prima parte, ma resta aggregato tra AI Overviews e AI Mode e privo di query puntuali.

27/12/2026 5 min Google Search Console AI Overviews

NOTE / 052

NEWS NOTE / AGENTI AI

## [Google ADK e Remote MCP per la supply chain: controllo deterministico su 100+ fonti dati](<https://empv.it/it/research-notes/google-adk-remote-mcp-supply-chain-controllo-deterministico/>)

Google ha dettagliato la piattaforma AI interna per la supply chain dei data center, costruita con ADK, Gemini 4 Hydrogen, Spanner, BigQuery e Remote MCP. Un unico layer semantico governato serve team operativi e agenti di coding, ma il modello poggia su uno stack cloud pesante e non pubblica metriche di costo o latenza.

26/12/2026 5 min Google ADK Remote MCP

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

[1](<https://empv.it/it/research-notes/>) [2](<https://empv.it/it/research-notes/page/2/>) [3](<https://empv.it/it/research-notes/page/3/>) [4](<https://empv.it/it/research-notes/page/4/>) [5](<https://empv.it/it/research-notes/page/5/>) [6](<https://empv.it/it/research-notes/page/6/>) [Successiva](<https://empv.it/it/research-notes/page/2/>)
