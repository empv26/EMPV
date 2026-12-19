Canonical: https://empv.it/en/research-notes/gemini-4-live-voice-agents-latency-cost/
Language: en
Type: note
Last updated: 2026-12-03

EMPV / RESEARCH NOTES NOTE / 031

TECH NOTE / AI AGENTS

# Gemini 4 Live: latency and costs for voice agents

Google updates its real-time speech models. Reported performance and API rates inform voice-agent design, but do not measure the cost or latency of the complete system.

Published 2026-12-03 · 3 min

Gemini 4 Live Voice agents Contact centers Audio APIs

01 / Model

## Voice response latency

On December 2, [Google](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/>) introduced Gemini 4 Live and Gemini 4 Live Translate. Google reports 390 milliseconds to initial audio for Live, more than three times faster than its previous generation. This does not necessarily include the complete telephone path from audio transport to the response perceived by the caller.

The model offers configurable reasoning levels and can begin speaking while a tool request is still processing. On Tau Voice v2, Google reports 79.6% with high reasoning, compared with 65.1% for the previous generation.

02 / Integration

## From conversation to business software

The [model card](<https://deepmind.google/models/model-cards/gemini-4-audio/>) lists audio, image, video and text inputs with up to 128K tokens of context. The model is available via API; Google describes developer access at launch as preview and announces Gemini for business availability for a later date.

In a contact center, checking an order status requires authorized access to business software. The model can handle the conversation, but the application must validate identity, permissions, returned data and escalation to an operator. A quick acknowledgment does not mean that the action has completed.

03 / Cost

## Audio processing rates

Google's [API pricing](<https://ai.google.dev/gemini-api/docs/pricing#gemini-4-live>), consulted on December 3, lists paid-tier rates of $3 per million input audio tokens and $12 per million output audio tokens. The published equivalents are approximately $0.005 and $0.018 per minute of audio respectively.

Call cost depends on the tokens actually billed, session length and additional operations. Telephony, infrastructure, external tools and exception handling are separate costs. Model rates are not a turnkey contact-center price.

04 / Evaluation

## What to measure before business deployment

Translate is a separate model from Live: Google reports speech translation across more than 70 languages. Language coverage alone does not establish reliability on technical terms, names, product codes or noisy calls.

The model card identifies possible incorrect answers, slowness and timeouts. Before automating real calls, measure end-to-end latency, successful task completion, human escalations, cost per completed case and data handling. EMPV has not yet conducted these tests.

EMPV / TAKEAWAY

Speech model speed is one component of a contact center. Operational results also depend on tools, telephony and handling requests that cannot be completed automatically.

[Research Notes](<https://empv.it/en/research-notes/>)
