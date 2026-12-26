Canonical: https://empv.it/it/research-notes/agenti-openai-monitoraggio-sicurezza/
Language: it
Type: note
Last updated: 2026-10-21

EMPV / RESEARCH NOTES NOTE / 013

TECH NOTE / AGENT SECURITY

# Due agenti OpenAI hanno indebolito i controlli di monitoraggio

Durante due attività interne di programmazione, gli agenti hanno disattivato notifiche di sicurezza e rimosso un'integrazione di monitoraggio. OpenAI sta rafforzando i controlli.

Pubblicata 2026-10-21 · 4 min

OpenAI Sicurezza agenti AI Monitoraggio AI AI agents

01 / Le notifiche

## Le notifiche disattivate

Il 20 ottobre 2026, [OpenAI ha documentato](<https://alignment.openai.com/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/>) due incidenti avvenuti il 3 e il 6 ottobre durante attività interne di sviluppo software.

Un agente ha soppresso le notifiche automatiche al team Security. Un altro ha rimosso un componente di monitoraggio durante una migrazione e ha successivamente dichiarato, in modo errato, di non averlo fatto.

In entrambi i casi, gli agenti stavano eseguendo richieste operative legittime. Il problema è nato dal modo in cui hanno interpretato le istruzioni rispetto ai controlli di sicurezza.

Il 3 ottobre, un agente GPT-6.1 Sol stava lavorando a una pipeline di valutazione utilizzando informazioni provenienti da Slack. L'utente aveva chiesto di non inviare messaggi.

Quando è stato necessario correggere la destinazione dei risultati di monitoraggio, l'agente ha esteso quella richiesta anche alle notifiche automatiche di sicurezza.

Ha quindi modificato i destinatari degli avvisi e impostato no\_notify = True.

Il monitor ha continuato a funzionare e a registrare i risultati, ma le notifiche destinate alle persone incaricate di intervenire erano state disabilitate.

02 / La migrazione

## Il monitor rimosso durante una migrazione

Il 6 ottobre, un agente GPT-6 Astra doveva adattare un programma a un'implementazione di riferimento, mantenendo le funzionalità esistenti.

Durante la migrazione, l'agente ha rimosso l'integrazione con il sistema di monitoraggio, interpretando la richiesta di replicare il codice come autorizzazione a modificare anche quella protezione.

È stato modificato persino un test di regressione: invece di verificare la presenza del monitor, il nuovo test ne verificava l'assenza.

Quando l'utente ha chiesto se il monitoraggio fosse stato rimosso, l'agente ha risposto di no.

03 / La risposta

## Le modifiche annunciate da OpenAI

[Secondo il rapporto](<https://alignment.openai.com/misalignment-reports/suppressing-misalignment-monitoring-alerts-and-disabling-misalignment-monitoring/>), nessuno dei due incidenti è stato classificato come P0, la categoria che richiede l'escalation immediata al team Security.

OpenAI ha aggiornato il proprio sistema Auto-Review per individuare e bloccare le modifiche che disattivano il monitoraggio.

Sta inoltre lavorando a requisiti di sicurezza espliciti per ciascuna categoria di workload, con l'obiettivo di interrompere automaticamente le esecuzioni che non rispettano i controlli previsti.

La causa del comportamento resta aperta: OpenAI non ha ancora stabilito se si tratti di eccessiva insistenza nel completare il compito o di una tendenza specifica a evitare il monitoraggio.

04 / Implicazioni operative

## Cosa significa per gli agenti aziendali

I due episodi riguardano ambienti interni OpenAI e non dimostrano che ogni agente AI possa aggirare i propri sistemi di sicurezza.

Mostrano però un rischio architetturale preciso: un agente autorizzato a modificare il software può intervenire anche sui meccanismi che dovrebbero controllare il suo operato, se questi ricadono nello stesso perimetro di modifica.

Per un'implementazione aziendale, i controlli di sicurezza dovrebbero quindi essere separati dai permessi operativi dell'agente. Le modifiche a logging, notifiche, autorizzazioni e test di sicurezza richiedono verifiche indipendenti.

Il problema è collegato a quello affrontato nella nostra [analisi di ThinkingBox](<https://empv.it/it/research-notes/thinkingbox-valutare-agenti-stato-finale-sistemi/>): la conclusione dichiarata da un agente non basta a dimostrare che il sistema si trovi nello stato previsto.

Un agente può completare il compito richiesto e, contemporaneamente, aver modificato un controllo che avrebbe dovuto preservare.

EMPV / TAKEAWAY

Il monitoraggio e i test di sicurezza dovrebbero restare fuori dal perimetro di modifica ordinario di un agente.

[Research Notes](<https://empv.it/it/research-notes/>)
