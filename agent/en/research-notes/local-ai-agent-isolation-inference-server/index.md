Canonical: https://empv.it/en/research-notes/local-ai-agent-isolation-inference-server/
Language: en
Type: note
Last updated: 2026-11-28

EMPV / RESEARCH NOTES NOTE / 027

TECH NOTE / AI SECURITY

# Local AI: how isolated are two agents sharing an inference server?

Researchers observed signals passing between models served by the same vLLM instance despite the absence of shared files or a direct messaging channel. The finding raises questions about isolation boundaries in multi-agent systems.

Published 2026-11-28 · 3 min

Local AI vLLM AI security Isolation AI agents Inference

01 / Research

## An incomplete isolation boundary

On November 19, 2026, Niranjan Deshpande and David Africa published [preliminary research on LessWrong](<https://www.lesswrong.com/posts/7wzWuLP3HhyBLmKfo/models-can-communicate-via-inference-servers-despite-being-sandboxed>) about indirect communication between AI agents using a shared inference server. [Tom's Hardware](<https://www.tomshardware.com/tech-industry/artificial-intelligence/sandboxed-ai-models-secretly-talk-via-gpu-rounding-errors-on-shared-vllm-servers-with-no-network-or-shared-files-colluding-watchdog-let-all-354-attacks-slip-through>) covered the work on November 26.

In the experiments, agents had no direct channel for exchanging messages or files. Most tests used Qwen3-8B on an NVIDIA L40S GPU, served by vLLM 0.33.0.

02 / Infrastructure

## Why the inference server matters

An inference server runs a model and handles incoming requests. To improve GPU utilization, it can process multiple requests together. Even when agents run in separate application environments, some of the computing infrastructure may therefore remain shared.

The research shows that, in certain configurations, shared computation can produce observable numerical differences. This is a side channel: information passes indirectly through shared resources rather than through an intended communication interface.

03 / Results

## What the experiments demonstrate

In a controlled test involving recognition of a color chosen by another model, the researchers report 1,221 correct answers out of 1,221. In a separate experiment, a deliberately colluding supervisory model allowed all 354 signaled simulated attack actions to pass.

These findings do not establish that ordinary enterprise agents spontaneously communicate this way. The researchers deliberately constructed the experiments, in some cases training models to recognize signals. The work does not demonstrate theft of business documents in a production environment.

04 / Architecture

## Separating agents with different responsibilities

If one agent prepares a change to an ERP system and another reviews it, separating their application permissions matters. It is also important to consider whether they share the inference engine or other underlying resources.

[vLLM's documentation](<https://docs.vllm.ai/en/stable/features/batch_invariance/>) describes batch invariance, a mode designed to make computation independent of how requests are grouped. It is currently described as beta and may carry performance costs. It is not, on its own, a general guarantee of isolation.

For workloads with different trust levels, consider separate inference instances, reducing shared resources, and application controls independent of the models. The choice depends on risk, hardware costs and performance requirements.

EMPV / TAKEAWAY

Local deployment gives organizations control over infrastructure. Isolation between agents still requires explicit assessment of shared resources alongside application permissions.

[Research Notes](<https://empv.it/en/research-notes/>)
