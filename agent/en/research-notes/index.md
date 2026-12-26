Canonical: https://empv.it/en/research-notes/
Language: en
Type: notesIndex
Last updated: 2026-12-25

EMPV / RESEARCH NOTES

# Notes on systems, AI and operations.

Technical and operational notes on what we build, test and learn: architectures, automation, local AI, integrations and product decisions.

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

NOTE / 045

NEWS NOTE / AI INFRASTRUCTURE

## [Mistral 5 Nano and Flash: open-weight MoE models with a 1M-token context](<https://empv.it/en/research-notes/mistral-5-nano-flash-open-weight-efficiency/>)

Mistral AI and NVIDIA release preview checkpoints of Mistral 5 Nano (95B total, 7B active) and Flash (422B total, 24B active): multimodal sparse MoE models with a 1-million-token context window, strong cyber-defense scores, low API rates, and a modified open-weight license capped at $1B in annual revenue.

18/12/2026 5 min Mistral AI Mistral 5 NVIDIA

NOTE / 044

NEWS NOTE / AI INFRASTRUCTURE

## [NVIDIA Auto-Ontology: giving AI analytics agents certified business context](<https://empv.it/en/research-notes/nvidia-auto-ontology-business-context-ai-agents/>)

NVIDIA releases Auto-Ontology under Apache 2.0: an open-source framework that drafts semantic layers from database metadata, lets domain experts certify business metrics, and serves them to analytics agents via MCP, REST, and CLI.

18/12/2026 5 min NVIDIA Auto-Ontology AI Agents

NOTE / 043

TECH NOTE / AI INFRASTRUCTURE

## [Gemini Decision 2: multimodal classification and micro-decisions without text generation](<https://empv.it/en/research-notes/gemini-decision-2-multimodal-decisions-without-text/>)

Google DeepMind's new decision model evaluates up to 1,000 typed questions across text, images, audio, video, and PDFs in a single forward pass up to 262,144 tokens, returning calibrated probabilities at $0.10 per million input tokens.

16/12/2026 5 min Google DeepMind Gemini Decision 2 Decision Models

NOTE / 042

NEWS NOTE / AI INFRASTRUCTURE

## [NVIDIA Nemotron 3.5 Decision: an open 8B model for AI agent decisions in 18 ms](<https://empv.it/en/research-notes/nvidia-nemotron-3-5-decision-8b-ai-agent-decisions/>)

Instead of generating prose, NVIDIA's new open-weight 8B model evaluates state, question, and closed options in a single forward pass to return explicit probabilities. How it works and what it changes for production agent architectures.

15/12/2026 4 min NVIDIA Nemotron 3.5 Decision AI Agents

[1](<https://empv.it/en/research-notes/>) [2](<https://empv.it/en/research-notes/page/2/>) [3](<https://empv.it/en/research-notes/page/3/>) [4](<https://empv.it/en/research-notes/page/4/>) [5](<https://empv.it/en/research-notes/page/5/>) [6](<https://empv.it/en/research-notes/page/6/>) [Next](<https://empv.it/en/research-notes/page/2/>)
