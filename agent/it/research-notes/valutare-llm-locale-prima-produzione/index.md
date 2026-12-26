Canonical: https://empv.it/it/research-notes/valutare-llm-locale-prima-produzione/
Language: it
Type: note
Last updated: 2026-09-29

EMPV / RESEARCH NOTES NOTE / 001

TECH NOTE / LOCAL AI

# Come valutare un LLM locale prima di usarlo in produzione

Il nome del modello e il benchmark non bastano. Prima di affidare a un modello locale attività operative bisogna testare workload, runtime, vincoli e failure mode.

Pubblicata 2026-09-29 · 6 min

LLM locale Evaluation On-premise AI privata

01 / Il problema

## Un benchmark misura una capacità astratta. Un'azienda compra un risultato operativo.

Un modello può ottenere buoni risultati su benchmark pubblici e fallire comunque nel lavoro che gli vogliamo affidare. Un workload aziendale contiene formati, strumenti, dati sporchi, vincoli di latenza, output strutturati e conseguenze operative che il benchmark non rappresenta.

Per questo la domanda utile non è «qual è il modello migliore?», ma «questa combinazione di modello, runtime e workload rispetta il contratto che ci serve?».

02 / Il contratto

## Prima del test bisogna rendere esplicito cosa significa riuscire.

Il test dovrebbe partire da un contratto osservabile: input ammessi, output atteso, strumenti disponibili, tempo massimo, errori tollerabili e casi che devono fermare il flusso.

Se questi confini non esistono, un risultato apparentemente corretto può diventare una falsa autorizzazione.

- definire il workload prima di scegliere il modello

- separare qualità dell'output e capacità di usare strumenti

- misurare failure mode, non solo successi

- conservare evidenza riproducibile del test

03 / Il test

## Modello e runtime vanno valutati insieme.

Quantizzazione, context window, prompt format, tool calling, memoria disponibile e librerie del runtime possono cambiare il comportamento del modello. Lo stesso modello può quindi produrre risultati diversi in ambienti diversi.

Un test utile registra configurazione, versione, input, output, tempi e condizioni. In questo modo il risultato può essere ripetuto e confrontato.

04 / L'autorizzazione

## Passare un test non significa ottenere permesso permanente.

Una prova riuscita dimostra una capacità entro condizioni precise. Non dimostra che il modello possa operare senza limiti su input diversi, dati nuovi o strumenti aggiuntivi.

Per workload sensibili conviene separare qualification e authorization: prima dimostrare la capacità, poi autorizzare un perimetro operativo ristretto e osservabile.

05 / Cosa cambia

## La scelta del modello diventa una decisione ingegneristica, non una classifica.

Questo approccio permette anche a modelli più piccoli di essere utili quando soddisfano un contratto specifico, e impedisce di affidare lavoro critico a un modello grande soltanto perché è forte in media.

L'obiettivo non è trovare il modello migliore in assoluto. È sapere cosa può fare, in quale ambiente, con quali prove e con quali limiti.

Applichiamo questo protocollo di test sui documenti e sui flussi reali del cliente nei progetti di [AI locale e on-premise per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e nella [consulenza AI per PMI](<https://empv.it/it/consulenza-intelligenza-artificiale/>).

EMPV / TAKEAWAY

Prima del deployment, qualifica il workload. Il modello viene dopo.

[Research Notes](<https://empv.it/it/research-notes/>)
