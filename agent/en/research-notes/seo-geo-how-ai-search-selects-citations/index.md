Canonical: https://empv.it/en/research-notes/seo-geo-how-ai-search-selects-citations/
Language: en
Type: note
Last updated: 2026-10-19

EMPV / RESEARCH NOTES NOTE / 011

TECH NOTE / AI SEARCH

# SEO and GEO: how AI search engines choose sources to cite

A study of more than 468,000 citations examines how ChatGPT, Gemini and Perplexity select their sources. The findings highlight the role of retrieval, content relevance and prior brand knowledge.

Published 2026-10-19 · 3 min

SEO GEO AI Search AI citations

01 / The study

## Search rankings do not guarantee AI citations

On October 10, 2026, Mahe Chen and Nick Koudas published a [research paper](<https://arxiv.org/abs/2610.15033>) examining Generative Engine Optimization (GEO).

The study covers 158,099 AI-generated answers and 468,037 citations across two US commercial markets.

In the ChatGPT sample, retrieval information explains 32% of citation-count variation between pages on the same website. Observed page features explain 2.8%.

This does not mean content quality accounts for only 2.8% of citations. It shows that the retrieval process plays a substantial role in determining which documents become sources.

02 / How sources are selected

## One question can trigger several different searches

AI search engines can break a question into multiple searches, retrieve documents and select sources for the final answer. Google calls this process [query fan-out](<https://developers.google.com/search/docs/appearance/ai-features>).

In the experiments, ChatGPT retrieves an average of 26 pages per question and cites approximately three. When researchers repeated the same question on the same day, only 15% of cited pages overlapped on average.

Content still matters. Pages with titles and paragraphs that semantically match relevant questions are associated with more citations.

FAQ blocks, summary boxes and structured data show no robust advantage when pages from the same website are compared.

03 / Brand knowledge

## A company can be mentioned without a supporting citation

The researchers identified another factor: knowledge already present in the model.

In the dataset, 46% of brand mentions introduced by ChatGPT without being requested were unsupported by any cited page mentioning that brand.

A model may therefore name a company based on prior knowledge rather than retrieved evidence. For smaller, less familiar businesses, relevant documentation and third-party sources can play a more significant role.

04 / What this means for businesses

## SEO and GEO share a technical foundation

Search Engine Optimization (SEO) remains essential: accessible pages, useful content and clear internal links. [Google confirms](<https://developers.google.com/search/docs/appearance/ai-features>) that AI Overviews and AI Mode require no special optimization beyond established search practices.

GEO adds another question: how do AI systems retrieve and reference company information?

Documentation that clearly describes products, workflows, integrations and operational limitations gives retrieval systems more specific information than generic marketing claims.

Measurement tools are also changing. [Google Search Console](<https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports>) provides generative AI impression reporting, while [Bing Webmaster Tools](<https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/>) exposes citations and topic-level visibility.

The study is an observational preprint covering specific markets and model configurations. It does not establish a guaranteed technique for earning AI citations. It does, however, provide a useful distinction between available content, retrieved pages and sources actually cited.

EMPV / TAKEAWAY

Available content, retrieved pages and citations are three distinct layers of AI visibility.

[Research Notes](<https://empv.it/en/research-notes/>)
