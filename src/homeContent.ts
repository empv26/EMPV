import type { SiteLang } from "./detailContent";
import type { SiteRoute } from "./seo";

export type Lang = SiteLang;

export type Project = {
  slug: string;
  index: string;
  name: string;
  kind: string;
  description: string;
  meta: string[];
  accent: string;
  question?: string;
  state?: string;
  focus?: string;
};

export const copy = {
  it: {
    nav: { work: "Progetti", labs: "AI Lab", faq: "FAQ", people: "Chi siamo", services: "Cosa facciamo", notes: "Research Notes" },
    heroEyebrow: "Enrico Peruffo × Michele Valleri · Bergamo",
    heroTitleA: "La tua azienda.",
    heroTitleB: "Prima mappata. Poi evoluta.",
    heroBody: [
      "Mappiamo come funziona davvero l’azienda: persone, processi, strumenti, responsabilità e dipendenze in un unico modello.",
      "L’AI collega ciò che normalmente rimane separato e fa emergere inefficienze, rischi e opportunità. Da lì, seguendo le priorità della proprietà, progettiamo e realizziamo ciò che serve.",
    ],
    scroll: "Esplora i progetti",
    manifesto:
      "Non partiamo da una tecnologia da utilizzare. Partiamo da come viene svolto il lavoro: chi fa cosa, dove si ripetono le informazioni, cosa rallenta il processo e quali decisioni devono restare alle persone. Da lì decidiamo cosa costruire.",
    selectedLabel: "02 / Progetti",
    selectedTitle: "Progetti realizzati",
    selectedIntro:
      "Ogni progetto parte da un processo esistente. Il risultato non è uno stack tecnologico: è un modo diverso di lavorare.",
    servicesLabel: "01 / Cosa facciamo",
    servicesTitle: "Dall'analisi dei processi ai sistemi che li supportano.",
    servicesIntro:
      "Analizziamo il lavoro, sviluppiamo software su misura, colleghiamo strumenti esistenti e valutiamo dove l'intelligenza artificiale può essere utile. Non tutto deve essere ricostruito da zero.",
    labsNote:
      "Prototipi, esperimenti e progetti AI in evoluzione · rendiamo pubblica la direzione, non i dettagli che costituiscono il vantaggio tecnico.",
    faqLabel: "03 / FAQ",
    faqTitle: "Domande prima di iniziare.",
    faqIntro:
      "Intelligenza artificiale, automazione e software su misura: le risposte alle domande più comuni delle aziende.",
    peopleLabel: "00 / Chi siamo",
    peopleTitle: "Scopri il team",
    peopleIntro: "",
    enricoRole: "AI Systems & Architecture",
    enricoText:
      "Lavora su architetture AI, automazioni, modelli locali e integrazioni tra sistemi.",
    micheleRole: "AI Product & Process Design",
    micheleText:
      "Lavora su prodotti AI, processi e workflow progettati intorno alle attività operative.",
    portraitNote: "Ritratto in arrivo",
    footerTop: "EMPV / Enrico + Michele",
    footerBottom: "Systems · Products · AI · Research",
    language: "EN",
  },
  en: {
    nav: { work: "Projects", labs: "AI Lab", faq: "FAQ", people: "Who we are", services: "What we do", notes: "Research Notes" },
    heroEyebrow: "Enrico Peruffo × Michele Valleri · Bergamo",
    heroTitleA: "Your company.",
    heroTitleB: "First mapped. Then evolved.",
    heroBody: [
      "We map how the company really works: people, processes, tools, responsibilities and dependencies in a single model.",
      "AI connects what would normally remain separate and surfaces inefficiencies, risks and opportunities. From there, guided by leadership priorities and direction, we design and build what is needed.",
    ],
    scroll: "Explore projects",
    manifesto:
      "We do not start with a technology to deploy. We start with the workflow: who does what, where information is repeated, what slows the process down and which decisions should remain human. From there, we decide what to build.",
    selectedLabel: "02 / Projects",
    selectedTitle: "Projects delivered",
    selectedIntro:
      "Every project starts from an existing process. The outcome is not a technology stack: it is a different way of working.",
    servicesLabel: "01 / What we do",
    servicesTitle: "From understanding workflows to building the systems that support them.",
    servicesIntro:
      "We analyze how work gets done, build custom software, connect existing tools and assess where AI can add value. Not everything needs to be rebuilt from scratch.",
    labsNote:
      "Evolving AI prototypes, experiments and projects · we make the direction public, not the details that form the technical advantage.",
    faqLabel: "03 / FAQ",
    faqTitle: "Questions before we start.",
    faqIntro:
      "Artificial intelligence, automation and custom software: answers to the most common questions from businesses.",
    peopleLabel: "00 / Who we are",
    peopleTitle: "Meet the team",
    peopleIntro: "",
    enricoRole: "AI Systems & Architecture",
    enricoText:
      "Works on AI architectures, automation, local models and integrations between systems.",
    micheleRole: "AI Product & Process Design",
    micheleText:
      "Works on AI products, processes and workflows designed around day-to-day operations.",
    portraitNote: "Portrait coming soon",
    footerTop: "EMPV / Enrico + Michele",
    footerBottom: "Systems · Products · AI · Research",
    language: "IT",
  },
} as const;

export const selected: Record<Lang, Project[]> = {
  it: [
    {
      index: "01",
      slug: "commesse-posa",
      name: "Sistema operativo per commesse e posa",
      kind: "Progetto / Serramenti",
      description:
        "Da informazioni distribuite tra cartelle, ufficio, officina e sopralluoghi a un unico sistema che accompagna la commessa dal rilievo alla posa.",
      meta: ["Commesse", "Campo → officina", "Dati condivisi", "Automazioni"],
      accent: "commessa",
    },
    {
      index: "02",
      slug: "psicologia-operations",
      name: "Gestione operativa per uno studio psicologico",
      kind: "Progetto / Psicologia",
      description:
        "Un unico sistema per coordinare pazienti, professionisti, appuntamenti, sedute e amministrazione, rispettando ruoli e responsabilità differenti.",
      meta: ["Operations", "Scheduling", "Ruoli", "Amministrazione"],
      accent: "psychology",
    },
    {
      index: "03",
      slug: "pet-resort-operations",
      name: "Piattaforma operativa per una struttura pet",
      kind: "Progetto / Pet hospitality",
      description:
        "Prenotazione cliente e lavoro quotidiano dello staff nello stesso sistema: soggiorni, disponibilità, attività, grooming, documenti e pagamenti.",
      meta: ["Hospitality ops", "Booking", "Area cliente", "Daily operations"],
      accent: "pet",
    },
    {
      index: "04",
      slug: "richieste-preventivi",
      name: "Sistema di qualificazione richieste e preventivi",
      kind: "Progetto / Audio & eventi",
      description:
        "Da richieste libere e difficili da valutare a un percorso guidato che raccoglie le informazioni necessarie prima della preparazione del preventivo.",
      meta: ["Lead flow", "Richiesta guidata", "Website", "Human review"],
      accent: "events",
    },
  ],
  en: [
    {
      index: "01",
      slug: "commesse-posa",
      name: "Job and installation operating system",
      kind: "Project / Windows & doors",
      description:
        "From information split across folders, office, workshop and site surveys to one system that follows each job from measurement to installation.",
      meta: ["Jobs", "Field → workshop", "Shared data", "Automation"],
      accent: "commessa",
    },
    {
      index: "02",
      slug: "psicologia-operations",
      name: "Operations platform for a psychology practice",
      kind: "Project / Psychology",
      description:
        "One operating system for patients, professionals, appointments, sessions and administration, while preserving distinct roles and responsibilities.",
      meta: ["Operations", "Scheduling", "Roles", "Administration"],
      accent: "psychology",
    },
    {
      index: "03",
      slug: "pet-resort-operations",
      name: "Operations platform for a pet facility",
      kind: "Project / Pet hospitality",
      description:
        "Customer booking and staff operations in the same system: stays, availability, tasks, grooming, documents and payments.",
      meta: ["Hospitality ops", "Booking", "Customer area", "Daily operations"],
      accent: "pet",
    },
    {
      index: "04",
      slug: "richieste-preventivi",
      name: "Request qualification and quoting system",
      kind: "Project / Audio & events",
      description:
        "From unstructured requests that were hard to evaluate to a guided flow that collects the information needed before preparing a quote.",
      meta: ["Lead flow", "Guided request", "Website", "Human review"],
      accent: "events",
    },
  ],
};


export type Faq = {
  question: string;
  answer: string;
  link?: { label: string; route: SiteRoute; fragment?: string };
};

export const faqs: Record<Lang, Faq[]> = {
  it: [
    {
      question: "Come si può introdurre l'intelligenza artificiale in azienda?",
      answer:
        "EMPV analizza i reparti e i processi aziendali per individuare dove l'intelligenza artificiale può ridurre tempi, costi ed errori. L'analisi permette di stabilire quali attività automatizzare, quali strumenti integrare e quali interventi hanno una concreta utilità per l'impresa.",
      link: { label: "EMPV Discovery: analisi dei processi", route: {"kind":"servicesPage","lang":"it"}, fragment: "empv-discovery" },
    },
    {
      question: "Quali processi aziendali si possono automatizzare con l'AI?",
      answer:
        "L'intelligenza artificiale può supportare la gestione delle richieste di offerta, la preparazione dei preventivi, l'elaborazione dei documenti, la ricerca di informazioni aziendali e lo scambio di dati tra reparti. EMPV valuta ogni processo per individuare la soluzione più adatta, anche attraverso automazioni tradizionali.",
      link: { label: "Automazione dei processi aziendali", route: {"kind":"processPage","lang":"it"} },
    },
    {
      question: "Si può integrare l'intelligenza artificiale nel gestionale che utilizziamo già?",
      answer:
        "Sì, quando il gestionale offre modalità di integrazione tecnicamente accessibili. EMPV sviluppa collegamenti tra sistemi ERP, CRM, database e applicazioni aziendali, permettendo di introdurre nuove funzionalità senza necessariamente sostituire i software esistenti.",
      link: { label: "Automazioni e integrazioni", route: {"kind":"servicesPage","lang":"it"}, fragment: "automazioni-integrazioni" },
    },
    {
      question: "Sviluppate software e gestionali personalizzati per aziende?",
      answer:
        "EMPV sviluppa software su misura per le imprese, progettati intorno alle loro esigenze operative. Le applicazioni possono gestire commesse, preventivi, documenti, attività, clienti e flussi di lavoro, integrandosi con gli strumenti già utilizzati in azienda.",
      link: { label: "Software su misura", route: {"kind":"servicesPage","lang":"it"}, fragment: "software-su-misura" },
    },
    {
      question: "È possibile utilizzare l'intelligenza artificiale senza inviare i dati nel cloud?",
      answer:
        "Sì. EMPV progetta soluzioni di intelligenza artificiale locale, installabili su infrastrutture aziendali dedicate. Queste architetture possono elaborare documenti e informazioni all'interno dell'organizzazione, senza ricorrere a servizi AI esterni per le elaborazioni previste dal sistema.",
      link: { label: "AI locale e privata", route: {"kind":"servicesPage","lang":"it"}, fragment: "ai-locale-privata" },
    },
    {
      question: "Cosa sono gli agenti AI e come possono essere utilizzati in azienda?",
      answer:
        "Gli agenti AI sono sistemi software che utilizzano modelli di intelligenza artificiale e strumenti informatici per svolgere attività specifiche. Possono consultare documenti, recuperare informazioni dai gestionali, preparare preventivi e gestire operazioni ripetitive entro i permessi e i controlli definiti dall'azienda.",
      link: { label: "AI per le aziende", route: {"kind":"servicesPage","lang":"it"}, fragment: "ai-per-le-aziende" },
    },
    {
      question: "Quanto costa implementare l'intelligenza artificiale in una PMI?",
      answer:
        "Il costo dipende dal processo da automatizzare, dai software da integrare, dall'infrastruttura necessaria e dalla complessità del progetto. EMPV parte dall'analisi delle esigenze aziendali per definire gli interventi, stimare l'investimento e valutare la possibilità di procedere per fasi.",
      link: { label: "Analisi iniziale con EMPV Discovery", route: {"kind":"servicesPage","lang":"it"}, fragment: "empv-discovery" },
    },
    {
      question: "Come si misura il risparmio ottenuto con l'intelligenza artificiale?",
      answer:
        "Si confrontano le condizioni operative prima e dopo l'intervento, considerando il tempo impiegato per svolgere le attività, il numero di operazioni manuali, gli errori e i costi di gestione. Le metriche vengono individuate in funzione del processo analizzato.",
      link: { label: "Progetti realizzati", route: {"kind":"sectionIndex","lang":"it","section":"projects"} },
    },
    {
      question: "Offrite consulenza AI Act per le aziende?",
      answer:
        "Sì. EMPV supporta le imprese nell'analisi degli strumenti AI utilizzati, nella valutazione dei rischi, nella predisposizione della documentazione, nella definizione delle regole interne e nella formazione del personale, in relazione agli obblighi applicabili dell'AI Act.",
      link: { label: "Consulenza AI Act", route: {"kind":"aiActPage","lang":"it"} },
    },
    {
      question: "EMPV offre consulenza e sviluppo AI a Bergamo?",
      answer:
        "EMPV opera da Bergamo e affianca le imprese del territorio nello sviluppo di software personalizzati, nell'automazione dei processi, nell'integrazione dell'intelligenza artificiale e nella consulenza AI Act. Le attività possono prevedere incontri presso la sede del cliente e collaborazione da remoto.",
      link: { label: "Cosa facciamo", route: {"kind":"servicesPage","lang":"it"} },
    },
  ],
  en: [
    {
      question: "How can a business introduce artificial intelligence?",
      answer:
        "EMPV assesses business departments and workflows to identify where artificial intelligence can reduce time, costs and errors. This analysis helps determine which tasks to automate, which tools to integrate and which improvements would be useful to the business.",
      link: { label: "EMPV Discovery: workflow assessment", route: {"kind":"servicesPage","lang":"en"}, fragment: "empv-discovery" },
    },
    {
      question: "Which business processes can be automated with AI?",
      answer:
        "Artificial intelligence can support handling requests for quotations, preparing quotes, processing documents, finding business information and exchanging data between departments. EMPV assesses each workflow to identify the most appropriate solution, including traditional automation.",
      link: { label: "Business process automation", route: {"kind":"processPage","lang":"en"} },
    },
    {
      question: "Can AI be integrated into the business software we already use?",
      answer:
        "Yes, when the existing software provides technically accessible integration methods. EMPV connects ERP and CRM systems, databases and business applications, making it possible to introduce new capabilities without necessarily replacing existing software.",
      link: { label: "Automation and integrations", route: {"kind":"servicesPage","lang":"en"}, fragment: "automazioni-integrazioni" },
    },
    {
      question: "Do you build custom software and business management systems?",
      answer:
        "EMPV develops custom software for businesses around their operational needs. Applications can manage jobs, quotes, documents, tasks, customers and workflows while integrating with tools already used by the business.",
      link: { label: "Custom software", route: {"kind":"servicesPage","lang":"en"}, fragment: "software-su-misura" },
    },
    {
      question: "Can artificial intelligence be used without sending data to the cloud?",
      answer:
        "Yes. EMPV designs local AI solutions that can be installed on dedicated company infrastructure. These architectures can process documents and information within the organization, without relying on external AI services for the processing covered by the system.",
      link: { label: "Private and on-premise AI", route: {"kind":"servicesPage","lang":"en"}, fragment: "ai-locale-privata" },
    },
    {
      question: "What are AI agents and how can businesses use them?",
      answer:
        "AI agents are software systems that use artificial intelligence models and digital tools to perform specific tasks. They can consult documents, retrieve information from business systems, prepare quotes and handle repetitive operations within the permissions and controls defined by the business.",
      link: { label: "AI for business", route: {"kind":"servicesPage","lang":"en"}, fragment: "ai-per-le-aziende" },
    },
    {
      question: "How much does it cost to implement artificial intelligence in an SME?",
      answer:
        "The cost depends on the workflow to automate, the software to integrate, the infrastructure required and the project's complexity. EMPV starts by assessing business needs to define the work, estimate the investment and consider a phased approach.",
      link: { label: "Initial assessment with EMPV Discovery", route: {"kind":"servicesPage","lang":"en"}, fragment: "empv-discovery" },
    },
    {
      question: "How do you measure savings achieved with artificial intelligence?",
      answer:
        "Operating conditions are compared before and after the change, considering time spent on tasks, manual operations, errors and operating costs. Metrics are selected according to the workflow being assessed.",
      link: { label: "Projects delivered", route: {"kind":"sectionIndex","lang":"en","section":"projects"} },
    },
    {
      question: "Do you offer AI Act consulting for businesses?",
      answer:
        "Yes. EMPV supports businesses in reviewing their AI tools, assessing risks, preparing documentation, defining internal policies and training staff in relation to the applicable obligations of the AI Act.",
      link: { label: "AI Act consulting", route: {"kind":"aiActPage","lang":"en"} },
    },
    {
      question: "Does EMPV offer AI consulting and development in Bergamo?",
      answer:
        "EMPV operates from Bergamo and supports local businesses with custom software development, process automation, artificial intelligence integration and AI Act consulting. Work may include meetings at the client's premises and remote collaboration.",
      link: { label: "What we do", route: {"kind":"servicesPage","lang":"en"} },
    },
  ],
};

export const labFaqs: Record<Lang, Faq[]> = {
  it: [
    {
      question: "I progetti dell'AI Lab possono diventare startup?",
      answer:
        "Alcuni sì. Il Lab serve a separare un'idea interessante da una tesi che regge tecnicamente e come prodotto. Quando una direzione supera i test tecnici e di prodotto può evolvere in prodotto autonomo, spin-off o nuova iniziativa.",
    },
    {
      question: "Siete aperti a partnership o investimenti?",
      answer:
        "Su alcune direzioni selezionate sì, soprattutto quando la controparte porta capitale, distribuzione, dati, competenza di dominio o capacità di validazione scientifica e industriale. Nel sito mostriamo la tesi e il problema; i dettagli che costituiscono vantaggio operativo restano non pubblici.",
    },
  ],
  en: [
    {
      question: "Can AI Lab projects become startups?",
      answer:
        "Some can. The Lab separates an interesting idea from a technical and product thesis that holds up under testing. Once a direction passes technical and product tests, it can evolve into a standalone product, spin-off or new venture.",
    },
    {
      question: "Are you open to partnerships or investment?",
      answer:
        "For selected directions, yes — especially when the counterpart brings capital, distribution, data, domain expertise or scientific and industrial validation. The site shows the thesis and the problem; details that form part of the operational advantage remain private.",
    },
  ],
};

export const labs: Record<Lang, Project[]> = {
  it: [
    {
      index: "A",
      slug: "system-twin",
      name: "System Twin",
      kind: "Research / systems intelligence",
      description:
        "Ricostruire sistemi digitali in esercizio in un modello semantico evidence-backed che colleghi codice, configurazioni, API, runtime, telemetria e documentazione.",
      question:
        "Possiamo ricostruire ciò che un sistema fa senza confondere fatti osservati, dichiarazioni, derivazioni e inferenze?",
      state:
        "Research / model-definition · schema e stack non ancora congelati",
      focus:
        "Cross-source identity · evidence · time · reconciliation · projection",
      meta: ["System understanding", "Evidence", "Architecture"],
      accent: "twin",
    },
    {
      index: "B",
      slug: "local-ai",
      name: "Local AI",
      kind: "Applied R&D / local AI",
      description:
        "Un public core per descrivere, validare, eseguire e valutare lavoro AI locale entro confini espliciti.",
      question:
        "Come dimostriamo cosa un modello locale sa fare prima di affidargli attività operative?",
      state:
        "Public Core 0.3.1 RC1 · schema 1.0.1",
      focus:
        "discover → candidate → TEST → preflight → one-RUN authorization → bounded RUN → evidence → compare",
      meta: ["Local models", "Evaluation", "Evidence"],
      accent: "local",
    },
    {
      index: "C",
      slug: "opportunity-engine",
      name: "Opportunity Engine",
      kind: "MVP / agent orchestration",
      description:
        "Un orchestratore evidence-first che parte da problemi operativi osservabili e li trasforma in ricerca, qualificazione e opportunità commerciali controllate.",
      question:
        "Partire dai problemi invece che da liste di aziende produce prospect che un revisore umano può qualificare con evidenze più solide?",
      state:
        "Current milestone: Problem Research → Prospect Research → Qualification",
      focus:
        "Evidence ≠ interpretation ≠ hypothesis · human gate for external actions",
      meta: ["Problem research", "Qualification", "Human gate"],
      accent: "opportunity",
    },
    {
      index: "D",
      slug: "vertical-operations",
      name: "Vertical Operations",
      kind: "Product direction / vertical SaaS",
      description:
        "Sistemi verticali in cui ciò che il cliente compra o prenota genera direttamente disponibilità, attività, responsabilità e stato operativo per il team.",
      question:
        "Quanto del modello operativo può essere riutilizzato in altri verticali senza trasformarlo in un gestionale generico?",
      state:
        "Primo verticale completo costruito attorno alla pet hospitality",
      focus:
        "Booking → capacità → servizio → attività staff · un unico dominio operativo",
      meta: ["Vertical SaaS", "Operations", "Product"],
      accent: "vertical",
    },
    {
      index: "E",
      slug: "trustworthy-reasoning",
      name: "Trustworthy Reasoning",
      kind: "Research / epistemic AI",
      description:
        "Ricerca di fattibilità su cognitive AI che mantiene evidenza, tempo, versioni e contraddizioni come parte esplicita del ragionamento.",
      question:
        "Possiamo costruire un progetto scientifico difendibile su reasoning, abstraction e planning che preservi la storia dell'evidenza?",
      state:
        "Phase 0 — Call decomposition and research governance",
      focus:
        "No novelty claim validated · evidence graphs · bitemporal knowledge · epistemic branching",
      meta: ["Reasoning", "Evidence", "Trust"],
      accent: "reasoning",
    },
  ],
  en: [
    {
      index: "A",
      slug: "system-twin",
      name: "System Twin",
      kind: "Research / systems intelligence",
      description:
        "Reconstructing digital systems in operation into an evidence-backed semantic model spanning code, configuration, APIs, runtime, telemetry and documentation.",
      question:
        "Can we reconstruct what a system does without conflating observed facts, declarations, derivations and inferences?",
      state:
        "Research / model-definition · schema and stack not frozen",
      focus:
        "Cross-source identity · evidence · time · reconciliation · projection",
      meta: ["System understanding", "Evidence", "Architecture"],
      accent: "twin",
    },
    {
      index: "B",
      slug: "local-ai",
      name: "Local AI",
      kind: "Applied R&D / local AI",
      description:
        "A public core for describing, validating, executing and evaluating bounded local-AI work.",
      question:
        "How do we prove what a local model can do before assigning it production tasks?",
      state:
        "Public Core 0.3.1 RC1 · schema 1.0.1",
      focus:
        "discover → candidate → TEST → preflight → one-RUN authorization → bounded RUN → evidence → compare",
      meta: ["Local models", "Evaluation", "Evidence"],
      accent: "local",
    },
    {
      index: "C",
      slug: "opportunity-engine",
      name: "Opportunity Engine",
      kind: "MVP / agent orchestration",
      description:
        "An evidence-first orchestrator that starts from observable operational problems and turns them into controlled research, qualification and commercial opportunities.",
      question:
        "Does starting from problems instead of company lists produce prospects that human reviewers can qualify with stronger evidence?",
      state:
        "Current milestone: Problem Research → Prospect Research → Qualification",
      focus:
        "Evidence ≠ interpretation ≠ hypothesis · human gate for external actions",
      meta: ["Problem research", "Qualification", "Human gate"],
      accent: "opportunity",
    },
    {
      index: "D",
      slug: "vertical-operations",
      name: "Vertical Operations",
      kind: "Product direction / vertical SaaS",
      description:
        "Vertical systems where what a customer buys or books directly generates capacity usage, tasks, responsibility and operational state for the team.",
      question:
        "How much of the operating model can be reused across other verticals without turning it into a generic management system?",
      state:
        "First complete vertical built around pet hospitality",
      focus:
        "Booking → capacity → service → staff work · one operating domain",
      meta: ["Vertical SaaS", "Operations", "Product"],
      accent: "vertical",
    },
    {
      index: "E",
      slug: "trustworthy-reasoning",
      name: "Trustworthy Reasoning",
      kind: "Research / epistemic AI",
      description:
        "Feasibility research into cognitive AI that keeps evidence, time, versions and contradictions explicit inside the reasoning process.",
      question:
        "Can we build a defensible scientific project around reasoning, abstraction and planning that preserves the history of evidence?",
      state:
        "Phase 0 — Call decomposition and research governance",
      focus:
        "No novelty claim validated · evidence graphs · bitemporal knowledge · epistemic branching",
      meta: ["Reasoning", "Evidence", "Trust"],
      accent: "reasoning",
    },
  ],
};
