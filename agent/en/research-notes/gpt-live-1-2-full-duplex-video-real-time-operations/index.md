Canonical: https://empv.it/en/research-notes/gpt-live-1-2-full-duplex-video-real-time-operations/
Language: en
Type: note
Last updated: 2026-12-21

EMPV / RESEARCH NOTES NOTE / 046

NEWS NOTE / MULTIMODAL SYSTEMS

# GPT-Live-1.2 with full-duplex video: operational support, in-frame privacy, and traceability

OpenAI releases GPT-Live-1.2 in ChatGPT and the OpenAI API with native full-duplex video over WebRTC at $0.07/min. Using it for field support and screen-shared workflows requires separating low-latency dialogue from backend delegation, masking sensitive elements in frame, and logging an auditable trail of instructions.

Published 2026-12-21 · 5 min

OpenAI GPT-Live-1.2 Full-Duplex Video WebRTC Field Operations Privacy

01 / The release

## OpenAI adds native full-duplex video to ChatGPT and the API

On December 18, 2026, [OpenAI](<https://openai.com/index/introducing-gpt-live-1-2/>) released GPT-Live-1.2  across ChatGPT and the OpenAI API, adding native full-duplex video to its real-time voice architecture.

Where earlier GPT-Live models handled simultaneous listening and speaking over audio, GPT-Live-1.2 receives continuous camera video or screen sharing alongside the audio stream and can react while the user is still speaking.

In ChatGPT, GPT-Live-1.2 becomes the default voice model for Plus, Pro, Business, and Enterprise plans, with live camera and screen sharing on iOS and Android, plus voice integration in Codex and hardware calls.

Free and Go plans receive GPT-Live-1.2 Quip , which upgrades audio perception and instruction following over GPT-Live-1.1. The release also adds 15 new voices in ChatGPT (41 total across 11 languages) and 10 new voices in the API (40 total).

The announcement arrived two days after [Google DeepMind](<https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/>) introduced Gemini Live 1  and Gemini Live Duplex 1  on December 16, 2026, with continuous 1 FPS video and overlapping audio over its Live Interactions API.

Both releases point to the same transition: real-time audio-visual co-presence is moving from consumer mobile demos into programmable developer APIs.

02 / Architecture and API pricing

## WebRTC streaming, backend delegation, and per-second billing

In the OpenAI API, GPT-Live-1.2 runs over a single WebRTC  peer connection (/v1/live/sessions) carrying microphone audio and optional camera or screen-sharing video tracks. Callers can toggle video dynamically mid-session.

To tune conversational pacing and startup delay, OpenAI exposes speech\_eagerness (adjusting how quickly the model jumps in during pauses) and Instant Connect , which lets applications pre-establish the WebRTC handshake and SDP answer before the user presses start.

A key design constraint is that the frontend real-time model focuses on low-latency speech and vision rather than executing complex tools directly.

Work that requires database lookups, ERP queries, or multi-step reasoning is handed off via delegation : either Responses delegation  (an OpenAI-managed backend model and tool loop) or client delegation , where the company's own application harness executes tools and injects results back over WebRTC or a sideband channel.

API sessions are billed per second according to connection state: $0.05/min  (~$3.00/hour) for active audio-only, $0.07/min  (~$4.20/hour) for active audio plus video (an additional $0.02/min only while video is enabled), and $0.02/min  (~$1.20/hour) when a WebRTC session sits in standby with inference paused.

Any backend model calls or tool loops triggered via delegation are billed separately at standard token rates.

03 / Operational support and delegation

## Using GPT-Live-1.2 as a decoupled layer for field and screen support

For companies, the practical interest of full-duplex video is not assembling furniture or translating street signs, but real-time operational support : field maintenance, site inspections, guided equipment troubleshooting, and screen-shared onboarding on internal software or back-office forms.

An operator with hands occupied can show a control panel, an error code, or an ERP screen and interrupt the assistant mid-sentence without resetting context.

To make this reliable in production, the client delegation  boundary matters more than the voice layer itself. GPT-Live-1.2 should act strictly as the perceptual and conversational front end, while verified manuals, safety checklists, asset histories, and ticketing writes stay inside the company's backend.

When the model spots a component or hears a part number, it delegates the lookup to the enterprise backend and speaks back the grounded procedure rather than improvising from pre-training weights.

Controlling the pacing with speech\_eagerness and keeping video off until needed also makes operational sense. Leaving video on continuously during a 30-minute call adds cost and visual noise; toggling the camera only during visual inspection steps keeps the session closer to the $0.05/min audio baseline and reduces unnecessary frame transmission.

04 / In-frame privacy and traceability

## Managing accidental capture and building an audit trail

Streaming a live camera or desktop screen to a cloud endpoint changes the enterprise data boundary compared to text chat. Even with an opt-in camera toggle, a live feed in a plant, warehouse, or office inevitably captures bystanders, faces, employee badges, serial numbers, whiteboards, customer invoices, or unrelated browser tabs. Relying on user discipline alone is fragile.

Production deployments need client-side guardrails before frames enter the WebRTC encoder: push-to-show  camera activation instead of always-on streaming, window-scoped screen sharing rather than full-monitor capture, and on-device blurring or region-of-interest cropping where faces or sensitive documents appear.

Policies should also define which environments or work areas are excluded from cloud video streaming altogether.

The second gap is traceability . Spoken guidance over ephemeral video leaves no natural paper trail. If a technician follows a verbal instruction on an electrical cabinet or a back-office clerk updates a customer record based on what the model read on screen, the organization needs an audit trail: timestamped transcripts, key reference snapshots captured at the moment of an instruction, logs of every delegated backend tool call, and explicit operator confirmation on critical steps.

05 / Limitations and what remains to verify

## Retention policies, field bandwidth, and unverified grounding guarantees

Several enterprise requirements remain to be verified before moving beyond pilot tests. First, data retention and Zero Data Retention (ZDR) : while OpenAI offers enterprise ZDR frameworks for API workloads, teams must verify contractually how ZDR, abuse-monitoring exceptions, and regional data residency apply specifically to live WebRTC media tracks and sideband logs in the Live API.

Second, total session cost  can diverge from the $0.07/min headline rate. Heavy backend delegation to reasoning models, frequent RAG lookups, or keeping warm WebRTC sessions in standby at $0.02/min across a large support team can push unit economics well above simple per-minute estimates.

Third, network degradation in the field  is an underappreciated risk: WebRTC adapts bitrate under 4G/5G packet loss or basement dead zones, which can compress small labels, wire colors, or gauge readings into blurry frames without always signaling to the operator that visual reliability has dropped.

Finally, OpenAI's public announcement does not specify guaranteed minimum video resolution or frame rates for visual grounding, nor does it provide a turnkey enterprise compliance export linking video frames to spoken advice. Until those guarantees exist, high-stakes operational workflows still require human verification gates and custom logging on the client side.

Before introducing live video AI into field support or maintenance, teams should fit it into controlled [business process automation](<https://empv.it/en/business-process-automation/>), review oversight and privacy duties through [AI Act consulting](<https://empv.it/en/ai-act-consulting/>), and align technicians via practical [corporate AI training](<https://empv.it/en/ai-training-businesses/>).

EMPV / TAKEAWAY

GPT-Live-1.2 turns real-time audio-video co-presence into an API primitive priced at $0.07/min, making live visual assistance technically viable for maintenance, inspections, and screen-shared onboarding. In production, however, the model should stay a low-latency interface decoupled from backend systems via client delegation, wrapped with strict in-frame privacy controls and structured session logging.

[Research Notes](<https://empv.it/en/research-notes/>)
