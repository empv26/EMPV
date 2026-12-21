// Each line contains equivalent Italian, English and French copy.
// A tilde separates the fields of a row in a table or demonstration.
const editions = {
 Executive: ['cover','before','team','areas','discovery','scadenze','crm','case','contact'],
 Corporate: ['cover','before','about','team','areas','discovery','software','crm','flow','scadenze','field','assistant','dashboard','case','local','lab','act','method','contact'],
 Technology: ['cover','before','about','team','areas','discovery','software','crm','flow','scadenze','field','assistant','dashboard','integration','case','local','lab','benchmark','act','method','contact']
};

const copy = {
cover: `Presentazione|Overview|Présentation
Software, automazioni e AI su misura per la tua azienda|Custom software, automation and AI for your business|Logiciels, automatisation et IA sur mesure pour votre entreprise
Colleghiamo gli strumenti che usi ogni giorno, dal primo preventivo alla consegna.|We connect the tools your teams use every day, from the first quote to delivery.|Nous relions vos outils du quotidien, du premier devis à la livraison.`,

before: `Prima e dopo|Before and after|Avant et après
Gli ordini prima e dopo l’integrazione|Orders before and after integration|Les commandes avant et après intégration
Prima~Con un sistema condiviso|Before~With a shared system|Avant~Avec un système partagé
La richiesta resta in una casella email.~Il CRM la assegna a un referente.|A request sits in an inbox.~The CRM assigns it to a team member.|La demande reste dans une boîte mail.~Le CRM la confie à un responsable.
L’ufficio ricopia i dati dal preventivo.~Il gestionale li recupera dall’offerta accettata.|Staff retype information from the quote.~The system imports it from the accepted quote.|Le bureau ressaisit les données du devis.~Le logiciel importe le devis accepté.
Il commerciale chiama il reparto per avere notizie.~Il reparto aggiorna lo stato della commessa.|Sales calls the workshop for an update.~The workshop updates the job record.|Le commercial appelle l’atelier.~L’atelier met à jour le dossier.
La direzione aspetta il report di fine settimana.~La direzione vede quali ordini sono in ritardo.|Managers wait for the weekly report.~Managers can see which orders are late.|La direction attend le bilan de la semaine.~La direction voit quelles commandes sont en retard.
Gestione degli ordini|Order management|Gestion des commandes`,

about: `Chi siamo|About us|Qui sommes-nous ?
Il software nasce in reparto|Software shaped on the shop floor|Des logiciels conçus avec l’atelier
In EMPV uniamo esperienza industriale e sviluppo software.|EMPV brings industrial experience and software development together.|Chez EMPV, nous associons expérience industrielle et développement logiciel.
Seguiamo una commessa dal primo rilievo alla consegna. Con chi la gestisce individuiamo dove si perdono informazioni e quali controlli servono.|We follow a job from the first survey to delivery. Staff show us where information gets lost and which checks matter.|Nous suivons un dossier du relevé à la livraison. Avec les équipes, nous repérons les pertes d’information et les contrôles utiles.
Chi progetta il software parla direttamente con chi lo userà.|Our developers speak directly with the people who will use the software.|Nos développeurs échangent directement avec les futurs utilisateurs.`,

team: `Il team|Our team|L’équipe
Il team di progetto|Your project team|L’équipe projet
Sistemi e architetture AI~Enrico progetta software e integrazioni. Definisce dove eseguire i modelli AI e come collegarli ai sistemi aziendali.|AI systems and architecture~Enrico designs software and integrations. He decides where to run AI models and how to connect them to business systems.|Systèmes et architectures IA~Enrico conçoit les logiciels et les intégrations. Il définit où exécuter les modèles et comment les relier aux systèmes de l’entreprise.
Processi e prodotti digitali~Michele attinge alla sua esperienza nel settore Oil & Gas per tradurre le esigenze dei reparti in applicazioni e automazioni.|Processes and digital products~Michele draws on his oil and gas experience to turn operational needs into applications and automated workflows.|Processus et produits numériques~Michele s’appuie sur son expérience du secteur pétrolier et gazier pour traduire les besoins des équipes en applications et en automatisations.
Contatti|Contact details|Coordonnées`,

areas: `Soluzioni|Solutions|Solutions
Le aree di intervento|Our services|Nos domaines d’intervention
Software aziendale~Gestionali per le commesse e CRM per le vendite|Business software~Job management and sales CRM|Logiciels métier~Gestion des dossiers et CRM commercial
Automazione e integrazione~Ordini, documenti e dati condivisi tra reparti|Automation and integration~Orders, documents and data across departments|Automatisation et intégration~Commandes, documents et données en commun
Intelligenza artificiale~Assistenti per gli archivi e modelli su infrastrutture dedicate|Artificial intelligence~Document assistants and models on dedicated infrastructure|Intelligence artificielle~Assistants documentaires et modèles sur infrastructure dédiée
Consulenza e formazione~Analisi dei processi con EMPV Discovery e supporto sull’AI Act|Consulting and training~Workflow analysis with EMPV Discovery and AI Act support|Conseil et formation~Analyse des processus avec EMPV Discovery et accompagnement sur l’AI Act`,

discovery: `EMPV Discovery
Il primo processo da migliorare|Choosing a process to improve|Le premier processus à améliorer
Prima di scegliere un software, ricostruiamo un’attività con chi la svolge. Individuiamo i vincoli e definiamo insieme le priorità.|Before choosing software, we map a task with the people who do it. Together we identify constraints and set priorities.|Avant de choisir un logiciel, nous étudions une tâche avec les équipes. Ensemble, nous identifions les contraintes et les priorités.
Analisi del processo|Workflow assessment|Analyse du processus
Attività~Aprire una commessa dopo la conferma di un preventivo.|Task~Open a job once a customer accepts a quote.|Tâche~Ouvrir un dossier après acceptation du devis.
Criticità~L’ufficio ricopia indirizzo e articoli in due sistemi.|Problem~Staff enter the address and items twice.|Problème~Le bureau saisit l’adresse et les articles deux fois.
Vincolo~Il responsabile deve approvare la data di consegna.|Constraint~A manager must approve the delivery date.|Contrainte~Le responsable doit valider la date de livraison.
Priorità~Trasferire i dati e lasciare la conferma al responsabile.|Priority~Transfer the data and keep the approval step.|Priorité~Transférer les données et conserver la validation.
Scopri il metodo|Explore the method|Découvrir la méthode`,

software: `Software su misura|Custom software|Logiciels sur mesure
Dal preventivo alla fattura|From quote to invoice|Du devis à la facture
L’ufficio apre la commessa. Magazzino e produzione aggiornano la stessa scheda, così chi prepara la fattura trova anche i dati di consegna.|The office opens the job. The warehouse and workshop update the same record, so billing staff can see the delivery details.|Le bureau ouvre le dossier. L’entrepôt et l’atelier complètent la même fiche. La facturation dispose ainsi des données de livraison.
Commessa CM-2598|Job CM-2598|Dossier CM-2598
Fase~Documento o attività~Stato|Stage~Document or task~Status|Étape~Document ou tâche~État
Vendite~Offerta 412~Accettata|Sales~Quote 412~Accepted|Ventes~Devis 412~Accepté
Magazzino~Materiali~Riservati|Warehouse~Materials~Reserved|Entrepôt~Matériaux~Réservés
Produzione~Lavorazione~Conclusa|Production~Assembly~Complete|Atelier~Fabrication~Terminée
Spedizione~DDT 842~Emesso|Shipping~Delivery note 842~Issued|Expédition~Bon de livraison 842~Émis
Contabilità~Fattura~Da emettere|Accounts~Invoice~Pending|Comptabilité~Facture~À émettre`,

crm: `CRM e WhatsApp|CRM and WhatsApp|CRM et WhatsApp
Il tuo CRM su WhatsApp|Your CRM on WhatsApp|Votre CRM sur WhatsApp
Consulta le offerte e registra un promemoria mentre sei fuori ufficio.|Check quotes and set a reminder while you’re out of the office.|Consultez les devis et créez un rappel en déplacement.
I permessi per singolo ruolo sono previsti per la versione commerciale.|Role-specific permissions are planned for the commercial release.|Les droits par rôle sont prévus pour la version commerciale.
Quali offerte devo seguire oggi?|Which quotes need my attention today?|Quels devis dois-je suivre aujourd’hui ?
L’offerta 412 scade domani. Il cliente aspetta una chiamata.|Quote 412 expires tomorrow. The customer is expecting a call.|Le devis 412 expire demain. Le client attend un appel.
Ricordami di chiamarlo alle 15.|Remind me to call at 3 pm.|Rappelle-moi de l’appeler à 15 h.
Ho registrato il promemoria nel CRM per le 15.|I’ve added a 3 pm reminder to the CRM.|J’ai ajouté un rappel dans le CRM pour 15 h.`,

flow: `Automazioni|Automation|Automatisation
Cosa succede quando arriva un ordine?|What happens when an order arrives?|Que se passe-t-il à la réception d’une commande ?
Il sistema legge il PDF allegato e controlla i campi necessari prima di aggiornare il gestionale.|The system reads the attached PDF and checks required fields before updating the ERP.|Le système lit le PDF joint et vérifie les champs requis avant de mettre à jour le logiciel de gestion.
Email~Ricezione del PDF|Inbox~Receive PDF|Courriel~Réception du PDF
Verifica~Controllo dei dati|Checks~Validate fields|Contrôle~Vérification
CRM~Apertura attività|CRM~Create task|CRM~Création de tâche
Reparto~Assegnazione|Team~Assign owner|Équipe~Affectation
Gestionale~Aggiornamento|ERP~Update record|ERP~Mise à jour
E se manca il codice articolo?~L’automazione si ferma e chiede una verifica all’ufficio ordini.|What if an item code is missing?~The workflow pauses and asks the orders team to check.|Et si la référence manque ?~Le traitement s’arrête et le service des commandes vérifie le dossier.`,

scadenze: `Scadenze aziendali|Renewals|Suivi des échéances
Quali patentini scadono nei prossimi 90 giorni?|Which operator licences expire in the next 90 days?|Quelles habilitations expirent dans les 90 jours ?
Dal documento al rinnovo|From document to renewal|Du document au renouvellement
Possiamo configurare l’AI per leggere la data di scadenza sul patentino. Il referente la verifica e sceglie quando ricevere gli avvisi.|We can configure AI to read the expiry date on a licence. The person in charge checks the date and chooses when to receive reminders.|Nous pouvons configurer l’IA pour lire la date d’expiration sur le document. Le responsable la vérifie et choisit quand recevoir les rappels.
Avvisi a 90, 60 e 30 giorni|Reminders at 90, 60 and 30 days|Rappels à 90, 60 et 30 jours
Quando il referente registra il rinnovo, il sistema aggiorna i prossimi avvisi.|When the person in charge records a renewal, the system reschedules the reminders.|Lorsque le responsable enregistre le renouvellement, le système recalcule les dates de rappel.
Scadenziario|Renewal calendar|Calendrier des échéances
Patentino gruista~Tra 30 giorni~In scadenza|Crane operator licence~In 30 days~Due soon|Habilitation grutier~Dans 30 jours~À renouveler
Polizza autocarro~Da 3 giorni~Scaduta|Truck insurance~3 days ago~Expired|Assurance camion~Depuis 3 jours~Expirée
Revisione autocarro~Tra 5 mesi~In regola|Truck inspection~In 5 months~Valid|Contrôle du camion~Dans 8 mois~À jour
Lo stesso scadenziario può gestire attestati di formazione, visite mediche, certificazioni e manutenzioni.|The same calendar can track training certificates, medical checks, certifications and scheduled maintenance.|Le même calendrier peut suivre les attestations de formation, les visites médicales, les certifications et les opérations de maintenance.`,

field: `Reparti e logistica|Operations and logistics|Atelier et logistique
Chi aggiorna la commessa?|Who updates the job record?|Qui met à jour le dossier ?
Ufficio tecnico~Assegna il lavoro e allega i disegni aggiornati.|Engineering~Assigns the job and attaches the latest drawings.|Bureau technique~Attribue la tâche et joint les plans à jour.
Officina~Registra le lavorazioni e segnala eventuali anomalie.|Workshop~Logs work and flags issues.|Atelier~Consigne les opérations et signale les anomalies.
Magazzino~Controlla i materiali e prepara la spedizione.|Warehouse~Checks materials and prepares the shipment.|Entrepôt~Vérifie les matériaux et prépare l’expédition.
Direzione~Vede le scadenze a rischio e decide dove intervenire.|Management~Reviews deadlines at risk and decides where to intervene.|Direction~Repère les échéances à risque et décide où intervenir.`,

assistant: `Assistente documentale|Document assistant|Assistant documentaire
Una domanda ai documenti aziendali|Ask your company documents a question|Interroger les documents de l’entreprise
Archivio interno|Internal archive|Archives internes
Procedura spedizioni~Revisione 4|Shipping procedure~Revision 4|Procédure d’expédition~Révision 4
Manuale qualità~Revisione 2|Quality manual~Revision 2|Manuel qualité~Révision 2
Condizioni di vendita~Revisione 6|Terms of sale~Revision 6|Conditions de vente~Révision 6
Quali documenti devo allegare alla spedizione per il cliente Rossi?|Which documents do I need for the Rossi shipment?|Quels documents joindre à l’expédition pour le client Rossi ?
Prepara il documento di trasporto, il certificato di conformità e il report di collaudo.|Include the delivery note, the certificate of conformity and the test report.|Préparez le bon de livraison, le certificat de conformité et le rapport d’essai.
Pagina 12|Page 12|Page 12
L’operatore può verificare la risposta nella procedura originale.|Staff can check the answer against the original procedure.|L’équipe peut vérifier la réponse dans la procédure d’origine.`,

dashboard: `Integrazioni|Integration|Intégration
A che punto sono gli ordini?|Where do our orders stand?|Où en sont les commandes ?
Il CRM registra l’offerta accettata. Il gestionale apre la commessa e la logistica aggiorna lo stato della spedizione.|The CRM records the accepted quote. The ERP opens a job and logistics updates the shipment status.|Le CRM enregistre le devis accepté. L’ERP ouvre le dossier et la logistique actualise le suivi de l’expédition.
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

case: `Progetto EMPV|EMPV project|Projet EMPV
Dal sopralluogo alla posa|From site survey to installation|Du relevé sur site à la pose
Prima del progetto|Before the project|Avant le projet
Le misure passavano dal cantiere all’ufficio e poi in officina. I dati erano sparsi tra cartelle Windows e software specialistici.|Measurements went from site to office to workshop. The data was scattered across Windows folders and specialist software.|Les mesures passaient du chantier au bureau puis à l’atelier. Les données se trouvaient dans des dossiers Windows et des logiciels métier.
La piattaforma EMPV|The EMPV platform|La plateforme EMPV
Il tecnico registra il rilievo nella commessa. Ufficio e officina riutilizzano le misure e vedono cosa manca per la posa.|The surveyor records measurements on the job. Office and workshop staff reuse them and see what is missing for installation.|Le technicien saisit les mesures dans le dossier. Le bureau et l’atelier les réutilisent et voient ce qui manque pour la pose.
Il sistema prepara ordini e comunicazioni. Un operatore decide se inviarli.|The system drafts orders and messages. A person decides whether to send them.|Le système prépare les commandes et les messages. Un opérateur en valide l’envoi.
Leggi il progetto|View project|Voir le projet`,

local: `AI privata|Private AI|IA privée
Dove elaborare i dati aziendali|Where to process business data|Où traiter les données de l’entreprise
Confrontiamo costi e prestazioni sullo stesso carico di lavoro. La scelta dipende anche da chi può accedere ai dati e da chi gestirà i sistemi.|We compare costs and performance on the same workload. The choice also depends on who can access the data and maintain the systems.|Nous comparons les coûts et les performances à charge identique. Le choix dépend aussi des droits d’accès et de l’équipe qui assure la maintenance.
Cloud~Il modello gira presso un fornitore. Valutiamo i dati da trasmettere e i costi a consumo.|Cloud~A provider runs the model. We assess what data to send and the usage fees.|Cloud~Un prestataire exécute le modèle. Nous étudions les données à transmettre et le coût à l’usage.
Ibrido~Definiamo quali operazioni restano in azienda e quali passano a servizi esterni.|Hybrid~We define which tasks run in-house and which use external services.|Hybride~Nous déterminons les opérations à garder en interne et celles à confier au prestataire.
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
Analisi~Censiamo gli strumenti in uso e valutiamo rischi e obblighi per ciascuna applicazione.|Assessment~We inventory the tools in use and assess risks and obligations for each application.|Analyse~Nous recensons les outils et étudions les risques et obligations pour chaque usage.
Piano di intervento~Definiamo responsabilità e priorità. Prepariamo procedure e documentazione.|Action plan~We agree on responsibilities and priorities, then draft procedures and documentation.|Plan d’action~Nous précisons les responsabilités et les priorités, puis rédigeons les procédures et la documentation.
Formazione e assistenza~Affianchiamo i reparti e aggiorniamo le procedure quando cambiano gli utilizzi.|Training and support~We work with teams and update procedures as uses change.|Formation et suivi~Nous accompagnons les équipes et adaptons les procédures aux nouveaux usages.
Modello di dossier di valutazione|Assessment report template in Italian|Modèle de dossier d’évaluation en italien
Offriamo supporto tecnico e organizzativo. Non rilasciamo certificazioni di conformità.|We provide technical and organisational support. We do not issue compliance certificates.|Nous proposons un accompagnement technique et organisationnel. Nous ne délivrons pas de certificat de conformité.
Consulenza AI Act|AI Act consulting|Conseil sur l’AI Act`,

method: `Il metodo|Our approach|Notre méthode
Le fasi del progetto|Project stages|Les étapes du projet
Discovery~Ricostruiamo il flusso e concordiamo il primo problema da risolvere.|Discovery~We map the workflow and agree on the first problem to solve.|Diagnostic~Nous décrivons le processus et choisissons le premier problème à résoudre.
Progettazione~Definiamo cosa vedrà ogni reparto e quali dati dovranno passare tra i sistemi.|Design~We define what each team sees and what data moves between systems.|Conception~Nous définissons les vues de chaque équipe et les données à échanger.
Sviluppo~Proviamo una prima versione con le persone che la useranno.|Development~We test a first version with the people who will use it.|Développement~Nous testons une première version avec les futurs utilisateurs.
Avvio~Affianchiamo il personale sulle prime commesse.|Launch~We support staff through their first jobs.|Lancement~Nous accompagnons les équipes sur les premiers dossiers.
Verifica~Confrontiamo i risultati con la situazione iniziale e decidiamo cosa migliorare.|Review~We compare results with the starting point and decide what to improve.|Suivi~Nous comparons les résultats à la situation initiale et choisissons les améliorations.
Cosa misurare su un ordine|What to measure per order|Que mesurer par commande ?
Tempo di gestione~Dati reinseriti a mano~Correzioni richieste|Processing time~Fields retyped by hand~Corrections required|Temps de traitement~Champs ressaisis~Corrections nécessaires`,

contact: `Contatti|Contact|Contact
Quale attività vorresti semplificare?|Which task would you like to simplify?|Quelle tâche aimeriez-vous simplifier ?
Raccontaci come la gestisci oggi e dove perdi più tempo. Nel primo incontro valutiamo insieme da quale passaggio iniziare.|Tell us how you handle it today and where you lose time. In our first meeting, we’ll decide together where to start.|Expliquez-nous comment vous procédez et où vous perdez du temps. Lors du premier échange, nous choisirons ensemble par où commencer.
Richiedi un incontro|Request a meeting|Demander un rendez-vous
Inquadra per scriverci|Scan to email us|Scannez pour nous écrire`
};

// Short captions accompany the Italian product views. Detailed views use the
// translated records above and remain accessible even without embedded text.
const exhibits = {
 software: `Una scheda per ogni commessa|One record for each job|Un dossier par commande
Per la passerella CM-2604, l’officina vede il disegno aggiornato e le lavorazioni ancora da fare.|For walkway CM-2604, the workshop sees the latest drawing and the work still to do.|Pour la passerelle CM-2604, l’atelier consulte le plan à jour et les opérations restantes.
La saldatura è in corso. Il prossimo controllo precede la zincatura.|Welding is underway. The next inspection comes before galvanising.|Le soudage est en cours. Le contrôle précède la galvanisation.
Apri le fasi|View job stages|Voir les étapes`,

 crm: `Un promemoria da WhatsApp|A reminder from WhatsApp|Un rappel depuis WhatsApp
L’offerta 412 scade domani. Il commerciale chiede all’assistente di ricordargli la chiamata delle 15. Il CRM registra l’attività.|Quote 412 expires tomorrow. The salesperson asks for a reminder to call at 3 pm. The CRM records the task.|Le devis 412 expire demain. Le commercial demande un rappel pour son appel de 15 h. Le CRM enregistre la tâche.
I permessi per ruolo sono previsti per la versione commerciale.|Role permissions are planned for the commercial release.|Les droits par rôle sont prévus pour la version commerciale.
Rivedi la conversazione|Replay conversation|Revoir la conversation`,

 flow: `Il controllo degli ordini in arrivo|Checking incoming orders|Le contrôle des commandes
Il sistema legge il PDF dell’ordine 1842. Trova la quantità di tubi, ma manca il codice articolo.|The system reads purchase order 1842. It finds the number of pipes, but the item code is missing.|Le système lit la commande 1842. Il repère la quantité de tubes, mais la référence manque.
L’ufficio verifica il codice a catalogo prima che il gestionale registri l’ordine.|Staff check the catalogue code before the ERP records the order.|Le bureau vérifie la référence dans le catalogue avant l’enregistrement de la commande.
Segui il processo|Follow the workflow|Voir le processus`,

 scadenze: `Il rinnovo dei patentini|Operator licence renewals|Le renouvellement des habilitations
L’AI può leggere la scadenza del patentino. Il referente verifica la data e imposta gli avvisi a 90, 60 e 30 giorni.|AI can read the expiry date on a licence. The coordinator checks the date and sets reminders for 90, 60 and 30 days before expiry.|L’IA peut lire la date d’expiration. Le responsable la vérifie et programme les rappels à 90, 60 et 30 jours.
Lo stesso registro raccoglie attestati, visite mediche, certificazioni, polizze, revisioni e manutenzioni.|The register can also track training, medical checks, certifications, insurance, inspections and maintenance.|Le registre suit aussi les formations, visites médicales, certifications, assurances, contrôles et opérations de maintenance.
Vedi gli avvisi|View reminders|Voir les rappels`,

 field: `I materiali riservati alla commessa|Materials reserved for the job|Les matériaux réservés au chantier
Per la passerella CM-2604 servono 12 profili in acciaio. Il magazziniere li trova nella corsia B, posizione 04.|Walkway CM-2604 needs 12 steel sections. Warehouse staff can find them in aisle B, bay 04.|La passerelle CM-2604 nécessite 12 profilés en acier. Le magasinier les trouve dans l’allée B, emplacement 04.
La scheda distingue i pezzi disponibili da quelli già riservati.|The record shows available stock separately from reserved items.|La fiche distingue les pièces disponibles des pièces réservées.
Ruoli e attività|Roles and tasks|Rôles et tâches`,

 assistant: `La risposta accanto alla fonte|The answer alongside its source|La réponse et sa source
Prima di spedire, l’operatore chiede quali documenti servono al cliente Rossi.|Before dispatch, the operator asks which documents the Rossi shipment needs.|Avant l’expédition, l’opérateur demande quels documents joindre pour le client Rossi.
L’assistente indica i tre allegati e apre la procedura a pagina 12 per la verifica.|The assistant lists the three attachments and opens the procedure on page 12 for review.|L’assistant indique les trois pièces à joindre et ouvre la procédure à la page 12 pour vérification.
Consulta la risposta|View the answer|Consulter la réponse`,

 dashboard: `Il piano di produzione|Production schedule|Le planning de production
Il materiale per la commessa CM-2608 manca. Il responsabile vede quale lavorazione rischia di slittare e chi può intervenire.|Job CM-2608 is short of materials. The manager can see which operation may slip and who can help.|Il manque des matériaux pour le dossier CM-2608. Le responsable voit quelle opération risque de prendre du retard et qui peut intervenir.
Il piano riunisce i dati di vendita, magazzino e officina.|The schedule combines sales, warehouse and workshop data.|Le planning réunit les données des ventes, de l’entrepôt et de l’atelier.
Riepilogo ordini|Order summary|Bilan des commandes`
};
