import type { SiteLang } from "./detailContent";

export type ProcessPageSection = {
  label: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ProcessPageFaq = {
  question: string;
  answer: string;
};

export type ProcessPageContent = {
  kicker: string;
  title: string;
  lead: string;
  principleLabel: string;
  principle: string;
  tags: string[];
  sections: ProcessPageSection[];
  faqTitle: string;
  faqIntro: string;
  faqs: ProcessPageFaq[];
  relatedLabel: string;
  relatedTitle: string;
  relatedIntro: string;
  servicesLinkLabel: string;
  resources: { kind: "note" | "project"; id: string; title: string; description: string }[];
  contactLabel: string;
  contactTitle: string;
  contactBody: string;
  emailLabel: string;
  whatsappLabel: string;
  backLabel: string;
};

export const processPageContent: Record<SiteLang, ProcessPageContent> = {
  it: {
    kicker: "Automazione dei processi aziendali · Bergamo",
    title: "Automazione dei processi aziendali: meno attività ripetitive, più tempo per il lavoro importante.",
    lead: "Una richiesta arriva via email. Qualcuno la ricopia in Excel, un'altra persona apre il gestionale e un terzo collega cerca il documento aggiornato. Il problema non è quasi mai un singolo software: sono i passaggi che non si parlano.",
    principleLabel: "Il punto di partenza",
    principle: "Capire il percorso di un'informazione prima di decidere quale parte del lavoro automatizzare.",
    tags: ["Processi aziendali", "Integrazioni", "Software su misura", "AI quando serve"],
    sections: [
      {
        label: "01 / Dove guardare",
        title: "Il tempo si perde spesso tra uno strumento e l'altro.",
        paragraphs: [
          "Nelle aziende che lavorano su commessa o gestiscono molte richieste, lo stesso dato può attraversare caselle email, fogli di calcolo, gestionali e messaggi. Ogni passaggio può richiedere una verifica, un reinserimento o una telefonata per ricostruire il contesto.",
          "Prima di parlare di automazione, seguiamo una pratica dall'inizio alla fine: chi la riceve, dove vengono raccolte le informazioni, chi può cambiarle e quando si considera conclusa. È qui che emergono le attività ripetute e le decisioni che non possono essere delegate."
        ]
      },
      {
        label: "02 / Come interveniamo",
        title: "Mappare il processo serve a non automatizzare l'errore.",
        paragraphs: [
          "Mettiamo a confronto il flusso attuale (AS-IS) con quello possibile (TO-BE). Identifichiamo gli strumenti da conservare, i dati da condividere e i punti in cui una persona deve confermare ciò che il sistema ha preparato.",
          "Un intervento può essere un'integrazione, una piccola applicazione interna, una regola deterministica oppure una funzione AI. Non scegliamo l'AI per principio: la utilizziamo soltanto quando aggiunge una capacità utile e verificabile. La ricognizione serve anche a rendere espliciti passaggi, responsabilità e vincoli prima di scegliere cosa sviluppare."
        ],
        bullets: [
          "Una sola fonte autorevole per ogni dato importante",
          "Passaggi automatici dove le regole sono chiare",
          "Verifiche e autorizzazioni umane dove servono",
          "Stati e responsabilità comprensibili al team"
        ]
      },
      {
        label: "03 / Cosa non serve rifare",
        title: "Il gestionale esistente può rimanere al centro.",
        paragraphs: [
          "Sostituire un ERP non è sempre la soluzione al problema. Se il software già gestisce correttamente ordini, fatture o magazzino, può essere più sensato collegargli il pezzo mancante: raccolta delle richieste, controllo dei documenti, preparazione dei dati o avanzamento delle attività.",
          "L'integrazione va verificata prima di essere promessa. API disponibili, esportazioni, permessi e qualità dei dati determinano quello che si può fare davvero. Dove non esiste un'interfaccia affidabile, lo segnaliamo e valutiamo alternative."
        ]
      },
      {
        label: "04 / Situazioni concrete",
        title: "Preventivi, ordini e commesse sono punti di partenza diversi.",
        paragraphs: [
          "Una richiesta di preventivo incompleta può diventare un percorso guidato che raccoglie prima i dati necessari, lasciando la valutazione commerciale a chi ne ha la responsabilità.",
          "Un ordine ricevuto per email può essere interpretato e preparato per il gestionale, ma deve esistere una verifica quando quantità, codici o condizioni non sono univoci. In una commessa, invece, la priorità può essere far seguire misure, documenti e aggiornamenti al lavoro, dal sopralluogo fino alla posa.",
          "Questi esempi illustrano problemi e approcci diversi, non risultati standard promessi a qualsiasi azienda."
        ]
      },
      {
        label: "05 / Come misuriamo",
        title: "Una modifica ha senso se cambia qualcosa nel lavoro quotidiano.",
        paragraphs: [
          "Prima dell'intervento scegliamo una misura comprensibile: quanti reinserimenti richiede una pratica, quanto tempo passa tra richiesta e presa in carico, quante verifiche manuali sono necessarie o quante informazioni mancano alla prima raccolta.",
          "Confrontiamo lo stesso processo prima e dopo, tenendo conto delle eccezioni. Non promettiamo percentuali di risparmio senza una base reale. Se il risultato non è misurabile o il cambiamento complica il lavoro, va rivisto. Per una prima valutazione bastano un caso rappresentativo, gli strumenti coinvolti e le eccezioni più frequenti; la fattibilità tecnica va poi verificata."
        ]
      },
      {
        label: "06 / Architettura di integrazione",
        title: "Come integrare il gestionale esistente senza sostituirlo",
        paragraphs: [
          "Prima di cambiare ERP, conviene valutare se il collo di bottiglia dipende dal gestionale o dai passaggi manuali tra email, fogli di calcolo, CRM e magazzino. Scegliere il livello di integrazione adatto riduce rischi operativi e fermo macchina, mantenendo il controllo umano su ordini, preventivi e ciclo passivo.",
        ],
        bullets: [
          "API native e webhook: ideali per ERP moderni quando serve sincronizzare ordini, anagrafiche clienti e giacenze in tempo reale.",
          "Middleware e connettori SQL: indicati per gestionali on-premise con database accessibile ma privi di API complete per commesse o produzione.",
          "Orchestrazione workflow e OCR controllato: utili per acquisire DDT, fatture fornitori e richieste preventivo con validazione umana prima della scrittura.",
          "Quando invece valutare un modulo su misura: se il gestionale attuale impone doppi inserimenti cronici su sopralluoghi, cantieri o avanzamento lavori.",
        ],
      },
    ],
    faqTitle: "Domande frequenti sull'automazione dei processi",
    faqIntro: "Risposte concrete su integrazione gestionale, documenti, scelta degli strumenti e tempi di avvio.",
    faqs: [
      {
        question: "Possiamo automatizzare i processi senza sostituire il nostro gestionale ERP?",
        answer: "Sì, nella maggior parte dei casi è la scelta più sensata. Colleghiamo il gestionale tramite API, connettori autorizzati o middleware dedicato per eliminare i reinserimenti da email e fogli Excel, lasciando contabilità e anagrafiche sull'ERP attuale."
      },
      {
        question: "Si possono automatizzare DDT, fatture fornitori e richieste di preventivo ricevute via email?",
        answer: "Sì. Progettiamo flussi che estraggono i dati da PDF, email e allegati, controllano codici articolo, importi e anagrafiche rispetto al gestionale e portano in coda di conferma umana solo le eccezioni o le approvazioni finali."
      },
      {
        question: "Quando conviene usare orchestratori come n8n o Make rispetto a un'integrazione su misura?",
        answer: "Workflow come n8n sono rapidi ed efficaci per sincronizzazioni lineari tra servizi cloud con API stabili. Quando entrano in gioco regole di commessa complesse, permessi multi-reparto, ERP on-premise senza API complete o audit rigoroso, un modulo su misura risulta più stabile e manutenibile."
      },
      {
        question: "Quanto tempo serve per vedere il primo flusso automatizzato in funzione?",
        answer: "Si parte sempre da un singolo collo di bottiglia ben delimitato invece di bloccare l'intera azienda. Dopo la mappatura iniziale (AS-IS/TO-BE) e la verifica tecnica dei connettori, il primo rilascio operativo viene collaudato sui casi reali in poche settimane."
      },
      {
        question: "Chi controlla che l'automazione non inserisca errori nel gestionale?",
        answer: "Ogni flusso include validazioni deterministiche su formati, codici e soglie, log completi di ogni passaggio e punti di approvazione espliciti prima delle scritture critiche su ordini, preventivi o contabilità."
      }
    ],
    relatedLabel: "Approfondimenti e progetti",
    relatedTitle: "Quattro percorsi per entrare nel dettaglio.",
    relatedIntro: "Nelle Research Notes affrontiamo le scelte tecniche. Nei progetti mostriamo come un problema operativo può essere ricostruito e affrontato.",
    servicesLinkLabel: "Vedi anche i servizi software e automazioni EMPV.",
    resources: [
      { kind: "note", id: "quote-intake", title: "Richieste di preventivo", description: "Raccogliere informazioni senza automatizzare la decisione." },
      { kind: "project", id: "richieste-preventivi", title: "Qualificazione richieste e preventivi", description: "Un progetto che struttura i dati prima della valutazione." },
      { kind: "note", id: "email-to-order", title: "Da email a ordine", description: "Preparare i dati senza sostituire il gestionale." },
      { kind: "project", id: "commesse-posa", title: "Commesse e posa", description: "Collegare sopralluogo, ufficio e officina." }
    ],
    contactLabel: "Da dove partire",
    contactTitle: "Quale passaggio richiede oggi più lavoro manuale?",
    contactBody: "Basta descriverci una situazione concreta: da dove arriva la richiesta, quali strumenti attraversa e chi deve intervenire. Valutiamo insieme se abbia senso modificare il processo e con quale priorità.",
    emailLabel: "Scrivici",
    whatsappLabel: "WhatsApp",
    backLabel: "Torna alle Research Notes"
  },
  en: {
    kicker: "Business process automation · Bergamo",
    title: "Business process automation: less repetitive work, more time for what matters.",
    lead: "A request arrives by email. Someone copies it into a spreadsheet, another person opens the ERP, and a colleague looks for the latest document. The problem is rarely one piece of software. It is the handoffs between tools and people.",
    principleLabel: "Where we start",
    principle: "Follow the information through the entire workflow before deciding which part should be automated.",
    tags: ["Business workflows", "Integrations", "Custom software", "AI when useful"],
    sections: [
      {
        label: "01 / Observe",
        title: "Time is often lost between tools.",
        paragraphs: [
          "In companies that manage projects or a large volume of requests, the same information may travel through email inboxes, spreadsheets, ERPs and messages. Each handoff can mean another check, another manual entry or another call to reconstruct what happened.",
          "Before choosing an automation, we follow one real case from start to finish: who receives it, where information is stored, who is allowed to change it and when the work is complete. That reveals both repeated tasks and decisions that must stay with people."
        ]
      },
      {
        label: "02 / Design",
        title: "Mapping the workflow prevents us from automating the wrong thing.",
        paragraphs: [
          "We compare the current workflow (AS-IS) with a possible future one (TO-BE). We identify which tools to keep, which data must be shared and where a person needs to approve what the system has prepared.",
          "The answer may be an integration, a small internal web application, a deterministic rule or an AI capability. We do not introduce AI by default. It has to solve a specific, testable problem. Mapping the workflow also makes handoffs, ownership and constraints explicit before choosing what to build."
        ],
        bullets: [
          "One authoritative source for important records",
          "Automation where the rules are clear",
          "Human review and authorization where necessary",
          "States and responsibilities the team can understand"
        ]
      },
      {
        label: "03 / Keep what works",
        title: "Your existing ERP may remain the source of truth.",
        paragraphs: [
          "Replacing an ERP is not always the answer. If it already handles orders, invoicing or inventory well, it may be better to connect the missing layer: request intake, document checks, data preparation or work tracking.",
          "Integration feasibility must be checked rather than assumed. Available APIs, exports, permissions and data quality determine what can actually be built. If no reliable interface exists, we make that limitation clear."
        ]
      },
      {
        label: "04 / Practical situations",
        title: "Quotes, orders and jobs present different starting points.",
        paragraphs: [
          "An incomplete quote request can become a guided intake flow, collecting the necessary information while keeping the commercial assessment with the responsible person.",
          "An order received by email can be interpreted and prepared for the ERP, but quantities, product codes and ambiguous conditions may still need review. For project-based work, the larger problem may be making documents and updates follow the job from site survey to installation.",
          "These are examples of approaches, not promised results for every business."
        ]
      },
      {
        label: "05 / Measure",
        title: "The change should be visible in day-to-day work.",
        paragraphs: [
          "Before implementation, we agree on a measure people can understand: repeated data entries per request, elapsed time until a case is taken up, manual checks or the information missing at first contact.",
          "We compare the same workflow before and after, including exceptions. We do not claim savings percentages without a measured baseline. If a change makes the work more complicated, it needs revision. A representative case, the tools involved and common exceptions are enough to begin the discussion; technical feasibility must still be checked."
        ]
      },
      {
        label: "06 / Integration Architecture",
        title: "How to integrate an existing ERP without replacing it",
        paragraphs: [
          "Before replacing an ERP, verify whether the bottleneck is the core system or manual handoffs across email, spreadsheets, CRM, and warehouse operations. Choosing the right integration layer limits operational risk and downtime while keeping human approval over quotes, orders, and accounts payable.",
        ],
        bullets: [
          "Native APIs and webhooks: best for modern ERPs that need real-time synchronization of orders, customer records, and inventory levels.",
          "Custom middleware and SQL connectors: suited to on-premise ERPs with accessible databases that lack complete APIs for jobs or production.",
          "Workflow orchestration and supervised OCR: effective for supplier invoices, delivery notes, and quote intake with human sign-off before posting.",
          "When to build a custom operational module: if the current ERP forces recurring double entry across site surveys, job costing, or shop-floor tracking.",
        ],
      },
    ],
    faqTitle: "Frequently asked questions about process automation",
    faqIntro: "Direct answers on ERP integration, document workflows, tool selection and phased rollout.",
    faqs: [
      {
        question: "Can we automate workflows without replacing our current ERP?",
        answer: "Yes, and in most cases keeping a working ERP is the lower-risk option. We connect the ERP via APIs, authorized database connectors or dedicated middleware to cut manual re-entry from email and spreadsheets while keeping core accounting intact."
      },
      {
        question: "Can you automate delivery notes, supplier invoices and email quote requests?",
        answer: "Yes. We build intake pipelines that extract structured fields from PDFs, emails and attachments, validate SKUs, amounts and customer records against your ERP, and route exceptions or final sign-offs to staff before writing records."
      },
      {
        question: "When should we use workflow tools like n8n or Make versus a custom integration?",
        answer: "Orchestrators such as n8n work well for straightforward syncs between cloud tools with stable APIs. When workflows involve custom job rules, department permissions, on-premise ERPs without full APIs or strict audit trails, a custom middleware module is more resilient."
      },
      {
        question: "How quickly can the first automated workflow go live?",
        answer: "We scope one high-friction bottleneck first rather than freezing daily operations. After AS-IS/TO-BE mapping and technical connector verification, the first production release is tested on real cases within weeks."
      },
      {
        question: "How do you prevent automations from writing bad data into the ERP?",
        answer: "Every pipeline enforces deterministic validation on formats, codes and thresholds, records audit logs for each run, and places explicit human approval gates before critical writes on orders, quotes or accounting entries."
      }
    ],
    relatedLabel: "Further reading and projects",
    relatedTitle: "Four ways to explore the details.",
    relatedIntro: "Our Research Notes cover technical decisions. Our project pages show how real operational problems can be understood and addressed.",
    servicesLinkLabel: "See also EMPV software and automation services.",
    resources: [
      { kind: "note", id: "quote-intake", title: "Quote requests", description: "Collect information without automating commercial judgment." },
      { kind: "project", id: "richieste-preventivi", title: "Request and quote qualification", description: "A project structuring data before review." },
      { kind: "note", id: "email-to-order", title: "From email to order", description: "Prepare data without replacing the ERP." },
      { kind: "project", id: "commesse-posa", title: "Jobs and installation", description: "Connect site surveys, office and workshop." }
    ],
    contactLabel: "A place to begin",
    contactTitle: "Which handoff takes the most manual work today?",
    contactBody: "Describe one specific situation: where a request starts, which tools it passes through and who needs to act. We can then discuss whether a change makes sense and where to start.",
    emailLabel: "Email us",
    whatsappLabel: "WhatsApp",
    backLabel: "Back to Research Notes"
  }
};
