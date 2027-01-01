Canonical: https://empv.it/en/research-notes/cloudflare-tepd-disaggregation-multimodal-llms/
Language: en
Type: note
Last updated: 2026-12-25

EMPV / RESEARCH NOTES NOTE / 051

NEWS NOTE / AI INFRASTRUCTURE

# Cloudflare TEPD: Disaggregating Tokenizers and Vision Encoders to Scale Multimodal Open-Weight LLMs

Cloudflare has detailed TEPD disaggregation, splitting tokenization and vision encoding out of prefill-decode pipelines for open-weight multimodal models. The architecture cuts p95 TTFT by 51.9% on DeepSeek-V4.1-Flash-1214, while shifting complexity toward routing and multi-pool orchestration.

Published 2026-12-25 · 6 min

Cloudflare Workers AI Multimodal LLMs Inference Infrastructure TEPD Disaggregation KV Cache

01 / What happened

## Why prefill-decode disaggregation breaks down on multimodal traffic

On December 23, 2026, [Cloudflare](<https://blog.cloudflare.com/tepd-disaggregation>) published a technical post by Kaushik Chatterjee and Kevin Flansburg detailing TEPD (Tokenize-Encode-Prefill-Decode) disaggregation . The architecture runs on Workers AI, which hosts serverless endpoints for open-weight models including GLM 5.3, Inkling 2 Small, Gemma 4 26B, and DeepSeek-V4.1-Flash-1214.

Standard prefill-decode (PD) disaggregation  separates compute-bound prompt processing from memory-bound token generation. Cloudflare argues this two-stage split falls short once native multimodal inputs enter production at scale.

The team initially implemented and benchmarked TEPD on its production DeepSeek-V4.1-Flash-1214 deployment, with plans to roll the same pattern out to all models hosted on Workers AI.

- -51.9% production p95 TTFT: Time to First Token dropped from 10.31 seconds to 4.96 seconds after migrating live traffic to TEPD.

- +24.2% prompt token throughput: higher prompt tokens processed per second across production workloads.

- Up to 4.2x request throughput: measured at 32 concurrent requests in document benchmarks (3.1x per active GPU) versus standard PD disaggregation.

- Four single-GPU encoder replicas: four 1xH200 encoder pods suffice to support Cloudflare's entire production deployment of DeepSeek-V4.1-Flash-1214.

02 / How TEPD works

## Four independently scalable pools and cache-aware routing

Before prefill starts, two stages run on different hardware profiles. Text tokenization is CPU-bound and creates head-of-line blocking when large prompts queue ahead of smaller requests, inflating Time to First Token (TTFT) .

At the same time, vision encoders run on GPUs alongside the language model. Reserving GPU memory for multimodal preprocessing shrinks the pool available for KV cache  and risks out-of-memory (OOM) errors during heavy image or document bursts.

By pulling tokenization and vision encoding into separate pods, Cloudflare scales each tier independently. Upstream tokenization also exposes exact token IDs to the load balancer before prefill, enabling KV cache-aware routing  without session affinity hints and skipping re-encoding for images already covered by cached KV states.

- Tokenize (CPU pool): isolated CPU-only replicas convert raw text into token IDs upfront, removing CPU queue stalls from GPU workers.

- Encode (dedicated GPU pool): lightweight single-GPU replicas run vision encoders independently, isolating image preprocessing from LLM KV cache memory.

- Prefill (compute-bound GPUs): receives exact token IDs and visual embeddings without competing with encoder spikes or tokenizer backlogs.

- Decode (memory-bound GPUs): generates output tokens autoregressively using transferred KV state.

03 / The wider serving stack

## Modular inference is moving outside the core engine

Cloudflare's post lands during a broader shift toward modular inference stacks. Across GPU and TPU fleets, teams are separating request handling, preprocessing, routing, and execution instead of treating the inference engine as a monolith.

Days earlier, [NVIDIA](<https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo>) announced a decoupled Rust sidecar for Dynamo 1.8.0, while [Google Developers](<https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/>) published end-to-end disaggregated P/D benchmarks for GLM-5.3-Flash on Ironwood TPU.

Together, these releases show that raw kernel speed is no longer the only lever. Once GPUs or TPUs generate tens of thousands of tokens per second, CPU tokenization, Python request loops, vision encoders, and cache routing become the real bottlenecks.

- NVIDIA Dynamo 1.8.0 (Dec 18, 2026): introduces a Rust sidecar container communicating with unmodified vLLM, SGLang, and TensorRT-LLM containers over versioned gRPC. In an AgentX benchmark on GB200 NVL72, removing the Python GIL from the request path delivered +20% tokens at high concurrency for +2 ms unique latency per request.

- Google & RadixArk on Ironwood TPU (Dec 22, 2026): disaggregated P/D serving for GLM-5.3-Flash with SGLang-TorchTPU reached 45,481 tok/s/chip at 71.6 p90 interactivity on 1P2D (12 chips), outperforming colocated TP8/EP1 by +15% to +62% throughput per chip.

04 / Limitations and trade-offs

## Where the complexity moves and what remains unverified

All TEPD figures in the post come from Cloudflare's own benchmarks on Workers AI and have not been independently reproduced. They reflect a multi-tenant serverless platform with high concurrency and mixed multimodal traffic.

Disaggregating into four tiers also raises operational overhead. Teams must monitor, autoscale, and debug four distinct service pools plus a cache-aware router, which introduces new failure modes compared to a unified serving deployment.

For small or mid-size clusters running a handful of GPUs, the extra network serialization and pod management can easily outweigh the memory savings from isolating the vision encoder.

- Single-model evidence so far: published numbers cover DeepSeek-V4.1-Flash-1214 only; Cloudflare has not yet shared production benchmarks for Gemma 4, GLM 5.4, or Inkling 2 Small.

- Cross-pod transfer and routing overhead: splitting a request across four services adds network hops, embedding transfer, and orchestration logic that only pay off under sustained concurrency.

- Cache-split penalty at scale: as Google's Ironwood TPU study illustrates on 1M-context agentic workloads, scaling past a single prefill host can still incur a ~20% cache-split tax that routing policy alone does not eliminate.

- No full TCO breakdown: Cloudflare reports latency and throughput gains, but does not disclose total cluster cost including the CPU tokenizer fleet and interconnect requirements.

05 / What teams should weigh

## How to apply the lesson without over-engineering

For companies self-hosting open-weight multimodal models, the main takeaway is architectural rather than vendor-specific. Text-only serving assumptions break when documents, screenshots, and images share GPU memory with long-context KV caches.

Teams do not need to replicate Cloudflare's exact four-pool topology to benefit from the diagnosis. Inspecting where requests stall before prefill—on CPU queues or vision encoders—helps prioritize simpler fixes before taking on multi-pool orchestration.

To size open-weight multimodal serving pipelines without over-engineering routing or multi-pool orchestration, EMPV supports engineering teams with [on-premise AI for businesses](<https://empv.it/en/on-premise-ai-business/>) and [business process automation](<https://empv.it/en/business-process-automation/>).

- Profile before splitting: measure whether TTFT spikes come from CPU tokenization, vision encoding OOMs, or prefill compute saturation before adding new service tiers.

- Separate CPU work early: even without full TEPD, moving tokenization or request streaming out of Python GPU workers (as in NVIDIA Dynamo's Rust sidecar) is often a lower-risk first step.

- Match disaggregation to fleet size: full four-stage TEPD makes sense on multi-node clusters with heavy document or image workloads; smaller enterprise setups usually get better returns from prefix caching and right-sized PD pools.

EMPV / TAKEAWAY

TEPD shows that at multimodal scale, prefill-decode disaggregation is no longer enough: CPU tokenization and GPU vision encoding must be profiled and isolated before they starve KV cache or inflate TTFT, though four-tier orchestration only pays off on multi-node fleets with sustained concurrency.

[Research Notes](<https://empv.it/en/research-notes/>)
