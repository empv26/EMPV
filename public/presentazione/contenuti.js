// Each line contains equivalent Italian, English and French copy.
// A tilde separates the fields of a row in a table or demonstration.
const editions = {
 Executive: ['cover','before','team','ai','areas','discovery','scadenze','verifica','crm','contact'],
 Corporate: ['cover','before','about','team','ai','areas','discovery','crm','flow','scadenze','verifica','assistant','software','field','dashboard','local','lab','act','method','contact'],
 Technology: ['cover','before','about','team','ai','areas','discovery','crm','flow','scadenze','verifica','assistant','software','field','dashboard','integration','local','lab','benchmark','act','method','contact']
};

const copy = {
cover: `Presentazione|Overview|Présentation
Intelligenza artificiale, software e automazione per le imprese|Artificial intelligence, software and automation for businesses|Intelligence artificielle, logiciels et automatisation pour les entreprises
Progettiamo sistemi AI su misura che leggono documenti, collegano i dati e aiutano i reparti a gestire le commesse.|We design custom AI systems that read documents, connect data and help teams manage jobs.|Nous concevons des systèmes d’IA sur mesure pour lire les documents, croiser les données et faciliter le suivi des dossiers.`,

before: `Prima e dopo|Before and after|Avant et après
Come cambia la gestione di un ordine|How order processing changes|Comment évolue le traitement des commandes
Prima~Con AI e automazione|Before~With AI and automation|Avant~Avec l’IA et l’automatisation
L’ufficio ricopia quantità e prezzi dal PDF.~L’AI estrae i dati dall’ordine allegato all’email.|Staff retype quantities and prices from a PDF.~AI extracts the data from the attached order.|Le bureau recopie les quantités et les prix du PDF.~L’IA extrait les données du bon de commande joint.
Un addetto confronta ordine e preventivo riga per riga.~L’AI evidenzia le differenze per chi deve verificarle.|Staff compare the order and quote line by line.~AI highlights discrepancies for staff to review.|Un agent compare commande et devis ligne par ligne.~L’IA signale les écarts à vérifier.
Dopo la verifica, l’ufficio reinserisce i dati.~Il gestionale apre la commessa con i dati approvati.|Staff enter the data again after review.~The system opens a job with the approved data.|Après vérification, le bureau ressaisit les données.~Le logiciel ouvre un dossier avec les données validées.
La direzione aspetta il report di fine settimana.~La direzione vede quali ordini sono in ritardo.|Managers wait for the weekly report.~Managers can see which orders are late.|La direction attend le bilan de la semaine.~La direction voit quelles commandes sont en retard.
Gestione degli ordini|Order management|Gestion des commandes`,

about: `Chi siamo|About us|Qui sommes-nous ?
Partiamo dal lavoro in reparto|We start on the shop floor|Tout commence dans l’atelier
In EMPV uniamo esperienza industriale, intelligenza artificiale e sviluppo software.|EMPV combines industrial experience, AI and software development.|EMPV associe expérience industrielle, intelligence artificielle et développement logiciel.
Seguiamo una commessa dal rilievo alla consegna. Con chi la gestisce scegliamo quali dati affidare all’AI e quali passaggi automatizzare.|We follow a job from survey to delivery. Staff help us decide which data AI can use and which steps to automate.|Nous suivons un dossier du relevé à la livraison. Avec les équipes, nous choisissons les données à confier à l’IA et les étapes à automatiser.
Con il reparto definiamo dove serve una verifica umana.|We agree with the team where human review is needed.|Avec les équipes, nous précisons les étapes à valider.`,

team: `Il team|Our team|L’équipe
Chi segue il progetto|Who works on your project|Vos interlocuteurs
Sistemi e architetture AI~Enrico progetta software e integrazioni. Definisce dove eseguire i modelli AI e come collegarli ai sistemi aziendali.|AI systems and architecture~Enrico designs software and integrations. He decides where to run AI models and how to connect them to business systems.|Systèmes et architectures IA~Enrico conçoit les logiciels et les intégrations. Il définit où exécuter les modèles et comment les relier aux systèmes de l’entreprise.
Processi e prodotti digitali~Michele attinge alla sua esperienza nel settore Oil & Gas per tradurre le esigenze dei reparti in applicazioni e automazioni.|Processes and digital products~Michele draws on his oil and gas experience to turn operational needs into applications and automated workflows.|Processus et produits numériques~Michele s’appuie sur son expérience du secteur pétrolier et gazier pour traduire les besoins des équipes en applications et en automatisations.
Contatti|Contact details|Coordonnées`,

ai: `L’AI nei reparti|AI at work|L’IA au quotidien
Cosa può fare l’intelligenza artificiale nella tua azienda?|What can artificial intelligence do for your business?|Que peut faire l’intelligence artificielle dans votre entreprise ?
Commerciale~Quali clienti hanno preventivi aperti da più di 30 giorni?|Sales~Which customers have had quotes open for over 30 days?|Ventes~Quels clients ont des devis en attente depuis plus de 30 jours ?
Risorse umane~Quali operatori devono rinnovare il patentino nei prossimi tre mesi?|Human resources~Which operators need to renew their licences in the next three months?|Ressources humaines~Quels opérateurs doivent renouveler leur habilitation dans les trois prochains mois ?
Ufficio tecnico~Trova le specifiche tecniche di questa commessa e mostrami la fonte.|Engineering~Find the technical specifications for this job and show me the source.|Bureau d’études~Retrouve les spécifications de ce dossier et indique la source.
Amministrazione~Confronta l’ordine con il preventivo approvato e segnala le differenze.|Administration~Compare the order with the approved quote and flag any differences.|Administration~Compare la commande au devis validé et signale les écarts.
Direzione~Riassumi le commesse a rischio di ritardo e indicami il motivo.|Management~Which jobs could be delayed and why?|Direction~Quels dossiers risquent de prendre du retard et pourquoi ?`,

areas: `Soluzioni|Solutions|Solutions
Dove interveniamo|What we do|Nos domaines d’intervention
Intelligenza artificiale~Creiamo assistenti che citano le fonti e agenti AI che preparano risposte da approvare, anche su server aziendali.|Artificial intelligence~We build assistants that cite their sources and AI agents that draft replies for review. Both can run on your servers.|Intelligence artificielle~Nos assistants citent leurs sources et nos agents IA préparent des réponses à valider, y compris sur vos serveurs.
Software e automazione~Sviluppiamo gestionali e CRM su misura. Colleghiamo i sistemi per trasferire i dati dal preventivo alla commessa.|Software and automation~We build custom business software and CRM tools. We connect them to transfer data from quotes to job records.|Logiciels et automatisation~Nous développons des logiciels métier et des CRM sur mesure. Nous les relions pour transférer les données du devis au dossier.
Consulenza e innovazione~Con EMPV Discovery scegliamo da dove partire. Formiamo i reparti sull’uso dell’AI e offriamo supporto sull’AI Act.|Consulting and innovation~EMPV Discovery helps you choose a starting point. We train teams to use AI and provide guidance on the AI Act.|Conseil et innovation~Avec EMPV Discovery, nous fixons les priorités. Nous formons les équipes à l’IA et les accompagnons sur l’AI Act.`,

discovery: `EMPV Discovery
Il primo processo da migliorare|Choosing a process to improve|Le premier processus à améliorer
Con chi svolge l’attività valutiamo dove l’AI può essere utile, quali passaggi seguono regole precise e quali decisioni spettano alle persone.|We work with your team to identify where AI can help, which steps follow fixed rules and which decisions people should make.|Avec vos équipes, nous identifions où l’IA peut aider, quelles étapes suivent des règles précises et quelles décisions reviennent aux personnes.
Analisi del processo|Workflow assessment|Analyse du processus
Attività~Aprire una commessa dopo la conferma di un preventivo.|Task~Open a job once a customer accepts a quote.|Tâche~Ouvrir un dossier après acceptation du devis.
Criticità~L’ufficio ricopia in due sistemi i dati dell’ordine in PDF.|Problem~Staff retype the order details from a PDF into two systems.|Problème~Le bureau ressaisit les données du PDF dans deux logiciels.
Vincolo~Il responsabile deve approvare la data di consegna.|Constraint~A manager must approve the delivery date.|Contrainte~Le responsable doit valider la date de livraison.
Priorità~L’AI legge l’ordine. Il gestionale importa i dati che l’ufficio conferma.|Priority~AI reads the order. The system imports the details staff confirm.|Priorité~L’IA lit la commande. Le logiciel importe les données validées.
Scopri il metodo|Explore the method|Découvrir la méthode`,

software: `Software su misura|Custom software|Logiciels sur mesure
La passerella di servizio|Service walkway|Passerelle de service
L’officina lavora sul disegno PS-04, revisione 03. Prima della zincatura, il caporeparto deve verificare le saldature.|The workshop uses drawing PS-04, revision 03. The supervisor must check the welds before galvanising.|L’atelier utilise le plan PS-04, révision 03. Le chef d’atelier doit contrôler les soudures avant la galvanisation.
Commessa CM-2604|Job CM-2604|Dossier CM-2604
Fase~Attività~Stato|Stage~Task~Status|Étape~Opération~État
Rilievo~Misure~Completato|Survey~Measurements~Complete|Relevé~Mesures~Terminé
Taglio~Profili~Completato|Cutting~Sections~Complete|Découpe~Profilés~Terminée
Saldatura~Assemblaggio~In corso|Welding~Assembly~In progress|Soudage~Assemblage~En cours
Zincatura~Trattamento~Da avviare|Galvanising~Coating~Pending|Galvanisation~Traitement~À lancer
Spedizione~Consegna~Da avviare|Dispatch~Delivery~Pending|Expédition~Livraison~À lancer`,

crm: `AI e CRM|AI and CRM|IA et CRM
Il tuo CRM su WhatsApp|Your CRM on WhatsApp|Votre CRM sur WhatsApp
Puoi chiedere all’assistente AI quali offerte seguire e quando richiamare un cliente.|Ask the AI assistant which quotes need attention and when to call a customer back.|Demandez à l’assistant IA quels devis suivre et quand rappeler un client.
I permessi per singolo ruolo sono previsti per la versione commerciale.|Role-specific permissions are planned for the commercial release.|Les droits par rôle sont prévus pour la version commerciale.
Quali offerte devo seguire oggi?|Which quotes need my attention today?|Quels devis dois-je suivre aujourd’hui ?
L’offerta 412 scade domani. Il cliente aspetta una chiamata.|Quote 412 expires tomorrow. The customer is expecting a call.|Le devis 412 expire demain. Le client attend un appel.
Ricordami di chiamarlo alle 15.|Remind me to call at 3 pm.|Rappelle-moi de l’appeler à 15 h.
Ho registrato il promemoria nel CRM per le 15.|I’ve added a 3 pm reminder to the CRM.|J’ai ajouté un rappel dans le CRM pour 15 h.`,

flow: `AI e automazione|AI and automation|IA et automatisation
Cosa succede quando arriva un ordine?|What happens when an order arrives?|Que se passe-t-il à la réception d’une commande ?
L’AI può estrarre i dati dal PDF. Prima di aggiornare il gestionale, il sistema controlla i campi obbligatori.|AI can extract data from the PDF. The system checks required fields before updating the job record.|L’IA peut extraire les données du PDF. Le logiciel vérifie les champs obligatoires avant de mettre le dossier à jour.
Email~Ricezione del PDF|Inbox~Receive PDF|Courriel~Réception du PDF
Verifica~Controllo dei dati|Checks~Validate fields|Contrôle~Vérification
CRM~Apertura attività|CRM~Create task|CRM~Création de tâche
Reparto~Assegnazione|Team~Assign owner|Équipe~Affectation
Gestionale~Aggiornamento|ERP~Update record|ERP~Mise à jour
E se manca il codice articolo?~L’automazione si ferma e chiede una verifica all’ufficio ordini.|What if an item code is missing?~The workflow pauses and asks the orders team to check.|Et si la référence manque ?~Le traitement s’arrête et le service des commandes vérifie le dossier.`,

scadenze: `Scadenze aziendali|Renewals|Suivi des échéances
Quali patentini scadono nei prossimi 90 giorni?|Which operator licences expire in the next 90 days?|Quelles habilitations expirent dans les 90 jours ?
Dal documento al rinnovo|From document to renewal|Du document au renouvellement
L’AI può leggere un PDF o una foto e proporre titolare e scadenza. Se una data è illeggibile, chiede al referente di verificarla sull’originale.|AI can read a PDF or photo and suggest a holder and expiry date. If a date is unclear, it asks the coordinator to check the original.|L’IA peut lire un PDF ou une photo pour proposer un titulaire et une échéance. Si une date est illisible, elle invite le responsable à vérifier l’original.
Avvisi a 90, 60 e 30 giorni|Reminders at 90, 60 and 30 days|Rappels à 90, 60 et 30 jours
Dopo la conferma, il sistema pianifica gli avvisi. Quando arriva il rinnovo, aggiorna il calendario.|After confirmation, the system schedules reminders. It updates the calendar when the licence is renewed.|Après validation, le logiciel programme les rappels. Au renouvellement, il actualise le calendrier.
Scadenze al 16 maggio 2026|As of 16 May 2026|Échéances au 16 mai 2026
Patentino gruista~15 giugno 2026~In scadenza|Crane operator licence~15 June 2026~Due soon|Habilitation grutier~15 juin 2026~À renouveler
Polizza autocarro~13 maggio 2026~Scaduta|Truck insurance~13 May 2026~Expired|Assurance camion~13 mai 2026~Expirée
Manutenzione gru~10 novembre 2026~In regola|Crane service~10 November 2026~On schedule|Entretien grue~10 novembre 2026~À jour
Lo stesso registro può raccogliere attestati di formazione, visite mediche, certificazioni, polizze, revisioni e manutenzioni.|The register can also track training certificates, medical checks, certifications, insurance, inspections and maintenance.|Le registre peut aussi suivre les formations, visites médicales, certifications, assurances, contrôles et opérations de maintenance.`,

field: `Reparti e logistica|Operations and logistics|Atelier et logistique
Chi aggiorna la commessa?|Who updates the job record?|Qui met à jour le dossier ?
Ufficio tecnico~Assegna il lavoro e allega i disegni aggiornati.|Engineering~Assigns the job and attaches the latest drawings.|Bureau technique~Attribue la tâche et joint les plans à jour.
Officina~Registra le lavorazioni e segnala eventuali anomalie.|Workshop~Logs work and flags issues.|Atelier~Consigne les opérations et signale les anomalies.
Magazzino~Controlla i materiali e prepara la spedizione.|Warehouse~Checks materials and prepares the shipment.|Entrepôt~Vérifie les matériaux et prépare l’expédition.
Direzione~Vede le scadenze a rischio e decide dove intervenire.|Management~Reviews deadlines at risk and decides where to intervene.|Direction~Repère les échéances à risque et décide où intervenir.`,

assistant: `Assistente AI|AI assistant|Assistant IA
Una domanda ai documenti aziendali|Ask your company documents a question|Interroger les documents de l’entreprise
Archivio interno|Internal archive|Archives internes
Procedura spedizioni~Revisione 4|Shipping procedure~Revision 4|Procédure d’expédition~Révision 4
Manuale qualità~Revisione 2|Quality manual~Revision 2|Manuel qualité~Révision 2
Condizioni di vendita~Revisione 6|Terms of sale~Revision 6|Conditions de vente~Révision 6
Quali documenti devo allegare alla spedizione per il cliente Rossi?|Which documents do I need for the Rossi shipment?|Quels documents joindre à l’expédition pour le client Rossi ?
Prepara il documento di trasporto, il certificato di conformità e il report di collaudo.|Include the delivery note, the certificate of conformity and the test report.|Préparez le bon de livraison, le certificat de conformité et le rapport d’essai.
Pagina 12|Page 12|Page 12
L’operatore può verificare la risposta nella procedura originale.|Staff can check the answer against the original procedure.|L’équipe peut vérifier la réponse dans la procédure d’origine.`,

dashboard: `AI e pianificazione|AI and scheduling|IA et planification
A che punto sono gli ordini?|Where do our orders stand?|Où en sont les commandes ?
L’AI può riassumere le criticità segnalate dai reparti. Il responsabile verifica i dati prima di cambiare il piano.|AI can summarise issues reported by each team. A manager checks the data before adjusting the schedule.|L’IA peut résumer les difficultés signalées par les équipes. Le responsable vérifie les données avant de modifier le planning.
Ordini aperti|Open orders|Commandes en cours
In preparazione~In lavorazione~Pronti per la spedizione|In preparation~In production~Ready to ship|En préparation~En production~Prêtes à expédier
Da verificare oggi|For review today|À vérifier aujourd’hui
CM-2608~Materiale mancante~Magazzino|CM-2608~Missing material~Warehouse|CM-2608~Matériel manquant~Entrepôt
CM-2612~Data da confermare~Ufficio tecnico|CM-2612~Date pending~Engineering|CM-2612~Date à confirmer~Bureau technique`,

integration: `Regole di integrazione|Integration rules|Règles d’intégration
Come evitiamo gli ordini duplicati?|How do we prevent duplicate orders?|Comment éviter les doublons ?
Collegamento tra CRM e gestionale|Connecting CRM and ERP|Liaison entre le CRM et l’ERP
Evento~Controllo~Azione|Event~Check~Action|Événement~Contrôle~Action
Offerta accettata~Il codice cliente esiste?~Cerca la commessa associata all’offerta.|Quote accepted~Does the customer ID exist?~Find the job linked to this quote.|Devis accepté~Le code client existe-t-il ?~Rechercher le dossier lié au devis.
Primo invio~Nessuna commessa collegata~Apri la commessa e registra il codice nel CRM.|First delivery~No linked job~Create a job and save its ID in the CRM.|Premier envoi~Aucun dossier lié~Créer le dossier et inscrire son code dans le CRM.
Invio ripetuto~Codice già presente~Restituisci il riferimento esistente.|Retry~ID already present~Return the existing reference.|Nouvel envoi~Code déjà présent~Renvoyer la référence existante.
Dati incoerenti~Cliente diverso a parità di codice~Sospendi l’invio e avvisa il referente.|Conflicting data~Same ID, different customer~Pause and notify the owner.|Données incohérentes~Même code, client différent~Suspendre et avertir le responsable.`,

verifica: `Verifica di commessa|Job review|Contrôle du chantier
Il patentino scade a lavori in corso|The licence expires halfway through the job|L’habilitation expire en cours de chantier
Il gestionale confronta le scadenze con le date del cantiere, dal 10 al 20 giugno. L’AI riassume i punti da verificare.|The system compares expiry dates with the site schedule, 10–20 June. AI summarises what needs checking.|Le logiciel croise les échéances avec les dates du chantier, du 10 au 20 juin. L’IA résume les points à vérifier.
Gruista OP-042~Il patentino scade il 15 giugno, cinque giorni prima della fine dei lavori.|Operator OP-042~The licence expires on 15 June, five days before work ends.|Grutier OP-042~L’habilitation expire le 15 juin, cinq jours avant la fin des travaux.
Autogrù~Prossima manutenzione il 10 novembre.|Mobile crane~Next service on 10 November.|Grue mobile~Prochain entretien le 10 novembre.
Fornitore~Manca la scheda tecnica delle imbracature di sollevamento.|Supplier~The lifting sling data sheet is missing.|Fournisseur~Il manque la fiche technique des élingues.
Il responsabile può organizzare il rinnovo. Prima di scrivere al fornitore, verifica la bozza preparata dall’AI.|The manager can arrange the renewal and review the request drafted by AI before sending it to the supplier.|Le responsable peut organiser le renouvellement et relire le message rédigé par l’IA avant de l’envoyer au fournisseur.
Leggi la bozza per il fornitore|Read the draft request|Lire le brouillon`,

local: `AI privata|Private AI|IA privée
Dove elaborare i dati aziendali|Where to process business data|Où traiter les données de l’entreprise
Per un assistente che consulta documenti interni, valutiamo chi può leggerli, dove elaborarli e quanto costa gestire il servizio.|For an assistant that searches internal documents, we consider who can read them, where to process them and the cost of running the service.|Pour un assistant documentaire, nous étudions les droits d’accès, le lieu de traitement des données et les coûts du service.
Cloud~Il modello gira presso un fornitore. Valutiamo i dati da trasmettere e i costi a consumo.|Cloud~A provider runs the model. We assess what data to send and the usage fees.|Cloud~Un prestataire exécute le modèle. Nous étudions les données à transmettre et le coût à l’usage.
Ibrido~Possiamo tenere gli originali in azienda e inviare al servizio esterno solo i passaggi autorizzati.|Hybrid~We can keep originals in-house and send only approved excerpts to an external service.|Hybride~Les originaux peuvent rester en interne. Seuls les extraits autorisés sont transmis au prestataire.
Locale~Il modello gira su hardware dedicato. Stimiamo la capacità necessaria e gli oneri di gestione.|On premises~The model runs on dedicated hardware. We estimate capacity and maintenance needs.|Sur site~Le modèle tourne sur du matériel dédié. Nous évaluons la capacité et les besoins de maintenance.`,

lab: `EMPV AI Infrastructure Lab
L’hardware per l’AI locale|Hardware for local AI|Le matériel pour l’IA locale
Ricerca e sviluppo|Research and development|Recherche et développement
Stiamo sviluppando una piattaforma per confrontare configurazioni hardware prima di investire in un’infrastruttura AI.|We are developing a platform to compare hardware configurations before investing in AI infrastructure.|Nous développons une plateforme pour comparer des configurations matérielles avant d’investir dans une infrastructure IA.
Caso d’uso~Quante persone interrogheranno l’archivio nello stesso momento?|Use case~How many people will search the archive at once?|Usage~Combien de personnes interrogeront les archives en même temps ?
Test previsti~Confrontare tempi di risposta e memoria occupata da più modelli sugli stessi documenti.|Planned tests~Compare response times and memory use across models using the same documents.|Essais prévus~Comparer les temps de réponse et la mémoire utilisée par différents modèles sur les mêmes documents.
Obiettivo~Produrre un report di fattibilità con le configurazioni adatte al carico previsto.|Goal~Produce a feasibility report with configurations suited to the expected workload.|Objectif~Produire un rapport de faisabilité adapté à la charge prévue.
Approfondisci la ricerca|Explore the research|Découvrir la recherche`,

benchmark: `Benchmark
Velocità di generazione su una GPU|Generation speed on one GPU|Vitesse de génération sur un GPU
Misure pubblicate da Vadi Taslim, esterne a EMPV. NVIDIA RTX PRO 6000 Blackwell Max-Q da 96 GB, un utente, tre ripetizioni.|Third-party measurements by Vadi Taslim. NVIDIA RTX PRO 6000 Blackwell Max-Q with 96 GB, one user, three runs.|Mesures externes publiées par Vadi Taslim. NVIDIA RTX PRO 6000 Blackwell Max-Q de 96 Go, un utilisateur, trois essais.
Token generati al secondo (TG128)|Tokens generated per second (TG128)|Jetons générés par seconde (TG128)
I modelli usano formati Q4 diversi. Il test misura la velocità di generazione e non valuta la qualità delle risposte.|The models use different Q4 formats. The test measures generation speed only. It does not assess answer quality.|Les modèles utilisent différents formats Q4. Le test porte sur la vitesse de génération et ne mesure pas la qualité des réponses.
Fonte e condizioni di prova|Source and test conditions|Source et conditions d’essai`,

act: `AI Act
Gli usi dell’AI in azienda|How teams use AI|Les usages de l’IA en entreprise
Analisi~Rileviamo gli usi dell’AI e valutiamo rischi e obblighi per ogni attività.|Assessment~We identify AI uses and assess risks and obligations for each task.|Analyse~Nous recensons les usages de l’IA et évaluons les risques et les obligations.
Piano di intervento~Definiamo responsabilità e priorità. Prepariamo procedure e documenti.|Action plan~We agree priorities and responsibilities, then prepare procedures and records.|Plan d’action~Nous fixons les priorités, répartissons les rôles et rédigeons les procédures.
Formazione e assistenza~Affianchiamo i reparti e aggiorniamo le procedure quando cambiano gli utilizzi.|Training and support~We work with teams and update procedures as uses change.|Formation et suivi~Nous accompagnons les équipes et adaptons les procédures aux nouveaux usages.
Modello di dossier di valutazione|Assessment report template in Italian|Modèle de dossier d’évaluation en italien
Offriamo supporto tecnico e organizzativo. Non rilasciamo certificazioni di conformità.|We provide technical and organisational support. We do not issue compliance certificates.|Nous proposons un accompagnement technique et organisationnel. Nous ne délivrons pas de certificat de conformité.
Consulenza AI Act|AI Act consulting|Conseil sur l’AI Act`,

method: `Il metodo|Our approach|Notre méthode
Le fasi del progetto|Project stages|Les étapes du projet
Discovery~Ricostruiamo il flusso e concordiamo il primo problema da risolvere.|Discovery~We map the workflow and agree on the first problem to solve.|Diagnostic~Nous décrivons le processus et choisissons le premier problème à résoudre.
Progettazione~Definiamo quali dati collegare e chi può consultarli.|Design~We define which data to connect and who can access it.|Conception~Nous déterminons les données à relier et les droits d’accès.
Sviluppo~Proviamo una prima versione con le persone che la useranno.|Development~We test a first version with the people who will use it.|Développement~Nous testons une première version avec les futurs utilisateurs.
Avvio~Affianchiamo il personale sulle prime commesse.|Launch~We support staff through their first jobs.|Lancement~Nous accompagnons les équipes sur les premiers dossiers.
Verifica~Confrontiamo tempi ed errori prima e dopo l’avvio.|Review~We compare processing times and errors before and after launch.|Suivi~Nous comparons les délais et les erreurs avant et après le lancement.
Cosa misurare su un ordine|What to measure per order|Que mesurer par commande ?
Tempo di gestione~Dati reinseriti a mano~Correzioni richieste|Processing time~Fields retyped by hand~Corrections required|Temps de traitement~Champs ressaisis~Corrections nécessaires`,

contact: `Contatti|Contact|Contact
Quale attività vorresti semplificare?|Which task would you like to simplify?|Quelle tâche aimeriez-vous simplifier ?
Raccontaci come la gestisci oggi e dove perdi più tempo. Nel primo incontro valutiamo insieme da quale passaggio iniziare.|Tell us how you handle it today and where you lose time. In our first meeting, we’ll decide together where to start.|Expliquez-nous comment vous procédez et où vous perdez du temps. Lors du premier échange, nous choisirons ensemble par où commencer.
Richiedi un incontro|Request a meeting|Demander un rendez-vous
Inquadra per scriverci|Scan to email us|Scannez pour nous écrire`
};

// The request is an illustration. This view never sends messages.
const supplierDraft = `Bozza da verificare|Draft for review|Brouillon à vérifier
Scheda tecnica delle imbracature per i lavori del 10–20 giugno|Lifting sling data sheet for the work scheduled for 10–20 June|Fiche technique des élingues pour le chantier du 10 au 20 juin
Buongiorno,|Hello,|Bonjour,
tra i documenti ricevuti per l’intervento del 10 giugno non troviamo la scheda tecnica delle imbracature di sollevamento.|We couldn’t find the lifting sling data sheet in the documents we received for the work starting on 10 June.|Nous ne trouvons pas la fiche technique des élingues dans les documents reçus pour le chantier qui débute le 10 juin.
Potreste inviarcela prima dell’avvio dei lavori, indicando a quali modelli si riferisce?|Could you send it before work starts and confirm which models it covers?|Pourriez-vous nous la transmettre avant le début des travaux et préciser les modèles concernés ?
Grazie per la collaborazione.|Thank you for your help.|Merci pour votre aide.
Il responsabile controlla destinatario, riferimenti e allegati prima dell’invio.|The manager checks the recipient, references and attachments before sending.|Le responsable vérifie le destinataire, les références et les pièces jointes avant l’envoi.`;

// Short captions accompany the Italian product views. Detailed views use the
// translated records above and remain accessible even without embedded text.
const exhibits = {
 software: `La commessa tra ufficio e officina|One job, from office to workshop|Un dossier entre bureau et atelier
Per la passerella CM-2604, ufficio e officina consultano lo stesso disegno e la stessa data di consegna.|The office and the workshop share the same drawing and delivery date for walkway CM-2604.|Pour la passerelle CM-2604, le bureau et l’atelier consultent le même plan et la même date de livraison.
La saldatura è in corso. L’ufficio vede che manca ancora il controllo delle saldature e può concordare con il fornitore quando avviare la zincatura.|Welding is underway. The office can see the weld inspection is still pending and agree a date for galvanising with the supplier.|Le soudage est en cours. Le bureau voit que le contrôle des soudures reste à faire et peut convenir d’une date de galvanisation avec le fournisseur.
Apri le fasi|View job stages|Voir les étapes`,

 crm: `Quali clienti devo richiamare oggi?|Who should I call today?|Quels clients rappeler aujourd’hui ?
Da WhatsApp, il commerciale può chiedere all’assistente AI di controllare le offerte nel CRM.|Sales staff can ask the AI assistant on WhatsApp to check open quotes in the CRM.|Depuis WhatsApp, le commercial peut demander à l’assistant IA de vérifier les devis du CRM.
L’offerta 412 scade domani. Il cliente aspetta una chiamata. Basta chiedere un promemoria per le 15 e l’assistente registra l’attività.|Quote 412 expires tomorrow. The customer is waiting for a call. At the salesperson’s request, the assistant adds a 3 pm reminder to the CRM.|Le devis 412 expire demain. Le client attend un appel. À la demande du commercial, l’assistant ajoute un rappel à 15 h dans le CRM.
Rivedi la conversazione|Replay conversation|Revoir la conversation`,

 flow: `Un ordine senza codice articolo|An order with a missing item code|Une commande sans référence
L’AI può leggere l’ordine 1842 nel PDF allegato all’email. Per i tubi trova la quantità, ma manca il codice articolo.|AI can read the PDF attached to the email. Order 1842 lists the number of pipes but lacks the item code.|L’IA peut lire le PDF joint au courriel. La commande 1842 indique le nombre de tubes, mais la référence manque.
Il sistema sospende la registrazione. L’ufficio ordini controlla la voce nel catalogo e conferma il codice corretto.|The system pauses the import. The orders team checks the catalogue and confirms the right code.|Le logiciel suspend l’enregistrement. Le service des commandes vérifie le catalogue et confirme la bonne référence.
Segui il processo|Follow the workflow|Voir le processus`,

 scadenze: `Dal patentino allo scadenziario|From licence to renewal calendar|De l’habilitation au calendrier des échéances
L’AI può leggere il PDF o la foto di un patentino, riconoscere il titolare e la scadenza e segnalare i dati mancanti.|AI can read a licence from a PDF or photo, identify the holder and expiry date, and flag missing information.|L’IA peut lire un PDF ou une photo, identifier le titulaire et la date d’expiration et signaler les données manquantes.
Per il gruista OP-042, il referente apre l’attestato, conferma la scadenza del 15 giugno e controlla gli avvisi previsti a 90, 60 e 30 giorni.|For crane operator OP-042, the coordinator opens the source document, confirms 15 June and checks the 90, 60 and 30-day reminders.|Pour le grutier OP-042, le responsable consulte l’original, confirme la date du 15 juin et vérifie les rappels à 90, 60 et 30 jours.
Vedi gli avvisi|View reminders|Voir les rappels`,

 field: `Il materiale è già riservato?|Is the material already reserved?|Le matériel est-il déjà réservé ?
Per la passerella CM-2604 servono 12 profili in acciaio. Il magazziniere li trova nella corsia B, posizione 04.|Walkway CM-2604 needs 12 steel sections. Warehouse staff can find them in aisle B, bay 04.|La passerelle CM-2604 nécessite 12 profilés en acier. Le magasinier les trouve dans l’allée B, emplacement 04.
Prima di confermare un’altra commessa, l’ufficio può verificare quanti pezzi restano disponibili dopo la prenotazione.|Before confirming another job, the office can check how many sections will remain available after the reservation.|Avant de confirmer un autre chantier, le bureau peut vérifier combien de profilés resteront disponibles après la réservation.
Ruoli e attività|Roles and tasks|Rôles et tâches`,

 assistant: `Quali documenti servono per la spedizione?|Which documents must go with the shipment?|Quels documents joindre à l’expédition ?
L’assistente AI può cercare la procedura del cliente Rossi e indicare quali allegati servono per la spedizione.|The AI assistant can look up the shipping procedure for customer Rossi and identify the documents required.|L’assistant IA peut retrouver la procédure du client Rossi et indiquer les pièces à joindre à l’expédition.
A pagina 12 della procedura, l’operatore verifica i tre allegati richiesti. Sono il documento di trasporto, il certificato di conformità e il report di collaudo.|The operator checks the list on page 12 of the procedure. It calls for a delivery note, a certificate of conformity and a test report.|À la page 12, l’opérateur vérifie les trois documents demandés. Il faut le bon de livraison, le certificat de conformité et le rapport d’essai.
Consulta la risposta|View the answer|Consulter la réponse`,

 dashboard: `Quali consegne sono a rischio?|Which deliveries are at risk?|Quelles livraisons sont à risque ?
L’AI può confrontare le note del magazzino con il piano di produzione e segnalare le commesse a rischio di ritardo.|AI can compare warehouse notes with the production schedule to flag jobs at risk of delay.|L’IA peut croiser les notes de l’entrepôt avec le planning pour repérer les dossiers qui risquent de prendre du retard.
Per la CM-2608 manca il materiale. Il responsabile verifica quando arriverà la fornitura prima di riprogrammare il lavoro.|Job CM-2608 is short of materials. The manager checks when supplies will arrive before rescheduling the work.|Il manque du matériel pour le dossier CM-2608. Le responsable vérifie la date d’arrivée des fournitures avant de revoir le planning.
Riepilogo ordini|Order summary|Bilan des commandes`
};
