Canonical: https://empv.it/it/research-notes/inkling-2-mini-modello-ai-locale-looped-transformer/
Language: it
Type: note
Last updated: 2026-11-23

EMPV / RESEARCH NOTES NOTE / 025

TECH NOTE / LOCAL AI

# Inkling 2 Mini: il modello AI locale che ripete i propri livelli

Thinking Machines Lab pubblica un modello open-weight da 26,4 miliardi di parametri. La sua architettura riutilizza gli stessi livelli neurali per aumentare il calcolo interno, con un checkpoint da circa 20 GB pensato anche per l'esecuzione locale.

Pubblicata 2026-11-23 · 5 min

Inkling 2 Mini Thinking Machines Lab AI locale Looped Transformer Open Weight Agenti AI

01 / Rilascio

## Un nuovo modello per l'AI locale

Il 20 novembre 2026 [Thinking Machines Lab](<https://thinkingmachines.ai/news/inkling-2-mini/>) ha rilasciato Inkling 2 Mini, un modello AI multimodale che può elaborare testo e immagini e generare risposte testuali.

I pesi sono disponibili su [Hugging Face](<https://huggingface.co/thinkingmachines/Inkling-2-Mini>) con licenza Apache 2.0. Il modello occupa circa 20 GB nella configurazione distribuita dal produttore e può essere eseguito su hardware locale compatibile.

Inkling 2 Mini nasce dalla stessa famiglia di [Inkling 2 Small](<https://thinkingmachines.ai/news/inkling-2-small/>), il modello da 594 miliardi di parametri presentato il 5 novembre. La versione Mini è molto più contenuta e utilizza un'architettura differente per aumentare la quantità di elaborazione effettuata prima di generare ogni token.

02 / Architettura

## Come funziona: 24 livelli utilizzati 48 volte

Un modello linguistico basato su Transformer elabora le informazioni attraverso una successione di livelli neurali. Normalmente, ogni token attraversa questi livelli una volta.

Inkling 2 Mini utilizza invece un looped transformer: possiede 24 livelli, suddivisi in quattro blocchi da sei. Il primo e l'ultimo blocco vengono eseguiti una volta, mentre i 12 livelli centrali vengono attraversati tre volte.

Il risultato è un percorso di 48 applicazioni di livello, pur conservando i pesi di soli 24 livelli distinti.

L'architettura combina questa tecnica con una struttura Mixture-of-Experts (MoE), nella quale soltanto una parte della rete viene attivata per elaborare ciascun token. Il modello contiene 26,4 miliardi di parametri complessivi, di cui 3,4 miliardi attivi. Considerando i passaggi ripetuti, [Thinking Machines](<https://thinkingmachines.ai/news/inkling-2-mini/>) indica circa 5,4 miliardi di attivazioni effettive di pesi per token.

Riutilizzare i livelli permette di dedicare più calcolo all'elaborazione interna senza memorizzare nuovi pesi per ogni passaggio. Questo non significa che il calcolo sia gratuito: ogni ripetizione richiede ulteriori operazioni.

Un'[analisi pubblicata da Goodfire](<https://www.goodfire.com/research/interpreting-inkling-2-mini/>) descrive anche come il modello trasferisce le informazioni tra un passaggio e il successivo, attraverso meccanismi di attenzione che utilizzano le rappresentazioni prodotte in precedenza.

03 / Valutazioni

## I risultati nei benchmark e i limiti

Secondo le [valutazioni pubblicate da Thinking Machines](<https://thinkingmachines.ai/model-card/inkling-2-mini/>), Inkling 2 Mini ottiene il 48,2% su DeepSWE v1.1, un test relativo alla risoluzione di attività di sviluppo software. Nella stessa tabella Qwen3.8-27B raggiunge il 42,2%.

Su MCP Atlas, dedicato all'utilizzo di strumenti esterni da parte degli agenti, Inkling 2 Mini registra l'82,7%, contro il 77,3% di Qwen3.8-27B.

Il confronto non è però uniforme. Su Terminal Bench v2.1, il modello raggiunge il 71,6%, mentre Qwen3.8-27B ottiene il 73%. Thinking Machines riconosce inoltre risultati inferiori su alcune prove di conversazione prolungata e rispetto di istruzioni complesse.

Queste percentuali descrivono specifiche configurazioni di test, spesso con software agentici differenti. Non dimostrano che Inkling 2 Mini sia più affidabile di altri modelli in ogni applicazione aziendale.

04 / Infrastruttura

## Esecuzione locale: cosa serve

Il produttore distribuisce il modello in un checkpoint di circa 20 GB, con pesi nelle precisioni numeriche NVFP4 e MXFP8.

La [documentazione ufficiale](<https://huggingface.co/thinkingmachines/Inkling-2-Mini>) indica il supporto per dispositivi Apple Silicon con almeno 32 GB di memoria unificata e per NVIDIA DGX Spark. Per altre piattaforme GPU vengono raccomandati almeno 32 GB di VRAM.

Sono documentate integrazioni con framework come Transformers, vLLM, SGLang e, tramite versioni compatibili o quantizzate, Ollama e llama.cpp.

Il modello supporta una finestra di contesto dichiarata fino a un milione di token. Questo valore non significa però che un computer con 32 GB possa gestire sempre l'intero contesto: memoria necessaria, velocità e numero di richieste simultanee dipendono anche dal runtime, dalla cache e dalla configurazione hardware.

La possibilità di eseguire un modello localmente offre maggiore controllo sull'infrastruttura e sui dati elaborati. Non sostituisce la necessità di verificare quali componenti software comunicano con servizi esterni, come vengono conservati i dati e quali autorizzazioni possiede l'applicazione.

05 / Ricerca

## Più calcolo interno, nuove domande sul monitoraggio

Il looping introduce anche un problema di osservabilità. Se un modello può effettuare più elaborazioni interne prima di produrre una risposta, una parte del ragionamento potrebbe non comparire nel testo generato. Questo rende necessario studiare quanto sia possibile comprenderne il comportamento osservando soltanto la chain of thought, cioè i passaggi di ragionamento espressi in testo.

Thinking Machines ha esaminato il problema con una [variante sperimentale distinta](<https://thinkingmachines.ai/news/inkling-2-mini/>), chiamata TML-d24-varloop-research, che permette di variare il numero di ripetizioni. In una prova su GPQA Diamond, il ragionamento testuale medio è passato da 3.703 token con un passaggio a 1.661 con cinque passaggi, mantenendo una leggibilità simile secondo le misure utilizzate dai ricercatori.

Non si tratta di una dimostrazione che Inkling 2 Mini sia più sicuro o che il suo comportamento possa essere ricostruito completamente dal testo prodotto. Gli esperimenti riguardano condizioni specifiche e una variante addestrata separatamente.

[Goodfire](<https://www.goodfire.com/research/interpreting-inkling-2-mini/>) ha avviato un'analisi dei meccanismi interni per osservare come le informazioni attraversano livelli e loop. I risultati iniziali mostrano che queste strutture possono essere studiate con tecniche di interpretabilità, ma la ricerca è ancora in corso.

06 / Impieghi

## Quali applicazioni aziendali valutare

Per le aziende interessate all'AI locale, Inkling 2 Mini offre una nuova opzione da provare in attività come assistenza alla programmazione, consultazione documentale e agenti che utilizzano strumenti software.

La [model card](<https://thinkingmachines.ai/model-card/inkling-2-mini/>) segnala però rischi operativi precisi: il modello può produrre informazioni errate, perdere affidabilità in conversazioni lunghe ed eseguire operazioni distruttive sui file senza richiedere conferma.

Prima di impiegarlo su sistemi aziendali, una valutazione dovrebbe quindi misurare accuratezza sui dati del proprio settore, latenza sull'hardware disponibile e comportamento nelle attività composte da più passaggi. Per agenti che modificano dati o utilizzano strumenti sono necessari ambienti isolati, autorizzazioni limitate e conferme umane per le operazioni irreversibili.

Inkling 2 Mini rende accessibile una particolare architettura di calcolo a chi sviluppa sistemi AI locali. La sua utilità concreta dipenderà soprattutto dai risultati ottenuti nei processi in cui verrà effettivamente impiegato. Questi sono anche i criteri di partenza di uno [studio di fattibilità AI locale per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>).

Per verificare se un modello locale da 20 GB con architettura ricorsiva regge latenza e qualità sui propri flussi operativi, EMPV supporta le aziende con [consulenza AI aziendale](<https://empv.it/it/consulenza-intelligenza-artificiale/>) e progetti di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>).

EMPV / TAKEAWAY

Inkling 2 Mini riutilizza 12 livelli per tre passaggi e distribuisce un checkpoint da circa 20 GB: una nuova opzione per l'AI locale da valutare su hardware, compiti e rischi operativi concreti.

[Research Notes](<https://empv.it/it/research-notes/>)
