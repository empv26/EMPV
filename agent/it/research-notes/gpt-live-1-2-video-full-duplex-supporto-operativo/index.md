Canonical: https://empv.it/it/research-notes/gpt-live-1-2-video-full-duplex-supporto-operativo/
Language: it
Type: note
Last updated: 2026-12-21

EMPV / RESEARCH NOTES NOTE / 046

NEWS NOTE / MULTIMODAL SYSTEMS

# GPT-Live-1.2 con video full-duplex: supporto operativo, privacy in inquadratura e tracciabilità

OpenAI rilascia GPT-Live-1.2 su ChatGPT e OpenAI API con video full-duplex nativo su WebRTC a 0,07 dollari al minuto. Portarlo in assistenza tecnica e affiancamento operativo richiede di separare il canale vocale dalla delega al backend, mascherare i dati in inquadratura e registrare un audit trail delle istruzioni.

Pubblicata 2026-12-21 · 5 min

OpenAI GPT-Live-1.2 Video Full-Duplex WebRTC Supporto Operativo Privacy

01 / Il rilascio

## OpenAI porta il video full-duplex nativo su ChatGPT e API

Il 18 dicembre 2026 [OpenAI](<https://openai.com/index/introducing-gpt-live-1-2/>) ha rilasciato GPT-Live-1.2  su ChatGPT e tramite OpenAI API, aggiungendo il supporto nativo al video full-duplex alla propria architettura vocale in tempo reale.

Se i precedenti modelli GPT-Live gestivano ascolto e parlato simultanei sul solo audio, GPT-Live-1.2 riceve un flusso continuo da fotocamera o condivisione schermo insieme alla voce e può rispondere o intervenire mentre l'utente sta ancora parlando.

Su ChatGPT il modello diventa l'opzione vocale predefinita per i piani Plus, Pro, Business ed Enterprise, con video live e condivisione schermo su iOS e Android, oltre a gestire la voce in Codex e nelle chiamate con dispositivi dedicati.

I piani Free e Go ricevono GPT-Live-1.2 Quip , che migliora percezione audio e rispetto delle istruzioni rispetto a GPT-Live-1.1. Il rilascio aggiunge inoltre 15 nuove voci in ChatGPT (41 in totale su 11 lingue) e 10 nuove voci via API (40 complessive).

L'annuncio arriva due giorni dopo quello di [Google DeepMind](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/>) del 16 dicembre 2026 su Gemini Live 1  e Gemini Live Duplex 1 , che combinano audio sovrapposto e video live a 1 FPS tramite Live Interactions API.

I due rilasci confermano lo stesso passaggio di fase: la co-presenza audio-video in tempo reale esce dalle demo consumer su smartphone per diventare un mattone programmabile via API.

02 / Architettura e costi API

## Sessione WebRTC unica, delega al backend e tariffe al secondo

Nelle OpenAI API, GPT-Live-1.2 opera su un'unica connessione WebRTC  (/v1/live/sessions) che trasporta la traccia microfono e, in modo opzionale, la traccia video da fotocamera o schermo. L'applicazione può attivare o disattivare il video dinamicamente durante la sessione.

Per regolare tempi di intervento e latenza iniziale, OpenAI mette a disposizione il parametro speech\_eagerness (che controlla quanto rapidamente il modello interviene nelle pause) e Instant Connect , che consente di pre-negoziare la sessione WebRTC e la risposta SDP prima ancora che l'utente avvii la chiamata.

Un vincolo architetturale centrale è che il modello live gestisce il dialogo audio-video a bassa latenza ma non esegue direttamente catene complesse di strumenti.

Le operazioni che richiedono query su database, chiamate a gestionali o ragionamento multi-step passano tramite delega : Responses delegation  (un backend gestito da OpenAI con ciclo di tool) oppure client delegation , in cui il backend applicativo dell'azienda esegue gli strumenti e reinvia il contesto alla sessione via WebRTC o canale laterale.

La fatturazione API avviene al secondo in base allo stato della connessione: 0,05 dollari al minuto  (~3,00 dollari/ora) per il solo audio attivo, 0,07 dollari al minuto  (~4,20 dollari/ora) per audio e video attivi (+0,02 dollari/min applicati solo mentre il video è acceso) e 0,02 dollari al minuto  (~1,20 dollari/ora) in modalità standby con inferenza in pausa.

I modelli di backend e i tool invocati tramite delega vengono fatturati a parte secondo le normali tariffe a token.

03 / Supporto operativo e delega

## Disaccoppiare il canale live dai sistemi aziendali sul campo e su schermo

Per le aziende l'interesse concreto del video full-duplex non riguarda il montaggio di mobili o la traduzione di cartelli, ma il supporto operativo in tempo reale : manutenzione sul campo, ispezioni tecniche, diagnostica guidata e affiancamento a schermo condiviso su gestionali o moduli di back-office.

Un tecnico con le mani occupate può inquadrare un quadro elettrico, un codice di errore o una schermata applicativa e interrompere l'assistente a metà frase senza perdere il filo della sessione.

Per rendere questo schema affidabile in produzione, il confine più importante è la client delegation . GPT-Live-1.2 dovrebbe restare un livello percettivo e conversazionale a bassa latenza, mentre manuali certificati, checklist di sicurezza, storico degli impianti e apertura ticket restano nel backend aziendale.

Quando il modello legge un codice o riconosce un componente, delega la ricerca al backend interno e restituisce a voce una procedura verificata, evitando di improvvisare a partire dai soli pesi di addestramento.

Anche la gestione selettiva del flusso video e del parametro speech\_eagerness incide sull'operatività. Tenere la telecamera attiva per un'intera sessione di trenta minuti introduce rumore visivo e costi evitabili; attivarla solo nei passaggi di ispezione mantiene gran parte del tempo sulla tariffa audio da 0,05 dollari al minuto e riduce il traffico di frame non necessari.

04 / Privacy in inquadratura e tracciabilità

## Ridurre la cattura accidentale e costruire un audit trail delle sessioni

Portare una telecamera live o una condivisione schermo verso un modello cloud cambia il perimetro dei dati rispetto a una chat testuale.

Anche con l'attivazione esplicita della fotocamera, un flusso continuo in reparto, in cantiere o in ufficio finisce facilmente per inquadrare colleghi, volti, badge, numeri seriali, lavagne, documenti clienti o schede del browser non pertinenti. Affidarsi soltanto all'attenzione dell'operatore è fragile.

In ambito aziendale servono controlli lato client prima che i frame entrino nell'encoder WebRTC: attivazione della camera in modalità push-to-show  invece dello streaming sempre acceso, condivisione limitata alla singola finestra applicativa invece dell'intero monitor e, dove necessario, offuscamento locale di volti o ritaglio della sola area di interesse.

Vanno inoltre definite regole chiare su quali reparti o aree riservate restano esclusi dallo streaming verso il cloud.

Il secondo nodo è la tracciabilità . Una guida vocale su un flusso video effimero non lascia una documentazione strutturata.

Se un manutentore esegue un intervento seguendo un'indicazione vocale o un operatore compila una pratica sulla base di ciò che il modello ha letto a schermo, l'azienda ha bisogno di un audit trail: trascrizione con timestamp, istantanee chiave associate alle istruzioni critiche, log delle chiamate ai tool delegati e conferma esplicita dell'operatore sui passaggi sensibili.

05 / Limiti e cosa resta da verificare

## Retention sui flussi WebRTC, banda in cantiere e garanzie visive da verificare

Prima di passare da un pilota a un uso continuativo restano diversi punti da verificare. Il primo riguarda retention e Zero Data Retention (ZDR) : OpenAI offre policy enterprise di mancata conservazione dei dati per le API, ma occorre verificare contrattualmente come ZDR, eventuali eccezioni di monitoraggio sicurezza e residenza geografica dei dati si applichino in modo specifico alle tracce media WebRTC audio-video e ai log della Live API.

Il secondo punto è il costo complessivo reale : la tariffa di 0,07 dollari al minuto per il video non include i token consumati dai modelli di ragionamento invocati in delega né le ricerche documentali di backend, e mantenere molte sessioni WebRTC in standby a 0,02 dollari al minuto può incidere sul budget di un team numeroso.

Il terzo rischio è la stabilità di rete sul campo : WebRTC riduce automaticamente il bitrate in presenza di perdita pacchetti o copertura 4G/5G irregolare in cantiere o in locali tecnici, degradando la leggibilità di etichette, colori dei cavi o strumenti senza sempre segnalare all'operatore che il modello sta vedendo un'immagine sfocata.

Infine, la documentazione pubblica del rilascio non specifica soglie garantite di risoluzione o frame rate per il riconoscimento visivo né fornisce una pipeline nativa di esportazione per la conformità che colleghi frame video e istruzioni vocali.

Finché questi meccanismi non sono standardizzati, i flussi operativi ad alto impatto richiedono conferme umane esplicite e logging progettato lato integratore.

Quando si valuta un canale video live per assistenza tecnica o manutenzione, conviene integrarlo in un percorso strutturato di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>), verificare gli obblighi di supervisione e privacy tramite una [consulenza AI Act](<https://empv.it/it/consulenza-ai-act/>) e preparare i tecnici con una [formazione AI aziendale](<https://empv.it/it/formazione-ai-aziendale/>) dedicata.

EMPV / TAKEAWAY

GPT-Live-1.2 rende la co-presenza audio-video in tempo reale una primitiva API a 0,07 dollari al minuto, aprendo scenari concreti per manutenzione, ispezioni e affiancamento a schermo condiviso. In produzione conviene però usarlo come interfaccia a bassa latenza disaccoppiata dal backend tramite client delegation, affiancata da controlli rigidi sulla privacy in inquadratura e da un log strutturato delle sessioni.

[Research Notes](<https://empv.it/it/research-notes/>)
