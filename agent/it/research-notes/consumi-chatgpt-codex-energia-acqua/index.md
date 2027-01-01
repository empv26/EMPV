Canonical: https://empv.it/it/research-notes/consumi-chatgpt-codex-energia-acqua/
Language: it
Type: note
Last updated: 2026-12-12

EMPV / RESEARCH NOTES NOTE / 040

NEWS NOTE / AI INFRASTRUCTURE

# Quanto consuma davvero ChatGPT? I dati di OpenAI su energia e acqua

Un nuovo studio quantifica i consumi di ChatGPT e Codex, evidenziando quanto la complessità delle richieste incida sull'utilizzo delle risorse.

Pubblicata 2026-12-12 · 3 min

OpenAI ChatGPT Codex Energia Acqua Inferenza

01 / Lo studio

## I consumi di ChatGPT e Codex

Il 9 dicembre 2026 [OpenAI](<https://openai.com/index/how-much-water-and-electricity-does-ai-use/>) ha pubblicato uno studio sui consumi energetici e idrici di ChatGPT e Codex, analizzando un campione dello 0,1% delle richieste effettuate nel luglio 2026.

La ricerca combina misurazioni delle GPU e dati infrastrutturali forniti da Google Cloud, Microsoft Azure e CoreWeave.

02 / I dati

## Quanto consuma una richiesta?

La distanza tra media e mediana mostra quanto le attività più impegnative incidano sui consumi complessivi.

Una richiesta di traduzione e un agente incaricato di analizzare un intero repository software vengono entrambi conteggiati come richieste, nonostante comportino quantità di elaborazione molto diverse.

- Elettricità: mediana 0,33 Wh; media 2,9 Wh.

- Acqua nel data center: mediana 0,002 ml; media 0,97 ml.

- Acqua per produrre elettricità (siti statunitensi): mediana 0,91 ml; media 11 ml.

- Emissioni di CO₂ equivalente (siti statunitensi): mediana 0,15 g; media 1,5 g.

03 / Efficienza

## Il ruolo del software

Tra marzo e luglio 2026, OpenAI riporta una riduzione del 27% del consumo elettrico medio per richiesta e del 49% del consumo idrico diretto, attribuendo gran parte del miglioramento alle ottimizzazioni software.

Per chi sviluppa sistemi AI aziendali, questo suggerisce di valutare l'efficienza dell'intero processo: scelta del modello, quantità di informazioni elaborate, chiamate agli strumenti e numero di operazioni necessarie per completare un'attività.

04 / Limiti

## I limiti dello studio

Il [rapporto tecnico](<https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf>) riguarda prevalentemente l'inferenza, ovvero l'esecuzione dei modelli, e copre poco più di un quarto della capacità infrastrutturale di inferenza di OpenAI.

Le cifre principali non comprendono l'addestramento, la produzione dei chip, la costruzione dei data center e il traffico API.

Inoltre, una maggiore efficienza per singola richiesta non implica necessariamente una riduzione dei consumi complessivi, soprattutto quando aumenta il numero di attività affidate all'intelligenza artificiale.

Quando si integrano modelli linguistici nei flussi operativi, la scelta del modello e della complessità dei prompt incide direttamente su costi e consumi; EMPV progetta architetture di [automazione dei processi aziendali](<https://empv.it/it/automazione-processi-aziendali/>) calibrate sui carichi di lavoro effettivi.

EMPV / TAKEAWAY

Per valutare un sistema AI aziendale, una metrica utile potrebbe quindi essere il consumo per attività completata, anziché per singolo prompt.

[Research Notes](<https://empv.it/it/research-notes/>)
