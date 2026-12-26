Canonical: https://empv.it/en/research-notes/mistral-5-nano-flash-open-weight-efficiency/
Language: en
Type: note
Last updated: 2026-12-18

EMPV / RESEARCH NOTES NOTE / 045

NEWS NOTE / AI INFRASTRUCTURE

# Mistral 5 Nano and Flash: open-weight MoE models with a 1M-token context

Mistral AI and NVIDIA release preview checkpoints of Mistral 5 Nano (95B total, 7B active) and Flash (422B total, 24B active): multimodal sparse MoE models with a 1-million-token context window, strong cyber-defense scores, low API rates, and a modified open-weight license capped at $1B in annual revenue.

Published 2026-12-18 · 5 min

Mistral AI Mistral 5 NVIDIA Mixture-of-Experts Open-weight Cybersecurity

01 / The release

## Two sparse MoE previews co-developed with NVIDIA

On December 17, 2026, [Mistral AI](<https://mistral.ai/news/mistral-5/>) published the preview release of the Mistral 5  family, codenamed NemoChonks . The models were pretrained jointly with NVIDIA and the Nemotron Coalition on NVIDIA's DSX AI Factory Platform using Megatron infrastructure.

The release includes two sparse Mixture-of-Experts (MoE) multimodal models accepting text and image inputs, both supporting a 1-million-token context window  and configurable reasoning effort levels (low, high, and max).

Mistral 5 Nano  ([NemoChonk-Nano-95B-A7B-Preview](<https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview>)) has roughly 95.2 billion total parameters with 6.7 to 7 billion active per token.

Mistral 5 Flash  ([NemoChonk-Flash-422B-A24B-Preview](<https://huggingface.co/mistralai/NemoChonk-Flash-422B-A24B-Preview>)) scales to 422 billion total parameters with 24 billion active per token.

Instead of launching a single dense flagship, Mistral positions Nano and Flash around throughput and cost per token. Both checkpoints are available immediately on Hugging Face and through Mistral's API.

02 / Architecture and serving

## Single-GPU footprint for Nano and low-bit quantization

Both models combine sparse MoE routing with linear attention components and Multi-Token Prediction (MTP) support for speculative decoding. Because only a small fraction of weights activates per token, inference latency and compute cost remain far below dense models of comparable total parameter counts.

Mistral designed Mistral 5 Nano  to run on a single NVIDIA Hopper GPU (such as an H100 or H200), while Mistral 5 Flash  targets multi-GPU datacenter nodes.

Fitting 95B or 422B total parameters into practical VRAM budgets relies on sub-8-bit quantization: FP4 formats (NVFP4/MXFP4) for expert layers paired with FP8 for shared experts, attention blocks, and KV caches, served through vLLM , SGLang , or TensorRT-LLM .

For teams consuming the hosted service, [Mistral's API pricing](<https://mistral.ai/pricing>) lists preview rates of $0.105  per million input tokens ($0.0125  cached) and $0.30  per million output tokens for Nano.

Flash is priced at $0.21  per million input tokens ($0.025  cached) and $0.60  per million output tokens, with a 10% surcharge for regional inference endpoints.

03 / Benchmarks and cyber defense

## General intelligence gains paired with security guardrails

According to Mistral's launch data and Artificial Analysis evaluations, Mistral 5 Flash  reaches 40.4  on the Artificial Analysis Intelligence Index, placing it in the same tier as larger open-weight competitors while outperforming Mistral's prior flagships.

Mistral 5 Nano  scores around 36  on the same index, surpassing Mistral Large 4 at a fraction of the hardware footprint. In internal coding evaluations, Mistral also reports a 77%  pass rate for Flash on monorepo pull-request validation.

A central focus of the announcement is agentic cyber defense. On the Artificial Analysis Cyber Index, which measures vulnerability discovery, reproduction, and patching, Mistral 5 Flash (Max) scores 65  and Nano (Max) scores 64 .

On CWE-Bench-AA, which evaluates memory-safety vulnerability repair in C/C++ repositories without breaking existing tests, Flash reaches 67.5% .

Mistral pairs these defensive capabilities with stricter refusal alignment. Across suites including CyberSecEval 4, StrongREJECT, and JailbreakBench, Mistral reports malicious cyber task refusal rates of 82.3%  for Flash and 81.8%  for Nano, higher than several competing open-weight releases.

This makes on-premise deployment more viable for security teams that need automated patching inside air-gapped environments.

04 / License and enterprise fit

## Open weights with a $1B revenue boundary

Mistral 5 Nano and Flash ship under the Mistral Ecosystem Open-Weight 5 License , a modified MIT-style license. Weights can be downloaded, modified, fine-tuned, and self-hosted free of charge for research, individual projects, and commercial production.

Two commercial restrictions apply. Organizations with annual revenue exceeding $1 billion  must negotiate a separate commercial agreement with Mistral, and any company operating a Model-as-a-Service (MaaS)  hosting business requires a commercial license regardless of revenue.

For small and mid-sized enterprises, software houses, and internal engineering teams below the $1 billion threshold, the practical result is direct access to a 1M-context multimodal model that can be self-hosted on a single H100/H200 (for Nano) or tested cheaply via API before committing to dedicated hardware.

05 / Limitations and open questions

## Preview status, hardware realities, and unverified edge cases

Both checkpoints are explicitly labeled Preview . Model weights, tool-calling stability, and API pricing may shift before general availability, so production teams should pin versions and run regression suites before migrating critical workflows.

Running Nano on a single Hopper GPU still requires enterprise-grade datacenter hardware (H100 or H200) rather than consumer cards. Furthermore, Hopper lacks native FP4 tensor cores, which means achieving advertised throughput depends on specialized kernels or W4A8 execution paths in vLLM, SGLang, or TensorRT-LLM.

Filling the 1-million-token context window also scales KV-cache memory aggressively, well beyond the static footprint of the quantized weights.

Finally, two areas still need independent production verification: long-context retrieval accuracy near the 1M-token limit and potential over-refusal in legitimate penetration testing or security auditing workflows, where high refusal rates can occasionally block benign defensive queries.

Because of the $1B revenue cap and MaaS clause, teams with strict OSI open-source compliance policies should also distinguish this open-weight license from Apache 2.0.

To assess whether an open-weight MoE model fits your infrastructure memory, latency and cost envelope, EMPV runs structured [on-premise AI assessments](<https://empv.it/en/on-premise-ai-business/>) alongside broader [AI consulting for businesses](<https://empv.it/en/ai-consulting/>).

EMPV / TAKEAWAY

Mistral 5 Nano and Flash push open-weight MoE efficiency further by pairing a 1M-token multimodal context with low API pricing and strong cyber-defense benchmarks. For organizations under $1B in annual revenue, Nano is worth testing both via API and on single-Hopper self-hosted setups, keeping in mind its preview status and real KV-cache requirements at long context lengths.

[Research Notes](<https://empv.it/en/research-notes/>)
