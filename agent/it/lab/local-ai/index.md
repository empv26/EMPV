Canonical: https://empv.it/it/lab/local-ai/
Language: it
Type: lab
Last updated: 2026-12-25

EMPV / AI Lab B

Applied R&D / capability evaluation

# Local AI

Un laboratorio per misurare cosa un modello eseguito localmente sa fare su un workload specifico, usando prove riproducibili e confini operativi espliciti.

Stato repo Public Core 0.3.1 RC1 · hitch-local-ai==0.3.1 · schema 1.0.1.

Local models Evaluation Evidence

Problema

## Il nome del modello non è una garanzia

Due modelli con punteggi simili possono comportarsi in modo molto diverso su strumenti, vincoli, output strutturati e sequenze operative specifiche.

Direzione

## Testare il workload prima del deployment

Il percorso separa discovery, candidato osservato, test, preflight, run limitata, evidenza e confronto, senza trasformare un singolo test in autorizzazione operativa.

01 / Cosa esiste già

## Un public core versionato e verificabile.

Il progetto espone package Python, CLI, schemi, job/test pack e contratti di output per descrivere e verificare lavoro AI locale in modo riproducibile.

02 / Cosa stiamo cercando

## Una misura utile per decidere, non una classifica di modelli.

La domanda è quale combinazione modello + runtime + workload soddisfi un contratto operativo con criteri misurabili ed evidenza sufficiente.

03 / Potenziale

## Qualification layer per AI privata e on-prem.

Se la tesi regge su domini diversi, potrebbe emergere uno strato indipendente tra modelli locali e workload aziendali: testare prima, qualificare separatamente, operare solo entro confini dimostrati.

EMPV / NOTE

La parte pubblica è intenzionalmente separata dallo stato R&D privato, dagli inventari host e dalle ricette operative.

[AI Lab](<https://empv.it/it/lab/>)
