Canonical: https://empv.it/en/research-notes/medgemma-2-local-healthcare-ai/
Language: en
Type: note
Last updated: 2026-12-09

EMPV / RESEARCH NOTES NOTE / 036

TECH NOTE / LOCAL AI

# MedGemma 2: Google's medical AI can run offline

Two specialized models for healthcare applications with tool use and local inference.

Published 2026-12-09 · 4 min

MedGemma 2 Healthcare AI Local AI Google

01 / Models

## From answers to tools

On December 3, 2026, [Google announced MedGemma 2](<https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/>), based on Gemma 4. Native tool calling enables developers to build applications that consult authorized health records and documents.

The model can generate FHIR or SQL queries and ground answers in supplied references. Actual access depends on application connectors and permissions.

02 / Hardware

## Two variants for local inference

The [E4B variant](<https://huggingface.co/google/medgemma-2-E4B-it>) has roughly four billion effective parameters and targets mobile and local deployments. Its stated context window reaches 128K tokens. Google also provides LiteRT-LM checkpoints designed for on-device inference.

The [26B MoE variant](<https://huggingface.co/google/medgemma-2-26B-A4B-it>) activates about four billion parameters per token and supports up to 256K tokens. It targets hospital servers and private clouds. Active parameters are not equivalent to memory requirements: weight precision, cache and runtime determine actual consumption. The maximum stated context does not guarantee that every local configuration can use it.

03 / Evaluation

## Results and limitations

The [model card](<https://huggingface.co/google/medgemma-2-26B-A4B-it>) reports MedAgentBench success rates of 53.3% for E4B and 86.3% for 26B, compared with 48.7% and 81.3% for their Gemma 4 counterparts. These are Google-reported results on simulated tasks, not independent clinical validation.

Weights are distributed under Health AI Developer Foundations terms, with access subject to acceptance of those terms. Google states that model outputs are not intended to directly determine diagnosis, treatment, clinical calculations or patient management decisions. Downstream applications require adaptation, use-case-specific validation and independent verification.

04 / Integration

## The EMPV perspective

Healthcare organizations need to map information flows, permissions and systems before introducing an assistant. Local inference can reduce transfers to external services but does not automatically ensure security or GDPR compliance.

In sensitive domains, technical benchmarking of local inference must sit alongside formal governance: see our work on [on-premise AI for businesses](<https://empv.it/en/on-premise-ai-business/>) and [AI Act consulting](<https://empv.it/en/ai-act-consulting/>).

A starting use case to assess in a test environment is information retrieval from synthetic documents, with read-only access and human verification of results. The security, data quality and workload checks described in our [on-premise vs cloud AI note](<https://empv.it/en/research-notes/ai-on-premise-vs-cloud-when-it-makes-sense/>) still apply. EMPV has not yet conducted clinical tests or independent benchmarks on MedGemma 2.

EMPV / TAKEAWAY

MedGemma 2 expands local healthcare AI options, but clinical suitability depends on validation of the entire system.

[Research Notes](<https://empv.it/en/research-notes/>)
