Canonical: https://empv.it/it/research-notes/gemini-4-live-centralino-ai-tempi-costi/
Language: it
Type: note
Last updated: 2026-12-03

EMPV / RESEARCH NOTES NOTE / 031

TECH NOTE / AI AGENTS

# Gemini 4 Live: tempi e costi per i centralini AI

Google aggiorna i modelli vocali in tempo reale. Le prestazioni dichiarate e i prezzi API aiutano a valutare un agente telefonico, ma non misurano il costo o la latenza del sistema completo.

Pubblicata 2026-12-03 · 3 min

Gemini 4 Live Centralino AI Agenti vocali API audio

01 / Il modello

## La latenza della risposta vocale

Il 2 dicembre [Google](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/>) ha presentato Gemini 4 Live e Gemini 4 Live Translate. Per Live dichiara 390 millisecondi fino al primo audio generato, oltre tre volte più veloce della generazione precedente. Il dato non include necessariamente tutta la catena telefonica, dal trasporto della voce alla risposta percepita dall'utente.

Il modello dispone di livelli di ragionamento configurabili e può iniziare a parlare mentre una richiesta a uno strumento è ancora in elaborazione. Nel test Tau Voice v2 Google riporta il 79,6% con ragionamento alto, contro il 65,1% della generazione precedente.

02 / Integrazione

## Dalla conversazione al gestionale

La [scheda tecnica](<https://deepmind.google/models/model-cards/gemini-4-audio/>) indica ingressi audio, immagini, video e testo, con contesto fino a 128K token. Il modello è disponibile tramite API; il lancio per sviluppatori è descritto da Google come anteprima, mentre l'offerta Gemini for business è annunciata per un momento successivo.

In un centralino, per esempio, la verifica dello stato di un ordine richiede accesso autorizzato al gestionale. Il modello può gestire il dialogo, ma l'applicazione deve verificare identità, permessi, dati restituiti e passaggio a un operatore. Un saluto rapido non significa che l'operazione sia stata completata.

03 / Costi

## Quanto costa elaborare l'audio

Il [listino API di Google](<https://ai.google.dev/gemini-api/docs/pricing#gemini-4-live>), consultato il 3 dicembre, indica per il piano a pagamento 3 dollari per milione di token audio in ingresso e 12 dollari in uscita. Le equivalenze pubblicate sono rispettivamente circa 0,005 e 0,018 dollari per minuto di audio.

Il costo di una telefonata dipende dai token effettivamente contabilizzati, dalla durata della sessione e dalle operazioni aggiuntive. Telefonia, infrastruttura, strumenti esterni e gestione delle eccezioni sono voci separate. Le tariffe del modello non sono un prezzo chiavi in mano per un centralino.

04 / Valutazione

## Cosa misurare prima di un impiego aziendale

Il modello Translate è distinto da Live: Google dichiara traduzione vocale in oltre 70 lingue. La disponibilità delle lingue non dimostra l'affidabilità su termini tecnici, nomi, codici prodotto o ambienti rumorosi.

La scheda tecnica segnala possibili risposte errate, rallentamenti e timeout. Prima di automatizzare telefonate reali, occorre misurare latenza end-to-end, corretta esecuzione delle richieste, trasferimenti a operatori, costo per pratica conclusa e trattamento dei dati. EMPV non ha ancora eseguito questi test.

EMPV / TAKEAWAY

La velocità del modello vocale è una componente del centralino. Il risultato operativo dipende anche dagli strumenti, dalla telefonia e dalla gestione delle richieste che non si possono completare automaticamente.

[Research Notes](<https://empv.it/it/research-notes/>)
