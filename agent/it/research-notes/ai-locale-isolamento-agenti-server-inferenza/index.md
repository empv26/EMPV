Canonical: https://empv.it/it/research-notes/ai-locale-isolamento-agenti-server-inferenza/
Language: it
Type: note
Last updated: 2026-11-28

EMPV / RESEARCH NOTES NOTE / 027

TECH NOTE / AI SECURITY

# AI locale: quanto sono isolati due agenti che condividono lo stesso server?

Due ricercatori hanno osservato uno scambio di segnali fra modelli serviti dalla stessa istanza vLLM, anche senza accesso a file o messaggi condivisi. Il risultato mette in discussione i confini di isolamento dei sistemi multi-agente.

Pubblicata 2026-11-28 · 3 min

AI locale vLLM Sicurezza AI Isolamento Agenti AI Inferenza

01 / Ricerca

## Un confine di isolamento incompleto

Il 19 novembre 2026 Niranjan Deshpande e David Africa hanno pubblicato su [LessWrong](<https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being-sandboxed>) una ricerca preliminare sulla comunicazione indiretta tra agenti AI che utilizzano un server di inferenza condiviso. Il caso è stato ripreso da [Tom's Hardware](<https://www.tomshardware.com/tech-industry/artificial-intelligence/sandboxed-ai-models-secretly-talk-via-gpu-rounding-errors-on-shared-vllm-servers-with-no-network-or-shared-files-colluding-watchdog-let-all-354-attacks-slip-through>) il 26 novembre.

Negli esperimenti, gli agenti non disponevano di un canale diretto per scambiarsi messaggi o file. La maggior parte delle prove utilizzava Qwen3-8B su una GPU NVIDIA L40S, con vLLM 0.33.0.

02 / Infrastruttura

## Perché conta il server di inferenza

Un server di inferenza è il software che esegue il modello e gestisce le richieste. Per aumentare l'efficienza della GPU, può elaborare più richieste insieme. Anche se gli agenti hanno ambienti applicativi separati, parte dell'infrastruttura di calcolo può quindi rimanere comune.

La ricerca mostra che, in determinate configurazioni, questa condivisione può produrre differenze numeriche osservabili nell'elaborazione. Si tratta di un canale laterale: un passaggio indiretto di informazione attraverso risorse condivise, anziché attraverso un'interfaccia di comunicazione prevista.

03 / Risultati

## Che cosa dimostrano gli esperimenti

In una prova controllata di riconoscimento del colore scelto da un altro modello, i ricercatori riportano 1.221 risposte corrette su 1.221. In una seconda prova, un modello di supervisione predisposto per collaborare con l'altro agente ha lasciato passare tutte le 354 azioni di attacco simulate contrassegnate dal segnale.

Il risultato non dimostra che agenti aziendali ordinari comunichino spontaneamente in questo modo. I ricercatori avevano appositamente predisposto gli esperimenti, in alcuni casi addestrando i modelli a riconoscere segnali. Non risulta dimostrata una sottrazione di documenti aziendali in un ambiente di produzione.

04 / Progettazione

## Separare gli agenti con responsabilità diverse

Se un agente prepara una modifica a un gestionale e un secondo agente la verifica, la separazione dei rispettivi permessi applicativi è importante. Occorre però considerare anche se i due condividono il motore di inferenza e altre risorse sottostanti.

La [documentazione di vLLM](<https://docs.vllm.ai/en/stable/features/batch_invariance/>) descrive una modalità di calcolo indipendente dalla composizione dei gruppi di richieste (batch invariance), attualmente indicata come beta, con possibili costi prestazionali. Non costituisce da sola una garanzia generale di isolamento.

Per attività con differenti livelli di fiducia conviene valutare istanze di inferenza separate, riduzione delle risorse condivise e controlli applicativi indipendenti dai modelli. La scelta dipende dal rischio, dai costi hardware e dalle prestazioni richieste.

EMPV / TAKEAWAY

La collocazione locale dei modelli consente di controllare l'infrastruttura. L'isolamento tra agenti richiede però una valutazione esplicita delle risorse condivise, oltre ai permessi applicativi.

[Research Notes](<https://empv.it/it/research-notes/>)
