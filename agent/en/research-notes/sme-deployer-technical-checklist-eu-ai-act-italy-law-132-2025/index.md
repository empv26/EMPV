Canonical: https://empv.it/en/research-notes/sme-deployer-technical-checklist-eu-ai-act-italy-law-132-2025/
Language: en
Type: note
Last updated: 2026-12-31

EMPV / RESEARCH NOTES NOTE / 055

FIELD NOTE / AI GOVERNANCE

# EU AI Act and Italy's Law 132/2025: A Technical Checklist for SME Deployers

The AI Act, the 2026 Digital Omnibus and Italy's Law 132/2025: AI literacy requires appropriate measures, while disclosure, workplace notice and human decision authority depend on role and use. Four engineering artifacts help SMEs document workflows and distinguish current duties from future deadlines.

Published 2026-12-31 · 6 min

EU AI Act Law 132/2025 AI Governance Shadow AI SMEs AgID & ACN

01 / Where the rules stand

## What is already active and what moved to December 2027

By the end of 2026, Italian SMEs using AI tools operate under two overlapping layers: the European [AI Act (Regulation (EU) 2024/1689)](<https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689>) and Italy's [Law 23 September 2025, n. 132](<https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2025;132>), published in the Official Gazette on 25 September 2025 and in force since 10 October 2025.

In July 2026, the EU adopted [Regulation (EU) 2026/1744](<https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R1744>), postponing Annex III high-risk obligations to 2 December 2027, subject to applicable classifications and transitional provisions. That delay does not suspend duties already applicable or separate Italian workplace protections.

On the national side, Article 20 of Law 132/2025 and the 2026 implementing decrees split governance between AgID  (innovation promotion, conformity assessment notifications, sandboxes) and ACN  (market surveillance, inspections, sanctions, and cybersecurity), while keeping sectoral authorities and the Italian Data Protection Authority in their domains.

- 2 February 2025 (active): Article 5 prohibitions and Article 4 became applicable. As amended in 2026, Article 4 requires providers and deployers to take measures supporting AI literacy of staff and others operating or using the systems on their behalf, tailored to knowledge, experience and context; it does not prescribe a specific course or certificate.

- 10 October 2025 (active): Italy's Law 132/2025 enters into force. Article 11 refers workplace notices to the conditions and procedures in Article 1-bis of Legislative Decree 152/1997; Article 12 establishes an observatory. The law also covers regulated professional services (Art. 13), unlawful deepfake dissemination (Art. 612-quater of the Criminal Code), and national authorities (Art. 20).

- 2 August 2026 (active): Article 50 of the AI Act applies; transparency measures depend on the provider or deployer role and the relevant conditions of use. See the [Commission guidelines](<https://eur-lex.europa.eu/eli/C/2026/6005/oj/eng>).

- 23 October 2026 (active): [Legislative Decree 179/2026](<https://www.gazzettaufficiale.it/eli/id/2026/10/08/26G00200/sg>) enters into force. [Article 41](<https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00200&art.dataPubblicazioneGazzetta=2026-10-08&art.flagTipoArticolo=0&art.idArticolo=41&art.idGruppo=10&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1>) reserves covered final employment decisions, including performance evaluations and disciplinary measures, to a natural person with effective and independent authority. Candidate search and screening are excluded from that definition of final hiring decisions, not from all applicable rules.

- 2 December 2027 (upcoming): Annex III high-risk AI obligations (including Article 26 deployer duties) apply; for high-risk systems linked to Annex I products the date is 2 August 2028, subject to applicable conditions and transitions. Italian protections already in force are not deferred.

02 / The deployer perimeter

## Why SME compliance breaks down without engineering artifacts

An SME using third-party AI systems under its authority in a professional context normally acts as a deployer . Its role may change if it develops, markets or modifies a system in circumstances covered by the AI Act, including Article 25.

Knowing which tools are in use helps IT and management work with compliance specialists to establish whether and how workplace notices or Article 50 transparency measures apply.

Treating compliance as a pure document exercise leaves a gap between what the policy states and how data moves through browsers, SaaS connectors, and internal scripts. Closing that gap requires concrete technical artifacts.

- Hidden AI inside existing SaaS: CRM, ERP, helpdesk, and office suites regularly enable generative features through silent updates without a new procurement ticket.

- Shadow AI at the browser edge: Staff paste customer data, contracts, or source code into personal accounts on external web apps that IT never approved.

- Opaque data retention: Terms and settings can differ between personal accounts, enterprise plans and APIs; verify the actual product and contract.

- Missing operational evidence: Where a workflow calls for records, traceability or oversight, the absence of evidence makes it harder to demonstrate that controls are in place.

03 / The technical checklist

## Four technical artifacts to build and keep updated

Rather than building heavy governance portals, an SME can start with four practical artifacts  maintained alongside existing IT documentation. They are not four universal legal mandates: their necessity and depth depend on role, risk and data processing.

Each artifact maps directly to an operational control that IT managers, CTOs, or external systems integrators can inspect and update quarterly as vendors ship new features.

The fourth is also relevant today for employment workflows covered by Italy's Article 41; for specific EU high-risk obligations, consider the applicable dates and conditions.

Practical example: for an assistant that reads a quotation request and suggests an ERP item code, record the source document, proposed code and reviewer decision with a timestamp, without keeping every prompt. This is a useful technical control, distinct from the specific rules for employment decisions.

- 1. AI and Shadow AI registry: Start with SaaS billing, IT inventories and discussions with departments. Record owner, vendor, feature, purpose and potential impact on HR, credit or customers. Before analyzing SSO logs, browser extensions or DNS/proxy traffic, assess privacy, workplace-monitoring rules, necessity and minimization with the appropriate specialists.

- 2. Data-flow and contract-tier map: Document what enters each tool and where it is processed. Verify actual retention, data residency and training-use terms. Provide evidence for GDPR assessment and, where required, a DPIA.

- 3. Transparency and disclosure controls: Distinguish provider obligations (such as AI-interaction notices and marking generated content where required) from deployer disclosures in the specific Article 50 cases. For employment, check Article 11 of Law 132/2025, Article 1-bis of Legislative Decree 152/1997 and Article 41 of Legislative Decree 179/2026, where applicable.

- 4. Audit logging and human-oversight gates: For employment decisions covered by Article 41, ensure an effective human final decision, not a rubber stamp. For high-risk systems, Article 26 governs oversight and retention of automatically generated logs under the deployer's control, where applicable; it does not require immutable storage of every prompt and output. Design proportionate records, restricted access, defined retention and intervention procedures.

04 / Division of labor

## Where technical work stops and legal counsel begins

A common mistake in SMEs is asking an IT manager to interpret statutory exceptions, or asking a lawyer to audit API retention flags and browser traffic. Neither role can replace the other.

In our work on [AI Act technical advisory](<https://empv.it/it/consulenza-ai-act/>), the fastest progress comes when engineering delivers clean system evidence first, so legal counsel and the DPO can classify real workflows instead of hypothetical ones.

Separating technical fact-finding from legal opinion helps make work more predictable, with configurations and controls reviewed when systems or use cases change.

- Engineering and IT own: System discovery, Shadow AI detection, API and SaaS configuration, access control, PII minimization, technical logging, model version tracking, and practical tool-specific training sessions for Art. 4 AI literacy.

- Legal, privacy and relevant business roles: Support risk classification, GDPR legal bases and any required DPIA, contracts, notices and applicable duties. The responsible organization retains accountability for decisions; the DPO performs its advisory and monitoring role.

- Shared handoff artifact: A single structured inventory sheet (spreadsheet or Git-tracked YAML/CSV) where IT updates technical facts and legal counsel records risk tier, required notices, and sign-off dates.

05 / Limitations

## What remains uncertain and what to verify next

Regulatory compliance in AI is a moving target even after the main statutes are enacted. Several implementation details remain open at the end of 2026 and should be tracked before over-engineering internal controls.

SMEs should focus now on durable engineering hygiene—knowing what runs, controlling where data goes, and logging critical decisions—because those fundamentals hold regardless of how secondary guidelines evolve.

- Harmonized standards still in flight: Detailed European technical standards (CEN-CENELEC) for high-risk systems are still maturing ahead of the 2 December 2027 Annex III deadline.

- Enforcement and workplace protections: Legislative Decree 179/2026 addresses several implementation aspects, including worker protections. Verify applicable measures and, for systems influencing work organization, pace or safety, also assess Article 42 with the appropriate workplace specialists.

- SME relief scope requires legal check: Regulation (EU) 2026/1744 extended some administrative simplifications to small mid-caps, but whether a specific workflow qualifies for reduced obligations must be confirmed with legal counsel.

- Scope of this note: This Field Note covers technical and architectural preparation only; it is not legal advice and does not substitute formal review against official texts on [Normattiva](<https://www.normattiva.it/>) and EUR-Lex.

EMPV / TAKEAWAY

The postponement of EU Annex III high-risk obligations to 2 December 2027 does not suspend duties already applicable: measures supporting AI literacy, transparency depending on role and use and, in covered Italian cases, workplace notices and final employment decisions reserved to a person with effective authority. An AI registry, data map, disclosure controls and proportionate logs help build a verifiable picture with the appropriate specialists.

[Research Notes](<https://empv.it/en/research-notes/>)
