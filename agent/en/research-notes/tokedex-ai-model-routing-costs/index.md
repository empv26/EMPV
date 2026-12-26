Canonical: https://empv.it/en/research-notes/tokedex-ai-model-routing-costs/
Language: en
Type: note
Last updated: 2026-12-03

EMPV / RESEARCH NOTES NOTE / 032

TECH NOTE / AI INFRASTRUCTURE

# Tokedex: choosing AI models and controlling costs

Artificial Analysis introduces an open-source gateway that selects models using benchmarks and prices. Cost effectiveness still needs to be measured against the business workflow, not just tokens.

Published 2026-12-03 · 3 min

Tokedex Artificial Analysis LLM routing AI costs

01 / Gateway

## One access point for multiple models

On December 3, [Artificial Analysis](<https://www.linkedin.com/posts/artificial-analysis_announcing-tokedex-artificial-analysis-activity-7534292561721733121-a2UT>) announced Tokedex, an MIT-licensed router and gateway for language model requests. The [official documentation](<https://tokedex.artificialanalysis.ai/>) identifies version 0.1.1; Python package 0.1.0 had already been [available since November 24](<https://pypi.org/project/tokedex/0.1.0/>).

The gateway sits between applications and model providers, holds provider credentials and issues its own access keys. It supports several API interfaces, including OpenAI Responses and Anthropic Messages. Teams can operate it on their own infrastructure or use its SDKs directly in application code.

02 / Routing

## Selecting by quality, cost and constraints

The [strategy documentation](<https://tokedex.artificialanalysis.ai/gateway/router>) describes rules based on model order, catalogue price, the Intelligence Index or custom conditions. One built-in strategy, for example, excludes models scoring below 40 and ranks the remaining models by benchmark task cost.

The cost used in that ranking comes from Artificial Analysis evaluations, rather than processing a particular company's documents. The router can switch to another model for certain failures; that does not mean it automatically recognises an incorrect answer.

03 / Costs

## From token pricing to the cost of completed work

Consider a workflow that extracts line items from requests for quotations received by email. A low-cost model might handle regularly structured messages, while ambiguous cases might need a different model or human review. This is a design example, not an EMPV test.

Comparing alternatives requires a representative sample of requests: measure field accuracy, processing time, additional attempts and operator corrections. The cost per correctly captured quotation is more informative than the price per million tokens alone. The distinction between price and cost per task also appears in our [Research Note on Qwen4-Max](<https://empv.it/en/research-notes/qwen4-max-alibaba-ai-agents-architecture-pricing/>).

Tokedex documents team budgets and [request traces](<https://tokedex.artificialanalysis.ai/gateway/requests-and-sessions>) containing model, token usage, latency and estimated cost. These records can support measurement; they cannot replace checking output quality.

04 / Data and limitations

## Operating a gateway does not mean running models locally

Self-hosting gives teams control over the gateway infrastructure. If a request is forwarded to an externally hosted model, the data required for inference still goes to that provider. Access, content logging, retention and permitted destinations need separate consideration.

The documentation states that the project does not accept external pull requests, although users can file issues. EMPV has not independently tested Tokedex for reliability or savings. Before adoption, compare its routing rules against a fixed-model baseline using representative business tasks.

Choosing between multi-model cloud routing and local inference depends on actual per-workload costs and data rules—criteria we examine in our [AI consulting](<https://empv.it/en/ai-consulting/>) and [on-premise AI assessments](<https://empv.it/en/on-premise-ai-business/>).

EMPV / TAKEAWAY

Select AI models by measuring the cost per correctly completed task, with explicit quality and data-handling constraints.

[Research Notes](<https://empv.it/en/research-notes/>)
