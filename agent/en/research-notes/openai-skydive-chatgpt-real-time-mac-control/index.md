Canonical: https://empv.it/en/research-notes/openai-skydive-chatgpt-real-time-mac-control/
Language: en
Type: note
Last updated: 2026-12-15

EMPV / RESEARCH NOTES NOTE / 041

NEWS NOTE / AGENTS

# OpenAI Skydive: ChatGPT controls macOS in real time over a live video feed

Powered by GPT-6.1 Terra, the new ChatGPT macOS interface replaces screenshot loops with continuous screen streaming. What changes for enterprise automation and what risks remain open.

Published 2026-12-15 · 4 min

OpenAI Skydive GPT-6.1 Terra Computer Use macOS AI Agents

01 / The release

## What Skydive is and where it is available

On December 14, 2026, [OpenAI](<https://openai.com/index/meet-skydive/>) introduced Skydive, a new interface inside the ChatGPT desktop app for macOS that lets the model see and operate a user's computer in real time. Users can issue typed or voice instructions while ChatGPT clicks, types, navigates native applications, edits files, and works inside the browser.

Alongside direct input control, Skydive can draw overlays and annotations on top of the screen to indicate what it is doing during a session. Rollout starts on macOS for Business Premium accounts globally and for ChatGPT Pro users outside the European Economic Area (EEA), the United Kingdom, and Switzerland. Support for Windows and for Pro users in those European regions is announced for a later date.

02 / Architecture

## From screenshot loops to a continuous video feed

According to OpenAI and reporting by [The Verge](<https://www.theverge.com/ai-artificial-intelligence/1055846/openai-skydive-chatgpt-computer-use>), Skydive runs on GPT-6.1 Terra, a model from the GPT-6 family tuned for visual reasoning and desktop interaction. The main architectural shift is how the model observes the machine: instead of capturing a sequence of individual screenshots, waiting for inference, and issuing one action at a time, GPT-6.1 Terra ingests a continuous live video feed of the desktop while processing voice input directly.

This streaming loop cuts the dead time that made earlier computer-use agents slow to supervise in practice. Rather than waiting minutes to see whether an agent clicked the wrong button inside a remote sandbox, the user watches actions unfold live on the local screen and intervenes when needed.

- Speed claims: OpenAI reports speeds over 10× higher than previous ChatGPT computer-use capabilities, with action response times 17× faster in default mode (and up to 26× in fastest mode) compared to screenshot-based execution on GPT-6.1 Terra.

- OSWorld 2.1 benchmark: on this desktop-agent evaluation suite, OpenAI states that Skydive matches the accuracy of its prior computer-use setup while reducing average task completion time from roughly 11 minutes to about 2 minutes.

- Live supervision: users can redirect the agent by voice or text mid-task and halt execution immediately by moving the mouse, pressing Escape twice, or clicking Stop.

03 / Operational implications

## When it makes sense versus APIs, MCP, and RPA

For engineering teams and companies, the key question is where real-time local computer use fits alongside existing automation layers. Wherever reliable APIs or Model Context Protocol (MCP) connectors exist, structured integrations remain faster, deterministic, easier to audit, and controllable through scoped credentials.

Skydive targets a different operational gap: legacy desktop applications, internal tools without APIs, and cross-application workflows where writing and maintaining Robotic Process Automation (RPA) scripts costs more than having an operator guide an agent live. Moving from cloud sandboxes and browser-only agents to the user's workstation turns the model into a supervised execution layer rather than an unattended background job.

04 / Limitations

## Desktop permissions, error rates, and open questions

Operating directly on a live workstation lowers friction for the user, but it also concentrates operational and security risk. Because the agent inherits the active desktop session, a misinterpreted instruction or an unexpected pop-up can affect live files, emails, or production interfaces before an operator reacts.

Before considering pilots in a business environment, four technical and governance points remain to be verified directly.

Desktop agents with continuous screen access require explicit staff boundaries and risk governance, combining practical [corporate AI training](<https://empv.it/en/ai-training-businesses/>) with [AI Act consulting](<https://empv.it/en/ai-act-consulting/>).

- Real-world error rates: speed gains and OSWorld 2.1 numbers come from OpenAI's internal evaluations; independent testing is needed on dense enterprise UIs, slow remote sessions, and multi-window workflows.

- Permission surface: Skydive requires macOS system-level permissions to view the screen and control input inside the user's authenticated session, without the isolation of a cloud sandbox. OpenAI itself advises users to monitor actions closely before sending messages or touching sensitive data.

- Data governance and compliance: streaming a live video feed of a corporate desktop to external inference servers raises data-minimization and privacy questions, underscored by the initial exclusion of Pro users in the EEA, UK, and Switzerland.

- Costs and platform gaps: token consumption, rate limits under sustained daily use, and audit logging on Business Premium are not yet documented in detail, and the lack of Windows support excludes a large share of corporate fleets.

EMPV / TAKEAWAY

Skydive lowers the latency barrier of desktop computer use by moving from screenshot loops to live video streaming. For companies, it is worth evaluating as supervised assistance on software without APIs, while structured APIs and MCP remain preferable wherever reliability, auditability, and strict permission boundaries are required.

[Research Notes](<https://empv.it/en/research-notes/>)
