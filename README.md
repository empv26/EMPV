# EMPV

**EMPV** develops custom digital systems, software, automation and applied AI, starting from real business workflows and operating constraints.

Bilingual editorial portfolio by **Enrico Peruffo** and **Michele Valleri**, based in Bergamo, Italy.

**Official website:** [EMPV — Italiano](https://empv.it/it/) · [EMPV — English](https://empv.it/en/)

## What we do

The website presents EMPV's operational areas, starting with **EMPV Discovery** as the initial process-mapping method:

1. **EMPV Discovery** — understand workflows, tools, responsibilities and priorities before designing solutions.
2. **Custom software & ERP modules** — build applications and operating layers around real workflows. [Italiano](https://empv.it/it/sviluppo-software-su-misura/) · [English](https://empv.it/en/custom-software-development/).
3. **Process automation & integrations** — connect existing ERPs, spreadsheets, email and operational tools. [Italiano](https://empv.it/it/automazione-processi-aziendali/) · [English](https://empv.it/en/business-process-automation/).
4. **AI consulting for business** — assess feasibility, risks and ROI before building AI workflows. [Italiano](https://empv.it/it/consulenza-intelligenza-artificiale/) · [English](https://empv.it/en/ai-consulting/).
5. **Private & on-premise AI** — evaluate local open-weight models, hardware sizing and hybrid routing. [Italiano](https://empv.it/it/intelligenza-artificiale-locale-aziende/) · [English](https://empv.it/en/local-ai-for-businesses/).
6. **AI Act consulting and compliance** — assessment, risk evaluation, documentation, training, implementation and ongoing support. [Italiano](https://empv.it/it/consulenza-ai-act/) · [English](https://empv.it/en/ai-act-consulting/).
7. **Corporate AI training** — role-based practical training for leadership and operational teams. [Italiano](https://empv.it/it/formazione-ai-aziendale/) · [English](https://empv.it/en/corporate-ai-training/).

[What we do (EN)](https://empv.it/en/what-we-do/) · [Cosa facciamo (IT)](https://empv.it/it/cosa-facciamo/)

## Open repositories

- [empv26/eu-ai-act-pmi-checklist](https://github.com/empv26/eu-ai-act-pmi-checklist) — bilingual (IT/EN) EU AI Act operational self-assessment checklist, AI system inventory CSV and Art. 4 literacy tracker for SMEs.
- [empv26/local-llm-enterprise-eval](https://github.com/empv26/local-llm-enterprise-eval) — zero-dependency Python evaluation harness and engineering matrix to benchmark local/on-premise LLMs against cloud baselines.

## Selected work

These public project descriptions document different operational contexts, without implying that the same solution or outcomes apply to every business:

- [Job and installation operating system](https://empv.it/en/projects/commesse-posa/)
- [Operations platform for a psychology practice](https://empv.it/en/projects/psicologia-operations/)
- [Operations platform for a pet facility](https://empv.it/en/projects/pet-resort-operations/)
- [Request qualification and quoting system](https://empv.it/en/projects/richieste-preventivi/)

[Projects index](https://empv.it/en/projects/)

## Research and technical notes

[AI Lab](https://empv.it/en/lab/) covers applied research directions and prototypes; it remains separate from commercial services.

[Research Notes](https://empv.it/en/research-notes/) present source-led technical reporting, with explicit context and limits rather than unsupported claims.

## Stack and local development

React, TypeScript, Vite, Motion, Lucide React and project-owned CSS.

```bash
npm install
npm run dev
```

```bash
npm run build
```

The production website is built as static prerendered IT/EN pages from `main` and deployed through GitHub Pages. SEO metadata, canonical URLs, hreflang and sitemaps are generated as part of the build.

**Development constraints:** consult [AGENTS.md](AGENTS.md), the editorial guidance in `docs/` and the current code before making changes. The approved homepage Hero, Team photos, Glass Cards, Customize effects and Optical Glass footer must not be redesigned incidentally.

## Agent-ready content (read-only)

The SEO build exports public prerendered main content as Markdown and JSON, without a second database. See `/llms.txt`, `/agent/index.json`, and the bilingual Agent Mode pages (`/agent/it/`, `/agent/en/`) on the deployed site. The catalog links each page to its canonical URL and representations. Legal/noindex routes and the separately maintained presentation are outside this export. UI controls are not executable in the export. A standalone read-only public MCP server is live at `https://mcp.empv.it/mcp` (Streamable HTTP), reading only the public catalog and authorized documents; clients must be configured manually and AI assistants do not automatically discover or use it. See [docs/AGENT_READY.md](docs/AGENT_READY.md) and [mcp/README.md](mcp/README.md).

## Contact

For project enquiries, use the contact options on the [official EMPV site](https://empv.it/it/).
