Canonical: https://empv.it/en/research-notes/dr-tulu-2-ai-agent-training-simulation/
Language: en
Type: note
Last updated: 2026-12-02

EMPV / RESEARCH NOTES NOTE / 029

TECH NOTE / AI ENGINEERING

# DR Tulu 2: training AI agents in simulated research environments

AllenAI trains a four-billion-parameter model in simulated environments, reducing dependence on search APIs during training while leaving substantial compute costs.

Published 2026-12-02 · 3 min

AllenAI DR Tulu 2 AI agents Reinforcement learning

01 / Model

## Simulated research

On December 1, 2026, [AllenAI](<https://allenai.org/blog/dr-tulu2>) introduced DR Tulu 2, an agent designed to examine documents, compare sources and synthesize findings. The four-billion-parameter model is trained in simulated research environments.

Based on Qwen3.5-4B, the model is specialized through reinforcement learning, using feedback on its answers, without distillation from a larger model.

02 / Method

## How DR-Anything works

DR-Anything builds training environments from document collections. Agents learn to distinguish relevant evidence from distractors, refine queries and identify useful sources.

From a document collection and seed questions, the framework creates new questions, grading criteria and a local BM25 keyword-based index. Agents can issue successive queries and read complete documents. AllenAI experimented with three environments covering general web search, science and finance.

03 / Costs

## The cost of search

AllenAI reports search API expenses of $17.52 versus $4,548 in the live-web experiment. These figures do not represent total training costs: computing and data preparation remain necessary.

The $17.52 includes searches used to construct the environment. Average search wait time falls from 186 to 0.8 seconds in the reported comparison. The [model card](<https://huggingface.co/allenai/DR-Tulu2-4B>) reports roughly 100,000 NVIDIA B300 GPU hours for training: search API costs are not the cost of the overall project.

04 / Performance

## Limits of the comparison

In the [model card](<https://huggingface.co/allenai/DR-Tulu2-4B>), AllenAI reports an average of 49.3 across ten benchmarks, compared with 39.6 for Tongyi DeepResearch with a summarizer and 30.8 for the starting Qwen3.5-4B model. These gains concern the research tasks evaluated by the authors; they do not establish equivalence with larger models on other tasks.

Safety tests conducted without search tools also record an average decline in safe responses to harmful requests compared with the starting model. They do not measure the agent's behavior when connected to business tools and data.

05 / Business

## Business documentation

A manufacturer could investigate a similar environment based on manuals, catalogs and internal procedures, including outdated documents and conflicting specifications.

Before investing in training, determine whether an existing model connected to documents through retrieval-augmented generation (RAG) already meets operational requirements. The [source code](<https://github.com/allenai/dr-tulu2>) enables further investigation.

English is the declared language. For one BF16 session at a time with a 128,000-token context, the authors recommend a GPU with 24 GB of VRAM and 32 GB of system RAM. Performance on private and Italian-language documents, citation quality and cost per completed research task require dedicated evaluation before business deployment.

EMPV / TAKEAWAY

Simulation offers a method for training specialized agents; business value must be assessed on actual data and tasks.

[Research Notes](<https://empv.it/en/research-notes/>)
