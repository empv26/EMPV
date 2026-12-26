Canonical: https://empv.it/en/research-notes/chatgpt-codex-energy-water-consumption/
Language: en
Type: note
Last updated: 2026-12-12

EMPV / RESEARCH NOTES NOTE / 040

NEWS NOTE / AI INFRASTRUCTURE

# How much energy and water does ChatGPT actually use?

OpenAI's latest study quantifies the resource consumption of ChatGPT and Codex, highlighting the impact of workload complexity.

Published 2026-12-12 · 3 min

OpenAI ChatGPT Codex Energy Water Inference

01 / Study

## ChatGPT and Codex resource use

On December 9, 2026, [OpenAI](<https://openai.com/index/how-much-water-and-electricity-does-ai-use/>) published a study examining the energy and water consumption of ChatGPT and Codex, based on a 0.1% sample of requests processed in July 2026.

The research combines GPU measurements with infrastructure data from Google Cloud, Microsoft Azure and CoreWeave.

02 / Data

## Resource consumption per query

The gap between median and mean consumption illustrates the disproportionate impact of computationally demanding workloads.

A translation request and an AI agent analysing an entire software repository both count as queries, despite requiring very different amounts of computation.

- Electricity: median 0.33 Wh; mean 2.9 Wh.

- Onsite water: median 0.002 ml; mean 0.97 ml.

- Water for electricity generation (US sites): median 0.91 ml; mean 11 ml.

- CO₂-equivalent emissions (US sites): median 0.15 g; mean 1.5 g.

03 / Efficiency

## The role of software efficiency

Between March and July 2026, OpenAI reports a 27% reduction in average electricity consumption per query and a 49% reduction in direct water consumption, largely attributed to software improvements.

For enterprise AI developers, this suggests evaluating the efficiency of the entire workflow, including model selection, context size, tool calls and the number of operations required to complete a task.

04 / Limitations

## What the study excludes

The [technical report](<https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf>) primarily examines inference and covers slightly more than a quarter of OpenAI's inference capacity.

Its headline figures exclude model training, chip manufacturing, data centre construction and API traffic.

Lower consumption per query does not necessarily mean lower overall consumption, particularly as organisations delegate more work to AI systems.

When integrating language models into operational workflows, model selection and prompt complexity directly affect both cost and resource usage; EMPV designs [business process automation](<https://empv.it/en/business-process-automation/>) architectures calibrated to actual workload profiles.

EMPV / TAKEAWAY

For enterprise AI, resource consumption per completed task may therefore be a more useful metric than consumption per prompt.

[Research Notes](<https://empv.it/en/research-notes/>)
