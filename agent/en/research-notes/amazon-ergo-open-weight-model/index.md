Canonical: https://empv.it/en/research-notes/amazon-ergo-open-weight-model/
Language: en
Type: note
Last updated: 2026-12-02

EMPV / RESEARCH NOTES NOTE / 030

TECH NOTE / AI INFRASTRUCTURE

# Amazon Ergo: 1.1 trillion parameters and open weights

Amazon introduces an open-weight model for software engineering and agentic workflows, focusing on inference speed and operating costs.

Published 2026-12-02 · 4 min

Amazon Ergo Open-weight models Mixture of Experts Local AI AWS Bedrock

01 / Model

## 1.1 trillion parameters, 55 billion active per token

On December 1, 2026, [Amazon Frontier Model Research](<https://www.aboutamazon.com/amazon-ergo>) introduced Ergo at AWS re:Invent. The model targets software engineering, reasoning and long-running agentic tasks.

Its mixture-of-experts architecture contains 1.1 trillion parameters, with 55 billion activated per token. This reduces computation compared with activating the entire network. Ergo supports a one-million-token context window, and its weights can be downloaded for deployment outside AWS.

02 / Performance

## Results on coding benchmarks

In [Amazon’s published comparison](<https://www.aboutamazon.com/amazon-ergo>), Ergo scores 74.2% on DeepSWE, ahead of Opus 5.5 and GPT-6 Astra in this particular evaluation. Kimi K3.1 Pro also leads Ergo on Terminal-Bench 4.0.

Results depend on the tasks and evaluation conditions; they do not establish general superiority over proprietary models. EMPV has not run these benchmarks.

- DeepSWE (pass@1): Kimi K3.1 Pro 77.9%; Fable 5.2 75.2%; Amazon Ergo 74.2%.

- Claude Opus 5.5 71.3%; GPT-6 Astra 71.2%; GLM 5.3 69.5%; Mistral Large 4 59.1%.

03 / Speed and pricing

## Inference on Trainium

Amazon co-designed Ergo with its computing infrastructure. On Trainium3, [Bedrock](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html>) reports over 400 output tokens per second. Amazon reports 2,200 tokens per second in Turbo mode on Trainium3SR; it remains in limited preview, with pricing yet to be announced.

Standard global inference costs $1 per million input tokens and $3 per million output tokens. For agents that analyze code, call tools and repeat operations, generation speed and token pricing affect overall costs. Tool latency and failed attempts need separate measurement.

04 / Self-hosted deployment

## Downloadable weights, substantial hardware requirements

The [Hugging Face model card](<https://huggingface.co/Amazon-FMR/Ergo>) lists three formats. These figures describe download sizes, not the total memory required at runtime.

Activating 55 billion parameters per token reduces computational demand, but the remaining experts must still be accessible. Even the most compressed format needs substantial infrastructure, plus memory for runtime and context.

The [Amazon Ergo license](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0-license.html>) permits commercial use, modification and distribution subject to its conditions. Model-as-a-Service providers with aggregate revenue above $20 million over twelve months need a separate agreement before offering the model as a service.

- MXFP4: 626 GB

- MXFP8: 1.17 TB

- BF16: 2.22 TB

05 / Data control

## Global availability and data residency

AWS states that Ergo on Bedrock operates without retaining prompts or outputs and without operator access. However, the [regional documentation](<https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html>) lists only global and US geographic inference profiles at launch. Milan supports global inference, not an EU-exclusive profile.

Self-hosting remains an alternative for organizations with specific data residency requirements and sufficient computing infrastructure.

To assess data residency, inference costs, and open-weight model integration in agentic workflows, EMPV supports engineering teams with [on-premise AI for business](<https://empv.it/en/on-premise-ai-business/>) and [business process automation](<https://empv.it/en/business-process-automation/>).

EMPV / TAKEAWAY

Ergo offers downloadable weights and low API prices, but self-hosting requires substantial resources. The decision depends on the workflow, cost per completed task and data residency requirements.

[Research Notes](<https://empv.it/en/research-notes/>)
