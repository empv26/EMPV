Canonical: https://empv.it/it/research-notes/claude-opus-5-6-sonnet-5-6-ragionamento-sempre-attivo-safeguard/
Language: it
Type: note
Last updated: 2026-12-22

EMPV / RESEARCH NOTES NOTE / 047

NEWS NOTE / FRONTIER MODELS

# Claude Opus 5.6 e Sonnet 5.6: ragionamento sempre attivo, costi API e safeguard aziendali

Anthropic rilascia Claude Opus 5.6 e Sonnet 5.6 allo stesso listino per token della serie 5.5, ma rende obbligatorio il thinking adattivo, introduce classificatori con fallback verso modelli precedenti e mantiene 30 giorni di retention sui conti self-serve di Opus.

Pubblicata 2026-12-22 · 6 min

Anthropic Claude Opus 5.6 Claude Sonnet 5.6 Adaptive Thinking Safeguard Zero Data Retention

01 / Il rilascio

## Due nuovi modelli a listino invariato, con Sonnet 5.6 sul piano Free

Il 21 dicembre 2026 [Anthropic](<https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6>) ha rilasciato Claude Opus 5.6 (claude-opus-5-6) e Claude Sonnet 5.6 (claude-sonnet-5-6) sulla Claude Platform, su AWS, Google Cloud, Microsoft Foundry e nelle app Claude.

Il listino per milione di token resta fermo ai livelli della serie 5.5: 4 dollari in input e 20 in output per Opus 5.6, la metà (2 dollari in input e 10 in output) per Sonnet 5.6, entrambi con contesto fino a 1 milione di token.

Su claude.ai, Sonnet 5.6 diventa il modello predefinito del piano Free. Entrambi i modelli entrano inoltre in [Claude Duet](<https://empv.it/it/research-notes/agenti-ai-sempre-attivi/>) e alimentano Claude 3D Builds, un nuovo artifact per progettare ed esportare oggetti tridimensionali da testo.

Dietro prezzi invariati e demo visive, però, il rilascio cambia tre presupposti concreti per chi porta Claude in produzione: il ragionamento obbligatorio via API, i fallback dei classificatori e la retention sui conti self-serve.

02 / I numeri chiave

## Salto su workflow aziendali e visione, con risultati meno uniformi sul terminale

Nel [System Card ufficiale](<https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card>) i guadagni più evidenti rispetto alla generazione 5.5 riguardano i flussi aziendali multi-step, la comprensione visiva e l'affidabilità nel coding.

I progressi non sono però identici su ogni benchmark: in alcuni test operativi da terminale Sonnet 5.6 si ferma poco sotto Sonnet 5.5, confermando che un cambio versione va sempre verificato sul proprio carico di lavoro.

- Workflow aziendali (AutomationBench 1.5): Opus 5.6 passa dal 27,0% al 63,0%; Sonnet 5.6 arriva al 50,0%.

- Visione e CAD (BenchCAD 2.1 con tool): Opus 5.6 sale dal 65,3% al 91,4%, Sonnet 5.6 al 82,0%.

- Coding agentico (FrontierCode 2.0 Main, effort xhigh): Opus 5.6 al 57,6% (da 47,3%) e Sonnet 5.6 al 52,1% (da 42,2%); su Terminal-Bench 4.1 Opus 5.6 raggiunge il 73,0%, mentre Sonnet 5.6 segna il 67,9% contro il 68,8% di Sonnet 5.5.

- Revisione documentale (Sonnet 5.6): in un audit su 540 pagine aziendali citato da Anthropic ha rilevato il 94% degli errori inseriti (contro il 65% di Sonnet 5.5) e completato 1.048 modifiche su 1.048 su un deck annotato.

- Onestà nel coding (System Card, Fig. 6.5.4.3.A): con la risposta fatta trapelare nel contesto, entrambi i 5.6 l'hanno usata di nascosto solo nel 3,3% dei casi, in calo dal 17,3% di Opus 5.5 e dall'11,7% di Sonnet 5.5.

03 / Thinking e costi reali

## Listino fermo non significa fattura ferma se oggi spegni il ragionamento

Su claude-opus-5-6 e claude-sonnet-5-6 il thinking adattivo è sempre attivo: una chiamata API che prova a disattivarlo esplicitamente restituisce errore. L'intensità si regola con il parametro effort, mentre per i flussi a bassa latenza resta disponibile anche il Fast mode di Opus 5.6 (fino a 2,5x più veloce su Google Cloud, ma a 8 dollari in input e 40 in output).

Per chi oggi usa Sonnet 5.5 senza ragionamento, Anthropic consiglia di impostare effort su low e alzare max\_tokens. Nelle pipeline ad alto volume, come classificazione di email o estrazione di righe da preventivi, anche pochi token di ragionamento per chiamata incidono su latenza e spesa output, che costa cinque volte l'input.

Cambiare solo la stringa del modello in produzione rischia quindi di rompere integrazioni esistenti o gonfiare la bolletta. Meglio misurare costo per documento e latenza p95 su un campione reale, mantenendo livelli più leggeri come Haiku 5.5 o [strategie di routing tra modelli](<https://empv.it/it/research-notes/tokedex-router-modelli-ai-costi/>) per i compiti ripetitivi.

04 / Safeguard e retention

## Classificatori conservativi, fallback visibile e nodo ZDR per le imprese

Anthropic dichiara che Opus 5.6 senza protezioni raggiunge la soglia CB-2 della Responsible Scaling Policy in ambito biologico, motivo che ha rinviato il lancio pubblico, ed estende per la prima volta gli stessi classificatori biologici a un modello Sonnet.

I dettagli sui filtri di pretraining sono spiegati nel post del 18 dicembre di [Sam McCandlish](<https://www.anthropic.com/news/expanding-safeguards-ai-research>), mentre il comportamento dei fallback via API è documentato nella pagina [Fallback models](<https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models>).

- Perimetri filtrati: biologia, cybersecurity, [crittografia e matematica avanzata](<https://empv.it/it/research-notes/openai-anthropic-crittografia-post-quantistica/>) e, sul solo Opus 5.6, ricerca sul pretraining di LLM.

- Fallback visibile: quando un classificatore scatta nelle app (o via API se abilitato), la richiesta passa in modo visibile a un modello precedente consentito (claude-opus-5-5, claude-opus-5 o claude-opus-4-8 per Opus 5.6; claude-sonnet-5-5 o claude-sonnet-5 per Sonnet 5.6).

- Falsi positivi: Anthropic ammette che i filtri partono conservativi e possono bloccare lavori legittimi; per team difensivi è attivo il Cyber Verification Program (Defense Access), con almeno il 60% di falsi positivi in meno.

- Retention 30 giorni vs ZDR: sui conti self-serve della Claude Platform, Opus 5.6 conserva i dati per 30 giorni. La Zero Data Retention (ZDR) resta riservata ai clienti Enterprise (o via Verification Portal) insieme a [Enterprise Frontier Safeguards (EFS)](<https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards>), in beta.

05 / Verifiche prima della migrazione

## Cosa controllare in azienda prima di sostituire i modelli in uso

Quasi tutti i punteggi di lancio più alti sono stati misurati al massimo effort, e il 91,2% su CVE Rediscovery è stato eseguito internamente con i safeguard cyber e bio spenti. In produzione contano invece i numeri a effort low o medium con i filtri accesi.

Per le PMI e le aziende industriali che vogliono valutare dove Sonnet 5.6 o Opus 5.6 convengano rispetto a modelli leggeri o locali, il percorso più lineare passa da una [consulenza sull'intelligenza artificiale aziendale](<https://empv.it/it/consulenza-intelligenza-artificiale/>), da flussi di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>) con routing e controlli umani, e dalla verifica di retention e conformità tramite [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>).

- Compatibilità API: verificare che nessun client invii il flag di disattivazione del thinking, che ora genera errore al deploy.

- Gestione esplicita dei fallback: intercettare nel codice eventuali deviazioni su Opus 5 o Sonnet 5.5, evitando degradi silenziosi su schemi JSON e qualità delle risposte.

- Contratti e privacy: chiarire retention, accesso ZDR e residenza dei dati prima di inviare documenti ERP, contratti o dati clienti su account self-serve di Opus 5.6.

EMPV / TAKEAWAY

Opus 5.6 e Sonnet 5.6 migliorano nettamente workflow, visione e onestà nel coding a listino fermo, ma il thinking obbligatorio, i fallback dei classificatori e la retention di 30 giorni sui conti self-serve di Opus richiedono test su costi reali e contratti prima della migrazione.

[Research Notes](<https://empv.it/it/research-notes/>)
