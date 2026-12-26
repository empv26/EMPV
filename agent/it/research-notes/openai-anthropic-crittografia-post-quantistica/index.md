Canonical: https://empv.it/it/research-notes/openai-anthropic-crittografia-post-quantistica/
Language: it
Type: note
Last updated: 2026-12-09

EMPV / RESEARCH NOTES NOTE / 037

SYSTEMS NOTE / SECURITY

# OpenAI e Anthropic accelerano la transizione alla crittografia post-quantistica

Le due aziende anticipano la migrazione dei propri sistemi alla prima metà del 2027. Le debolezze segnalate non riguardano gli standard post-quantistici del NIST: per le imprese il primo passo è inventariare le dipendenze crittografiche.

Pubblicata 2026-12-09 · 4 min

OpenAI Anthropic Crittografia post-quantistica NIST Cybersecurity

01 / Annuncio

## La migrazione viene anticipata al 2027

Il 5 dicembre 2026 [OpenAI](<https://openai.com/index/joint-statement-recent-advances-cryptography/>) e [Anthropic](<https://www.anthropic.com/news/joint-statement-cryptography>) hanno comunicato che, durante test di modelli non ancora pubblici, i rispettivi ricercatori hanno individuato separatamente debolezze matematiche in alcuni sistemi crittografici utilizzati su Internet. Le aziende hanno informato il governo statunitense e dichiarano di aver anticipato la migrazione dei propri sistemi alla prima metà del 2027, con priorità ai sistemi critici.

La dichiarazione segue quella del [2 dicembre](<https://openai.com/index/joint-statement-post-quantum-cryptography/>), sottoscritta anche da Amazon, Apple, Cloudflare, Google, Meta, Microsoft e Oracle, a sostegno dell'accelerazione della transizione. L'[avviso NSA](<https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/>) dello stesso giorno riguarda in particolare i sistemi di sicurezza nazionale statunitensi.

02 / Evidenza

## Che cosa non sappiamo sulle debolezze

Secondo la comunicazione congiunta, le nuove scoperte non interessano gli standard post-quantistici del NIST e non costituiscono un pericolo immediato per il pubblico. Sono distinte dai recenti lavori di Anthropic sulla crittografia basata su reticoli. Le aziende non hanno pubblicato i metodi né la cronologia precisa delle scoperte e stanno rafforzando i controlli sui modelli.

Non è quindi possibile stabilire dalla dichiarazione quali algoritmi specifici siano interessati, né stimare il costo di un eventuale attacco pratico. L'annuncio non dimostra che RSA, ECC o tutte le connessioni HTTPS siano compromesse. Il dato operativo confermato è il cambiamento della tabella di marcia.

03 / Standard

## Che cosa cambia con la crittografia post-quantistica

La crittografia post-quantistica (PQC) comprende algoritmi progettati per resistere anche ad avversari dotati di computer quantistici. Può essere implementata su hardware convenzionale. Nel 2024 il [NIST ha approvato tre standard](<https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/>): FIPS 203 (ML-KEM) per stabilire chiavi condivise, FIPS 204 (ML-DSA) e FIPS 205 (SLH-DSA) per le firme digitali.

Le funzioni non sono intercambiabili: stabilire una chiave per una connessione cifrata e verificare la firma di un aggiornamento software richiedono meccanismi differenti. L'adozione deve tenere conto del supporto nei protocolli, nelle librerie e nei dispositivi. Le firme e i messaggi crittografici possono avere dimensioni diverse da quelle dei sistemi precedenti, con effetti su compatibilità e prestazioni.

04 / Migrazione

## Da dove partire in azienda

Le [linee guida NIST dell'ottobre 2026](<https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography>) descrivono una transizione che coinvolge anche la filiera dei fornitori. Prima di scegliere nuovi algoritmi conviene identificare dove si utilizzano certificati, VPN, TLS, firme di codice, backup cifrati e sistemi di autenticazione; distinguere i componenti gestiti internamente da quelli affidati a terzi.

La priorità dipende dalla durata della riservatezza dei dati, dall'esposizione del sistema e dai tempi di aggiornamento. Il rischio di raccolta di dati cifrati oggi per decifrarli in futuro rende importante valutare i flussi che devono restare riservati per anni. Per esempio, un gestionale raggiungibile attraverso una VPN dipende anche dalle versioni e dalle capacità crittografiche dei dispositivi che terminano la connessione.

Un piano operativo dovrebbe prevedere verifiche di interoperabilità, aggiornamenti graduali e procedure di ripristino. La crypto-agility è la capacità di sostituire i meccanismi crittografici senza ricostruire l'intero sistema. Anche in un'infrastruttura [AI on-premise](<https://empv.it/it/research-notes/ai-on-premise-vs-cloud-quando-conviene/>), accessi e connessioni restano parte del problema. La scadenza annunciata dalle due aziende non è un obbligo normativo generalizzato per le PMI italiane.

L'inventario delle dipendenze crittografiche e dei fornitori AI rientra nella gestione del rischio tecnico e normativo dei sistemi in produzione; EMPV supporta le imprese in questi censimenti attraverso percorsi di [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>).

EMPV / TAKEAWAY

Le scoperte rese note il 5 dicembre anticipano la migrazione, ma non dimostrano una compromissione generalizzata della crittografia. Inventario, priorità e compatibilità sono i primi passi per preparare i sistemi aziendali.

[Research Notes](<https://empv.it/it/research-notes/>)
