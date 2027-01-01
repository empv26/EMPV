Canonical: https://empv.it/it/research-notes/gemini-decision-2-decisioni-multimodali-senza-testo/
Language: it
Type: note
Last updated: 2026-12-16

EMPV / RESEARCH NOTES NOTE / 043

TECH NOTE / AI INFRASTRUCTURE

# Gemini Decision 2: classificazione e micro-decisioni multimodali senza generare testo

Il nuovo decision model di Google DeepMind valuta fino a 1.000 domande tipizzate su testo, immagini, audio, video e PDF in un singolo passaggio fino a 262.144 token, restituendo probabilità calibrate a 0,10 dollari per milione di token di input.

Pubblicata 2026-12-16 · 5 min

Google DeepMind Gemini Decision 2 Decision Models Agenti AI Multimodale Routing

01 / Il rilascio

## Il decision model multimodale di seconda generazione di Google DeepMind

Il 15 dicembre 2026 [Google DeepMind](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/>) ha rilasciato Gemini Decision 2  (gemini-decision-2), un decision model multimodale progettato per classificazione strutturata, routing e valutazione su rubrica senza generazione di testo libero.

Il modello è accessibile tramite la Gemini Decisions API  (v1beta nel Google Gen AI SDK) in Google AI Studio e in public preview su Gemini for business, mantenendo il prezzo di Gemini Decision 1: 0,10 dollari per milione di token di input  e 0 dollari per i token di output .

Secondo i dati pubblicati da Google DeepMind, Gemini Decision 2 raggiunge il primo posto a pari merito nell'Artificial Analysis Decision Index con un punteggio di 79  (+13 punti rispetto a Gemini Decision 1) e riduce la latenza API end-to-end a 120–170 ms .

I miglioramenti più marcati dichiarati riguardano il ragionamento multi-step, la valutazione su contesto lungo a 256K token, lo scoring su rubrica, la comprensione multilingue e i compiti multimodali nativi.

Google segnala inoltre che, dal lancio della Decisions API avvenuto il mese precedente, team interni e sviluppatori esterni hanno elaborato oltre 30 miliardi di decisioni .

Il rilascio è arrivato nello stesso giorno di [NVIDIA Nemotron 3.5 Decision](<https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents>), confermando la rapida affermazione dei modelli dedicati alle micro-decisioni come categoria distinta dagli LLM conversazionali.

Nel proprio annuncio tecnico, NVIDIA cita i dati di traffico di OpenRouter: tra metà settembre e fine ottobre 2026 i decision model sono passati dall'essere una categoria appena nata a superare il 20% di tutte le richieste , secondi per volume solo ai modelli di generazione testuale.

02 / Come funziona

## Un singolo passaggio di prefill, 262K token multimodali e fino a 1.000 domande tipizzate

Quando un modello conversazionale tradizionale viene usato per smistare un ticket, verificare una regola di compliance o assegnare un punteggio a un documento, continua comunque a generare testo token per token.

L'applicazione paga i token di output, attende la decodifica autoregressiva, deve estrarre un'etichetta da un paragrafo o da un JSON e raramente dispone di una misura affidabile dell'incertezza.

Gemini Decision 2 elimina la fase di generazione: elabora un input condiviso e un insieme di domande tipizzate in un singolo passaggio di prefill , restituendo direttamente distribuzioni di probabilità calibrate e indici di confidenza.

L'API accetta input multimodali nativi — testo, immagini, audio, video e PDF  — all'interno di una finestra di contesto condivisa fino a 262.144 token . Su quello stesso contesto condiviso, una singola richiesta può valutare fino a 1.000 domande indipendenti  in parallelo.

Poiché il contesto condiviso viene fatturato una sola volta per richiesta mentre ogni domanda aggiunge soltanto i propri brevi token di istruzione, concentrare decine o centinaia di verifiche su un documento lungo o un file multimediale cambia in modo netto la struttura dei costi rispetto a chiamate generative separate.

La Decisions API espone tre tipi di domande espliciti. Sì/No (noul)  restituisce una probabilità calibrata sull'intero intervallo da 0 a 1 insieme a un punteggio di confidenza. Scelta singola (choice)  valuta da 2 a 255 opzioni, restituendo l'opzione prevalente e la probabilità di ciascuna alternativa.

Valutazione su rubrica (score)  gestisce da 2 a 255 livelli ordinati, restituendo un punteggio atteso pesato per probabilità, le probabilità per singolo livello e una metrica di confidenza sensibile alla dispersione (spread-aware), utile per capire se la distribuzione è concentrata o incerta tra più livelli.

03 / Cloud multimodale vs open-weight locale

## Il confronto con i decision model open-weight locali da 8B

Mettere a confronto Gemini Decision 2 con NVIDIA Nemotron 3.5 Decision 8B  — analizzato nella Research Note EMPV #042 — chiarisce due approcci complementari ai decision model in produzione.

Nemotron 3.5 Decision è un modello open-weight da 8 miliardi di parametri pensato per l'esecuzione locale o su GPU dedicate: scende sotto i 20 ms di latenza (18 ms nei benchmark dichiarati da NVIDIA) su stati testuali o JSON, garantisce il pieno controllo sui dati e mette a disposizione i pesi BF16 per il post-training su domini specifici.

Gemini Decision 2 si colloca sul versante opposto del compromesso architetturale. Richiede una chiamata API cloud con latenza end-to-end dichiarata tra 120 e 170 ms e non consente self-hosting né fine-tuning sui pesi.

In cambio offre multimodalità nativa  (immagini, audio, video e PDF multipagina), un contesto condiviso fino a 262.144 token  e la valutazione parallela di fino a 1.000 domande per passaggio  a 0,10 dollari per milione di token di input, senza dover gestire infrastruttura di inferenza.

Per i team che costruiscono sistemi ad agenti, la scelta raramente è esclusiva. I controlli ad altissima frequenza su testi brevi o payload JSON nei cicli interni dell'agente — selezione dei tool, filtri anti prompt injection, pertinenza di documenti recuperati — beneficiano della latenza di 18 ms di un modello locale da 8B.

Al contrario, la verifica di decine di regole su PDF da cento pagine, il triage di segnalazioni con foto e note vocali o la moderazione video risultano molto più lineari su un'API cloud multimodale che elabora tutto in un singolo passaggio.

04 / Dove ha senso in produzione

## Compliance documentale, triage multimodale ed escalation basata su confidenza

La combinazione tra contesto multimodale lungo, assenza di costi di output e probabilità calibrate si adatta bene a tre colli di bottiglia ricorrenti nei flussi aziendali.

Il primo è la compliance documentale multi-regola : invece di concatenare decine di chiamate LLM su un contratto, un fascicolo fatture o un capitolato di gara in PDF, il sistema può passare il documento una sola volta ed eseguire in parallelo da 50 a 500 controlli binari (noul) e valutazioni su rubrica (score).

Il secondo scenario è il routing e triage multimodale . Assistenza clienti, gestione sinistri e interventi tecnici sul campo arrivano spesso come combinazione di testo, fotografie, allegati PDF e messaggi audio.

Valutare urgenza, coda di destinazione, completezza della pratica e conformità alle policy in un unico passaggio evita pipeline separate di OCR o trascrizione quando l'obiettivo è classificare e non estrarre testo integrale.

Il terzo caso riguarda i guardrail e l'escalation basata su confidenza negli agenti AI . Poiché ogni risposta include probabilità esplicite e punteggi di confidenza, l'applicazione può applicare soglie deterministiche lato codice: le decisioni ad alta confidenza procedono in autonomia, mentre i casi incerti o con elevata dispersione sulla rubrica vengono inoltrati a un modello di ragionamento più grande o a un operatore umano.

Questo rende il comportamento dell'agente più semplice da controllare e preventivare rispetto a chiedere a un modello conversazionale di autovalutare la propria sicurezza in testo libero.

05 / Limiti

## Latenza su carichi pesanti, calibrazione di dominio e limiti dei pesi chiusi

Diversi aspetti operativi restano da verificare sul campo oltre quanto dichiarato da Google DeepMind. Il primo riguarda la latenza reale in produzione : la fascia 120–170 ms è un dato del fornitore riferito a carichi tipici.

Prima di inserire il modello in percorsi sincroni critici occorre misurare le code di latenza (p95 e p99) su payload multimodali pesanti — PDF vicini ai 262K token, tracce audio/video o richieste con centinaia di domande simultanee — e da regioni di rete europee.

Il secondo limite riguarda la calibrazione delle probabilità su domini aziendali specifici . Ottenere 79 sull'Artificial Analysis Decision Index non garantisce automaticamente che le probabilità siano ben calibrate su policy interne proprietarie, casistiche legali di confine o classi fortemente sbilanciate come le frodi.

Definire soglie affidabili di automazione ed escalation richiede comunque un set di validazione interno etichettato.

Il terzo punto riguarda i vincoli di adozione e la maturità dell'API . gemini-decision-2 è un modello a pesi chiusi, esposto tramite endpoint v1beta e attualmente in public preview su Gemini for business.

Le organizzazioni con requisiti stringenti di residenza locale dei dati, vincoli di non uscita dal perimetro aziendale o necessità di addestrare i pesi sul proprio dominio continueranno a preferire decision model open-weight locali, riservando le API cloud multimodali ai carichi in cui l'ampiezza dei formati e l'assenza di gestione infrastrutturale prevalgono sul self-hosting.

Prima di introdurre un decision model in flussi documentali o di triage, conviene definire regole di fallback e controlli umani nel quadro della [consulenza AI per aziende](<https://empv.it/it/consulenza-intelligenza-artificiale/>) e dell'[automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

Gemini Decision 2 conferma l'affermazione dei decision model come livello architetturale distinto dagli LLM conversazionali. A 0,10 dollari per milione di token di input senza costi di output, con multimodalità nativa e fino a 1.000 domande parallele su 262K token, si presta a compliance documentale e routing multimodale ad alto volume, affiancando—senza sostituirli—modelli open-weight locali come NVIDIA Nemotron 3.5 Decision 8B.

[Research Notes](<https://empv.it/it/research-notes/>)
