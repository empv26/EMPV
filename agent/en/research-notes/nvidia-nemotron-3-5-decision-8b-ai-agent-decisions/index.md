Canonical: https://empv.it/en/research-notes/nvidia-nemotron-3-5-decision-8b-ai-agent-decisions/
Language: en
Type: note
Last updated: 2026-12-15

EMPV / RESEARCH NOTES NOTE / 042

NEWS NOTE / AI INFRASTRUCTURE

# NVIDIA Nemotron 3.5 Decision: an open 8B model for AI agent decisions in 18 ms

Instead of generating prose, NVIDIA's new open-weight 8B model evaluates state, question, and closed options in a single forward pass to return explicit probabilities. How it works and what it changes for production agent architectures.

Published 2026-12-15 · 4 min

NVIDIA Nemotron 3.5 Decision AI Agents Decision Models Open Weight Inference

01 / The release

## Why NVIDIA built a dedicated decision model

On December 15, 2026, [NVIDIA](<https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents>) released Nemotron 3.5 Decision, its first open-weight decision model with 8 billion parameters. The weights are published under the OpenMDW 1.1 license on Hugging Face in two checkpoints: [BF16](<https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-BF16>) for customization and post-training, and [NVFP4](<https://huggingface.co/nvidia/NVIDIA-Nemotron-3.5-Decision-8B-NVFP4>) for low-latency inference.

The release targets a specific bottleneck in multi-step AI agents: small bounded judgment calls. Selecting a tool, screening an action for prompt injection, judging whether a retrieved passage is relevant, or routing a request to a larger model or a human operator all require choosing from a short list of options. According to NVIDIA, decision models grew from a new category in mid-September 2026 to over 20% of all requests on OpenRouter by late October 2026, trailing only text-generation models in volume.

02 / Architecture

## Single-pass bidirectional scoring instead of text generation

Standard chat models answer classification or routing prompts by generating tokens autoregressively, forcing the application to parse a yes, no, or label out of prose without a reliable measure of certainty. Nemotron 3.5 Decision skips text generation altogether. It takes three structured inputs in plain text or JSON—a state (such as a document, ticket, or execution trace), a question, and a closed set of options—and evaluates them in a single bidirectional forward pass.

The output is an explicit probability distribution over the provided options. Because the model does not spend compute generating reasoning text or formatting tokens, latency stays bounded and predictable even when an agent runs several checks before executing a single external action.

- Architecture and context: 8B dense model built on a Ministral 3 backbone with bidirectional attention and a 128K-token context window supported by YaRN RoPE scaling.

- Execution modes: Fast Mode reads the state once to score multiple questions or policy checks in parallel; Accurate Mode re-reads the state alongside each question to preserve precision on long documents.

- Reported speed and benchmarks: NVIDIA reports a median latency of roughly 18 ms per decision on a single RTX PRO 6000, placing it as the fastest 5B–10B model on Hugging Face's Decision Index and on the speed-accuracy frontier of EXO Labs' local.ai benchmark on NVIDIA DGX Spark.

- Deployment stack: deployable through NVIDIA NIM, vLLM, SGLang, and llama.cpp, with native integration into routing setups such as NVIDIA NeMo Switchyard.

03 / Enterprise agents

## Separating control-plane choices from generative reasoning

In production agentic workflows, a large share of token spend and wall-clock delay goes into control-plane decisions rather than final generation. Offloading routing, tool validation, retrieval filtering, and safety guardrails to a compact 8B decision model lets teams reserve frontier LLMs for synthesis and open-ended reasoning.

Explicit probability scores also change how escalation is engineered. Rather than relying on brittle prompt instructions to detect uncertainty, an application can enforce deterministic thresholds: execute automatically when confidence exceeds a high bar, escalate to a frontier model in the middle band, and route low-confidence or sensitive actions to a human operator. Because the weights are open and available in NVFP4, the decision layer can run on-premise alongside internal databases or ERP systems, keeping triage and security payloads inside company infrastructure.

04 / Limitations

## What remains to be verified in production

The reported figures establish a clear ceiling on high-end workstation hardware, but several practical aspects remain to be tested outside NVIDIA's benchmark setup before treating 18 ms as a baseline for general enterprise deployments.

For low-volume workflows or prototypes where latency is secondary, adding a second model and maintaining its calibration may cost more engineering effort than keeping routing inside a single LLM or deterministic rules. The architectural payoff becomes clear once an agent executes dozens of guardrails, retrieval checks, and tool-selection steps per task.

When evaluating compact 8B decision models for low-latency local routing, hardware and calibration trade-offs are part of our [on-premise AI assessments](<https://empv.it/en/on-premise-ai-business/>) and [business process automation](<https://empv.it/en/business-process-automation/>) work.

- Benchmark hardware gap: the ~18 ms median latency is measured by NVIDIA on an RTX PRO 6000 (96 GB GDDR7 VRAM) using NVFP4. Independent latency and throughput numbers on more common enterprise GPUs (such as L4, L40S, or A100) or on edge setups via llama.cpp still need verification.

- Probability calibration out of domain: threshold-based escalation only works if confidence scores remain well calibrated on real production inputs, including non-English documents and vertical enterprise terminology outside the base training distribution.

- Post-training and operational overhead: NVIDIA supports domain adaptation via the NeMo stack on the BF16 checkpoint, but maintaining, versioning, and monitoring a dedicated decision model alongside a primary LLM adds infrastructure complexity that pays off mainly at sustained decision volumes.

EMPV / TAKEAWAY

Nemotron 3.5 Decision turns routine agentic choices—routing, tool selection, retrieval checks, and guardrails—into a single-pass 8B scoring step with explicit probabilities. For enterprise teams running high-volume agents, the practical gain lies in deterministic escalation thresholds and on-premise deployment, provided latency and probability calibration hold on their target GPUs and domain data.

[Research Notes](<https://empv.it/en/research-notes/>)
