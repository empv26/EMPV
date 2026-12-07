# EMPV public MCP — candidate, NOT deployed

Standalone Node 24 service, official MCP SDK v1.29.0 (stateless Streamable HTTP). Source: https://empv.it/agent/index.json and only its exact canonical public JSON documents. No CRM, credentials, LLM, private files, write operations or external user-provided fetch destinations. Cache catalog for 60 seconds; new published pages become visible on refresh; documents fetched live. Fail closed on bad source. No prompt/body logging.

## Local / CI

Build the production fixture from the repository root with VITE_SITE_ORIGIN=https://empv.it and VITE_SITE_BASE_PATH empty, then npm install --prefix mcp and npm test --prefix mcp. Tests use actual generated files via injected fetch and an official MCP client over loopback. npm start --prefix mcp binds 127.0.0.1:8787.

## Deployment gate (not performed)

On the existing EMPV server, use an isolated unprivileged user/container, Node 24, pinned dependencies and generated lockfile after CI, and a TLS reverse proxy for mcp.empv.it. Forward only /mcp and /healthz to loopback:8787, preserve public Host, buffer requests, enforce max request size 64 KiB, request timeout and per-IP rate limits, disable body/query logging. Do not expose port 8787 or mount any private files or credentials. Verify DNS ownership, TLS and allowed Origin/Host. Healthz is liveness only; verify catalog and real tool calls externally. Deployment needs access to VPS and DNS; GitHub Pages cannot host a running MCP service.

Only after external verification: add the endpoint to the existing IT/EN Agent Mode and llms.txt, publish a Registry entry under a verified EMPV namespace, and document manual client connection. No claim of automatic discovery. No SaaS or ChatGPT directory submission in this phase.

Rollback: disable the dedicated reverse proxy route and stop the process; static website unaffected.

Public profile routes: /enrico/ and /michele/ are explicitly allowlisted as Italian businessCard records. Other records must have their matching locale prefix. Both document representation URLs must match the canonical path exactly; URL normalization aliases, external origins, and unknown paths are rejected. Regression tests exercise the real profile documents and malicious catalog records.
