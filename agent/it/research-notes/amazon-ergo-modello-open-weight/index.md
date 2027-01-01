Canonical: https://empv.it/it/research-notes/amazon-ergo-modello-open-weight/
Language: it
Type: note
Last updated: 2026-12-02

EMPV / RESEARCH NOTES NOTE / 030

TECH NOTE / AI INFRASTRUCTURE

# Amazon Ergo: 1.100 miliardi di parametri e pesi aperti

Amazon presenta un modello open-weight per lo sviluppo software e i flussi agentici, puntando sulla velocità di inferenza e sulla riduzione dei costi.

Pubblicata 2026-12-02 · 4 min

Amazon Ergo Modelli open-weight Mixture of Experts AI locale AWS Bedrock

01 / Il modello

## 1.100 miliardi di parametri, 55 attivi per token

Il 1° dicembre 2026 [Amazon Frontier Model Research](<https://www.aboutamazon.com/amazon-ergo>) ha presentato Ergo durante AWS re:Invent. Il modello è progettato per lo sviluppo software, il ragionamento e attività agentiche di lunga durata.

L’architettura Mixture of Experts (MoE) comprende 1.100 miliardi di parametri, dei quali 55 miliardi vengono attivati per ciascun token elaborato. Questo riduce il calcolo necessario rispetto all’attivazione dell’intera rete. La finestra di contesto è di un milione di token; i pesi sono scaricabili per l’esecuzione su infrastrutture indipendenti da AWS.

02 / Le prestazioni

## I risultati nei benchmark di programmazione

Nel [confronto pubblicato da Amazon](<https://www.aboutamazon.com/amazon-ergo>), Ergo raggiunge il 74,2% su DeepSWE, superando Opus 5.5 e GPT-6 Astra in questa specifica valutazione. Kimi K3.1 Pro rimane avanti anche su Terminal-Bench 4.0.

I risultati dipendono dai compiti e dalle condizioni di valutazione: non dimostrano una superiorità generale del modello rispetto alle alternative proprietarie. EMPV non ha eseguito questi benchmark.

- DeepSWE (pass@1): Kimi K3.1 Pro 77,9%; Fable 5.2 75,2%; Amazon Ergo 74,2%.

- Claude Opus 5.5 71,3%; GPT-6 Astra 71,2%; GLM 5.3 69,5%; Mistral Large 4 59,1%.

03 / Velocità e costi

## L’inferenza su Trainium

Amazon ha progettato Ergo insieme alla propria infrastruttura. Su Trainium3, [Bedrock](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html>) dichiara oltre 400 token di output al secondo. La modalità Turbo, su Trainium3SR, raggiunge 2.200 token al secondo secondo Amazon; è in anteprima limitata e il prezzo non è stato annunciato.

Il profilo globale standard costa 1 dollaro per milione di token in ingresso e 3 dollari per milione in uscita. Per un agente che analizza codice, esegue strumenti e ripete operazioni, velocità e costo dei token incidono sul costo del processo. La latenza degli strumenti e i tentativi falliti vanno misurati separatamente.

04 / L’esecuzione locale

## Pesi scaricabili, requisiti hardware elevati

La [scheda su Hugging Face](<https://huggingface.co/Amazon-FMR/Ergo>) elenca tre formati. I valori indicano la dimensione del download, non la memoria totale necessaria durante l’esecuzione.

I 55 miliardi di parametri attivi per token riducono il carico computazionale, ma gli altri esperti devono rimanere accessibili. Anche il formato più compresso richiede un’infrastruttura considerevole, oltre alla memoria per il runtime e il contesto.

La [licenza Amazon Ergo](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html>) permette uso commerciale, modifica e distribuzione alle condizioni previste. Per fornitori Model-as-a-Service con ricavi aggregati superiori a 20 milioni di dollari in dodici mesi è richiesto un accordo separato prima di offrire il modello come servizio.

- MXFP4: 626 GB

- MXFP8: 1,17 TB

- BF16: 2,22 TB

05 / Il controllo dei dati

## Disponibilità globale e localizzazione

AWS dichiara che Ergo su Bedrock opera senza conservazione di prompt e output e senza accesso degli operatori. La [documentazione regionale](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html>) indica però soltanto profili di inferenza globale e geografico USA al lancio: da Milano è disponibile il profilo globale, non uno esclusivamente europeo.

L’esecuzione autonoma rimane un’alternativa per le organizzazioni con requisiti specifici di localizzazione dei dati, purché dispongano dell’infrastruttura necessaria.

Per valutare residenza dei dati, costi di inferenza e uso di modelli open-weight nei flussi agentici, EMPV affianca le imprese con [AI locale per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

Ergo offre pesi scaricabili e costi API contenuti, ma l’esecuzione autonoma richiede risorse considerevoli. La scelta dipende dal processo, dal costo per attività completata e dai requisiti di localizzazione.

[Research Notes](<https://empv.it/it/research-notes/>)
