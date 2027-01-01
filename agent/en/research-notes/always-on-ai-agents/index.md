Canonical: https://empv.it/en/research-notes/always-on-ai-agents/
Language: en
Type: note
Last updated: 2026-12-11

EMPV / RESEARCH NOTES NOTE / 038

SYSTEMS NOTE / AI AGENTS

# Dots, Muse, Grok Bot and Claude Duet: the race for always-on AI agents

OpenAI, Meta, Anthropic, Google and xAI are introducing assistants capable of working while their users are away. OpenClaw and Hermes Agent offer an open-source alternative.

Published 2026-12-11 · 6 min

AI agents Dots Muse Grok Bot Claude Duet Gemini OpenClaw Hermes Agent

01 / Announcements

## A new category of assistants

On December 2, [OpenAI](<https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/>) expanded Dots to Plus subscribers and extended availability across Europe. On December 7, [Meta](<https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/>) introduced Muse in the European Union. On December 9, Google announced the global expansion of its business agent, followed by Anthropic taking Claude Duet out of research preview on December 10.

These announcements concern assistants capable of retaining context, using external applications and advancing tasks over time without necessarily waiting for another message.

02 / Dots

## OpenAI Dots

Introduced at DevDay in September, [OpenAI Dots](<https://chatgpt.com/features/dots/>) are personal assistants equipped with a cloud execution environment. They can use ChatGPT memory, access authorized applications and coordinate activities through ChatGPT Work and Codex. Users can assign ongoing responsibilities, including monitoring communications, following projects and preparing documents.

The [December 2 update](<https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/>) extended access across Plus, Pro, Business Standard and Business Premium, including the European Economic Area. Dots is enabled by default on Enterprise. Users can reach their dot through multiple channels, while certain features, such as purchases through ChatGPT Wallet, remain geographically restricted.

03 / Muse

## Meta Muse

[Meta Muse](<https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/>) takes an approach primarily focused on everyday life. It has a virtual cloud computer and can interact with websites, connected applications and commercial services. It is also accessible through WhatsApp.

Meta has introduced Spaces, personalized environments Muse can build and maintain, such as family calendars, expense trackers and personal project boards. Since December 7, Muse has been available to adults in the EU, with free access and optional subscriptions.

According to Meta, information stored within Muse’s virtual environment is not shared with its advertising systems. Important actions, including purchases and sending emails, require user approval.

04 / Grok

## Grok Bot

With [Grok Bot](<https://x.ai/news/introducing-grok-bot>), introduced on August 11, xAI proposes a working environment built around multiple specialized agents. Users can assign separate responsibilities to individual Bots and allow them to communicate, including through group conversations.

One agent can handle sales research, another documentation and a third coordination. Bots can learn procedures by observing how users perform tasks, retaining them as reusable routines. Their shared cloud environment provides access to browsers, terminals and external applications.

The beta launch included several Grok and Cursor plans. Availability of individual features in Italy still requires confirmation.

05 / Duet

## Claude Duet

On December 10, [Anthropic](<https://claude.com/resources/articles/claude-duet-waitlist-lifted>) announced that Claude Duet was leaving research preview. Duet is a proactive assistant designed for professional work. It can consult authorized email, calendars and applications, identify outstanding tasks and prepare updates, documents or analyses.

It uses its own cloud environment and can coordinate projects and Claude Code sessions. Users can observe its remote browser and intervene directly during execution. Anthropic has also worked to reduce unnecessary approval requests during routine operations.

Despite expansion to more than 150 countries, standard access through individual and Team plans remains unavailable in the European Economic Area, the United Kingdom and Switzerland.

06 / Gemini

## Google Gemini: from personal assistants to Workspace

Google is pursuing two distinct approaches. [Gemini Spark](<https://blog.google/innovation-and-ai/products/gemini-app/gemini-spark-updates-july-2026/>) was introduced as an always-on personal agent designed to manage digital tasks and use connected services. Availability in the European Economic Area remains restricted.

On December 9, Google announced the global expansion of its [Gemini agent for business](<https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent>), with a phased rollout and deeper integration into Workspace applications. Gmail, Docs, Sheets, Slides and Chat become environments for delegating and supervising tasks across multiple tools.

Google has also introduced specialized agents called minis and administrative tools for managing permissions, usage and organizational policies. This approach benefits from integration with the information infrastructure that organizations already use.

07 / Open source

## OpenClaw and Hermes Agent: the open-source alternative

[OpenClaw](<https://github.com/openclaw/openclaw>) uses a gateway that can be installed on a computer or server. This component connects AI models, tools and communication channels such as WhatsApp, Telegram, Discord and Slack. The system supports persistent sessions, memory, scheduled automations and different model configurations.

[Hermes Agent](<https://github.com/NousResearch/hermes-agent>), developed by Nous Research, places particular emphasis on memory and procedural learning. It can retain information across sessions, create reusable skills from completed tasks and refine those skills over time. This form of learning concerns the agent’s memory and operational instructions rather than necessarily modifying the underlying AI model’s weights.

On December 9, [Google launched a pilot](<https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/>) allowing eligible individual AI Ultra subscribers to use Gemini 4 models directly within third-party applications, including OpenClaw and Hermes Agent. The initial pilot runs through January 9, 2027.

Self-hosting an agent provides control over its infrastructure, but does not guarantee that all processing takes place locally. If the underlying model is accessed through a cloud API, some information is still transmitted to its provider. See also [on-premise vs cloud AI](<https://empv.it/en/research-notes/ai-on-premise-vs-cloud-when-it-makes-sense/>).

08 / Business

## What changes for businesses

A persistent agent combines several components: an AI model, memory, operational tools, an execution environment and a permission management system. Consider a sales inquiry. An agent could monitor incoming email, identify a new request, retrieve CRM information, prepare a proposal and remind the account manager to follow up with the customer.

To perform these activities correctly, it must understand company procedures, distinguish current information from outdated records and know which operations it is authorized to perform independently. Integration quality, exception handling and the ability to inspect completed actions also determine whether the system works reliably.

09 / Security

## Autonomy, security and responsibility

An agent with access to email, documents and business software has a considerably broader operational surface than a conventional chatbot. External content may contain malicious instructions designed to manipulate its behavior through a technique known as prompt injection.

Permissions should therefore be limited to necessary activities. Irreversible, financial and particularly sensitive operations require appropriate controls, while activity logs and interruption mechanisms help operators understand or stop ongoing work.

Self-hosted infrastructure transfers some of these responsibilities to the system operator. [OpenClaw’s security documentation](<https://docs.openclaw.ai/gateway/security>) warns that a single gateway should not automatically be treated as an isolated environment for mutually untrusted users.

10 / Comparison

## A new category of software

These products share the objective of extending AI assistance beyond individual conversations, but differ in how they organize execution. OpenAI and Meta emphasize personal assistance. Anthropic and Google focus on professional work and integration with business applications. Grok Bot introduces teams of specialized agents, while OpenClaw and Hermes Agent provide greater freedom over infrastructure and model selection.

The capabilities described here are documented by their respective developers. They do not constitute an independent comparative assessment of product reliability. EMPV has not conducted direct comparative tests.

Before approving always-on AI agents on business systems, organizations should establish permissions, oversight and staff guidelines through [AI consulting](<https://empv.it/en/ai-consulting/>), [AI Act consulting](<https://empv.it/en/ai-act-consulting/>) and [corporate AI training](<https://empv.it/en/ai-training-businesses/>).

EMPV / TAKEAWAY

For businesses, a useful measure will be whether an agent can complete a process correctly, at a sustainable cost and with proportionate supervision.

[Research Notes](<https://empv.it/en/research-notes/>)
