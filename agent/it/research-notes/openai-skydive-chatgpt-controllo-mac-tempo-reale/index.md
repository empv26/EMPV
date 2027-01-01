Canonical: https://empv.it/it/research-notes/openai-skydive-chatgpt-controllo-mac-tempo-reale/
Language: it
Type: note
Last updated: 2026-12-15

EMPV / RESEARCH NOTES NOTE / 041

NEWS NOTE / AGENTS

# OpenAI Skydive: ChatGPT controlla il Mac in tempo reale tramite flusso video

Basata su GPT-6.1 Terra, la nuova interfaccia dell'app desktop ChatGPT sostituisce il ciclo a screenshot con lo streaming continuo dello schermo. Cosa cambia per l'automazione aziendale e quali rischi restano aperti.

Pubblicata 2026-12-15 · 4 min

OpenAI Skydive GPT-6.1 Terra Computer Use macOS Agenti AI

01 / L'annuncio

## Cos'è Skydive e dove è disponibile

Il 14 dicembre 2026 [OpenAI](<https://openai.com/index/meet-skydive/>) ha presentato Skydive, una nuova interfaccia integrata nell'app desktop ChatGPT per macOS che consente al modello di vedere e controllare il computer dell'utente in tempo reale. Con istruzioni vocali o testuali, ChatGPT può cliccare, scrivere, navigare tra le applicazioni locali, modificare file e operare nel browser.

Oltre al controllo diretto di mouse e tastiera, Skydive può disegnare sovrapposizioni grafiche e annotazioni sullo schermo per mostrare cosa sta facendo durante la sessione. Il rilascio parte su macOS per tutti gli utenti Business Premium a livello globale e per gli utenti ChatGPT Pro al di fuori dello Spazio Economico Europeo (SEE), del Regno Unito e della Svizzera. Il supporto per Windows e per i piani Pro in queste aree europee è annunciato per una fase successiva.

02 / Architettura

## Dal ciclo a screenshot al flusso video continuo

Come riportato da OpenAI e approfondito da [The Verge](<https://www.theverge.com/ai-artificial-intelligence/1055846/openai-skydive-chatgpt-computer-use>), Skydive si appoggia a GPT-6.1 Terra, un modello della famiglia GPT-6 ottimizzato per ragionamento visivo e interazione desktop. Il cambio architetturale principale riguarda il modo in cui il modello osserva la macchina: invece di scattare una sequenza di screenshot, attendere l'analisi ed eseguire un clic alla volta, GPT-6.1 Terra riceve un flusso video continuo dello schermo mentre elabora direttamente l'input vocale.

Questo ciclo in streaming riduce i tempi morti che finora rendevano lento supervisionare gli agenti di computer use. Invece di attendere minuti per verificare se un agente in sandbox remota abbia premuto il pulsante corretto, l'operatore osserva le azioni in diretta sul proprio schermo locale e interviene quando serve.

- Velocità dichiarata: OpenAI riporta una velocità oltre 10 volte superiore rispetto alle precedenti funzioni di computer use di ChatGPT, con tempi di risposta per singola azione 17 volte più rapidi in modalità standard (fino a 26 volte nella modalità più veloce) rispetto all'esecuzione basata su screenshot con GPT-6.1 Terra.

- Benchmark OSWorld 2.1: su questo benchmark dedicato ad attività multi-step su software desktop, OpenAI dichiara un'accuratezza paragonabile alla configurazione precedente ma con un tempo medio di completamento ridotto da circa 11 minuti a circa 2 minuti.

- Supervisione in diretta: l'utente può correggere o cambiare direzione a voce o via testo mentre l'agente lavora, e interrompere subito l'esecuzione muovendo il mouse, premendo due volte Esc o cliccando Stop.

03 / Impatto operativo

## Quando ha senso rispetto ad API, MCP e RPA

Per aziende e team tecnici la domanda pratica è dove collocare il computer use locale in tempo reale rispetto agli strumenti già esistenti. Dove sono disponibili API affidabili o connettori basati su Model Context Protocol (MCP), le integrazioni strutturate restano più rapide, deterministiche, tracciabili e governabili con permessi granulari.

Skydive copre uno spazio diverso: software desktop datati, gestionali privi di API o flussi estemporanei tra più applicazioni in cui scrivere e mantenere script di Robotic Process Automation (RPA) costa più che guidare un agente dal vivo. Il passaggio dagli agenti confinati nel browser o in sandbox cloud alla postazione reale dell'utente sposta l'uso verso l'esecuzione assistita sotto supervisione continua, più che verso l'automazione non presidiata in background.

04 / Limiti

## Permessi sul desktop, errori e aspetti da verificare

Operare direttamente sulla postazione di lavoro riduce l'attrito per l'utente, ma concentra i rischi operativi e di sicurezza. Poiché l'agente agisce nella sessione autenticata attiva, un'istruzione fraintesa o una finestra imprevista possono incidere su file locali, email o interfacce di produzione prima che l'operatore riesca a fermarlo.

Prima di avviare test pilota in ambito aziendale restano da verificare quattro aspetti tecnici e di governance.

L'uso di agenti desktop con accesso continuo allo schermo richiede regole chiare per il personale e valutazioni di rischio: per questo abbiniamo [formazione AI aziendale](<https://empv.it/it/formazione-ai-aziendale/>) e [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>).

- Tassi di errore sul campo: i dati su velocità e OSWorld 2.1 provengono da valutazioni interne di OpenAI; servono verifiche indipendenti su interfacce aziendali dense, sessioni remote lente e flussi multi-finestra.

- Superficie dei permessi: Skydive richiede permessi di sistema su macOS per leggere lo schermo e controllare gli input dentro la sessione autenticata dell'utente, senza l'isolamento di una sandbox cloud. La stessa OpenAI invita a monitorare con attenzione le azioni prima dell'invio di messaggi o dell'accesso a dati sensibili.

- Governance dei dati e conformità: trasmettere un flusso video continuo del desktop aziendale verso server di inferenza esterni apre nodi concreti su minimizzazione dei dati e privacy, come segnala anche l'esclusione iniziale degli utenti Pro in SEE, Regno Unito e Svizzera.

- Costi e piattaforme mancanti: il consumo effettivo di token, i limiti operativi nell'uso quotidiano continuativo e i log di audit su Business Premium non sono ancora documentati in dettaglio, mentre l'assenza di Windows esclude una quota ampia delle postazioni aziendali.

EMPV / TAKEAWAY

Skydive riduce la latenza del computer use su desktop passando dagli screenshot al flusso video continuo. Per le aziende ha senso valutarlo come assistenza supervisionata su software privi di API, mentre API strutturate e MCP restano preferibili dove servono affidabilità deterministica, audit e permessi granulari.

[Research Notes](<https://empv.it/it/research-notes/>)
