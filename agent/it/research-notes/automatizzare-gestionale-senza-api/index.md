Canonical: https://empv.it/it/research-notes/automatizzare-gestionale-senza-api/
Language: it
Type: note
Last updated: 2026-12-12

EMPV / RESEARCH NOTES NOTE / 039

TECH NOTE / AUTOMATION

# Come automatizzare un gestionale aziendale senza API

Le novità di UiPath riportano l'attenzione sulle applicazioni già in uso nelle PMI. Quando manca un'API, importazione di file e automazione dell'interfaccia possono ridurre il lavoro manuale, con vincoli diversi di affidabilità e manutenzione.

Pubblicata 2026-12-12 · 5 min

PMI Gestionale RPA UiPath Import export Automazione

01 / Il contesto

## Un gestionale senza API può ancora essere automatizzato?

Il 2 dicembre 2026 [UiPath ha rilasciato Automation Suite 2.2610.0](<https://docs.uipath.com/automation-suite/automation-suite/2.2610/release-notes/automation-suite-2-2610-0>) per Linux. La versione estende agli ambienti gestiti dal cliente le funzionalità agentiche già presenti in altre configurazioni della suite e rende AI Computer Vision installabile come prodotto autonomo. La piattaforma richiede un'infrastruttura adeguata; il servizio di visione richiede una GPU per replica.

Per una piccola impresa, il problema è spesso più circoscritto: il gestionale funziona, ma non offre un'interfaccia programmabile per l'operazione da automatizzare. Un dipendente deve consultare un programma, trasferire dati in un altro o compilare sempre le stesse schermate. Il nuovo rilascio è un'occasione per distinguere le tecniche utilizzabili, senza dare per scontato che una PMI debba acquistare una suite enterprise.

02 / Le alternative

## API, file strutturati e automazione delle schermate

La prima verifica riguarda le API, ossia le interfacce che permettono ai programmi di scambiarsi dati e richiedere operazioni. Per esempio, [Frappe documenta API REST](<https://docs.frappe.io/framework/user/en/api/rest>) per leggere e creare documenti con permessi appropriati. Un'API supportata dal produttore è generalmente la scelta preferibile quando serve un collegamento frequente o bidirezionale.

In mancanza di API adeguate, molti gestionali consentono importazioni di file CSV o Excel. [ERPNext, per esempio, documenta l'importazione di dati](<https://docs.frappe.io/erpnext/data-import>). Un'applicazione esterna può preparare il file secondo il tracciato previsto, convalidarlo e consegnarlo al gestionale. Occorre però verificare quali campi siano importabili, come vengono segnalati gli errori e se gli aggiornamenti parziali sono ammessi.

Se non esiste nemmeno un formato di scambio supportato, l'automazione robotica dei processi (RPA) può utilizzare l'interfaccia del programma. Invece di interrogare direttamente il gestionale, il robot individua finestre, campi e pulsanti e ripete operazioni definite. L'esecuzione deve avvenire con l'autorizzazione dell'azienda e nei limiti del software utilizzato.

03 / Interfaccia

## Come funziona un robot che utilizza un programma desktop

La [documentazione UiPath sulle attività UI Automation](<https://docs.uipath.com/activities/other/latest/ui-automation/about-the-ui-automation-next-activities-pack>) descrive diversi metodi di identificazione degli elementi: selettori basati sulle proprietà dell'interfaccia, riconoscimento visivo e testo. Anche [Microsoft Power Automate per desktop](<https://learn.microsoft.com/it-it/power-automate/desktop-flows/ui-elements>) permette di acquisire gli elementi di un'applicazione e utilizzarli in flussi automatizzati.

Quando disponibili, i selettori sono preferibili ai click su coordinate fisse, che possono fallire al variare della risoluzione o della posizione delle finestre. Il riconoscimento visivo può aiutare quando gli elementi non sono esposti al software di automazione. Nessuno dei due approcci garantisce che una modifica del programma, una finestra di errore o una sessione scaduta vengano sempre gestiti correttamente.

L'intelligenza artificiale può interpretare documenti variabili o aiutare a riconoscere una schermata, ma le regole aziendali restano esplicite. Un agente non dovrebbe inventare il codice di un prodotto, il prezzo o il cliente mancante.

04 / Esempio PMI

## Dalla bolla di consegna al movimento di magazzino

Consideriamo un esempio ipotetico: una PMI riceve bolle di consegna in PDF e registra manualmente nel gestionale le quantità ricevute. Il primo passaggio consiste nell'estrarre fornitore, numero documento, codici e quantità, poi confrontarli con l'ordine d'acquisto. Le differenze devono essere segnalate al responsabile.

Se il gestionale accetta un file strutturato, si genera il tracciato dopo la verifica. Se consente soltanto l'inserimento da schermo, un robot può compilare una bozza del movimento. Prima della conferma occorre controllare il numero di documento, le righe e le quantità; dopo il salvataggio, recuperare il riferimento registrato dal gestionale. In caso di timeout, verificare se il movimento esiste già prima di ripetere l'operazione.

Questo schema è un'estensione pratica della nostra nota [quando conviene integrare un gestionale invece di sostituirlo](<https://empv.it/it/research-notes/integrare-gestionale-senza-sostituirlo/>). Non descrive un progetto collaudato da EMPV né garantisce compatibilità con un gestionale specifico.

05 / Decisione

## Quanto conviene automatizzare?

Per confrontare le alternative bisogna misurare il tempo di preparazione, la percentuale di documenti che richiede intervento umano, le registrazioni corrette e i costi di manutenzione. A titolo illustrativo, 300 registrazioni al mese da quattro minuti corrispondono a 20 ore di lavoro iniziale. Se preparazione automatica e verifica lasciano un minuto e mezzo per documento, il tempo residuo è di 7,5 ore, prima di considerare eccezioni, licenze e manutenzione. Il risparmio teorico di 12,5 ore non è un risultato misurato.

Un primo collaudo dovrebbe utilizzare dati sintetici o autorizzati, un account dedicato con privilegi limitati, registri delle operazioni e una procedura per interrompere il flusso. Testare anche documenti duplicati, codici sconosciuti, errori di rete e aggiornamenti del programma. Per operazioni critiche, iniziare dalla preparazione di bozze con approvazione umana.

L'accesso diretto al database non è una scorciatoia equivalente a un'API: eventuali letture richiedono autorizzazione e conoscenza dello schema; le scritture non supportate possono aggirare controlli del gestionale. La soluzione va scelta dopo aver verificato con il fornitore le possibilità di integrazione e i costi dell'intero ciclo operativo.

EMPV progetta connettori controllati e moduli intermedi intorno a gestionali privi di API native nell'ambito dei servizi di [sviluppo software su misura](<https://empv.it/it/sviluppo-software-su-misura/>) e [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

Se manca un'API, verificare prima i formati di scambio supportati e poi l'automazione dell'interfaccia. Per una PMI contano la correttezza della registrazione, le eccezioni e la manutenzione, oltre al tempo risparmiato.

[Research Notes](<https://empv.it/it/research-notes/>)
