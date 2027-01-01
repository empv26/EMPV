Canonical: https://empv.it/en/research-notes/
Language: en
Type: notesIndex
Last updated: 2026-12-31

EMPV / RESEARCH NOTES

# Notes on systems, AI and operations.

Technical and operational notes on what we build, test and learn: architectures, automation, local AI, integrations and product decisions.

NOTE / 055

FIELD NOTE / AI GOVERNANCE

## [EU AI Act and Italy's Law 132/2025: A Technical Checklist for SME Deployers](<https://empv.it/en/research-notes/sme-deployer-technical-checklist-eu-ai-act-italy-law-132-2025/>)

The AI Act, the 2026 Digital Omnibus and Italy's Law 132/2025: AI literacy requires appropriate measures, while disclosure, workplace notice and human decision authority depend on role and use. Four engineering artifacts help SMEs document workflows and distinguish current duties from future deadlines.

31/12/2026 6 min EU AI Act Law 132/2025 AI Governance

NOTE / 054

NEWS NOTE / AI AGENTS

## [GitHub Qubot Season 2: How an Analytics Agent Learns Between Requests Without Context Bloat](<https://empv.it/en/research-notes/github-qubot-season-2-analytics-agent-between-request-learning/>)

On December 22, 2026, GitHub detailed two offline learning loops for Qubot, its internal Copilot-based analytics agent: a nightly query library indexed by business intent (+20 percentage points reported on hard internal questions) and a weekly session review that opens pull requests to patch catalogs and instructions. The gain is self-reported and operating costs remain undisclosed, but the architecture is concrete and replicable.

29/12/2026 5 min GitHub Qubot AI Agents

NOTE / 053

NEWS NOTE / AI SEARCH

## [Google Search Console Adds Clicks and CTR for AI Overviews and AI Mode: What It Actually Measures](<https://empv.it/en/research-notes/google-search-console-ai-overviews-ai-mode-clicks-ctr/>)

Starting December 1, 2026, Google brings clicks, average CTR, query groups, and impression share for AI answers into Search Console and its API, alongside global Favorites and Search Profiles. AI search traffic is finally measurable first-party, though AI Overviews and AI Mode remain bundled and individual queries stay hidden.

27/12/2026 5 min Google Search Console AI Overviews

NOTE / 052

NEWS NOTE / AI AGENTS

## [Google ADK and Remote MCP for Supply Chain: Deterministic Governance Across 100+ Data Sources](<https://empv.it/en/research-notes/google-adk-remote-mcp-supply-chain-deterministic-governance/>)

Google has detailed its internal data center supply chain AI platform built on ADK, Gemini 4 Hydrogen, Spanner, BigQuery, and Remote MCP. A single governed semantic layer serves both operations teams and IDE coding agents, though the blueprint relies on a heavy cloud stack and omits cost and latency metrics.

26/12/2026 5 min Google ADK Remote MCP

NOTE / 051

NEWS NOTE / AI INFRASTRUCTURE

## [Cloudflare TEPD: Disaggregating Tokenizers and Vision Encoders to Scale Multimodal Open-Weight LLMs](<https://empv.it/en/research-notes/cloudflare-tepd-disaggregation-multimodal-llms/>)

Cloudflare has detailed TEPD disaggregation, splitting tokenization and vision encoding out of prefill-decode pipelines for open-weight multimodal models. The architecture cuts p95 TTFT by 51.9% on DeepSeek-V4.1-Flash-1214, while shifting complexity toward routing and multi-pool orchestration.

25/12/2026 6 min Cloudflare Workers AI Multimodal LLMs

NOTE / 050

NEWS NOTE / AGENT SECURITY

## [Google DeepMind's Real-Time Security Oversight Agent: Deterministic Rules vs. AI Monitors](<https://empv.it/en/research-notes/google-deepmind-real-time-security-oversight-ai-agents/>)

Google DeepMind has published an early assessment of its built-in security oversight agent, combining deterministic rules, external security tools, and selective AI reasoning to inspect agent actions before execution. For engineering teams, the key question is which checks belong in code and which actually require a model.

24/12/2026 6 min Google DeepMind AI Agents Runtime Security

NOTE / 049

NEWS NOTE / AI SEARCH

## [Google Admits in a Deleted Post That AI Search Sends "Far Fewer People" to Websites](<https://empv.it/en/research-notes/google-ai-search-traffic-drop-websites/>)

In a December 15 Google Cloud blog post later deleted with a 404 error, two Google representatives acknowledged that AI answer engines send "far fewer people" to source websites. Google retracted the piece as an "editorial lapse," highlighting a clear gap between Cloud CDN recommendations and official Google Search messaging.

23/12/2026 5 min Google AI Search AI Overviews

NOTE / 048

NEWS NOTE / CYBERSECURITY

## [AI-Driven Cyber Attacks and Cloudflare Autonomous WAF: Why Staging Sites and Traffic Patterns Matter](<https://empv.it/en/research-notes/cloudflare-ai-driven-cyber-attacks-autonomous-waf/>)

Cloudflare reports a 3,000% jump in incident response calls since December 1 driven by agentic offensive frameworks targeting staging sites, APIs, and business logic, and introduces Autonomous WAF in Enterprise closed beta to detect multi-request attack patterns over 10-minute windows.

23/12/2026 6 min Cloudflare Autonomous WAF Agentic Attacks

NOTE / 047

NEWS NOTE / FRONTIER MODELS

## [Claude Opus 5.6 and Sonnet 5.6: always-on thinking, API costs, and enterprise safeguards](<https://empv.it/en/research-notes/claude-opus-5-6-sonnet-5-6-always-on-thinking-safeguards/>)

Anthropic releases Claude Opus 5.6 and Sonnet 5.6 at the same per-token list prices as the 5.5 family, while making adaptive thinking mandatory, adding classifier fallbacks to earlier models, and keeping 30-day retention on self-serve Opus accounts.

22/12/2026 6 min Anthropic Claude Opus 5.6 Claude Sonnet 5.6

NOTE / 046

NEWS NOTE / MULTIMODAL SYSTEMS

## [GPT-Live-1.2 with full-duplex video: operational support, in-frame privacy, and traceability](<https://empv.it/en/research-notes/gpt-live-1-2-full-duplex-video-real-time-operations/>)

OpenAI releases GPT-Live-1.2 in ChatGPT and the OpenAI API with native full-duplex video over WebRTC at $0.07/min. Using it for field support and screen-shared workflows requires separating low-latency dialogue from backend delegation, masking sensitive elements in frame, and logging an auditable trail of instructions.

21/12/2026 5 min OpenAI GPT-Live-1.2 Full-Duplex Video

[1](<https://empv.it/en/research-notes/>) [2](<https://empv.it/en/research-notes/page/2/>) [3](<https://empv.it/en/research-notes/page/3/>) [4](<https://empv.it/en/research-notes/page/4/>) [5](<https://empv.it/en/research-notes/page/5/>) [6](<https://empv.it/en/research-notes/page/6/>) [Next](<https://empv.it/en/research-notes/page/2/>)
