# EMPV public MCP — read-only (live)

Standalone Node 24 service, official MCP SDK v1.29.0 (stateless Streamable HTTP).
- Public endpoint: `https://mcp.empv.it/mcp` (`POST`, JSON-RPC / Streamable HTTP, read-only, no authentication required for public content).
- Liveness endpoint: `https://mcp.empv.it/healthz` (`GET`).
- Source: `https://empv.it/agent/index.json` and only its exact canonical public JSON documents. No CRM, credentials, LLM, private files, write operations or external user-provided fetch destinations. Catalog is cached for 60 seconds; newly published pages and Research Notes become visible automatically on refresh without reinstalling or restarting MCP; documents are fetched live. Fail closed on bad source. No prompt/body/query logging.

## Tools (read-only)

- `get_company` — official EMPV homepage (IT/EN), FAQ and public contact references.
- `get_services` — list and search official EMPV service pages.
- `search_projects` — search public project descriptions.
- `search_research` — search published Research Notes (IT/EN).
- `search_public_content` — search across all categories in the public catalog.
- `get_document` — read full document by exact canonical URL returned by search.

Clients must configure `https://mcp.empv.it/mcp` manually. AI assistants do not automatically discover or use this server.

## Local / CI

Build the production fixture from the repository root with `VITE_SITE_ORIGIN=https://empv.it` and `VITE_SITE_BASE_PATH` empty, then run `npm ci --prefix mcp --no-audit --no-fund` and `npm test --prefix mcp`. Tests use actual generated files via injected fetch and an official MCP client over loopback. `npm start --prefix mcp` binds `127.0.0.1:8787`.

## Production deployment (existing EMPV VPS)

Deployed in `/opt/empv/mcp/` on the existing EMPV server (zero additional infrastructure cost) as an isolated, unprivileged Docker Compose stack (`empv-mcp-app` running Node 24 as UID 1000 + `empv-mcp-proxy` running nginx as UID 101, both `read_only`, `cap_drop: ALL`, `no-new-privileges`, `restart: unless-stopped`).
- Internal binding strictly on `127.0.0.1:8787` (never exposed externally).
- Routed via existing `vps-traefik` with automatic Let's Encrypt HTTPS for `mcp.empv.it` (`HTTP -> HTTPS 308`).
- Enforces request buffering, 64 KiB max body size, per-IP and global rate limits, strict timeouts, Host/Origin allowlist, and operational logs without query strings or request bodies.
- MCP Registry listing, ChatGPT directory submission and SaaS are explicitly out of scope for this phase.

## Rollback

```bash
cd /opt/empv/mcp
docker compose down
```

Removes the containers, Traefik route for `mcp.empv.it` and local `127.0.0.1:8787` binding immediately; the static website `https://empv.it` and all other VPS services remain unaffected.

Public profile routes: `/enrico/` and `/michele/` are explicitly allowlisted as Italian `businessCard` records. Other records must have their matching locale prefix. Both document representation URLs must match the canonical path exactly; URL normalization aliases, external origins, and unknown paths are rejected. Regression tests exercise the real profile documents and malicious catalog records.
