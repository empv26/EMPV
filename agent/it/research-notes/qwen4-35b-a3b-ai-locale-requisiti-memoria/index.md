Canonical: https://empv.it/it/research-notes/qwen4-35b-a3b-ai-locale-requisiti-memoria/
Language: it
Type: note
Last updated: 2026-12-05

EMPV / RESEARCH NOTES NOTE / 033

TECH NOTE / LOCAL AI

# Qwen4-35B-A3B: quanta memoria serve per l’AI locale?

Alibaba apre i pesi di Qwen4. Tre miliardi di parametri attivi non equivalgono a tre miliardi da caricare: le tabelle di embedding cambiano il dimensionamento dell’hardware.

Pubblicata 2026-12-05 · 3 min

Qwen4 AI locale Quantizzazione MoE llama.cpp

01 / Modello

## Un Qwen4 scaricabile

Il 4 dicembre 2026 il [team Qwen di Alibaba](<https://github.com/QwenLM/Qwen4>) ha annunciato la disponibilità di Qwen4-35B-A3B su Hugging Face e ModelScope. I [pesi del modello](<https://huggingface.co/Qwen/Qwen4-35B-A3B>) sono distribuiti con licenza Apache 2.0. Il modello accetta testo, immagini e video e produce testo; il contesto nativo dichiarato raggiunge 1.048.576 token.

A differenza di [Qwen4-Max](<https://empv.it/it/research-notes/qwen4-max-alibaba-agenti-ai-architettura-costi/>), questa variante permette di scegliere dove eseguire l’inferenza. Hugging Face documenta il supporto iniziale per llama.cpp, Transformers, vLLM, SGLang e MLX.

02 / Architettura

## 35 miliardi non raccontano tutta la storia

L’architettura Mixture of Experts (MoE) seleziona otto esperti tra 256, oltre a un esperto condiviso. La scheda Qwen indica 35 miliardi di parametri linguistici, circa 3 miliardi attivi, più 20 miliardi per gli embedding n-gram e 2 miliardi per la predizione di più token. Le tabelle n-gram contribuiscono alla rappresentazione di sequenze di parole o frammenti di parola.

Il [resoconto tecnico di Hugging Face](<https://huggingface.co/blog/qwen4>) descrive circa 56 miliardi di parametri complessivi nella rete principale e nelle tabelle di embedding. L’alternanza di livelli a memoria ricorrente e attenzione sparsa riduce parte del costo dei contesti lunghi. Non elimina però il fabbisogno di memoria per i pesi, le cache e le richieste concorrenti.

03 / Hardware

## Quanto occupa la versione quantizzata?

Il [repository GGUF di ggml-org](<https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF>) distribuisce versioni compatibili con llama.cpp e documenta anche l’avvio tramite Ollama. Nella [lista dei file](<https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF/tree/main>) al 5 dicembre la variante Q4\_K\_M occupa circa 32,9 GB (30,6 GiB), sommando i tre file del modello. Il proiettore visivo e il modulo di predizione multi-token sono distribuiti separatamente. Sono dimensioni dei file, non requisiti minimi certificati di RAM o VRAM.

Una GPU da 24 GB non può contenere da sola l’intero file Q4\_K\_M. L’uso combinato di RAM, VRAM e, quando supportato, archiviazione può cambiare il dimensionamento e le prestazioni. La quantizzazione riduce la precisione dei pesi; il risultato dipende dalla variante, dal runtime e dal contesto scelto.

04 / Utilizzo

## Prima il carico di lavoro, poi il server

Un possibile impiego aziendale è l’estrazione di dati da immagini di documenti, con controllo dei campi prima di trasferirli al gestionale. Occorre misurare accuratezza, latenza e memoria su documenti rappresentativi, anche al crescere delle richieste simultanee. Il contesto massimo dichiarato non garantisce prestazioni adeguate a quella lunghezza su qualsiasi hardware.

EMPV non ha ancora eseguito benchmark indipendenti di Qwen4-35B-A3B. Per decidere se adottarlo, applichiamo i criteri descritti nella nota su [come valutare un LLM locale prima della produzione](<https://empv.it/it/research-notes/valutare-llm-locale-prima-produzione/>). L’esecuzione locale permette di controllare il percorso dei dati, ma accessi, log e strumenti esterni vanno configurati separatamente. La scelta dell’hardware rientra in una più ampia [valutazione di fattibilità AI locale](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>), che comprende anche integrazione, manutenzione e costi di esercizio.

Prima di dimensionare server e memoria per modelli MoE in locale, EMPV affianca i team tecnici nell'integrare l'inferenza nei flussi di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>) e in percorsi mirati di [formazione AI aziendale](<https://empv.it/it/formazione-ai-aziendale/>).

EMPV / TAKEAWAY

Per dimensionare Qwen4 in locale, considera tutti i pesi e le tabelle di embedding, il contesto e il carico di lavoro. I parametri attivi da soli non bastano.

[Research Notes](<https://empv.it/it/research-notes/>)
