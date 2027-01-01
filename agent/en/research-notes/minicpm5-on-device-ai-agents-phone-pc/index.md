Canonical: https://empv.it/en/research-notes/minicpm5-on-device-ai-agents-phone-pc/
Language: en
Type: note
Last updated: 2026-12-07

EMPV / RESEARCH NOTES NOTE / 034

TECH NOTE / LOCAL AI

# MiniCPM5: local AI agents on phones and PCs

OpenBMB releases a 15-billion-parameter model with 2.5 billion active parameters. iPhone inference uses flash storage to reduce RAM pressure; connecting business tools still requires a separate application layer.

Published 2026-12-07 · 4 min

MiniCPM5 OpenBMB Local AI AI agents iPhone MoE

01 / Model

## A model designed for on-device agents

On December 3, 2026, [OpenBMB](<https://github.com/OpenBMB/MiniCPM/>) released MiniCPM5-15B-A2.5B, an open-weight language model under Apache 2.0. Its name distinguishes 15 billion total parameters from roughly 2.5 billion used to process each token. This text-only variant has a reported context capacity of 524,288 tokens.

In its mixture-of-experts (MoE) layers, routing selects 16 out of 160 experts alongside a shared expert. This reduces computation at each step, but all weights still need to be accessible, whether held in memory or loaded from storage.

02 / Mobile

## How inference works on an iPhone

The [OpenBMB iOS guide](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/minicpm5_on_ios.md>) describes two modes using the same roughly 6.8 GB quantized file. Memory saver retrieves the required experts from flash storage, with predictive loading to reduce delays. Fastest maps the model file and relies on the system cache.

On an iPhone 18 Pro Max with 12 GB of RAM, OpenBMB reports about 30 tokens per second in Memory saver and 52 in Fastest with short requests. The first test reports a 3.1 GB peak app footprint; the second also involves a 6.8 GB memory-mapped file beyond the app's reported footprint. Neither figure describes total device memory consumption.

The app is distributed through TestFlight. The guide specifies at least 8 GB of RAM for Memory saver, recommends 12 GB for Fastest and requires 10 GB of free storage. On an 8 GB iPhone 17, the developer reports roughly 10 tokens per second. The app's conversation context is around 8,000 tokens, well below the model's stated maximum.

03 / PC

## Hardware requirements and runtime compatibility

The [llama.cpp guide](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/llama_cpp.md>) lists GGUF file sizes of 27.97 GiB for BF16, 14.87 GiB for Q8\_0 and 8.49 GiB for Q4\_K\_M. Lower weight precision reduces hardware requirements, but caches and compute buffers need additional memory. The [Ollama guide](<https://github.com/OpenBMB/MiniCPM/blob/main/docs/deployment/minicpm5-15b-a2.5b/ollama.md>) suggests a 16 GB machine with an initial 8,192-token context for Q4\_K\_M.

The architecture landed in llama.cpp on November 29. OpenBMB notes that Ollama releases through 0.40.19 lack the required engine support: downloading the file does not guarantee that an installed runtime can load it. MLX and GPTQ formats are also available.

04 / Workflows

## From conversation to business tasks

The [model repository](<https://github.com/OpenBMB/MiniCPM/#tool-usage--agentic-integration>) documents integrations with coding and orchestration tools. The model can request function calls; the surrounding application must execute them, enforce permissions and return results. The mobile demonstration does not establish that every integration works directly on iOS.

One potential use is drafting a field-service report from a technician's text notes, even without connectivity. Writing the report to an ERP when the connection returns would require a dedicated connector, field validation and duplicate prevention. This is an architectural example, not a feature EMPV has tested.

Local inference can keep text away from a remote model service. Web tools, synchronization, telemetry and business APIs still require separate assessment. Before adopting MiniCPM5, measure Italian-language quality, tool-call accuracy, end-to-end latency, battery life and device temperature, following our [local LLM evaluation criteria](<https://empv.it/en/research-notes/evaluating-local-llms-before-production/>). EMPV has not yet performed these tests.

To connect lightweight local models reliably to enterprise tools, EMPV combines assessments for [on-premise AI for business](<https://empv.it/en/on-premise-ai-business/>) with the application layer required for [business process automation](<https://empv.it/en/business-process-automation/>).

EMPV / TAKEAWAY

MiniCPM5 makes on-device agent inference plausible; business automation still requires authorized tools, integrations and workload testing.

[Research Notes](<https://empv.it/en/research-notes/>)
