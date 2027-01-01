Canonical: https://empv.it/en/research-notes/inkling-2-mini-local-ai-looped-transformer/
Language: en
Type: note
Last updated: 2026-11-23

EMPV / RESEARCH NOTES NOTE / 025

TECH NOTE / LOCAL AI

# Inkling 2 Mini: the local AI model that loops its own layers

Thinking Machines Lab has released a 26.4-billion-parameter open-weight model that reuses neural layers to increase internal computation. Its approximately 20 GB checkpoint is designed to make local inference possible on compatible hardware.

Published 2026-11-23 · 5 min

Inkling 2 Mini Thinking Machines Lab Local AI Looped Transformer Open Weights AI Agents

01 / Release

## A new model for local AI

On November 20, 2026, [Thinking Machines Lab](<https://thinkingmachines.ai/news/inkling-2-mini/>) released Inkling 2 Mini, a multimodal AI model that accepts text and image inputs and generates text.

Its weights are available on [Hugging Face](<https://huggingface.co/thinkingmachines/Inkling-2-Mini>) under the Apache 2.0 license. The official checkpoint occupies approximately 20 GB and can run on supported local hardware.

Inkling 2 Mini belongs to the same model family as [Inkling 2 Small](<https://thinkingmachines.ai/news/inkling-2-small/>), the 594-billion-parameter model announced on November 5. Mini is substantially smaller and uses a different architecture to increase the computation performed before generating each token.

02 / Architecture

## How it works: 24 layers, 48 applications

Transformer-based language models process information through a sequence of neural network layers. In a conventional architecture, each token passes through those layers once.

Inkling 2 Mini uses a looped transformer. It has 24 layers divided into four blocks of six. The first and final blocks run once, while the middle 12 layers run three times.

This produces 48 layer applications while storing the weights of only 24 distinct layers.

The architecture also uses a Mixture-of-Experts (MoE) structure, activating only part of the network for each token. The model contains 26.4 billion total parameters, with 3.4 billion active. Accounting for repeated passes, [Thinking Machines](<https://thinkingmachines.ai/news/inkling-2-mini/>) reports approximately 5.4 billion effective weight activations per token.

Reusing layers allows the model to perform additional internal computation without storing separate weights for every pass. However, those repeated operations still require computing resources.

A [technical analysis by Goodfire](<https://www.goodfire.com/research/interpreting-inkling-2-mini/>) describes how the architecture passes information between loops through attention mechanisms that can access representations produced during earlier passes.

03 / Evaluation

## Benchmark performance and limitations

According to the [evaluations published by Thinking Machines](<https://thinkingmachines.ai/model-card/inkling-2-mini/>), Inkling 2 Mini scores 48.2% on DeepSWE v1.1, a benchmark for software engineering tasks. Qwen3.8-27B scores 42.2% in the same comparison.

On MCP Atlas, which evaluates AI agents using external tools, Inkling 2 Mini achieves 82.7%, compared with 77.3% for Qwen3.8-27B.

The results are not uniformly better. On Terminal Bench v2.1, Inkling 2 Mini scores 71.6%, while Qwen3.8-27B reaches 73%. Thinking Machines also acknowledges weaker results in some evaluations of extended conversations and complex instruction-following.

These figures reflect particular benchmark configurations, sometimes using different agent frameworks. They do not establish that Inkling 2 Mini will be more reliable in every enterprise application.

04 / Infrastructure

## Running locally: hardware requirements

The official model checkpoint is approximately 20 GB, with weights stored in NVFP4 and MXFP8 numerical formats.

According to the [model documentation](<https://huggingface.co/thinkingmachines/Inkling-2-Mini>), supported hardware includes Apple Silicon devices with at least 32 GB of unified memory and NVIDIA DGX Spark. For other GPU platforms, at least 32 GB of VRAM is recommended.

The model supports inference frameworks including Transformers, vLLM and SGLang, as well as compatible or quantized configurations through Ollama and llama.cpp.

Inkling 2 Mini advertises a context window of up to one million tokens. However, this does not mean that every 32 GB computer can process the entire context. Actual memory requirements, inference speed and concurrency depend on the runtime, cache allocation and hardware configuration.

Local execution can provide greater control over infrastructure and data processing. Developers still need to verify whether supporting components communicate with external services, how data is retained and which permissions are granted to the application.

05 / Research

## More internal computation raises monitoring questions

Looping also introduces questions about observability. When a model performs additional internal computation before generating text, some of the reasoning involved may not appear in its written output. This raises questions about how much of its behaviour can be understood by inspecting its chain of thought.

Thinking Machines investigated this issue using a [separate research model](<https://thinkingmachines.ai/news/inkling-2-mini/>), TML-d24-varloop-research, which supports different numbers of looping passes. In an experiment using GPQA Diamond, average written reasoning decreased from 3,703 tokens with one pass to 1,661 with five passes. The researchers reported similar readability according to their measurements.

This does not establish that Inkling 2 Mini is safer or that its internal behaviour can be fully reconstructed from generated text. The experiments were conducted under specific conditions using a separately trained research variant.

[Goodfire](<https://www.goodfire.com/research/interpreting-inkling-2-mini/>) has also examined the model's internal information flow, studying how representations move across layers and loops. Its early findings suggest that these mechanisms can be investigated with interpretability techniques, although further research is needed.

06 / Applications

## What businesses should evaluate

For organizations considering local AI, Inkling 2 Mini offers another option for tasks such as coding assistance, document retrieval and agents interacting with software tools.

The [official model card](<https://thinkingmachines.ai/model-card/inkling-2-mini/>) identifies several operational risks. The model may generate incorrect information, become less reliable during long conversations and perform destructive file operations without asking for confirmation.

Before using it with enterprise systems, developers should evaluate accuracy on domain-specific data, latency on their actual hardware and performance across multi-step workflows. Agents capable of modifying data or operating software should run in isolated environments, with restricted permissions and human confirmation for irreversible actions.

Inkling 2 Mini makes a different approach to model computation available to developers building local AI systems. Its practical value will depend on how well it performs in the specific processes where it is deployed. These are also starting criteria for an [on-premise AI feasibility assessment](<https://empv.it/en/on-premise-ai-business/>).

To test whether a 20 GB looped-layer model meets latency and accuracy requirements on real workloads, EMPV supports technical teams through [AI consulting](<https://empv.it/en/ai-consulting/>) and targeted [business process automation](<https://empv.it/en/business-process-automation/>) deployments.

EMPV / TAKEAWAY

Inkling 2 Mini repeats its middle 12 layers three times and ships an approximately 20 GB checkpoint: a local AI option to evaluate against real hardware, tasks and operational risks.

[Research Notes](<https://empv.it/en/research-notes/>)
