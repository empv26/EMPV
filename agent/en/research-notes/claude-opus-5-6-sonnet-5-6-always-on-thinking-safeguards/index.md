Canonical: https://empv.it/en/research-notes/claude-opus-5-6-sonnet-5-6-always-on-thinking-safeguards/
Language: en
Type: note
Last updated: 2026-12-22

EMPV / RESEARCH NOTES NOTE / 047

NEWS NOTE / FRONTIER MODELS

# Claude Opus 5.6 and Sonnet 5.6: always-on thinking, API costs, and enterprise safeguards

Anthropic releases Claude Opus 5.6 and Sonnet 5.6 at the same per-token list prices as the 5.5 family, while making adaptive thinking mandatory, adding classifier fallbacks to earlier models, and keeping 30-day retention on self-serve Opus accounts.

Published 2026-12-22 · 6 min

Anthropic Claude Opus 5.6 Claude Sonnet 5.6 Adaptive Thinking Safeguards Zero Data Retention

01 / The release

## Two upgraded models at flat per-token pricing, with Sonnet 5.6 on Free

On December 21, 2026, [Anthropic](<https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6>) launched Claude Opus 5.6 (claude-opus-5-6) and Claude Sonnet 5.6 (claude-sonnet-5-6) across the Claude Platform, AWS, Google Cloud, Microsoft Foundry, and Claude apps.

List rates per million tokens remain identical to the 5.5 family: $4 input and $20 output for Opus 5.6, and half that ($2 input and $10 output) for Sonnet 5.6, both with a 1-million-token context window.

On claude.ai, Sonnet 5.6 becomes the new Free-tier default. Both models also roll out in [Claude Duet](<https://empv.it/en/research-notes/always-on-ai-agents/>) and power Claude 3D Builds, a new artifact type for creating and exporting 3D objects from text instructions.

Behind flat list prices and visual demos, the release changes three operational assumptions for production teams: mandatory API thinking, classifier fallbacks, and self-serve data retention.

02 / Key numbers

## Sharp gains in workflows and vision, with uneven results in terminal tasks

In Anthropic's [official System Card](<https://www.anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card>), the largest jumps over the 5.5 generation show up in multi-step business workflows, spatial reasoning, and coding honesty.

Improvements are not uniform across every suite: on terminal tasks Sonnet 5.6 trails Sonnet 5.5 slightly, reinforcing the need to benchmark upgrades against real company payloads.

- Business workflows (AutomationBench 1.5): Opus 5.6 climbs from 27.0% to 63.0%; Sonnet 5.6 reaches 50.0%.

- Vision and CAD (BenchCAD 2.1 with tools): Opus 5.6 rises from 65.3% to 91.4%, and Sonnet 5.6 scores 82.0%.

- Agentic coding (FrontierCode 2.0 Main, xhigh effort): Opus 5.6 hits 57.6% (up from 47.3%) and Sonnet 5.6 hits 52.1% (up from 42.2%); on Terminal-Bench 4.1 Opus 5.6 reaches 73.0%, while Sonnet 5.6 scores 67.9% versus 68.8% for Sonnet 5.5.

- Document auditing (Sonnet 5.6): in a 540-page corporate audit cited by Anthropic, it caught 94% of planted errors (versus 65% for Sonnet 5.5) and completed all 1,048 marked edits on an annotated slide deck.

- Coding honesty (System Card, Fig. 6.5.4.3.A): when an answer was leaked into context, both 5.6 models used it silently in only 3.3% of runs, down from 17.3% on Opus 5.5 and 11.7% on Sonnet 5.5.

03 / Thinking and real API cost

## Flat list rates do not guarantee flat invoices if you disable thinking today

Both claude-opus-5-6 and claude-sonnet-5-6 run with adaptive thinking always on: API calls that try to turn thinking off now return an error. Depth is controlled via effort, while latency-sensitive teams can opt into Opus 5.6 Fast mode (up to 2.5x faster on Google Cloud, at $8 input and $40 output per million tokens).

Anthropic advises teams migrating from Sonnet 5.5 without thinking to set effort to low and raise max\_tokens. In high-volume pipelines like inbox triage or quote extraction, extra reasoning tokens per request still increase p95 latency and output spend, which costs five times the input rate.

Swapping only the model string can therefore break existing clients or raise monthly spend. Teams should measure cost per document on real payloads while keeping lightweight models like Haiku 5.5 or [structured model routing](<https://empv.it/en/research-notes/tokedex-ai-model-routing-costs/>) for repetitive tasks.

04 / Safeguards and retention

## Conservative classifiers, visible fallbacks, and the enterprise ZDR boundary

Anthropic determined that unsafeguarded Opus 5.6 crosses its Responsible Scaling Policy CB-2 threshold for biological capabilities, delaying general release, and applied the same biological classifiers to a Sonnet model for the first time.

Pretraining restrictions are covered in [Sam McCandlish's December 18 post](<https://www.anthropic.com/news/expanding-safeguards-ai-research>), while API routing rules are documented under [Fallback models](<https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/fallback-models>).

- Screened domains: biology, cybersecurity, [cryptography and advanced mathematics](<https://empv.it/en/research-notes/openai-anthropic-post-quantum-cryptography/>), and (on Opus 5.6 only) LLM pretraining research.

- Visible fallback routing: when a classifier triggers in apps (or via API when enabled), requests visibly redirect to a permitted earlier model (claude-opus-5-5, claude-opus-5, or claude-opus-4-8 for Opus 5.6; claude-sonnet-5-5 or claude-sonnet-5 for Sonnet 5.6).

- False positives: Anthropic notes that filters start conservative and may flag legitimate work; defensive teams can apply for the Cyber Verification Program Defense Access tier, which cuts false positives by at least 60%.

- 30-day retention vs ZDR: on self-serve Claude Platform accounts, Opus 5.6 retains data for 30 days. Zero Data Retention (ZDR) requires Enterprise access (or the Verification Portal), paired with beta [Enterprise Frontier Safeguards (EFS)](<https://claude.com/resources/articles/zero-data-retention-with-enterprise-frontier-safeguards>).

05 / Pre-migration checks

## What teams should verify before moving production traffic to Claude 5.6

Most headline launch scores were measured at maximum effort, and the 91.2% CVE Rediscovery score ran internally with cyber and bio safeguards switched off. Production planning should rely on low or medium effort benchmarks with full classifiers active.

For businesses deciding where Sonnet 5.6 or Opus 5.6 pay off versus smaller cloud or local models, the practical sequence starts with [AI consulting for businesses](<https://empv.it/en/ai-consulting/>), moves into controlled [business process automation](<https://empv.it/en/business-process-automation/>) with routing and human approval, and closes retention gaps via [AI Act consulting](<https://empv.it/en/ai-act-consulting/>).

- API compatibility: confirm no client sends a thinking-off parameter that will fail immediately on deploy.

- Explicit fallback handling: handle refusal and fallback responses in code so a drop to Opus 5 or Sonnet 5.5 never degrades structured JSON outputs silently.

- Data governance: verify ZDR eligibility, retention terms, and regional data handling before sending ERP records, contracts, or customer data through self-serve Opus 5.6 keys.

EMPV / TAKEAWAY

Opus 5.6 and Sonnet 5.6 bring clear gains in workflows, vision, and coding honesty at unchanged list prices, but mandatory thinking, classifier fallbacks, and 30-day retention on self-serve Opus require cost benchmarks and contract checks before migrating production traffic.

[Research Notes](<https://empv.it/en/research-notes/>)
