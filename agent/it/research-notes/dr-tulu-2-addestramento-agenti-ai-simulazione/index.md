Canonical: https://empv.it/it/research-notes/dr-tulu-2-addestramento-agenti-ai-simulazione/
Language: it
Type: note
Last updated: 2026-12-02

EMPV / RESEARCH NOTES NOTE / 029

TECH NOTE / AI ENGINEERING

# DR Tulu 2: addestrare agenti AI in ambienti di ricerca simulati

AllenAI addestra un modello da 4 miliardi di parametri su ambienti simulati. Il metodo riduce la dipendenza dalle API di ricerca durante il training, ma restano i costi di calcolo.

Pubblicata 2026-12-02 · 3 min

AllenAI DR Tulu 2 Agenti AI Reinforcement learning

01 / Il modello

## La ricerca simulata

Il 1° dicembre 2026 [AllenAI](<https://allenai.org/blog/dr-tulu2>) ha presentato DR Tulu 2, un agente progettato per consultare documenti, confrontare fonti ed elaborare risposte. Il modello da 4 miliardi di parametri viene addestrato in ambienti di ricerca simulati.

Il modello deriva da Qwen3.5-4B e viene specializzato tramite reinforcement learning, cioè addestramento basato sulla valutazione delle risposte, senza distillazione da un modello più grande.

02 / Metodo

## Come funziona DR-Anything

DR-Anything costruisce ambienti di addestramento a partire da raccolte documentali. L'agente impara a distinguere informazioni pertinenti e distrattori, modificare le ricerche e individuare evidenze utili.

Da una raccolta di documenti e alcune domande iniziali, il framework ricava nuovi quesiti, criteri di valutazione e un indice locale BM25, basato sulla corrispondenza delle parole. L'agente può effettuare ricerche successive e leggere i documenti completi. AllenAI ha sperimentato tre ambienti: web generalista, ricerca scientifica e finanza.

03 / Costi

## Il costo delle ricerche

AllenAI riporta costi delle API di ricerca pari a 17,52 dollari contro 4.548 dollari nell'esperimento con il web. Queste cifre non rappresentano il costo complessivo dell'addestramento: rimangono i costi computazionali e di preparazione dei dati.

La spesa di 17,52 dollari comprende le ricerche utilizzate per costruire l'ambiente. L'attesa media per la ricerca scende da 186 a 0,8 secondi nel confronto pubblicato. La [scheda del modello](<https://huggingface.co/allenai/DR-Tulu2-4B>) riporta circa 100.000 ore GPU NVIDIA B300 per l'addestramento: il costo delle API non va confuso con il costo del progetto.

04 / Prestazioni

## I limiti del confronto

Nella [scheda del modello](<https://huggingface.co/allenai/DR-Tulu2-4B>) AllenAI riporta una media di 49,3 su dieci benchmark, rispetto a 39,6 per Tongyi DeepResearch con summarizer e 30,8 per il modello di partenza Qwen3.5-4B. Il vantaggio riguarda i compiti di ricerca valutati dagli autori; non dimostra equivalenza con modelli più grandi in altre attività.

I test di sicurezza, svolti senza strumenti di ricerca, registrano anche un calo medio nelle risposte sicure ai quesiti dannosi rispetto al modello di partenza. Non misurano quindi il comportamento dell'agente collegato a strumenti e dati aziendali.

05 / Imprese

## Documentazione aziendale

Un'impresa manifatturiera potrebbe studiare un ambiente analogo basato su manuali, cataloghi e procedure interne, includendo documenti obsoleti e specifiche contrastanti.

Prima di investire nell'addestramento conviene verificare se un modello esistente collegato ai documenti tramite RAG (retrieval-augmented generation) soddisfi già le esigenze operative. Il [codice sorgente](<https://github.com/allenai/dr-tulu2>) permette di approfondire il metodo.

La lingua dichiarata è l'inglese. Per una sessione alla volta in BF16 con contesto da 128.000 token, gli autori consigliano una GPU con 24 GB di VRAM e 32 GB di RAM. Le prestazioni sui documenti privati e in italiano, la qualità delle citazioni e il costo per ricerca completata richiedono una valutazione specifica prima di un impiego aziendale.

EMPV / TAKEAWAY

La simulazione offre un metodo per addestrare agenti specializzati; la convenienza aziendale va verificata sui dati e sui compiti effettivi.

[Research Notes](<https://empv.it/it/research-notes/>)
