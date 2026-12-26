Canonical: https://empv.it/it/research-notes/google-ai-search-calo-traffico-siti-web/
Language: it
Type: note
Last updated: 2026-12-23

EMPV / RESEARCH NOTES NOTE / 049

NEWS NOTE / AI SEARCH

# Google ammette in un post poi rimosso che l'AI Search porta «molte meno persone» sui siti web

In un post del 15 dicembre sul blog di Google Cloud poi rimosso con errore 404, due rappresentanti di Google hanno scritto che i motori di risposta AI portano «molte meno persone» sui siti fonte. Google ha ritirato il testo parlando di «svista editoriale», ma il caso espone il divario tra la narrativa Search e le ricadute reali sul traffico aziendale.

Pubblicata 2026-12-23 · 5 min

Google AI Search AI Overviews SEO GEO Cloud CDN

01 / Il fatto

## Un post su Google Cloud ammette che il patto sui clic si sta rompendo

Il 15 dicembre 2026 il blog di Google Cloud ha pubblicato un articolo tecnico intitolato «Is your website AI-crawler ready? How to optimize content so bots can read it», firmato da Vinod Muralidhar (Group Product Manager per Cloud CDN) e Mike Hansen (Enterprise Customer Engineer). Il testo è stato notato da Search Engine Roundtable e ripreso il 22 dicembre da [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>).

Nei paragrafi iniziali gli autori affermano che il patto venticinquennale tra siti web e crawler si sta rompendo . Nella SEO (Search Engine Optimization) classica, un bot indicizzava l'HTML, lo classificava rispetto ai concorrenti e mostrava all'utente dieci link blu su cui cliccare.

Secondo l'estratto riportato da [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>), i motori di risposta AI funzionano in modo diverso: acquisiscono direttamente il contenuto della pagina, lo sintetizzano e consegnano all'utente una sola risposta. Di conseguenza, «molte meno persone»  cliccano per visitare le fonti citate, uno scenario per cui gran parte dei siti non è mai stata progettata.

02 / Cloud contro Search

## Perché Google ha cancellato l'articolo parlando di svista editoriale

Il post rimosso non era un annuncio istituzionale della divisione Search. Era un contenuto commerciale e tecnico dedicato a Google Cloud CDN , pensato per aiutare i gestori di siti a gestire il traffico automatizzato dei crawler LLM (Large Language Model) e degli agenti di recupero informazioni.

Questo spiega il cortocircuito interno. Per giustificare l'ottimizzazione sull'edge verso i bot AI, il team Cloud ha descritto in modo diretto un fenomeno che la comunicazione ufficiale di Google Search tende invece a ridimensionare.

- La proposta tecnica su Cloud CDN: L'articolo suggeriva di riconoscere i bot AI sull'edge e servire copie leggere in Markdown pre-renderizzato insieme a file di indice come llms.txt, al posto di pagine HTML e JavaScript pesanti.

- La rimozione: Dopo la rapida diffusione nella comunità SEO e tra gli editori, Google ha cancellato il post lasciando un errore HTTP 404.

- La smentita ufficiale: Un portavoce di Google ha dichiarato a [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>) che il testo è stato una «svista editoriale» del team Cloud Networking, scritto per casi specifici di crawling di agenti AI, formulato in modo troppo ampio e non rappresentativo delle linee guida ufficiali di Google Search.

- La posizione di Google Search: La divisione Search continua a sostenere di inviare volumi rilevanti di traffico a milioni di siti e precisa di non utilizzare llms.txt né endpoint Markdown separati per Search o AI Overviews.

03 / Ricadute per le PMI

## Cosa cambia per visibilità organica, lead B2B e documentazione tecnica

Per le PMI italiane e le aziende B2B che dipendono dalla ricerca organica per acquisire contatti e distribuire documentazione, il punto centrale non è l'incidente di comunicazione di Google. Conta la conferma pratica di ciò che cambia nelle ricerche di lavoro e servizi nel 2026: quando AI Overviews e modalità conversazionali rispondono direttamente in pagina, il traffico informativo perde peso come funnel diretto.

Sul piano operativo conviene separare la visibilità nelle risposte  dalle visite sul sito , aggiornando metriche e architettura delle pagine:

- Superare le sessioni organiche come unico KPI: I clic verso articoli informativi generici possono calare anche se il brand resta citato nelle risposte AI. Occorre affiancare ai clic di Search Console il monitoraggio di richieste qualificate, ricerche di brand e conversioni assistite.

- Curare HTML pulito e dati espliciti: Se specifiche di prodotto, confini del servizio o dati tecnici sono nascosti in script client-side complessi, il crawler AI fatica a interpretarli e l'azienda rischia semplicemente di restare assente dalla risposta sintetizzata.

- Costruire contenuti non esauribili in tre righe: Definizioni generiche e glossari vengono assorbiti facilmente da un riassunto AI. Schede tecniche scaricabili, casi studio reali con numeri, configuratori e flussi operativi chiari danno invece all'utente un motivo concreto per aprire il sito.

- Tenere la GEO ancorata alla struttura standard: La Generative Engine Optimization (GEO) funziona meglio quando entità, date, servizi e fonti primarie sono chiari nell'HTML standard, senza inseguire file sperimentali come llms.txt per Google Search.

04 / Limiti

## Cosa dimostra davvero il caso e cosa resta da verificare

Usare un post promozionale rimosso come prova statistica di un crollo uniforme del traffico sarebbe scorretto. Gli autori scrivevano dalla prospettiva di Cloud Networking, non con accesso ai dati interni di traffico di Google Search.

Prima di modificare l'architettura web o riallocare il budget SEO conviene quindi tenere fermi quattro limiti verificati:

Per misurare l'impatto reale delle risposte AI sul traffico organico e adeguare i flussi digitali di acquisizione, EMPV supporta le aziende con percorsi di [consulenza AI aziendale](<https://empv.it/it/consulenza-intelligenza-artificiale/>) e [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

- Testo primario non più online: Poiché il post di Google Cloud del 15 dicembre restituisce 404, l'analisi si basa sugli estratti documentati da Search Engine Roundtable e [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>).

- Dichiarazione qualitativa, non telemetria interna: L'espressione «molte meno persone» è una valutazione qualitativa. Google non ha pubblicato percentuali interne di calo del CTR (Click-Through Rate), né suddivisioni per tipologia di query (informative contro transazionali B2B) o per area geografica.

- Nessuna adozione Search di llms.txt: Servire Markdown sull'edge o un file llms.txt può alleggerire il carico verso agenti AI di terze parti, ma non risulta richiesto né utilizzato da Google Search o da AI Overviews.

- Impatto sulle conversioni da verificare sito per sito: Meno clic non equivalgono automaticamente a meno clienti. Se chi clicca arriva più informato e converte meglio dipende da settore, complessità dell'offerta e intento di ricerca, e va verificato sui dati reali della singola azienda.

EMPV / TAKEAWAY

Il post rimosso su Google Cloud non pubblica percentuali interne di calo dei clic, quindi non va trattato come un benchmark quantitativo. Conferma però, con il linguaggio degli stessi ingegneri di Google, un cambio strutturale già visibile nel 2026: la visibilità organica non coincide più con il volume di sessioni, e le aziende devono misurare citazioni, qualità dei contatti e leggibilità tecnica delle pagine oltre ai clic tradizionali.

[Research Notes](<https://empv.it/it/research-notes/>)
