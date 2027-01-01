Canonical: https://empv.it/en/research-notes/qwen4-35b-a3b-local-ai-memory-requirements/
Language: en
Type: note
Last updated: 2026-12-05

EMPV / RESEARCH NOTES NOTE / 033

TECH NOTE / LOCAL AI

# Qwen4-35B-A3B: how much memory does local AI need?

Alibaba releases open Qwen4 weights. Three billion active parameters do not mean three billion to load: embedding tables change the hardware requirements.

Published 2026-12-05 · 3 min

Qwen4 Local AI Quantization MoE llama.cpp

01 / Model

## A downloadable Qwen4

On December 4, 2026, [Alibaba’s Qwen team](<https://github.com/QwenLM/Qwen4>) announced the availability of Qwen4-35B-A3B on Hugging Face and ModelScope. The [model weights](<https://huggingface.co/Qwen/Qwen4-35B-A3B>) carry an Apache 2.0 license. The model accepts text, images and video and outputs text; its reported native context reaches 1,048,576 tokens.

Unlike [Qwen4-Max](<https://empv.it/en/research-notes/qwen4-max-alibaba-ai-agents-architecture-pricing/>), this variant lets users choose where inference takes place. Hugging Face documents launch support for llama.cpp, Transformers, vLLM, SGLang and MLX.

02 / Architecture

## 35 billion is only part of the picture

The mixture-of-experts (MoE) architecture selects eight of 256 routed experts, alongside a shared expert. Qwen’s model card lists 35 billion language-model parameters, around 3 billion active, plus 20 billion for n-gram embeddings and 2 billion for multi-token prediction. The n-gram tables contribute representations of consecutive tokens.

The [Hugging Face technical overview](<https://huggingface.co/blog/qwen4>) describes around 56 billion parameters across the main network and embedding tables. Alternating recurrent-memory layers with sparse attention reduces part of the cost of long contexts. It does not remove the need for memory for weights, caches and concurrent requests.

03 / Hardware

## How large is the quantized version?

The [ggml-org GGUF repository](<https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF>) distributes llama.cpp-compatible variants and documents running them through Ollama. Its [file listing](<https://huggingface.co/ggml-org/Qwen4-35B-A3B-GGUF/tree/main>) as of December 5 shows approximately 32.9 GB (30.6 GiB) for Q4\_K\_M, adding the three model files together. The vision projector and multi-token prediction module are distributed separately. These are file sizes, not certified minimum RAM or VRAM requirements.

A 24 GB GPU alone cannot hold the entire Q4\_K\_M file. Combining system RAM, VRAM and, where supported, storage can change hardware requirements and performance. Quantization reduces weight precision; the outcome depends on the variant, runtime and context selected.

04 / Deployment

## Start with the workload, then size the server

One possible business application is extracting fields from document images and validating them before sending the results to an ERP. Accuracy, latency and memory use need to be measured with representative documents and increasing concurrency. The advertised maximum context does not guarantee suitable performance at that length on arbitrary hardware.

EMPV has not yet independently benchmarked Qwen4-35B-A3B. Adoption should follow the criteria in our note on [evaluating local LLMs before production](<https://empv.it/en/research-notes/evaluating-local-llms-before-production/>). Local inference gives teams control over the data path, but access, logs and external tools require separate configuration. Hardware selection belongs within a broader [on-premise AI feasibility assessment](<https://empv.it/en/on-premise-ai-business/>) that also covers integration, maintenance and operating costs.

Before sizing servers and memory for local MoE workloads, EMPV helps engineering teams connect inference to [business process automation](<https://empv.it/en/business-process-automation/>) pipelines and build operational skills through [AI training for businesses](<https://empv.it/en/ai-training-businesses/>).

EMPV / TAKEAWAY

Size a local Qwen4 deployment around all weights and embedding tables, context and workload. Active parameter count alone is insufficient.

[Research Notes](<https://empv.it/en/research-notes/>)
