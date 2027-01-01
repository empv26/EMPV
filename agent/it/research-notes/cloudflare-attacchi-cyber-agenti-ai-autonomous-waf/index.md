Canonical: https://empv.it/it/research-notes/cloudflare-attacchi-cyber-agenti-ai-autonomous-waf/
Language: it
Type: note
Last updated: 2026-12-23

EMPV / RESEARCH NOTES NOTE / 048

NEWS NOTE / CYBERSECURITY

# Attacchi cyber guidati da agenti AI e Autonomous WAF di Cloudflare: perché contano staging e pattern di traffico

Cloudflare registra un aumento del 3.000% delle richieste di incident response dal 1° dicembre per attacchi guidati da framework offensivi agentici contro ambienti staging, API e logica applicativa, e introduce Autonomous WAF in beta chiusa Enterprise per rilevare pattern su finestre di circa 10 minuti.

Pubblicata 2026-12-23 · 6 min

Cloudflare Autonomous WAF Attacchi Agentici Cybersecurity Zero Trust JA4

01 / Il contesto

## +3.000% di incident response e passaggio dalle firme puntuali ai pattern

Il 22 dicembre 2026 [Cloudflare](<https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks>) ha segnalato un aumento del 3.000%  delle chiamate di incident response alla propria unità REACT dal 1° dicembre. La crescita è attribuita alla diffusione di framework offensivi agentici (AOF, Agentic Offensive Frameworks) come ARTEX, usati da diversi attori inclusi gruppi statali contro obiettivi governativi.

I dati arrivano dai team Cloudforce One Incident Response e Threat Intelligence di Cloudflare su più settori e aree geografiche. In parallelo, l'azienda ha presentato [Autonomous WAF](<https://blog.cloudflare.com/autonomous-waf>), una nuova funzione in beta chiusa Enterprise pensata per individuare campagne distribuite su più richieste nel tempo.

Nel complesso i due documenti descrivono un cambio concreto nella sicurezza web: gli attaccanti non si affidano più soprattutto a singoli payload anomali riconoscibili dalle firme statiche di un Web Application Firewall (WAF).

02 / Dove colpiscono gli agenti

## Staging, URL di preview, errori diagnostici e logica applicativa

Secondo il [report di Cloudflare](<https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks>), i framework offensivi puntano sistematicamente dove le difese sono più sottili. Invece di forzare una produzione protetta, scandagliano domini, sottodomini e intervalli IP privi di filtraggio edge o monitoraggio continuo.

Una volta mappata l'applicazione, l'agente concatena ricognizione e sfruttamento senza attendere l'operatore umano. Nei casi osservati da Cloudflare ricorrono quattro punti deboli operativi:

- Ambienti non-produttivi: siti di staging, sviluppo, test e QA, portali UAT (User Acceptance Testing), URL pubblici di preview delle pull request, route di default e API regionali dimenticate spesso non hanno protezione edge ma contengono codice, credenziali o dati clonati dalla produzione.

- Credenziali rubate su larga scala: token e accessi già compromessi consentono agli agenti automatici di aggirare il perimetro iniziale e raggiungere endpoint interni poco monitorati.

- Messaggi di errore verbosi: gli AOF leggono risposte diagnostiche e stack trace ordinari, trasformandoli in istruzioni operative per calibrare i tentativi successivi.

- Vulnerabilità di business logic: invece di insistere sulla classica SQL injection, gli agenti estraggono le rotte API dal codice JavaScript pubblico e concatenano difetti di autorizzazione o di flusso applicativo.

03 / Come funziona Autonomous WAF

## Rilevazione stateful su finestre di 10 minuti con Workers AI e JA4

Un WAF tradizionale risponde a una domanda su singola richiesta: questo payload corrisponde a una firma nota? Nell'[annuncio tecnico di Cloudflare](<https://blog.cloudflare.com/autonomous-waf>), il team spiega che gli AOF aggirano questo modello inviando richieste singolarmente lecite come /backup.zip, /db.sql, /.env, tentativi di login e chiamate a /api/admin/users.

Se un indirizzo IP viene bloccato, l'agente riprende la sequenza da un nuovo IP con un diverso fingerprint TLS. Intercettare la campagna richiede quindi un'analisi stateful distribuita su molte richieste nel tempo.

- Finestra temporale di circa 10 minuti: Autonomous WAF confronta il traffico recente dell'intera zona con la baseline storica per individuare anomalie statistiche e scansioni coordinate.

- Inferenza sull'edge: euristiche, modelli leggeri di machine learning e LLM (Large Language Model) girano direttamente su Workers AI per valutare gli indizi e generare spiegazioni leggibili insieme alla proposta di regola.

- Regole oltre il singolo IP: poiché gli attaccanti ruotano proxy residenziali, le regole suggerite evitano il blocco per IP puro e combinano fingerprint TLS JA4, ASN (Autonomous System Number), user agent e percorsi richiesti.

- Beta in sola allerta: in questa prima fase riservata ai clienti Enterprise, il sistema avvisa il proprietario e propone una regola senza bloccare o sfidare traffico di default; l'applicazione automatica di regole temporanee è prevista prima della disponibilità generale.

04 / Implicazioni per team IT e PMI

## Chiudere l'esposizione del non-produttivo prima di aggiungere nuovi layer

La maggior parte delle PMI non avrà accesso immediato a una beta chiusa Enterprise, ma la dinamica descritta da Cloudflare riguarda già architetture cloud e SaaS comuni. Branch di preview e ambienti di staging esposti sono frequenti in qualunque pipeline CI/CD moderna.

Per i team IT e i responsabili sviluppo, la priorità operativa immediata è chiudere le superfici esposte con misure che non richiedono strumenti AI proprietari:

- Inventario completo degli host esposti: censire ambienti staging, QA, preview di pull request e API secondarie o dismesse affinché nessun endpoint resti fuori da logging e controlli edge.

- Accesso protetto da identità sul non-produttivo: applicare le stesse regole edge della produzione oppure posizionare staging e preview dietro un controllo Zero Trust basato su identità, senza affidarsi a URL non indicizzati.

- Ridurre i dettagli negli errori: disattivare stack trace e messaggi diagnostici estesi sui servizi esposti per evitare che gli agenti li usino come guida alla struttura interna.

- Superare il blocco basato solo su IP: assumere che gli IP ruotino; verificare che le regole WAF bloccanti siano attive dove serve e correlare il traffico per fingerprint TLS, ASN e sequenza di percorsi.

- Verificare autorizzazioni e flussi applicativi: affiancare agli scanner di CVE verifiche mirate su controllo degli accessi per oggetto, gestione dei token e anomalie di business logic.

05 / Limiti e cosa resta da verificare

## Cosa non dimostrano ancora i dati su Autonomous WAF

I due post di Cloudflare offrono evidenze concrete su come gli agenti cambino ricognizione e sfruttamento sul web, ma diversi aspetti operativi restano aperti. Distinguere tra quanto già osservato sul campo e ciò che appartiene alla roadmap del fornitore è necessario prima di considerare risolto il problema.

Prima di fare affidamento su mitigazioni autonome basate su pattern, i team tecnici dovrebbero considerare quattro limiti:

Per governare i rischi operativi dei sistemi agentici su API, ambienti di staging e flussi esposti, EMPV affianca le organizzazioni con la [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>) e l'[automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

- Base assoluta del +3.000% non pubblicata: Cloudflare comunica la crescita percentuale delle richieste a REACT dal 1° dicembre, ma non indica il volume assoluto di partenza, rendendo difficile stimare la scala complessiva oltre il proprio perimetro clienti.

- Accesso limitato alla beta Enterprise: Autonomous WAF è oggi in beta chiusa su richiesta per i piani Enterprise; prezzi, tempi di rilascio generale ed eventuale estensione ai piani inferiori non sono stati comunicati.

- Falsi positivi in produzione ancora da verificare: operando oggi solo in modalità alert con revisione umana, l'accuratezza sul campo e il rischio operativo del futuro blocco automatico temporaneo restano tutti da misurare.

- Adattamento degli agenti offensivi: basare le regole su JA4, ASN e user agent alza il costo dell'attacco, ma i framework agentici possono evolvere imitando fingerprint di browser legittimi o diluendo le sonde sotto le soglie della finestra di 10 minuti.

EMPV / TAKEAWAY

I framework offensivi agentici mettono in crisi i WAF basati sulla singola richiesta concatenando sonde formalmente lecite su IP rotanti e colpendo ambienti staging o preview scoperti; Autonomous WAF indica la direzione del rilevamento stateful, ma chiudere il non-produttivo e verificare la business logic restano la priorità immediata per i team IT.

[Research Notes](<https://empv.it/it/research-notes/>)
