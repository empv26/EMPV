Canonical: https://empv.it/en/research-notes/nvidia-auto-ontology-business-context-ai-agents/
Language: en
Type: note
Last updated: 2026-12-18

EMPV / RESEARCH NOTES NOTE / 044

NEWS NOTE / AI INFRASTRUCTURE

# NVIDIA Auto-Ontology: giving AI analytics agents certified business context

NVIDIA releases Auto-Ontology under Apache 2.0: an open-source framework that drafts semantic layers from database metadata, lets domain experts certify business metrics, and serves them to analytics agents via MCP, REST, and CLI.

Published 2026-12-18 · 5 min

NVIDIA Auto-Ontology AI Agents Text-to-SQL MCP Semantic Layer

01 / The release

## Why raw SQL schema access breaks enterprise analytics agents

On December 17, 2026, [NVIDIA](<https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology>) introduced NVIDIA Auto-Ontology , an open-source Python framework released under the Apache 2.0 license in the [NVIDIA/auto-ontology](<https://github.com/NVIDIA/auto-ontology>) repository.

The project sits inside the NVIDIA Agent Knowledge Foundation , NVIDIA's suite of open models and toolkits connecting foundation models to enterprise data.

The release targets a recurring failure mode in enterprise analytics and text-to-SQL agents. Even when an agent can inspect tables and columns, it frequently writes syntactically valid SQL that answers the wrong business question.

In most companies, sales, finance, and operations apply different rules to count active customers, exclude canceled orders, handle refunds, or distinguish billed revenue from recognized revenue. Raw database schemas do not encode those rules.

Instead of stuffing business rules into fragile system prompts, Auto-Ontology introduces a governed semantic layer between databases and AI agents. The framework splits the work into automated drafting from existing metadata, explicit human certification by domain experts, and programmatic delivery to any agent harness.

02 / How it works

## Automated drafting, human certification, and MCP serving

Auto-Ontology models business context around three core primitives: Terms  (business concepts with descriptions and synonyms mapped directly to database columns), SQL Attributes  (pre-reviewed SQL expressions for recurring metrics such as net margin or revenue calculations), and Relationships  (explicit join paths across tables, including bridge tables, inferred from keys and data profiles).

The operational workflow follows four stages. First, the toolkit inspects database schemas, catalog metadata, and historical execution logs—such as QUERY\_HISTORY on cloud data warehouses—to infer how analysts actually join and aggregate tables, producing a draft ontology.

Second, domain experts in finance, data engineering, or operations review, edit, and certify those definitions so edge cases and accounting rules are approved before reaching agents.

Third, the certified ontology is served to agents via Model Context Protocol (MCP) , REST API , or CLI . When an analytics agent receives a question, it retrieves the approved definitions and join paths before generating and validating SQL against the database.

Fourth, NVIDIA includes an evaluation toolkit to compare ontology-grounded responses against a schema-only baseline, alongside support for exchanging semantic definitions across platforms via [Apache Ossie](<https://ossie.apache.org/>) (incubating, available at [apache/ossie](<https://github.com/apache/ossie>)), the vendor-neutral specification formerly known as Open Semantic Interchange (OSI).

03 / Benchmarks and stack

## Reported benchmark scores and infrastructure requirements

In the documented quickstart example running on the Wide World Importers sample database, NVIDIA shows the ontology returning $588.80  in product revenue together with the exact supporting SQL and execution trace.

On external benchmarks reported in the [December 17 technical post](<https://developer.nvidia.com/blog/ground-agents-in-business-context-with-nvidia-auto-ontology>), Auto-Ontology paired with Claude Opus 5.5  ranked second on BIRD-Interact  with a 24.9% success rate , and ranked first on BEAVER —an enterprise text-to-SQL benchmark built on real-world data warehouses—with 14.1% execution accuracy .

From an infrastructure standpoint, the open-source stack is deployed via Docker Compose or Kubernetes Helm charts. Internally, Auto-Ontology relies on PostgreSQL with pgvector  to store entity graphs, ontology definitions, and catalog metadata embeddings.

The pipeline uses separate model endpoints for reasoning (defaulting to NVIDIA NIM such as nvidia/nemotron-3-nano-30b-a3b, or OpenAI-compatible endpoints), embeddings, and reranking.

On the data-source side, the framework supports local engines such as SQLite and PostgreSQL for testing and evaluation, alongside enterprise warehouses including Snowflake, Databricks, BigQuery, and ClickHouse. Mining historical query logs is particularly relevant on platforms like Snowflake and BigQuery, where analyst queries already capture implicit join patterns.

04 / Implications for companies

## Moving business logic out of prompts into a governed layer

For engineering and data teams building internal AI assistants, the practical takeaway is architectural rather than model-centric.

Encoding KPI definitions inside prompt templates creates silent drift: as soon as two teams deploy separate agents or switch underlying LLMs, the same revenue question produces conflicting numbers. Exposing a single certified ontology over MCP decouples business semantics from both the prompt and the model vendor.

Equally important is the explicit separation between automated drafting and human sign-off. Generating a draft from schemas and query history lowers the cold-start cost of documenting legacy ERP and warehouse tables, while keeping certification in human hands preserves accountability for financial and operational metrics.

Where organizations already invest in semantic models across BI and data warehouse tools, compatibility with [Apache Ossie](<https://ossie.apache.org/>) signals an attempt to avoid locking definitions into yet another proprietary catalog.

05 / Limitations and open questions

## Low absolute accuracy, governance overhead, and stack overlap

The benchmark numbers published by NVIDIA themselves warrant caution. Ranking first on BEAVER at 14.1% execution accuracy  and second on BIRD-Interact at 24.9%  confirms that an ontology improves over schema-only baselines, yet even top-performing systems still fail on the vast majority of complex, multi-table enterprise queries.

Independent third-party evaluations reproducing these gains on production warehouses are not yet available.

Operational maintenance remains the main hidden cost. Drafting an initial ontology can be automated, but keeping definitions aligned when ERP schemas change, new discount rules are introduced, or finance revises revenue recognition requires continuous governance across departments. Without clear ownership, a certified ontology decays into stale documentation.

Finally, teams must weigh stack overhead. Operating a dedicated service with PostgreSQL and pgvector, reasoning/embedding/reranker endpoints, and an MCP server adds infrastructure to monitor.

Organizations that already maintain a mature semantic layer in dbt, Snowflake, or their BI suite will need to verify how cleanly Apache Ossie interchange works in practice before introducing another component into their data stack.

For most SMEs, the practical step before adding standalone semantic layers is aligning ERP schemas, permissions and handoffs through [custom software and ERP integration](<https://empv.it/en/custom-software-development/>) and controlled [business process automation](<https://empv.it/en/business-process-automation/>).

EMPV / TAKEAWAY

Giving an analytics agent raw SQL schema access is rarely enough in production: NVIDIA Auto-Ontology separates automated metadata drafting, human metric certification, and MCP serving, though enterprise benchmark accuracy (24.9% on BIRD-Interact, 14.1% on BEAVER) shows complex text-to-SQL still requires tight supervision.

[Research Notes](<https://empv.it/en/research-notes/>)
