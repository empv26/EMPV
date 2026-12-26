export type CommercialSlug = "software" | "local-ai" | "training";

export type CommercialSection = {
  title: string;
  text: string;
  bullets?: readonly string[];
};

export type CommercialFaq = {
  question: string;
  answer: string;
};

export type CommercialRelatedLink = {
  label: string;
  kind: "processPage" | "aiConsultingPage" | "aiActPage" | "commercial" | "detail" | "note";
  slug?: string;
  detailKind?: "project" | "lab";
  noteId?: string;
};

export type CommercialPageCopy = {
  title: string;
  intro: string;
  sections: readonly CommercialSection[];
  faqTitle: string;
  faqIntro: string;
  faqs: readonly CommercialFaq[];
  related: string;
  relatedLinks: readonly CommercialRelatedLink[];
  cta: string;
};

export const commercialCopy: Record<"it" | "en", Record<CommercialSlug, CommercialPageCopy>> = {
  it: {
    software: {
      title: "Il software deve adattarsi alla tua azienda. Non il contrario.",
      intro:
        "Quando dati e attività sono sparsi tra Excel, email e gestionali, il lavoro si complica. Da Bergamo progettiamo software su misura e moduli integrati intorno ai processi reali di PMI e imprese industriali.",
      sections: [
        {
          title: "Software e dashboard su misura",
          text: "Realizziamo applicazioni web e strumenti interni per organizzare clienti, offerte, commesse, cantieri, officina e attività amministrative, con ruoli e permessi allineati a come lavorano davvero i reparti.",
          bullets: [
            "Gestione commesse, avanzamento lavori, rapportini tecnici e documenti collegati a ogni progetto.",
            "Qualificazione strutturata di richieste e preventivi, lasciando sempre le decisioni commerciali al team.",
            "Dashboard operative per direzione, ufficio tecnico e produzione con visibilità su stati, scadenze e scostamenti.",
          ],
        },
        {
          title: "Integrare il gestionale esistente o svilupparne uno nuovo?",
          text: "Sostituire un ERP storico funzionante introduce spesso costi elevati, fermi operativi e resistenza dei reparti. Prima di proporre uno sviluppo da zero, verifichiamo se conviene costruire un livello operativo su misura attorno al gestionale esistente.",
          bullets: [
            "Integrazione consigliata quando contabilità, fatturazione e anagrafiche reggono ma mancano flussi per ufficio tecnico, preventivi o campo.",
            "Sviluppo dedicato quando il processo core (es. commesse su misura, pianificazione risorse, booking verticale) non è coperto da software a scaffale.",
            "Separazione netta dei ruoli: il gestionale resta la fonte autorevole per i dati contabili, mentre il modulo custom governa l'operatività quotidiana.",
          ],
        },
        {
          title: "Integrazione con ERP e strumenti esistenti, anche senza API native",
          text: "Prima di sostituire un gestionale, verifichiamo come collegarlo agli altri strumenti aziendali per eliminare doppi inserimenti ed errori di trascrizione. Esaminiamo API disponibili, viste database autorizzate, importazioni/esportazioni controllate e regole di validazione del gestionale.",
          bullets: [
            "Collegamenti bidirezionali o controllati su anagrafiche, listini, ordini, ddt e documenti.",
            "Validazioni deterministiche e code di controllo prima della scrittura sul gestionale per evitare dati corrotti o duplicati.",
            "Architettura documentata e verificabile, senza dipendere da macro fragili o passaggi manuali nascosti.",
          ],
        },
        {
          title: "Partiamo dalla discovery, poi consegne graduali",
          text: "Analizziamo flussi, vincoli e obiettivi con le persone che svolgono il lavoro prima di scrivere codice. Durante la discovery distinguiamo ciò che conviene automatizzare da ciò che richiede approvazione umana e definiamo perimetro, priorità e criteri di collaudo del primo rilascio.",
          bullets: [
            "Mappatura sul campo a Bergamo, in Lombardia o da remoto con i referenti dei reparti coinvolti.",
            "Primo rilascio focalizzato sul collo di bottiglia più concreto, estendibile per moduli successivi senza bloccare l'azienda.",
            "Codice sorgente, database e documentazione chiari, manutenibili e senza lock-in proprietario opaco.",
          ],
        },
        {
          title: "Perimetro, limiti e casi realizzati",
          text: "Non vendiamo gestionali pacchettizzati spacciati per su misura né promettiamo percentuali di risparmio prima di analizzare i dati e i flussi reali. I progetti pubblicati — dal sistema operativo per commesse e posa alla qualificazione delle richieste preventivo fino alle piattaforme operative verticali — mostrano l'approccio applicato in contesti reali.",
        },
      ],
      faqTitle: "Domande frequenti sul software su misura",
      faqIntro: "Risposte dirette su integrazione ERP, tempi, proprietà del codice e metodo di lavoro di EMPV a Bergamo.",
      faqs: [
        {
          question: "Quando conviene sviluppare un software su misura invece di cambiare gestionale?",
          answer:
            "Conviene quando il gestionale attuale copre bene contabilità e anagrafiche ma genera fogli Excel, email sparse e reinserimenti manuali tra reparti. In questi casi un modulo su misura integrato risolve il collo di bottiglia senza affrontare i rischi e i tempi di una migrazione ERP completa.",
        },
        {
          question: "Potete collegare un gestionale datato o privo di API native?",
          answer:
            "Sì, previa verifica tecnica di fattibilità. Quando mancano API REST native valutiamo connettori autorizzati su database, tracciati CSV/XML con validazione automatica o layer intermedi con controlli di integrità, scegliendo la soluzione più stabile e manutenibile per i vincoli del fornitore ERP.",
        },
        {
          question: "Come si svolge la fase iniziale di discovery?",
          answer:
            "Affianchiamo direzione e operatori (in sede a Bergamo e in Lombardia oppure da remoto) per tracciare il percorso reale di dati, documenti e decisioni. Il risultato è un perimetro tecnico chiaro con priorità, dipendenze, stime e criteri di collaudo prima di avviare lo sviluppo.",
        },
        {
          question: "Chi resta proprietario del software sviluppato e dei dati?",
          answer:
            "Definiamo contrattualmente proprietà del codice, diritti d'uso, accesso ai repository e collocazione dei dati fin dall'inizio. I dati operativi restano sotto il controllo esclusivo dell'azienda, senza vincoli opachi sul recupero delle informazioni.",
        },
        {
          question: "Come vengono gestiti rilascio e affiancamento ai reparti?",
          answer:
            "Procediamo per rilasci incrementali sul flusso prioritario, con test sui casi reali insieme agli utenti prima della messa in produzione. Questo riduce il rischio di rigetto interno e permette di calibrare il modulo successivo su evidenze operative concrete.",
        },
        {
          question: "È possibile collegare ChatGPT o altri modelli AI a un gestionale senza plugin nativi?",
          answer: "Sì, attraverso un layer API intermedio o un server MCP (Model Context Protocol) sviluppato su misura. Il modello AI non accede mai direttamente al database del gestionale: interroga endpoint controllati con permessi granulari, validazione dei parametri e log di audit. Questo approccio permette di leggere dati, preparare bozze di ordini o preventivi e mantenere l'approvazione finale in capo agli operatori, senza sostituire l'ERP esistente.",
        },
        {
          question: "È possibile collegare ChatGPT o un modello AI a un gestionale ERP esistente?",
          answer: "Sì, ma non tramite prompt generici o copia-incolla manuale. L'integrazione affidabile espone funzioni selezionate del gestionale tramite API o server MCP (Model Context Protocol) con permessi granulari, validazione degli input e log di audit. In questo modo il modello può interrogare dati o preparare bozze operative, mentre le scritture critiche restano governate da regole deterministiche e approvazione umana.",
        },
      ],
      cta: "Parliamo del tuo progetto",
      related: "Automazione dei processi aziendali",
      relatedLinks: [
        { label: "Progetto: Sistema operativo per commesse e posa", kind: "detail", detailKind: "project", slug: "commesse-posa" },
        { label: "Progetto: Qualificazione richieste e preventivi", kind: "detail", detailKind: "project", slug: "richieste-preventivi" },
        { label: "Nota tecnica: Integrare un gestionale invece di sostituirlo", kind: "note", noteId: "integrate-not-replace" },
      ],
    },
    "local-ai": {
      title: "L'intelligenza artificiale, anche all'interno della tua azienda.",
      intro:
        "L'AI locale permette di eseguire modelli open-weight su infrastrutture controllate dall'organizzazione. Prima di investire in server o GPU, valutiamo con test riproducibili se conviene davvero rispetto al cloud o a un'architettura ibrida.",
      sections: [
        {
          title: "AI locale, cloud europeo o architettura ibrida?",
          text: "La scelta dipende da sensibilità dei dati, qualità richiesta in italiano, volume di richieste, latenza e costi di gestione nel tempo. Locale non significa automaticamente più sicuro, più economico o conforme alle normative.",
          bullets: [
            "On-premise / locale: indicato quando segreti industriali, disegni tecnici, dati sanitari o vincoli contrattuali vietano l'invio a provider esterni o quando il volume continuativo ammortizza l'hardware.",
            "Cloud dedicato (region UE): spesso più efficace nella fase iniziale o per compiti di ragionamento complesso dove i modelli proprietari offrono un margine qualitativo superiore.",
            "Architettura ibrida con routing: elaborazione locale per documenti riservati o estrazioni ad alto volume, cloud controllato solo per attività non sensibili approvate.",
          ],
        },
        {
          title: "Documenti, manuali e sistemi aziendali",
          text: "Progettiamo sistemi di ricerca e assistenza su manuali tecnici, procedure interne, capitolati, listini e storici di commessa, rispettando sempre ruoli, permessi di reparto e tracciabilità delle fonti.",
          bullets: [
            "Retrieval documentale (RAG) con citazione esplicita del documento e della revisione consultata.",
            "Capacità di astensione verificata: il sistema deve segnalare quando l'informazione manca invece di inventare una risposta.",
            "Integrazione controllata con ERP, archivi documentali e flussi di approvazione umana.",
          ],
        },
        {
          title: "Hardware, modelli open-weight e memoria reale",
          text: "I benchmark pubblici in inglese non misurano come si comporta un modello sui documenti tecnici o amministrativi in italiano. Attraverso il metodo del nostro Local AI Capability Lab verifichiamo i requisiti reali prima di ogni acquisto.",
          bullets: [
            "Dimensionamento di VRAM/RAM, quantizzazione (FP8, INT4/GGUF), cache di contesto e tempi di risposta sotto richieste simultanee.",
            "Valutazione di modelli compatti, MoE o specializzati su estrazione strutturata JSON, sintesi e classificazione.",
            "Analisi di consumi, aggiornamenti, backup, monitoraggio e manutenzione del server di inferenza.",
          ],
        },
        {
          title: "Fattibilità prima dell'investimento hardware",
          text: "Analizziamo workload, documenti campione, infrastruttura e integrazioni prima di proporre acquisti o sviluppi. La valutazione produce criteri oggettivi di qualità, latenza e costo totale: può indicare una soluzione locale, ibrida o cloud, oppure concludere che al momento non conviene procedere.",
        },
        {
          title: "Sicurezza, isolamento e governance AI Act",
          text: "Eseguire un modello in rete locale riduce l'esposizione verso terzi, ma non elimina i rischi interni: servono controllo accessi sui documenti indicizzati, isolamento tra agenti o reparti che condividono lo stesso server di inferenza, logging e procedure coerenti con GDPR e AI Act.",
        },
      ],
      faqTitle: "Domande frequenti sull'AI locale aziendale",
      faqIntro: "Criteri pratici su privacy, hardware, qualità dei modelli open-weight e costi di esercizio on-premise.",
      faqs: [
        {
          question: "Quando conviene davvero un sistema AI on-premise rispetto al cloud?",
          answer:
            "Conviene quando i documenti trattati contengono proprietà intellettuale o dati che non possono lasciare la rete aziendale, oppure quando l'uso è continuativo e ad alto volume tale da giustificare l'investimento in hardware dedicato e manutenzione rispetto ai costi API.",
        },
        {
          question: "Con l'AI locale i dati aziendali escono dalla nostra rete?",
          answer:
            "No, se l'intera catena (modello di inferenza, embedding, database vettoriale e interfaccia) è ospitata su server aziendali o infrastruttura dedicata isolata. In fase di progetto verifichiamo esplicitamente che nessun componente richiami API esterne o telemetrie non autorizzate.",
        },
        {
          question: "Che hardware serve per eseguire un LLM locale in azienda?",
          answer:
            "Dipende dalla dimensione del modello, dalla lunghezza dei documenti e dal numero di utenti simultanei. Per estrazioni mirate e ricerca documentale in piccole/medie squadre possono bastare workstation o server con singola GPU professionale; carichi concorrenti o modelli MoE estesi richiedono nodi multi-GPU. Dimensioniamo l'hardware solo dopo test sui vostri casi reali.",
        },
        {
          question: "Come verificate l'affidabilità di un modello open-weight sui documenti italiani?",
          answer:
            "Costruiamo un set di test rappresentativo sui vostri documenti e compiti reali (estrazione campi, domande su manuali, casi limite) misurando accuratezza fattuale, fedeltà alle fonti, validità del formato JSON, capacità di astensione e latenza prima di decidere il passaggio in produzione.",
        },
        {
          question: "Installare un modello AI on-premise ci rende automaticamente conformi all'AI Act e al GDPR?",
          answer:
            "No. L'infrastruttura locale aiuta sulla sovranità del dato, ma restano necessari controllo accessi per ruolo, tracciabilità degli output, supervisione umana, alfabetizzazione del personale e valutazione dei rischi normativi in base all'uso concreto del sistema.",
        },
      ],
      cta: "Richiedi una valutazione AI locale",
      related: "Automazione dei processi aziendali",
      relatedLinks: [
        { label: "AI Lab: Local AI Capability Lab", kind: "detail", detailKind: "lab", slug: "local-ai" },
        { label: "Nota tecnica: AI on-premise vs cloud: quando conviene", kind: "note", noteId: "on-premise-vs-cloud" },
        { label: "Nota tecnica: Come valutare un LLM locale prima della produzione", kind: "note", noteId: "local-llm-evaluation" },
      ],
    },
    training: {
      title: "Formazione intelligenza artificiale per aziende",
      intro:
        "Corsi pratici per direzione, responsabili e team operativi a Bergamo, in Lombardia e in tutta Italia. Lavoriamo su attività reali di reparto con attenzione ai dati, alla verifica delle risposte e all'uso responsabile.",
      sections: [
        {
          title: "Dalle basi ai casi operativi di ogni reparto",
          text: "Spieghiamo senza gergo inutile come funzionano i modelli linguistici, perché sbagliano e come formulare richieste strutturate che producano bozze utili e verificabili nel lavoro quotidiano.",
          bullets: [
            "Commerciale e amministrazione: sintesi di richieste e capitolati, bozze di risposte, strutturazione dati da email e allegati.",
            "Ufficio tecnico e operations: consultazione di documentazione tecnica, checklist di controllo, confronto tra revisioni e reportistica.",
            "Metodi ripetibili di verifica: come individuare errori plausibili, controllare fonti e numeri ed evitare deleghe cieche.",
          ],
        },
        {
          title: "Percorsi separati per direzione, responsabili e operativi",
          text: "Un corso generico uguale per tutti lascia spesso i partecipanti senza applicazioni concrete. Definiamo contenuti, durata ed esercitazioni in base ai ruoli, agli strumenti già autorizzati in azienda e al livello di partenza del team.",
          bullets: [
            "Sessione direzione e responsabili: dove l'AI ha senso nei processi aziendali, limiti reali, costi, priorità e governance.",
            "Laboratori operativi per reparto: esercitazioni guidate su casi d'uso realistici raccolti prima dell'aula.",
            "Erogazione in presenza a Bergamo e in Lombardia oppure in sessioni online interattive a piccoli gruppi.",
          ],
        },
        {
          title: "Sicurezza dei dati e perimetro degli strumenti approvati",
          text: "Uno dei rischi principali nell'adozione spontanea è l'uso non controllato di account personali su documenti riservati. Durante il percorso chiariamo quali dati possono essere elaborati, come anonimizzare o separare le informazioni sensibili e quali configurazioni aziendali riducono l'esposizione.",
        },
        {
          title: "Alfabetizzazione AI e requisiti AI Act",
          text: "Dal 2 febbraio 2025 l'articolo 4 del Regolamento europeo sull'IA (AI Act) richiede alle organizzazioni che utilizzano sistemi AI misure adeguate di alfabetizzazione per il personale coinvolto, proporzionate al ruolo e al contesto d'uso.",
          bullets: [
            "Introduzione chiara a rischi operativi, limiti dei modelli, bias, supervisione umana e responsabilità di ruolo.",
            "Tracciamento dei contenuti formativi svolti e linee guida interne riutilizzabili dal team.",
            "Integrazione diretta con il servizio dedicato di consulenza AI Act quando servono inventario sistemi, classificazione rischi e procedure formali.",
          ],
        },
        {
          title: "Materiali pratici e continuità dopo l'aula",
          text: "Ogni percorso prevede raccolta preliminare delle esigenze, esempi tarati sul settore dell'azienda e schede di verifica pronte all'uso. Non rilasciamo certificazioni formali né promettiamo automazioni miracolose: l'obiettivo è un'adozione concreta, prudente e misurabile nei reparti.",
        },
      ],
      faqTitle: "Domande frequenti sulla formazione AI aziendale",
      faqIntro: "Informazioni pratiche su destinatari, prerequisiti, riservatezza dei dati, AI Act e modalità dei corsi.",
      faqs: [
        {
          question: "A chi è rivolta la formazione AI aziendale di EMPV?",
          answer:
            "È pensata per direzione, responsabili di reparto e dipendenti operativi di PMI e imprese industriali (ufficio commerciale, amministrazione, ufficio tecnico, operations). I moduli vengono separati per ruolo in modo che ogni gruppo lavori su attività pertinenti.",
        },
        {
          question: "Serve avere già competenze tecniche o licenze AI attive?",
          answer:
            "No. Adattiamo il livello sia a chi parte da zero sia a team che usano già ChatGPT, Copilot o altri assistenti ma vogliono metodo, verifiche strutturate e regole comuni. Gli strumenti usati in aula vengono concordati prima con l'azienda.",
        },
        {
          question: "La formazione aiuta a rispettare l'obbligo di alfabetizzazione dell'AI Act?",
          answer:
            "Sì, affrontiamo il funzionamento dei modelli, i limiti tecnici, i rischi sui dati e il ruolo della supervisione umana in linea con il requisito di alfabetizzazione AI. Per l'adeguamento complessivo (inventario, classificazione rischi e documentazione) affianchiamo il servizio dedicato di consulenza AI Act.",
        },
        {
          question: "I nostri documenti riservati vengono caricati su servizi esterni durante il corso?",
          answer:
            "No. Non richiediamo l'inserimento di dati riservati in servizi non approvati dall'azienda: le esercitazioni usano documenti sintetici, esempi anonimizzati oppure esclusivamente gli ambienti aziendali già autorizzati.",
        },
        {
          question: "I corsi si svolgono in sede a Bergamo o anche da remoto?",
          answer:
            "Entrambe le modalità sono disponibili: svolgiamo sessioni in presenza presso le aziende a Bergamo, in Lombardia e nel Nord Italia, oppure percorsi online interattivi divisi in moduli brevi per non bloccare l'operatività dei reparti.",
        },
      ],
      cta: "Parliamo della formazione del tuo team",
      related: "Automazione dei processi aziendali",
      relatedLinks: [
        { label: "Consulenza e adeguamento AI Act", kind: "aiActPage" },
        { label: "AI locale e on-premise per documenti aziendali", kind: "commercial", slug: "local-ai" },
      ],
    },
  },
  en: {
    software: {
      title: "Software should fit your business. Not the other way around.",
      intro:
        "When data and work are scattered across spreadsheets, email and business systems, operations slow down. From Bergamo, Italy, we design custom software and integration layers around the actual workflows of SMEs and industrial teams.",
      sections: [
        {
          title: "Custom software and operational dashboards",
          text: "We build web applications and internal tools to organize customers, quotes, jobs, field installations, workshop operations and administration, with role-based permissions matching how your teams actually work.",
          bullets: [
            "Job tracking, work progress, field service reports and documents linked to each order or project.",
            "Structured request intake and quoting flows that keep commercial approvals firmly in human hands.",
            "Operational dashboards for leadership, technical offices and production showing status, deadlines and variances.",
          ],
        },
        {
          title: "Integrate your existing ERP or build from scratch?",
          text: "Replacing a working legacy ERP often brings high migration costs, operational disruption and staff friction. Before recommending a rewrite, we evaluate whether a tailored operating layer around the existing ERP solves the bottleneck cleanly.",
          bullets: [
            "Integration first when accounting, invoicing and master data work reliably, while bottlenecks live between email, spreadsheets and departments.",
            "Custom applications when core operations (custom job orders, installation scheduling, vertical workflows) are poorly served by off-the-shelf tools.",
            "Clear system boundaries: the ERP stays authoritative for accounting records while the custom layer handles day-to-day operational handoffs.",
          ],
        },
        {
          title: "Integrating existing ERPs, even without native APIs",
          text: "Before replacing an ERP, we review how to connect it to your surrounding tools to cut duplicate data entry and transcription errors. We inspect available APIs, authorized database views, validated import/export pipelines and ERP business rules.",
          bullets: [
            "Controlled integrations covering customer master data, price lists, orders, delivery notes and documents.",
            "Deterministic validation rules and review queues before writing back to the ERP to prevent corrupted or duplicate records.",
            "Documented, maintainable integration architecture without fragile hidden macros or undocumented manual workarounds.",
          ],
        },
        {
          title: "Discovery first, then phased delivery",
          text: "We map workflows, constraints and goals directly with the people who execute the work before writing code. During discovery we separate automatable steps from human approvals and agree scope, priorities and acceptance criteria for the first release.",
          bullets: [
            "On-site workflow mapping in Bergamo and Lombardy or remote discovery across Italy and Europe.",
            "Incremental first release focused on the highest-friction workflow, expandable step by step without halting operations.",
            "Clean, documented source code and database ownership with no opaque vendor lock-in.",
          ],
        },
        {
          title: "Scope, limits and delivered projects",
          text: "We do not resell packaged ERPs disguised as custom builds, nor promise percentage savings before inspecting real data and workflows. Our published case studies—covering job and installation operations, quote request qualification and vertical operating platforms—show this engineering approach in practice.",
        },
      ],
      faqTitle: "Frequently asked questions about custom software",
      faqIntro: "Direct answers on ERP integration, discovery, code ownership and phased delivery from EMPV in Bergamo.",
      faqs: [
        {
          question: "When does custom software make more sense than replacing our ERP?",
          answer:
            "It makes sense when your current ERP handles accounting and master records reliably, but teams rely on spreadsheets, email threads and manual re-entry to coordinate quotes, jobs or production. An integrated custom module removes the friction without the cost and disruption of a full ERP migration.",
        },
        {
          question: "Can you integrate an older ERP that lacks native APIs?",
          answer:
            "Yes, subject to technical feasibility checks. When native REST APIs are unavailable, we evaluate authorized database access, validated CSV/XML exchange pipelines or controlled middleware layers with integrity checks, selecting the most stable option within your ERP vendor's constraints.",
        },
        {
          question: "What happens during the initial discovery phase?",
          answer:
            "We work with leadership and operational staff—on-site in Bergamo and Lombardy or remotely—to trace how requests, documents and approvals move today. The output is a clear technical scope with priorities, integration constraints, estimates and acceptance criteria before development begins.",
        },
        {
          question: "Who owns the custom software and operational data?",
          answer:
            "Code ownership, usage rights, repository access and data hosting are defined contractually from the start. Operational data remains under your company's control with clean exportability and no opaque lock-in.",
        },
        {
          question: "How are rollout and team adoption handled?",
          answer:
            "We deliver incrementally starting from one priority workflow, testing against real operational cases with end users before go-live. This lowers adoption risk and grounds the next module in real usage rather than guesswork.",
        },
        {
          question: "Can ChatGPT or other AI models connect to an ERP that has no native plugin?",
          answer: "Yes, through a custom API middleware layer or an MCP (Model Context Protocol) server. The AI model never queries the ERP database directly; instead, it calls scoped endpoints with role-based permissions, input validation, and audit logging. This architecture lets teams query records or draft quotes and orders while keeping final approvals under human control, without replacing the existing ERP.",
        },
        {
          question: "Can you connect ChatGPT or an AI model to an existing ERP system?",
          answer: "Yes, but not through ad-hoc prompts or manual copy-pasting. Reliable ERP integration exposes scoped read and write operations via APIs or an MCP (Model Context Protocol) server with role-based permissions, input validation, and audit logs. The model can query records or draft operational actions, while critical state changes remain governed by deterministic business rules and human approval.",
        },
      ],
      cta: "Discuss your project",
      related: "Business process automation",
      relatedLinks: [
        { label: "Project: Job and installation operating system", kind: "detail", detailKind: "project", slug: "commesse-posa" },
        { label: "Project: Request qualification and quoting system", kind: "detail", detailKind: "project", slug: "richieste-preventivi" },
        { label: "Research Note: When to integrate an ERP instead of replacing it", kind: "note", noteId: "integrate-not-replace" },
      ],
    },
    "local-ai": {
      title: "Artificial intelligence, also within your business.",
      intro:
        "Local AI runs selected open-weight models on infrastructure controlled by your organization. Before you buy servers or GPUs, we run reproducible feasibility checks to determine whether local, cloud or hybrid deployment actually fits.",
      sections: [
        {
          title: "Local AI, EU cloud or hybrid architecture?",
          text: "The right choice depends on data sensitivity, output quality in your business language, query volume, latency and long-term maintenance cost. On-premise is not automatically safer, cheaper or legally compliant.",
          bullets: [
            "On-premise / local: suited to industrial IP, technical drawings, sensitive records or strict contractual boundaries where data cannot leave your network, or sustained high-volume workloads that amortize hardware.",
            "Dedicated EU cloud: often faster and stronger for initial pilots or complex reasoning where frontier hosted models retain a measurable quality advantage.",
            "Hybrid routing: local inference for sensitive documents or high-volume extraction, paired with approved cloud APIs only for non-confidential workloads.",
          ],
        },
        {
          title: "Internal documents, manuals and business systems",
          text: "We design retrieval and assistant workflows over technical manuals, internal procedures, specifications, price lists and job histories while preserving role permissions and source traceability.",
          bullets: [
            "Document retrieval (RAG) that cites the exact source document and revision used.",
            "Tested abstention behavior so the model flags missing information instead of fabricating an answer.",
            "Controlled integration with ERPs, document repositories and human approval checkpoints.",
          ],
        },
        {
          title: "Hardware sizing, open-weight models and real memory budgets",
          text: "Generic English leaderboards do not predict how an open-weight model handles messy enterprise PDFs or domain terminology. Using the reproducible methodology of our Local AI Capability Lab, we measure actual requirements before hardware procurement.",
          bullets: [
            "VRAM/RAM sizing, quantization formats (FP8, INT4/GGUF), context-cache memory and latency under concurrent load.",
            "Evaluation of compact, MoE or specialized models on structured JSON extraction, summarization and classification.",
            "Assessment of power, updates, backups, monitoring and ongoing server operations.",
          ],
        },
        {
          title: "Feasibility before hardware investment",
          text: "We evaluate workloads, representative documents, infrastructure and integration boundaries before recommending hardware purchases or full builds. The assessment yields concrete quality, latency and operating-cost evidence—and may recommend local, hybrid or cloud deployment, or conclude that proceeding is not worthwhile.",
        },
        {
          title: "Security, isolation and EU AI Act governance",
          text: "Running weights on local servers reduces third-party exposure but does not solve internal security by itself. Production deployments still require role-based document permissions, isolation between agents or departments sharing an inference host, audit logs and governance aligned with GDPR and the EU AI Act.",
        },
      ],
      faqTitle: "Frequently asked questions about on-premise AI",
      faqIntro: "Practical criteria on data boundaries, hardware sizing, open-weight evaluation and compliance.",
      faqs: [
        {
          question: "When does on-premise AI make sense compared with cloud APIs?",
          answer:
            "It makes sense when workflows process intellectual property or regulated records that cannot leave your network, or when sustained, high-volume processing makes dedicated hardware more predictable than per-token cloud bills.",
        },
        {
          question: "Does business data leave our network with local AI?",
          answer:
            "No, provided the entire stack—inference engine, embeddings, vector index and interface—runs on your own servers or isolated private infrastructure. During architecture design we explicitly verify that no component calls external APIs or unauthorized telemetry.",
        },
        {
          question: "What hardware is needed to run a local LLM in production?",
          answer:
            "Requirements depend on model size, document context length and concurrent users. Focused extraction or internal document search for small teams may fit on a single professional GPU server, whereas higher concurrency or large MoE models require multi-GPU nodes. We size hardware only after benchmarking your real workloads.",
        },
        {
          question: "How do you verify whether an open-weight model is reliable on our documents?",
          answer:
            "We build a representative evaluation set from your actual tasks and documents—measuring factual accuracy, source grounding, valid JSON schema output, safe abstention and response latency before committing to production.",
        },
        {
          question: "Does running AI on-premise automatically make us compliant with GDPR and the EU AI Act?",
          answer:
            "No. Local hosting strengthens data control, but role-based permissions, logging, human oversight, staff AI literacy and risk classification under the EU AI Act still depend on how the system is governed and used.",
        },
      ],
      cta: "Request a local AI assessment",
      related: "Business process automation",
      relatedLinks: [
        { label: "AI Lab: Local AI Capability Lab", kind: "detail", detailKind: "lab", slug: "local-ai" },
        { label: "Research Note: On-premise vs cloud AI: when each makes sense", kind: "note", noteId: "on-premise-vs-cloud" },
        { label: "Research Note: How to evaluate a local LLM before production", kind: "note", noteId: "local-llm-evaluation" },
      ],
    },
    training: {
      title: "Artificial intelligence training for businesses",
      intro:
        "Practical corporate AI training for leadership, managers and operational teams from Bergamo across Italy. Exercises focus on real departmental work, output verification, data boundaries and responsible use.",
      sections: [
        {
          title: "From fundamentals to real departmental workflows",
          text: "We explain clearly how language models work, why they fail and how to structure prompts and verification steps that produce dependable drafts in everyday business operations.",
          bullets: [
            "Sales and administration: summarizing tenders and inquiries, drafting replies and structuring data from emails and attachments.",
            "Technical and operations teams: navigating technical documentation, verification checklists, revision comparisons and reporting.",
            "Repeatable verification habits: spotting plausible errors, checking figures and sources, and keeping critical decisions human.",
          ],
        },
        {
          title: "Separate tracks for leadership, managers and operational teams",
          text: "One-size-fits-all workshops rarely translate into daily habits. We tailor scope, duration and exercises to each group's role, approved company tools and starting familiarity.",
          bullets: [
            "Leadership and managers: where AI fits in business workflows, real limitations, cost trade-offs, priorities and governance.",
            "Hands-on department labs: guided exercises built from real use cases gathered ahead of the session.",
            "Delivered on-site in Bergamo and Lombardy or in interactive remote workshops for focused groups.",
          ],
        },
        {
          title: "Data confidentiality and approved tool boundaries",
          text: "Uncontrolled use of personal AI accounts on confidential documents is one of the fastest-growing operational risks. Our training establishes clear rules on what can and cannot be entered, how to sanitize inputs and how approved enterprise environments reduce exposure.",
        },
        {
          title: "AI literacy and EU AI Act readiness",
          text: "Since 2 February 2025, Article 4 of the EU AI Act has required organizations deploying AI systems to ensure appropriate AI literacy for staff involved in their operation and use, proportionate to role and context.",
          bullets: [
            "Clear coverage of operational risks, model failure modes, bias, human oversight and role accountability.",
            "Structured training outlines and internal usage guidelines your team can reference afterward.",
            "Direct handover to our dedicated AI Act consulting service when formal inventories, risk classification and procedures are needed.",
          ],
        },
        {
          title: "Practical materials and post-workshop continuity",
          text: "Every program starts with pre-session use-case collection and concludes with reusable checklists and verification patterns tailored to your industry. We do not issue formal certifications or promise unrealistic automation gains—the goal is disciplined, measurable adoption across teams.",
        },
      ],
      faqTitle: "Frequently asked questions about corporate AI training",
      faqIntro: "Practical details on participants, prerequisites, data confidentiality, EU AI Act literacy and delivery formats.",
      faqs: [
        {
          question: "Who is EMPV's corporate AI training designed for?",
          answer:
            "It is built for executives, department managers and operational staff in SMEs and industrial businesses—including sales, administration, technical offices and operations. Sessions are split by role so every group works on relevant tasks.",
        },
        {
          question: "Do participants need technical skills or existing AI licenses?",
          answer:
            "No. We tailor sessions both for beginners and for teams already using ChatGPT, Copilot or other assistants who need consistent workflows, verification habits and shared rules. Classroom tools are agreed with the company beforehand.",
        },
        {
          question: "Does the training support the EU AI Act literacy obligation?",
          answer:
            "Yes. We cover how models work, failure modes, data boundaries and human oversight aligned with AI literacy expectations. For full organizational readiness—system inventories, risk classification and formal documentation—we offer our dedicated AI Act consulting service.",
        },
        {
          question: "Are confidential company documents uploaded to external services during exercises?",
          answer:
            "No. Exercises never require entering confidential data into unapproved tools: we use synthetic documents, anonymized cases or exclusively the enterprise environments already authorized by your company.",
        },
        {
          question: "Is training delivered on-site in Bergamo or remotely?",
          answer:
            "Both formats are available: on-site workshops for companies in Bergamo, Lombardy and Northern Italy, or interactive remote modules scheduled in short blocks so teams can participate without disrupting daily operations.",
        },
      ],
      cta: "Discuss training for your team",
      related: "Business process automation",
      relatedLinks: [
        { label: "AI Act consulting and compliance", kind: "aiActPage" },
        { label: "On-premise AI and local LLMs for business data", kind: "commercial", slug: "local-ai" },
      ],
    },
  },
};
