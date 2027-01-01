Canonical: https://empv.it/en/research-notes/gemini-decision-2-multimodal-decisions-without-text/
Language: en
Type: note
Last updated: 2026-12-16

EMPV / RESEARCH NOTES NOTE / 043

TECH NOTE / AI INFRASTRUCTURE

# Gemini Decision 2: multimodal classification and micro-decisions without text generation

Google DeepMind's new decision model evaluates up to 1,000 typed questions across text, images, audio, video, and PDFs in a single forward pass up to 262,144 tokens, returning calibrated probabilities at $0.10 per million input tokens.

Published 2026-12-16 · 5 min

Google DeepMind Gemini Decision 2 Decision Models AI Agents Multimodal Routing

01 / The release

## Google DeepMind's second-generation decision model

On December 15, 2026, [Google DeepMind](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/>) released Gemini Decision 2  (gemini-decision-2), a multimodal decision model built for structured classification, routing, and scoring without free-form text generation.

The model is accessible through the Gemini Decisions API  (v1beta in the Google Gen AI SDK) in Google AI Studio and in public preview in Gemini for business, keeping the same pricing as Gemini Decision 1: $0.10 per 1 million input tokens  and $0 for output tokens .

According to Google DeepMind, Gemini Decision 2 ties for first place on the Artificial Analysis Decision Index with a score of 79 , a 13-point jump over Gemini Decision 1, while cutting end-to-end API latency to 120–170 ms .

The largest reported gains appear in multi-step reasoning, 256K long-context evaluation, rubric scoring, multilingual understanding, and native multimodal tasks. Google also states that since launching the Decisions API the previous month, internal teams and external developers have scored over 30 billion decisions .

The release landed on the same day as [NVIDIA Nemotron 3.5 Decision](<https://developer.nvidia.com/blog/nvidia-nemotron-3-5-decision-brings-fast-accurate-decisions-to-ai-agents>), confirming how quickly dedicated decision models have become a distinct workload class.

In its announcement, NVIDIA cites OpenRouter traffic data showing that between mid-September and late October 2026, decision models grew from a brand-new category to over 20% of all requests , second only to text-generation models.

02 / How it works

## One prefill pass, 262K multimodal context, and up to 1,000 typed questions

When a standard conversational LLM is used to route a support ticket, check a compliance rule, or grade a document, the model still generates text token by token. The application pays for output tokens, waits for autoregressive decoding, parses a structured label out of prose or JSON, and usually receives no reliable measure of uncertainty.

Gemini Decision 2 removes the decoding stage altogether: it processes a shared input and a batch of typed questions in a single prefill pass , returning calibrated probability distributions and confidence scores directly.

The API accepts native multimodal inputs—text, images, audio, video, and PDFs —inside a shared context window of up to 262,144 tokens . Against that single shared context, a request can evaluate up to 1,000 independent questions  concurrently.

Because the shared input is billed once per request while each question adds only its short instruction tokens, amortizing dozens or hundreds of checks over one long document or media file changes the cost structure compared to issuing separate generative prompts.

The Decisions API exposes three explicit question schemas. Yes/No (noul)  returns a calibrated probability across the full 0 to 1 range plus a confidence score. Single-select (choice)  scores between 2 and 255 options and returns the top selection alongside per-option probabilities.

Rubric rating (score)  evaluates between 2 and 255 ordered rubric levels, returning a probability-weighted expected score, per-level probabilities, and a spread-aware confidence metric that reflects how tightly the distribution clusters around a rating.

03 / Multimodal cloud vs local open-weight

## How Gemini Decision 2 compares to local 8B decision models

Looking at Gemini Decision 2 alongside NVIDIA Nemotron 3.5 Decision 8B —covered in EMPV Research Note #042—highlights two complementary ways to deploy decision models in production.

Nemotron 3.5 Decision is an open-weight 8B model designed for local or dedicated-GPU execution, reaching sub-20 ms latency (18 ms in NVIDIA's benchmarks) on structured text and JSON inputs, with full data residency and BF16 weights for domain post-training.

Gemini Decision 2 occupies the opposite side of the trade-off. It requires a cloud API call and adds network and API overhead (120–170 ms declared end-to-end latency), and its weights cannot be self-hosted or fine-tuned.

In exchange, it handles native multimodality  (images, audio, video, and multi-page PDFs), scales to 262,144 tokens  of shared context, and evaluates up to 1,000 typed questions per call  at $0.10 per million input tokens without provisioning or maintaining inference servers.

For engineering teams building agentic systems, the choice is rarely binary. High-frequency inner-loop checks on short text or JSON state—such as tool selection, prompt-injection screening, or retrieval filtering inside tight agent loops—benefit from a local 8B model with predictable 18 ms latency.

Conversely, batch policy verification on 100-page PDFs, audio/video moderation, or multi-criteria triage over mixed attachments is far simpler to run on a cloud multimodal decision API where a single prefill pass covers the entire payload.

04 / Where it fits in production

## Compliance batches, multimodal triage, and confidence-gated escalation

The combination of long multimodal context, zero output-token fees, and calibrated probabilities maps directly onto three recurring enterprise bottlenecks.

The first is multi-rule document compliance : instead of chaining dozens of LLM calls over a contract, invoice pack, or technical tender PDF, a system can pass the document once and evaluate 50 to 500 binary (noul) and rubric (score) checks in parallel.

The second is multimodal routing and moderation . Customer support, insurance claims, and field-service workflows frequently arrive as a mix of email text, photos, voice notes, and PDF attachments.

Scoring urgency, queue assignment, completeness, and policy violations in a single pass eliminates separate OCR or transcription pipelines when the goal is classification rather than verbatim extraction.

The third is confidence-gated escalation in AI agents . Because every answer returns explicit probabilities and confidence scores, teams can implement deterministic thresholds in application code: high-confidence decisions execute automatically, while borderline or high-spread rubric scores route to a larger reasoning model or a human reviewer.

This makes agent behavior easier to audit and budget than prompting a chat model to self-report confidence in free text.

05 / Limitations

## Latency under heavy payloads, domain calibration, and closed-weight limits

Several operational aspects remain to be verified outside Google DeepMind's announcement. First, the 120–170 ms  end-to-end latency figure is a vendor-reported range for typical workloads.

Production teams need to measure tail latency (p95 and p99) under heavy multimodal payloads—such as 256K-token PDFs, video clips, or requests carrying hundreds of concurrent questions—and from European network regions.

Second, probability calibration on domain-specific data  cannot be assumed from general benchmarks. A model that scores 79 on the Artificial Analysis Decision Index can still produce overconfident or skewed probabilities on proprietary corporate policies, legal edge cases, or imbalanced fraud classes. Setting safe escalation thresholds still requires an internal labeled evaluation set.

Third, deployment constraints and API maturity  matter for regulated organizations. gemini-decision-2 is closed-weight, accessed via a v1beta interface, and currently in public preview for Gemini for business.

Teams with strict on-premise requirements, zero-external-egress policies, or a need to fine-tune weights on private data will still lean toward open-weight local decision models, keeping cloud decision APIs for workloads where multimodal breadth and zero infrastructure overhead outweigh self-hosting.

Before wiring a decision model into document triage or routing pipelines, teams should define fallback thresholds and human sign-off within [AI consulting](<https://empv.it/en/ai-consulting/>) and [business process automation](<https://empv.it/en/business-process-automation/>).

EMPV / TAKEAWAY

Gemini Decision 2 confirms that decision models are becoming a distinct architectural layer alongside conversational LLMs. At $0.10 per million input tokens with zero output fees, native multimodality, and up to 1,000 parallel questions per 262K-token request, it fits high-volume document compliance and multimodal routing—complementing, rather than replacing, local open-weight models like NVIDIA Nemotron 3.5 Decision 8B.

[Research Notes](<https://empv.it/en/research-notes/>)
