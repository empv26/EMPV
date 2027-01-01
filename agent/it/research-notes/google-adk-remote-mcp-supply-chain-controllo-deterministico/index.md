Canonical: https://empv.it/it/research-notes/google-adk-remote-mcp-supply-chain-controllo-deterministico/
Language: it
Type: note
Last updated: 2026-12-26

EMPV / RESEARCH NOTES NOTE / 052

NEWS NOTE / AGENTI AI

# Google ADK e Remote MCP per la supply chain: controllo deterministico su 100+ fonti dati

Google ha dettagliato la piattaforma AI interna per la supply chain dei data center, costruita con ADK, Gemini 4 Hydrogen, Spanner, BigQuery e Remote MCP. Un unico layer semantico governato serve team operativi e agenti di coding, ma il modello poggia su uno stack cloud pesante e non pubblica metriche di costo o latenza.

Pubblicata 2026-12-26 · 5 min

Google ADK Remote MCP Agenti AI Supply Chain Governance Dati

01 / Il fatto

## Riconciliare oltre 100 fonti dati nella supply chain dei data center

Il 22 dicembre 2026 il [Google Developers Blog](<https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/>) ha pubblicato un approfondimento tecnico firmato da Nick Roan e Nestor Trejo Gimenez sulla piattaforma AI interna per la supply chain dei data center. Il sistema riconcilia oltre 100 fonti dati eterogenee  distribuite su più di una dozzina di sistemi operativi, di pianificazione e commerciali.

Google inquadra il problema in due colli di bottiglia paralleli. I team operativi faticano a rispondere a domande trasversali senza riconciliazioni manuali in cui piccoli disallineamenti passano inosservati. Gli sviluppatori interni, a loro volta, perdono tempo a cercare le tabelle autorevoli, chiedere accessi separati e tradurre regole di business non scritte nel codice.

Per affrontare entrambi i fronti, Google ha costruito su Google Cloud una piattaforma unica basata su [Agent Development Kit (ADK)](<https://github.com/google/adk-python>), Gemini 4 Hydrogen, BigQuery, Spanner, agent search in Gemini e [Model Context Protocol (MCP)](<https://modelcontextprotocol.io/>).

- Asset fisici a lungo lead time: chiller, generatori e trasformatori richiedono da 9 a oltre 12 mesi di produzione, quindi un singolo lotto mancante può ritardare l'avvio di una sala server.

- Dati frammentati: oltre 100 fonti dati distribuite su più di una dozzina di sistemi tra ERP, portali fornitori, contratti quadro, distinte base (BOM) e cronoprogrammi di cantiere.

- Primo risultato documentato: entro poche settimane dal lancio, la piattaforma ha individuato una carenza multi-unità di chiller non segnalata prima della costruzione di un grande campus.

02 / Architettura e routing semantico

## Un solo layer semantico e routing per concetti invece degli schemi grezzi

La scelta architetturale centrale è un unico layer semantico governato  che serve sia le sessioni chat dei team operativi sia gli agenti di coding negli IDE. Ogni richiesta attraversa lo stesso guardrail IAM a due livelli sul confine di ingresso prima che l'orchestratore ADK risolva schemi o strumenti.

Google scarta esplicitamente l'approccio di passare interi schemi ERP o distinte base (BOM) dentro un prompt monolitico. Su basi dati aziendali ampie, questa pratica genera join inventati, filtri obbligatori omessi (come codici di organizzazione acquisti o flag di snapshot) e codice fragile.

Al suo posto entra il Concept-First Semantic Routing . Un router semantico mappa l'intento in linguaggio naturale verso un concetto di dominio versionato prima di generare qualsiasi query, ancorando l'agente alle definizioni di business invece che ai nomi grezzi delle tabelle.

- Guardrail IAM a due livelli: il controllo degli accessi avviene una sola volta sul perimetro di ingresso, prima che l'orchestratore ADK risolva schemi, concetti o tool.

- Concetti di business versionati: domande ricorrenti come consegne multi-canale, riconciliazione delle date di fabbisogno o modelli di costo BOM diventano target di routing espliciti.

- Unico layer per due utenze: le chat dei team operativi e gli agenti di coding negli IDE consumano la stessa semantica governata, evitando integrazioni duplicate.

03 / Contratti deterministici e Remote MCP

## Separare ragionamento ed esecuzione con contratti deterministici

Una volta instradata la richiesta sul concetto corretto, l'esecuzione è vincolata da contratti deterministici . L'architettura separa in modo netto il ragionamento flessibile (capire l'intento e mapparlo sul dominio) dall'esecuzione, che segue regole esplicite anziché l'improvvisazione del modello.

Questa separazione rende gestibile Remote MCP  in produzione. Invece di configurazioni MCP locali frammentate o accessi diretti ai database, gli sviluppatori collegano gli agenti a un layer Remote MCP centralizzato che standardizza scoperta dei tool, autenticazione e policy di sicurezza.

Secondo Google, questo confine condiviso ha permesso ai team di ingegneria di rilasciare strumenti interni molto più rapidamente rispetto ai cicli tradizionali, mantenendo tracciabilità centralizzata.

- Contratti deterministici: codificano tabelle autorevoli, filtri WHERE obbligatori e regole di snapshot-pinning, bloccando l'esecuzione (fail-closed) se i vincoli non sono rispettati.

- Dorsale dati: Spanner gestisce la consistenza transazionale dei record operativi e BigQuery i carichi analitici su larga scala, insieme a Gemini 4 Hydrogen e alla ricerca agentica in Gemini.

- Layer Remote MCP: espone tool e schemi approvati tramite un confine remoto standardizzato, permettendo ai builder negli IDE di creare strumenti interni senza wrapper API ad hoc né accesso SQL diretto.

04 / Cosa possono ricavarne le aziende

## Pattern replicabili per chi integra agenti AI su gestionali frammentati

Il caso riguarda data center hyperscale, ma il problema è familiare a molte aziende manifatturiere e logistiche. Ordini nell'ERP, conferme fornitori su portali o fogli di calcolo e distinte base tecniche vivono spesso in silos separati con regole non documentate.

Il resoconto di Google conferma un principio ormai chiaro nei sistemi agentici in produzione: una finestra di contesto più ampia non risolve la frammentazione dei dati. L'affidabilità nasce dal ridurre ciò che il modello può improvvisare , spostando i vincoli di business fuori dall'LLM.

Anche se l'implementazione di Google usa Spanner e BigQuery, la separazione strutturale — IAM sul perimetro, routing per concetti, contratti deterministici e Remote MCP — è replicabile su PostgreSQL, data warehouse standard e orchestratori open-source.

- Definire prima il contratto semantico: prima di collegare agenti a ERP o magazzini, conviene fissare tabelle autorevoli, filtri obbligatori e regole di snapshot come artefatti versionati.

- Unificare operatori e sviluppatori: esporre lo stesso layer Remote MCP a chat operative e agenti IDE evita che la logica di business diverga tra team diversi.

- Tenere IAM fuori dal prompt: identità, permessi e verifiche fail-closed vanno applicati sul perimetro di ingresso e nei tool, mai affidati alle istruzioni testuali del modello.

05 / Limiti e punti aperti

## Lock-in dello stack, metriche assenti e costi di gestione di Remote MCP

Il post è un caso interno di un operatore hyperscale, non un kit pronto all'uso. Restano fuori dal racconto dettagli cruciali, come la frequenza con cui i contratti si rompono quando cambiano gli schemi ERP a monte e come venga misurata nel tempo l'accuratezza del routing.

C'è inoltre un overhead operativo  concreto per organizzazioni più piccole. Gestire server Remote MCP sicuri, policy IAM a due livelli e un catalogo semantico versionato può costare più di alcune integrazioni tradizionali se le fonti dati sono poche.

Per chi valuta questo approccio, il nodo resta il punto di pareggio: sopra decine di sistemi scollegati e più tipologie di agenti un layer Remote MCP governato si ripaga; sotto quella soglia, API deterministiche convenzionali restano più semplici da mantenere.

- Stack proprietario pesante: il progetto si appoggia a Spanner, BigQuery, Gemini 4 Hydrogen e Google Cloud IAM; portarlo in una PMI o nel mid-market richiede di sostituire gran parte dell'infrastruttura.

- Assenza di metriche operative: il post non pubblica tempi di risposta, costi per token, tassi di errore né misure quantitative della riduzione dei tempi di sviluppo dichiarata.

- Costo di manutenzione della governance: mantenere aggiornati concetti versionati, contratti deterministici e server Remote MCP al cambiare degli schemi ERP richiede presidio continuo di data engineering.

EMPV / TAKEAWAY

La piattaforma supply chain di Google mostra che gli agenti AI su dati aziendali frammentati reggono in produzione grazie a IAM sul perimetro, routing per concetti, contratti deterministici e un layer Remote MCP condiviso: principi replicabili anche fuori da Google Cloud, a patto di valutare il costo di manutenzione rispetto alla scala reale delle fonti dati.

[Research Notes](<https://empv.it/it/research-notes/>)
