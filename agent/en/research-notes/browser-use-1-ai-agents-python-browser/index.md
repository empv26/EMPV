Canonical: https://empv.it/en/research-notes/browser-use-1-ai-agents-python-browser/
Language: en
Type: note
Last updated: 2026-11-10

EMPV / RESEARCH NOTES NOTE / 020

TECH NOTE / AI AGENTS

# Browser Use 1.0 rebuilds web agents around Python and direct browser control

Version 1.0 replaces fixed actions and DOM serialization with Python in a persistent environment and direct CDP control. Its benchmarks suggest lower costs, but not a conclusive task-success advantage.

Published 2026-11-10 · 4 min

Browser Use AI agents Browser automation Python Chrome DevTools Protocol

01 / Architecture

## From fixed actions to generated Python

On November 10, 2026, [Browser Use released version 1.0](<https://github.com/browser-use/browser-use/releases/tag/1.0.0>), changing how its AI agents interact with web pages.

The library moves away from DOM serialization and a fixed action schema. Instead, the model generates Python code executed in a persistent REPL, keeping variables, objects and state available across steps.

Browser operations use the [Chrome DevTools Protocol (CDP)](<https://chromedevtools.github.io/devtools-protocol/>). According to the release notes, the rewrite removes 136,866 lines of code, approximately 80% of the previous library. A smaller codebase does not, by itself, establish greater reliability.

02 / Execution

## What changes for developers

An agent can combine Python instructions, persistent state and browser operations without selecting each step from a rigid set of commands. This increases flexibility while making controls over generated code, permissions and consequential actions more important.

Defaults have also changed: \`Browser()\` now uses Browser Use Cloud, while \`Browser('chromium')\` selects local execution. The default model is \`bu-fast\` through the Browser Use gateway, although other model providers can be configured.

The default step limit drops from 500 to 100, with a stated timeout of 1,700 seconds. The release includes structured outputs, uploads and downloads, secret redaction and domain restrictions. The [migration guide](<https://github.com/browser-use/browser-use/blob/main/MIGRATING.md>) documents compatibility changes for existing integrations.

03 / Benchmarks

## Lower cost and latency, less certain success gains

In the [BU Bench v2 results](<https://github.com/browser-use/browser-use/releases/tag/1.0.0>) accompanying the release, 60 tasks were each run three times. Browser Use 1.0 ultrafast achieved a 62.5% success rate, compared with 56.3% for Browser Use Pi.

Reported average cost was $0.070 per task versus $0.082, and average duration was 650 seconds versus 743. These figures describe the tested configurations and conditions, not every deployment.

A provider outage affected the comparison. After excluding provider errors, the reported success-rate gap narrowed to 1.1 percentage points, with an interval from -3.2 to +5.7: not a statistically significant difference. The default \`bu-fast\` model was not the model evaluated in this comparison.

04 / Implications

## Where it may help and what still needs testing

Browser agents can support enterprise workflows performed through web interfaces without suitable APIs: checking portals, retrieving information, filling forms and coordinating repetitive steps.

Dynamically generated code and direct browser access still require safeguards, including isolated sessions, least-privilege credentials, approval gates for irreversible actions and tests against changing page layouts.

Version 1.0 simplifies the framework architecture. Production suitability still depends on task-level reliability, error handling and the total cost of human oversight.

EMPV / TAKEAWAY

Browser Use 1.0 simplifies web-agent architecture with persistent Python and CDP; cost and speed improvements still need to be assessed alongside reliability and operational safeguards.

[Research Notes](<https://empv.it/en/research-notes/>)
