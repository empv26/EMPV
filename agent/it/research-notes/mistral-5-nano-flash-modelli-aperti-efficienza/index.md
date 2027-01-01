Canonical: https://empv.it/it/research-notes/mistral-5-nano-flash-modelli-aperti-efficienza/
Language: it
Type: note
Last updated: 2026-12-18

EMPV / RESEARCH NOTES NOTE / 045

NEWS NOTE / AI INFRASTRUCTURE

# Mistral 5 Nano e Flash: modelli aperti MoE con contesto da 1 milione di token

Mistral AI e NVIDIA pubblicano in anteprima Mistral 5 Nano (95B totali, 7B attivi) e Flash (422B totali, 24B attivi): due modelli MoE multimodali con finestra di contesto da 1 milione di token, risultati mirati nella difesa cyber e una licenza open-weight con soglia a 1 miliardo di dollari di fatturato.

Pubblicata 2026-12-18 · 5 min

Mistral AI Mistral 5 NVIDIA Mixture-of-Experts Open-weight Cybersecurity

01 / Il rilascio

## Due anteprime MoE sviluppate con NVIDIA e Nemotron Coalition

Il 17 dicembre 2026 [Mistral AI](<https://mistral.ai/it/news/mistral-5/>) ha pubblicato l'anteprima della famiglia Mistral 5 , battezzata NemoChonks . I modelli sono stati pre-addestrati in collaborazione con NVIDIA e la Nemotron Coalition sulla piattaforma NVIDIA DSX AI Factory tramite infrastruttura Megatron.

Il rilascio comprende due modelli multimodali (testo e immagini) con architettura Mixture-of-Experts (MoE) sparsa, finestra di contesto fino a 1 milione di token  e livelli configurabili di sforzo di ragionamento (low, high e max).

Mistral 5 Nano  ([NemoChonk-Nano-95B-A7B-Preview](<https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview>)) conta circa 95,2 miliardi di parametri totali con 6,7-7 miliardi attivi per token.

Mistral 5 Flash  ([NemoChonk-Flash-422B-A24B-Preview](<https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview>)) arriva a 422 miliardi di parametri totali con 24 miliardi attivi.

Invece di puntare su un unico modello denso di grandi dimensioni, Mistral posiziona Nano e Flash sul rapporto tra capacità, velocità e costo per token. Entrambi i checkpoint sono disponibili su Hugging Face e tramite le API Mistral.

02 / Architettura e deployment

## Una singola GPU Hopper per Nano e quantizzazione sotto gli 8 bit

I due modelli combinano routing MoE sparso, componenti di attenzione lineare e supporto Multi-Token Prediction (MTP) per la decodifica speculativa. Attivando solo una frazione ridotta dei parametri a ogni token, latenza e costo computazionale restano molto inferiori rispetto a modelli densi con lo stesso numero complessivo di pesi.

Mistral 5 Nano  è progettato per girare su una singola GPU NVIDIA Hopper (come H100 o H200), mentre Mistral 5 Flash  richiede nodi datacenter multi-GPU.

Per contenere 95B o 422B parametri totali in memoria, il deployment si appoggia a quantizzazione sub-8-bit: formati FP4 (NVFP4/MXFP4) sui layer degli esperti combinati con FP8 per esperti condivisi, attenzione e KV cache, tramite motori come vLLM , SGLang  o TensorRT-LLM .

Per chi preferisce l'uso via API, il [listino Mistral](<https://mistral.ai/pricing>) indica per l'anteprima di Nano $0,105  per milione di token in ingresso ($0,0125  in cache) e $0,30  in uscita. Flash costa $0,21  in ingresso ($0,025  in cache) e $0,60  in uscita, con una maggiorazione del 10% sugli endpoint di inferenza regionali.

03 / Benchmark e difesa cyber

## Prestazioni di frontiera e rifiuto delle richieste malevole

Secondo i dati diffusi da Mistral e le valutazioni di Artificial Analysis, Mistral 5 Flash  raggiunge 40,4  sull'Artificial Analysis Intelligence Index, collocandosi nella fascia dei principali modelli aperti di grandi dimensioni e superando i precedenti flagship di Mistral.

Mistral 5 Nano  si attesta intorno a 36 , superando Mistral Large 4 con un ingombro hardware nettamente inferiore. Nei test interni di sviluppo software, Mistral dichiara inoltre un tasso del 77%  per Flash nella validazione di pull request su monorepo.

Un elemento centrale del rilascio riguarda la sicurezza informatica difensiva. Sull'Artificial Analysis Cyber Index, che misura individuazione, riproduzione e correzione di vulnerabilità reali, Mistral 5 Flash (Max) ottiene 65  e Nano (Max) 64 .

Su CWE-Bench-AA, dedicato alla correzione di vulnerabilità di sicurezza della memoria in progetti C/C++ senza rompere i test esistenti, Flash raggiunge il 67,5% .

Mistral affianca queste capacità a un allineamento più rigido sul rifiuto dei compiti offensivi. Nei test condotti su suite come CyberSecEval 4, StrongREJECT e JailbreakBench, l'azienda riporta tassi di rifiuto dell'82,3%  per Flash e dell'81,8%  per Nano, superiori a diversi modelli aperti concorrenti.

Per i team di sicurezza questo rende più praticabile l'uso on-premise in ambienti isolati per attività di patching automatizzato.

04 / Licenza e implicazioni aziendali

## Pesi aperti gratuiti fino a 1 miliardo di dollari di fatturato

Mistral 5 Nano e Flash sono distribuiti con la Mistral Ecosystem Open-Weight 5 License , una licenza derivata dalla MIT. I pesi possono essere scaricati, modificati, adattati tramite fine-tuning e ospitati in proprio gratuitamente per ricerca, progetti individuali e uso commerciale.

La licenza introduce però due limiti espliciti. Le organizzazioni con un fatturato annuo superiore a 1 miliardo di dollari  devono stipulare un accordo commerciale separato con Mistral, così come qualunque fornitore che offra i modelli in modalità Model-as-a-Service (MaaS) , indipendentemente dal proprio giro d'affari.

Per PMI, software house e team ingegneristici sotto la soglia del miliardo di dollari, il vantaggio pratico è concreto: accesso a modelli multimodali con contesto da 1 milione di token che possono essere validati a costi contenuti via API e, se necessario per requisiti di riservatezza, portati su infrastruttura propria partendo da una singola GPU H100 o H200 nel caso di Nano.

05 / Limiti e punti aperti

## Stato di anteprima, requisiti reali e aspetti da verificare

Entrambi i rilasci sono marcati esplicitamente come Preview . Pesi, stabilità nel tool calling e tariffe API possono cambiare prima della versione stabile: prima di adottarli in produzione conviene fissare le versioni dei checkpoint ed eseguire test di regressione sui propri flussi.

Il requisito di una singola GPU Hopper per Nano resta comunque legato a hardware datacenter (H100 o H200), non a schede consumer. Inoltre l'architettura Hopper non dispone di tensor core FP4 nativi, quindi le prestazioni effettive dipendono da kernel dedicati o percorsi W4A8 in vLLM, SGLang e TensorRT-LLM.

Sfruttare davvero la finestra da 1 milione di token aumenta inoltre in modo significativo il consumo di memoria della KV cache, oltre lo spazio richiesto dai soli pesi quantizzati.

Restano infine da verificare sul campo due aspetti ancora poco coperti da test indipendenti: la precisione reale del recupero di informazioni vicino al limite di 1 milione di token e il rischio di falsi positivi nel rifiuto di richieste legittime durante attività di audit o penetration testing autorizzato.

Per le aziende con policy rigide sull'open source OSI, va inoltre tenuto presente che i vincoli su fatturato e MaaS distinguono questa licenza open-weight da una Apache 2.0.

Per valutare se un modello open-weight MoE rientra nei vincoli di memoria, latenza e costi della propria infrastruttura, EMPV conduce verifiche dedicate di [AI locale e on-premise per aziende](<https://empv.it/it/intelligenza-artificiale-locale-aziende/>) e percorsi di [consulenza AI aziendale](<https://empv.it/it/consulenza-intelligenza-artificiale/>).

EMPV / TAKEAWAY

Mistral 5 Nano e Flash alzano il rapporto tra prestazioni e costo nei modelli open-weight MoE, combinando contesto multimodale da 1 milione di token, tariffe API contenute e risultati solidi nella difesa cyber. Per aziende sotto il miliardo di dollari di fatturato, Nano è un candidato concreto da valutare sia via API sia su singola GPU Hopper in self-hosting, tenendo conto dello stato di anteprima e dell'impatto reale della KV cache su contesti molto lunghi.

[Research Notes](<https://empv.it/it/research-notes/>)
