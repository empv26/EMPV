Canonical: https://empv.it/it/research-notes/gemini-4-carbon-cybersecurity-agenti-ai/
Language: it
Type: note
Last updated: 2026-10-29

EMPV / RESEARCH NOTES NOTE / 017

NEWS NOTE / MODELLI

# Gemini 4 Carbon: Google punta sulla sicurezza del codice e sugli agenti di lunga durata

Google presenta il successore di Gemini 4 Argon con risultati più alti nei test di cybersecurity, programmazione e ragionamento. L'accesso resta limitato ai professionisti della sicurezza informatica.

Pubblicata 2026-10-29 · 4 min

Gemini 4 Carbon Google DeepMind Cybersecurity AI Agents Coding

01 / Il nuovo modello

## Due settimane dopo Argon, arriva Carbon

Il 28 ottobre 2026 [Google DeepMind](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/>) ha annunciato Gemini 4 Carbon, il secondo modello di punta della famiglia Gemini 4 dopo Argon.

Carbon è progettato per attività di ingegneria software che richiedono numerosi passaggi, utilizzo di strumenti e analisi prolungate. Secondo Google, durante i test interni il modello ha lavorato per giorni su problemi complessi, individuando cause di malfunzionamenti e preparando correzioni all'interno di grandi codebase.

Una parte centrale dello sviluppo riguarda la cybersecurity: trovare vulnerabilità nel software, verificare se siano sfruttabili e proporre modifiche per correggerle.

Si tratta per ora di capacità descritte attraverso valutazioni e utilizzi interni. Google non ha ancora reso disponibile Carbon al pubblico per consentire prove dirette e riproducibili.

02 / I risultati

## Primo nell'Intelligence Index, progressi nella cybersecurity

La valutazione indipendente di [Artificial Analysis](<https://artificialanalysis.ai/articles/gemini-4-carbon-new-number-1>) assegna a Gemini 4 Carbon 59 punti nell'Intelligence Index v5.0, contro i 50 di Argon. Il risultato colloca Carbon al primo posto nella classifica complessiva al momento dell'annuncio.

Nel Coding Agent Index dello stesso laboratorio, Carbon si posiziona invece secondo, dietro Claude Opus 5.5. Il primato nelle capacità generali non si traduce quindi in un primo posto in ogni categoria.

Per la cybersecurity, Google comunica tre risultati principali su benchmark dedicati:

Google precisa che queste prove sono state eseguite senza i normali guardrail del modello. I benchmark sono esterni, ma i risultati citati nell'annuncio sono riportati dal produttore: non equivalgono a una valutazione indipendente dell'intero sistema distribuito ai clienti.

Nei test interni, Google dichiara inoltre che Carbon supera di oltre due volte Argon nel tasso di successo della generazione di codice sicuro.

- SEC-bench Pro — 88,2%: individuazione di vulnerabilità nel codice.

- ExploitGym — 54,8%: verifica della possibilità di sfruttare una vulnerabilità.

- CWE-bench — 71,0%: generazione di correzioni per problemi di sicurezza.

03 / Affidabilità

## Meno comportamenti indesiderati, secondo Google

Carbon introduce anche modifiche al comportamento degli agenti durante l'esecuzione di attività complesse.

Google dichiara una riduzione di circa il 50% delle affermazioni prive di supporto rispetto ad Argon e una diminuzione degli avvisi gravi di disallineamento di quasi l'80% nei propri ambienti di sviluppo.

Nel benchmark Gray Swan dedicato alle prompt injection indirette, il modello ha registrato uno 0% di attacchi riusciti nei casi valutati, rispetto allo 0,7% di Argon.

Il risultato riguarda quel benchmark e quella configurazione. Non dimostra che Carbon sia immune alle istruzioni malevole nascoste in documenti, pagine web o altri contenuti elaborati da un agente.

Anche le misure di accuratezza richiedono attenzione. Nel test indipendente AA-Omniscience, [Artificial Analysis](<https://artificialanalysis.ai/evaluations/omniscience>) registra un miglioramento delle risposte corrette rispetto ad Argon, ma anche un aumento del tasso di allucinazioni dal 4% all'11%. Sono misure diverse da quelle interne di Google e non possono essere confrontate direttamente.

04 / Accesso e prezzi

## Il modello non è ancora disponibile per tutti

Google distribuirà inizialmente Carbon a un gruppo ristretto di professionisti della difesa informatica, ampliando successivamente l'accesso a partner selezionati attraverso il [Fairwind Program](<https://deepmind.google/fairwind-program/>).

L'azienda ha inoltre dichiarato di partecipare al programma volontario statunitense di valutazione dei modelli prima del rilascio.

Il prezzo introduttivo annunciato è di 2 dollari per milione di token in input e 10 dollari per milione di token in output, con uno sconto del 95% sugli input recuperati dalla cache.

Al termine del periodo promozionale, le tariffe saliranno rispettivamente a 4 e 20 dollari. Google non ha comunicato una data di scadenza per questa offerta.

Artificial Analysis riporta una finestra di contesto di un milione di token e supporto a input multimodali. Mancano tuttavia dettagli pubblici completi sull'API, sulle modalità di accesso generale e sui limiti operativi del servizio.

05 / Implicazioni tecniche

## La prova decisiva sarà il comportamento nei sistemi aziendali

Le capacità descritte da Google riguardano attività che oggi richiedono la collaborazione tra sviluppatori, strumenti di analisi statica, sistemi di testing e revisione del codice.

Un agente in grado di individuare un problema, modificarne la causa e verificare la correzione potrebbe ridurre diversi passaggi manuali. L'efficacia dipenderà però anche dagli strumenti disponibili, dai permessi concessi e dalla capacità di controllare le modifiche prima che raggiungano la produzione.

Per valutare Carbon in un contesto aziendale serviranno prove su repository rappresentativi, misurando qualità delle patch, regressioni introdotte, tempi e costi complessivi.

I risultati attuali non dimostrano che il modello possa gestire autonomamente la sicurezza di un software in produzione.

EMPV / TAKEAWAY

Gemini 4 Carbon migliora sensibilmente i risultati di Argon nelle valutazioni pubblicate. Il test più importante per le aziende sarà verificare quanto di queste prestazioni rimanga nei flussi di sviluppo quotidiani, quando il modello diventerà accessibile.

[Research Notes](<https://empv.it/it/research-notes/>)
