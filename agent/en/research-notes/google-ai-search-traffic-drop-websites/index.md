Canonical: https://empv.it/en/research-notes/google-ai-search-traffic-drop-websites/
Language: en
Type: note
Last updated: 2026-12-23

EMPV / RESEARCH NOTES NOTE / 049

NEWS NOTE / AI SEARCH

# Google Admits in a Deleted Post That AI Search Sends "Far Fewer People" to Websites

In a December 15 Google Cloud blog post later deleted with a 404 error, two Google representatives acknowledged that AI answer engines send "far fewer people" to source websites. Google retracted the piece as an "editorial lapse," highlighting a clear gap between Cloud CDN recommendations and official Google Search messaging.

Published 2026-12-23 · 5 min

Google AI Search AI Overviews SEO GEO Cloud CDN

01 / What happened

## A Google Cloud post states that the 25-year crawler contract is breaking

On December 15, 2026, the Google Cloud blog published a technical article titled "Is your website AI-crawler ready? How to optimize content so bots can read it," authored by Vinod Muralidhar (Group Product Manager for Cloud CDN) and Mike Hansen (Enterprise Customer Engineer). The post was first flagged by Search Engine Roundtable and reported on December 22 by [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>).

In the opening paragraphs, the authors stated directly that the 25-year contract between websites and crawlers is breaking . Under classic SEO (Search Engine Optimization), a bot indexed HTML, ranked pages against competitors, and handed a human ten blue links to click.

According to the excerpt preserved by [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>), AI answer engines work differently: they ingest page content directly, summarize it, and hand the user a single answer. The authors noted that "far fewer people"  click through to visit the cited sources, and that most websites were never designed for this pattern.

02 / Cloud vs. Search

## Why Google pulled the article and called it an editorial lapse

The deleted post was not a policy announcement from Google Search. It was an infrastructure pitch for Google Cloud CDN , aimed at helping site owners manage automated traffic from LLM (Large Language Model) crawlers and retrieval agents.

That context explains the internal contradiction. To justify edge optimization for AI bots, the Cloud team described the distribution shift bluntly, clashing with years of cautious messaging from Google's core Search division.

- The Cloud CDN pitch: The post advised operators to identify AI bots at the edge and serve lightweight, pre-rendered Markdown pages alongside curated index files such as llms.txt instead of heavy HTML and JavaScript shells.

- The deletion: Once the SEO and publishing communities circulated the admission, Google pulled the article and replaced the URL with an HTTP 404 page.

- Google's official retraction: A Google spokesperson told [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>) the post was an "editorial lapse" written by the Cloud Networking team for specific AI agent crawling use cases, framed too broadly, and not representative of official Google Search guidance.

- The Search division line: Google Search continues to maintain that it drives significant traffic to millions of websites and does not rely on llms.txt or separate Markdown endpoints for Search or AI Overviews.

03 / Implications for SMBs

## What changes for B2B lead generation and technical documentation

For Italian SMBs and B2B companies that rely on organic search for leads and technical documentation, the episode matters less for the corporate PR stumble and more for what it confirms about 2026 search behavior. When AI Overviews and conversational search answer routine questions directly on the results page, informational traffic stops behaving like a reliable lead funnel.

In practice, companies need to separate visibility in answers  from visits to the website  and adjust both measurement and page architecture accordingly:

- Move beyond raw organic sessions: Total clicks to top-of-funnel informational pages can drop even when brand visibility inside AI answers remains high. Track qualified inquiries, branded searches, and assisted conversions alongside traditional Search Console clicks.

- Prioritize clean HTML and explicit facts: If an AI crawler or search indexer cannot parse product specs, service boundaries, or pricing structures buried in heavy client-side scripts, the company risks disappearing from synthesized answers entirely.

- Build pages that a three-line summary cannot replace: Generic glossary posts are easily absorbed into an AI overview. Interactive calculators, downloadable technical sheets, verified case studies, and clear service workflows still give buyers a reason to click through.

- Keep GEO grounded in verifiable structure: Generative Engine Optimization (GEO) works best when entities, dates, technical specifications, and primary references are explicit in standard HTML, rather than relying on speculative llms.txt files.

04 / Limitations

## What the deleted post proves and what remains unverified

Treating a retracted Cloud marketing post as hard proof of a universal traffic collapse would overstate the evidence. The authors wrote from a Cloud networking perspective, not with access to Google Search's internal traffic ledger.

Before changing web architecture or reallocating SEO budgets, four concrete boundaries remain open for verification:

To measure how AI answer engines affect referral traffic and adapt content and acquisition workflows accordingly, EMPV works with teams on [AI consulting](<https://empv.it/en/ai-consulting/>) and [business process automation](<https://empv.it/en/business-process-automation/>).

- Deleted primary text: Because the December 15 Google Cloud post now returns 404, external analysis depends on excerpts archived and reported by Search Engine Roundtable and [The Verge](<https://www.theverge.com/tech/1060907/google-admits-ai-reducing-search-traffic-websites>).

- Qualitative claim, not internal telemetry: The phrase "far fewer people" is a qualitative observation. Google did not publish internal click-through rate (CTR) percentages, breakdowns by query type (informational versus transactional B2B), or country-level figures.

- No Search endorsement for llms.txt: Serving edge Markdown or llms.txt may reduce bandwidth for third-party AI agents, but it is not documented as a ranking or citation requirement for Google Search or AI Overviews.

- Uncertain conversion impact: Fewer clicks do not automatically equal fewer customers. Whether visitors who still click through convert at a higher rate depends on sector, offer complexity, and buyer intent, and must be measured per site rather than assumed.

EMPV / TAKEAWAY

The deleted Google Cloud post does not publish internal click-drop percentages, so it is not a quantitative benchmark. Still, it confirms in Google's own engineering language a structural shift that companies already observe in 2026: organic visibility is no longer equivalent to organic sessions, and corporate websites must track citations, lead quality, and machine-readable technical clarity alongside classic clicks.

[Research Notes](<https://empv.it/en/research-notes/>)
