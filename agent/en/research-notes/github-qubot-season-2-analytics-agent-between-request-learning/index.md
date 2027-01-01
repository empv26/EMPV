Canonical: https://empv.it/en/research-notes/github-qubot-season-2-analytics-agent-between-request-learning/
Language: en
Type: note
Last updated: 2026-12-29

EMPV / RESEARCH NOTES NOTE / 054

NEWS NOTE / AI AGENTS

# GitHub Qubot Season 2: How an Analytics Agent Learns Between Requests Without Context Bloat

On December 22, 2026, GitHub detailed two offline learning loops for Qubot, its internal Copilot-based analytics agent: a nightly query library indexed by business intent (+20 percentage points reported on hard internal questions) and a weekly session review that opens pull requests to patch catalogs and instructions. The gain is self-reported and operating costs remain undisclosed, but the architecture is concrete and replicable.

Published 2026-12-29 · 5 min

GitHub Qubot AI Agents Data Analytics Context Engineering GitHub Copilot

01 / What happened

## Moving analytics context out of the live prompt

On December 22, 2026, [GitHub](<https://blog.github.com/ai-and-ml/github-copilot/qubot-season-two-how-githubs-in-house-analytics-agent-learned-to-dream/>) published an engineering post by Tobias Tschuemperlin detailing the second phase of Qubot , its internal data analytics agent built on GitHub Copilot. Qubot helps employees query internal data engines such as Trino (SQL) and Kusto (KQL) in natural language.

In earlier deployments, Qubot relied primarily on a curated data catalog. The team found a recurring structural bottleneck: much of the real operational context does not live in static catalog descriptions, but in the ad hoc queries engineers write every day and in Qubot's own past session logs.

Searching months of raw query history and session traces during every live request was impractical because of latency and token costs. GitHub instead moved learning offline, introducing two asynchronous loops that run between user requests and feed distilled artifacts back into the agent.

- Nightly Query Library: Filters raw SQL/KQL history, removes automated pipelines, fingerprints duplicates, and indexes reference queries by business intent.

- Weekly Session Review: Scans past reasoning steps, tool calls, retries, and user corrections to spot recurring failure modes and open pull requests for catalog or instruction fixes.

- Reported impact: About +20 percentage points in accuracy on hard internal analytics questions in offline evaluations, with negligible latency impact during live requests.

02 / The two asynchronous loops

## How the nightly library and weekly PR review work

The first loop is a nightly query library  that learns from how employees already analyze company data. It pulls raw query history over a rolling window from Trino and Kusto and filters aggressively so automated traffic does not pollute the index.

In GitHub's offline evaluations, giving Qubot access to this intent-indexed library raised accuracy on hard analytics questions by roughly 20 percentage points  without adding noticeable response latency. Instead of rediscovering complex table joins from scratch, the agent starts from verified internal patterns.

The second loop is a weekly session review  focused on failures that users may never report. Qubot often recovers silently mid-session after hitting an outdated catalog entry or wrong schema assumption, but the underlying documentation stays broken for the next run.

By inspecting reasoning traces, tool calls, retries, and user corrections in aggregate, the weekly job turns repeated friction into concrete pull requests . Human reviewers stay in the loop to approve or reject changes before they touch the data catalog or agent instructions.

- Noise removal: Drops scheduled dashboards and orchestration jobs (such as Airflow traffic) to keep successful, human-initiated ad hoc queries containing joins, CTEs, window functions, and groupings.

- Fingerprinting and ranking: Strips volatile dates, literals, and formatting to collapse near-duplicates, then ranks queries by multi-user adoption, recency, cost, and analytical richness, with per-user caps so power users do not skew the index.

- Intent indexing: An agent generates plain-language descriptions for the top queries, allowing Qubot to retrieve proven SQL and KQL patterns by business intent rather than raw syntax.

- Failure-to-PR pipeline: Each week, a Copilot workflow reviews Qubot's historical logs to catch recurring friction, such as stale table paths or KQL column types that differ across databases, and opens pull requests for engineers to review and merge.

03 / Context hygiene and the enterprise pattern

## Three rules against context rot and a wider convergence

Autonomous background loops carry an obvious risk: accumulating stale notes, contradictory instructions, and token-wasting noise. GitHub addresses this "context rot" by requiring every generated artifact to pass three explicit rules before admission.

Any candidate that fails those checks is discarded rather than appended to prompts or documentation. The goal is to keep the live context window lean while steadily upgrading the underlying reference layer.

This architecture mirrors a broader enterprise pattern documented four days earlier on the [Google Developers Blog](<https://developers.googleblog.com/self-evolving-ai-in-practice-six-emerging-enterprise-patterns/>) (December 18, 2026). Google's blueprint for governed self-evolving agents separates the runtime agent  from an offline loop that proposes edits, evaluates them against strict checks, and promotes only verified changes.

It also complements the approach we examined in Research Note #044 on NVIDIA Auto-Ontology. While semantic-layer certification aims to structure business definitions up front, Qubot's loops show how to keep that operational context current as schemas, tables, and analyst habits drift over time.

- Actionable: The artifact must meaningfully improve future agent behavior or query accuracy.

- Generalizable: It must apply to a broader class of future tasks rather than memorizing a single one-off query.

- Non-obvious: It must introduce genuinely new information beyond what the base catalog or model already knows.

04 / What this implies for companies and SMEs

## Improving ERP and warehouse agents without custom training

For engineering teams and SMEs building analytics assistants over an ERP or data warehouse, the main lesson from Qubot is practical: better accuracy rarely requires fine-tuning a custom model. Most failures stem from missing tribal knowledge, undocumented table joins, and silent schema drift.

Replicating the core pattern does not require GitHub's scale. Any team with query logs from PostgreSQL, SQL Server, BigQuery, or Snowflake and a Git-versioned folder of Markdown descriptions can schedule an offline script to extract recurring queries and review agent error logs once a week.

Keeping human approval via pull requests is especially valuable for smaller organizations. It prevents an automated loop from silently encoding a wrong margin formula or deprecated table into production guidance.

- Separate live execution from learning: Keep the runtime agent fast with a small retrieval surface, and run query distillation or log audits on nightly or weekly schedules.

- Mine existing human queries: Even in a mid-sized company, ERP reports, BI views, and saved SQL scripts already encode business rules that rarely make it into documentation.

- Gate every update behind version control: Require pull requests or explicit human sign-off before an agent modifies catalog descriptions, metric definitions, or system instructions.

- Start with a narrow domain: Pilot the loop on one well-logged area (such as orders, inventory, or margin reporting) before wiring it across legacy databases with inconsistent naming.

05 / Limitations and open questions

## What remains unproven outside GitHub's stack

GitHub's post is transparent about the architectural motivation, yet several operational details remain unverified from the outside. Treating the reported +20 percentage point jump as a universal benchmark would be a mistake.

In particular, the long-term economics and governance overhead of background agent loops are still open questions. If a weekly review opens too many noisy pull requests, human reviewers can quickly suffer from alert fatigue and start rubber-stamping or ignoring fixes.

Finally, the nightly query library only works as well as the human queries it learns from. In organizations where analysts frequently copy flawed legacy SQL, an uncritical distillation pipeline risks turning bad habits into authoritative reference examples.

- Self-reported benchmark: The ~20 percentage point gain comes from GitHub's internal offline evaluations on hard questions; no public dataset, task breakdown, or reproducible baseline was released.

- Undisclosed operating costs: The post does not report token spend, compute overhead, or engineering maintenance required to run nightly summarization and weekly log analysis at scale.

- No PR acceptance metrics: GitHub does not publish how many agent-generated pull requests are merged versus rejected, nor how much review load they add for data engineers.

- High infrastructure prerequisites: GitHub operates with structured query telemetry (Trino and Kusto), mature Git workflows, and an existing data catalog; companies with undocumented legacy ERPs face substantial cleanup work first.

EMPV / TAKEAWAY

GitHub's Qubot update shows that enterprise analytics agents rarely need custom model training to improve; they need an asynchronous loop that distills real queries and past failures into versioned, human-reviewed artifacts while keeping the live prompt small.

[Research Notes](<https://empv.it/en/research-notes/>)
