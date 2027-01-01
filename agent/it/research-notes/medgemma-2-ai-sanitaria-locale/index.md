Canonical: https://empv.it/it/research-notes/medgemma-2-ai-sanitaria-locale/
Language: it
Type: note
Last updated: 2026-12-09

EMPV / RESEARCH NOTES NOTE / 036

TECH NOTE / LOCAL AI

# MedGemma 2: l’AI sanitaria di Google può funzionare anche offline

Due modelli specializzati per sviluppare applicazioni sanitarie con strumenti software e inferenza locale.

Pubblicata 2026-12-09 · 4 min

MedGemma 2 AI sanitaria AI locale Google

01 / Modelli

## Dalle risposte agli strumenti

Il 3 dicembre 2026 [Google ha annunciato MedGemma 2](<https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/>), basato su Gemma 4. La novità è il supporto nativo alle chiamate di strumenti, per costruire applicazioni che consultano cartelle cliniche e documenti autorizzati.

Il modello può generare interrogazioni FHIR o SQL e risposte ancorate a riferimenti forniti dall'applicazione. L'accesso effettivo dipende dai connettori e dai permessi implementati.

02 / Hardware

## Due varianti per l'inferenza locale

La variante [E4B](<https://huggingface.co/google/medgemma-2-E4B-it>) ha circa quattro miliardi di parametri effettivi ed è destinata a dispositivi mobili e installazioni locali. Il contesto dichiarato arriva a 128K token. Google mette a disposizione anche checkpoint per LiteRT-LM, pensati per l'inferenza sul dispositivo.

La variante [26B MoE](<https://huggingface.co/google/medgemma-2-26B-A4B-it>) attiva circa quattro miliardi di parametri per token e supporta fino a 256K token. È progettata per server ospedalieri e cloud privati. I parametri attivi non coincidono con la memoria necessaria: precisione dei pesi, cache e runtime determinano il fabbisogno effettivo. Il contesto massimo dichiarato non garantisce che ogni configurazione locale possa utilizzarlo.

03 / Valutazione

## Risultati e limiti

Nella [model card](<https://huggingface.co/google/medgemma-2-26B-A4B-it>), MedAgentBench registra un tasso di successo del 53,3% per E4B e dell'86,3% per 26B, contro 48,7% e 81,3% per le rispettive versioni Gemma 4. Sono risultati dichiarati da Google su attività simulate, non una validazione clinica indipendente.

I pesi sono distribuiti secondo le condizioni Health AI Developer Foundations, con accesso subordinato all'accettazione dei termini. Google specifica che gli output del modello non sono destinati a determinare direttamente diagnosi, trattamenti, calcoli clinici o decisioni di gestione dei pazienti. Qualsiasi applicazione richiede adattamento, validazione specifica e verifica indipendente.

04 / Integrazione

## La prospettiva EMPV

Una struttura sanitaria deve mappare i flussi informativi, le autorizzazioni e i sistemi prima di introdurre un assistente. L'inferenza locale può ridurre il trasferimento di dati verso servizi esterni, ma non garantisce da sola sicurezza o conformità al GDPR.

In contesti con dati sensibili la valutazione tecnica dell'inferenza locale va sempre affiancata a governance e perimetro normativo: approfondisci il nostro approccio su [AI locale e on-premise](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>).

Un primo caso da valutare in ambiente di prova è la ricerca di informazioni in documenti sintetici, con accessi in sola lettura e verifica umana dei risultati. Le stesse verifiche sulla sicurezza, sulla qualità dei dati e sul carico di lavoro descritte nella nota [AI on-premise vs cloud](<https://empv.it/it/research-notes/ai-on-premise-vs-cloud-quando-conviene/>) restano necessarie. EMPV non ha ancora eseguito test clinici o benchmark indipendenti su MedGemma 2.

EMPV / TAKEAWAY

MedGemma 2 amplia le opzioni per l'AI sanitaria locale, ma l'idoneità clinica dipende dalla validazione dell'intero sistema.

[Research Notes](<https://empv.it/it/research-notes/>)
