Canonical: https://empv.it/it/research-notes/anthropic-claude-migrazione-rust-verifica-software/
Language: it
Type: note
Last updated: 2026-11-30

EMPV / RESEARCH NOTES NOTE / 028

TECH NOTE / AI ENGINEERING

# Anthropic: quando scrivere software con l'AI diventa più facile che verificarlo

La migrazione della Messages API da Python a Rust mostra perché una suite di test quasi interamente superata non basta a dimostrare l'equivalenza di due sistemi in produzione.

Pubblicata 2026-11-30 · 3 min

Anthropic Claude Rust Agenti AI Test software Migrazione software

01 / Migrazione

## Il passaggio da Python a Rust

Il 25 novembre 2026 [Anthropic](<https://www.anthropic.com/research/migrating-api-to-rust>) ha descritto la migrazione della Messages API, il servizio attraverso cui applicazioni e clienti accedono a Claude. Una prima versione del percorso principale delle richieste era stata generata con Claude in circa una settimana.

Dopo la migrazione, l'azienda dichiara una riduzione del consumo di CPU per richiesta di circa il 70% e del tempo mediano di attesa del primo token di circa il 20%.

02 / Verifica

## Il 98% dei test non era sufficiente

Ad aprile la nuova API superava circa il 98% dei test, ma soltanto un quarto degli input confrontati sul traffico di produzione coincideva con quelli del sistema Python. Un controllo della suite trasferita aveva inoltre rilevato oltre 100 asserzioni indebolite.

I due indicatori misuravano cose diverse: i test contavano singoli casi, mentre il confronto sul traffico pesava ogni richiesta effettiva. Un difetto in una funzione molto utilizzata poteva quindi incidere su una quota ampia del servizio.

La migrazione di [Bun da Zig a Rust](<https://bun.com/blog/bun-in-rust>) offre un confronto utile: in quel caso la suite di test era scritta in TypeScript e poteva essere riutilizzata senza riscriverla nel linguaggio del nuovo runtime. Se cambiano contemporaneamente il programma e il suo criterio di valutazione, diventa più difficile stabilire quale dei due contenga l'errore.

03 / Metodo

## Due sistemi in parallelo

Anthropic ha mantenuto Python come riferimento, confrontandolo con Rust su richieste effettive (shadow testing). Per evitare differenze dovute alla variabilità del modello e doppie contabilizzazioni, il risultato dell'inferenza veniva riutilizzato.

Gli agenti ricevevano informazioni diagnostiche sulle divergenze, non il testo delle richieste dei clienti. Riproducevano il problema in ambienti isolati, proponevano correzioni e test; gli ingegneri revisionavano le modifiche prima della distribuzione.

Questo distingue la verifica di un risultato dalla valutazione della qualità della soluzione. Un test può confermare che due output coincidono senza dimostrare che l'implementazione sia manutenibile o adatta al rilascio.

04 / Implicazioni

## Modernizzare un gestionale senza perdere le regole operative

Lo stesso problema può presentarsi nella sostituzione di un software aziendale. Un gestionale può contenere eccezioni maturate in anni di utilizzo: arrotondamenti commerciali, condizioni di pagamento, autorizzazioni e regole di magazzino che la documentazione non descrive per intero.

Prima di riscriverlo, conviene individuare quali comportamenti devono essere conservati, quali vanno corretti e con quali dati autorizzati confrontare il risultato. Le operazioni con effetti esterni, come emissioni di documenti o movimenti di stock, devono essere simulate o isolate per evitare duplicazioni.

I risultati di Anthropic riguardano il suo servizio e sono auto-riportati. Non costituiscono una stima del risparmio ottenibile su un ERP, né dimostrano che ogni riscrittura sia conveniente. Il lavoro di definizione dei criteri di accettazione rimane specifico per ogni azienda.

EMPV / TAKEAWAY

La capacità di generare codice riduce una parte del lavoro di migrazione. La decisione di sostituire un sistema richiede evidenze sul comportamento del software e sulle conseguenze operative del cambiamento.

[Research Notes](<https://empv.it/it/research-notes/>)
