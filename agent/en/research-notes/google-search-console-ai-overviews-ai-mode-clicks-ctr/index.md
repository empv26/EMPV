Canonical: https://empv.it/en/research-notes/google-search-console-ai-overviews-ai-mode-clicks-ctr/
Language: en
Type: note
Last updated: 2026-12-27

EMPV / RESEARCH NOTES NOTE / 053

NEWS NOTE / AI SEARCH

# Google Search Console Adds Clicks and CTR for AI Overviews and AI Mode: What It Actually Measures

Starting December 1, 2026, Google brings clicks, average CTR, query groups, and impression share for AI answers into Search Console and its API, alongside global Favorites and Search Profiles. AI search traffic is finally measurable first-party, though AI Overviews and AI Mode remain bundled and individual queries stay hidden.

Published 2026-12-27 · 5 min

Google Search Console AI Overviews AI Mode SEO Analytics

01 / What happened

## From impressions-only to clicks and CTR in AI Search

On December 1, 2026, [Google](<https://blog.google/products-and-platforms/products/search/discovery-updates-insights/>) announced a broad update to Google Search Console and its audience tools in a post signed by Mrinalini Loew, General Manager of the Google Search Ecosystem. The headline change is the addition of clicks and average click-through rate (CTR)  for generative AI features across Search and Discover.

Until this release, Search Console's generative AI reporting (introduced earlier in 2026) exposed impressions only. Site owners could see that their pages were cited inside AI Overviews or AI Mode, but had to rely on third-party panels or indirect traffic drops to guess whether those citations produced visits.

The release arrives shortly after the broader traffic debate we covered in Research Note #049. Alongside measurement, Google also introduced a consolidated cross-platform performance dashboard (web, social, and video), launched Favorites , and opened Search Profiles  globally.

- Generative AI clicks and CTR: Added to Search Console Performance reports for Search (AI Overviews and AI Mode) and Discover, moving beyond impressions-only visibility.

- AI query groups and impression share: Introduced inside Search Console Insights to cluster semantically similar AI prompts and estimate how often a site is linked.

- Favorites and global Search Profiles: Preferred Sources and Discover Follows merge into Favorites, while Search Profiles expand worldwide for eligible publishers and creators.

02 / How the new metrics work

## UI filters, API scope, and topic-level visibility

In the Search Console interface, the new metrics appear under Performance &gt; Search results via the Generative AI  filter, with a parallel view for Discover. Teams can slice clicks, impressions, and CTR by page, country, device, and date.

Programmatic access matters just as much for engineering and analytics teams. With scope: "generativeAi" in the Search Analytics API, organizations can backfill data from May 18, 2026 directly into BigQuery or internal BI tables without manual CSV exports.

To address privacy constraints on long, conversational AI prompts, Google withholds individual query strings in the generative AI view. Instead, AI query groups  and AI impression share  provide topic-level visibility inside Search Console Insights.

- No double-counting: Generative AI clicks and impressions are already included in overall Web totals. Treating them as additive inflates traffic; they must be read as a subtotal or share of Web performance.

- Search Analytics API support: The searchanalytics.query endpoint adds an optional scope parameter (overall by default, or generativeAi) across web, webMultimodal, and discover search types, with historical data back to May 18, 2026 .

- AI query groups: Inside Search Console Insights, a dedicated Generative AI card groups conversational prompts into top, trending up, and trending down topics instead of listing individual queries.

- Five-band impression share: For query groups above 100 impressions , Search Console shows the share of eligible AI responses linking to the site in 20-point bands (0-20%, 20-40%, 40-60%, 60-80%, 80-100%).

03 / Operational impact for B2B and SMEs

## First-party measurement and audience retention

The timing of first-party AI metrics coincides with tighter limits on external scraping. As noted in the [GoEpps December roundup](<https://www.goepps.com/blog/decembers-digital-marketing-must-knows-google-search-console-updates-ai-overview-insights-and-spam-prevention>), on December 16, 2026 Google began requiring signed-out desktop users to log in to view results beyond page three, disrupting third-party rank trackers on positions 31-100.

For B2B companies and SMEs, this shifts reporting priority back to first-party Search Console data. Instead of debating whether an organic dip comes from ranking losses or SERP synthesis, teams can now separate classic Web traffic (overall minus generativeAi) from AI-mediated clicks at the URL level.

Pages with high AI impressions and near-zero AI clicks indicate that Google is extracting the answer directly without prompting a visit. Those pages either need stronger conversion hooks—such as calculators, downloadable specs, or proprietary benchmarks—or should be reclassified as brand awareness rather than lead generation.

- Unified loyalty signal: Favorites merges Search Preferred Sources and Discover Follows into one user list, migrating existing choices automatically across Top Stories, Discover, and AI Search.

- Global Search Profiles: Previously limited to test markets such as the US, Canada, India, and Brazil, Search Profiles now roll out worldwide for eligible creators and publishers to showcase articles, videos, and social posts.

- Page-level KPI split: Compare classic Web CTR against generativeAi CTR on the same landing page, then pair that with CRM or analytics conversions rather than optimizing for raw impressions.

04 / Limitations and open questions

## Bundled surfaces, coarse bands, and unverified benchmarks

While the update closes a major blind spot, the data model still leaves key analytical questions unanswered. Most importantly, AI Overviews  and AI Mode  are merged under a single generative AI umbrella, even though user intent and click behavior differ sharply between a quick SERP summary and a multi-turn chat.

Similarly, Google's claim that half of sites with daily AI impressions achieve a higher CTR in AI features should be read as an aggregate source claim, not a baseline for every site. High-volume publishers or commercial brands behave differently from informational B2B blogs, which remain exposed to zero-click summaries.

Finally, teams in Italy should verify property-by-property when Search Console Insights query groups activate and whether their domains meet Search Profiles eligibility criteria before building recurring executive reports around them.

- AI Overviews and AI Mode remain bundled: Neither the UI nor scope: "generativeAi" distinguishes a click from a standard SERP AI Overview box from a click inside an interactive AI Mode session.

- No individual queries or average position: Under the generative AI scope, query-level breakdowns and average position are unavailable; reporting is restricted to page, country, device, and date.

- Low-volume blind spots: The &gt;100 impressions threshold and coarse 20-point impression share bands reduce usefulness for niche B2B domains with modest search demand.

- Unsegmented CTR claim: Google states that roughly 50% of sites with daily AI impressions see higher CTR from AI features than from traditional search overall, but provides no breakdown by vertical or query intent.

- Rollout and eligibility gaps: Query groups are rolling out gradually from December 1, 2026, and Search Profiles target eligible publishers and creators, leaving unclear how much practical value they offer standard corporate sites in Italy and Europe.

EMPV / TAKEAWAY

Google Search Console finally turns AI Search traffic from guesswork into first-party telemetry, complete with API access (scope: "generativeAi") back to May 18, 2026. The practical move for B2B teams is to treat AI clicks as a subtotal of Web traffic, audit high-impression/low-click URLs, and account for the fact that AI Overviews and AI Mode remain bundled without query-level detail.

[Research Notes](<https://empv.it/en/research-notes/>)
