Canonical: https://empv.it/en/research-notes/openai-anthropic-post-quantum-cryptography/
Language: en
Type: note
Last updated: 2026-12-09

EMPV / RESEARCH NOTES NOTE / 037

SYSTEMS NOTE / SECURITY

# OpenAI and Anthropic accelerate the transition to post-quantum cryptography

Both companies are bringing their own migration forward to the first half of 2027. The reported weaknesses do not affect NIST's post-quantum standards: for businesses, the first step is to inventory cryptographic dependencies.

Published 2026-12-09 · 4 min

OpenAI Anthropic Post-quantum cryptography NIST Cybersecurity

01 / Announcement

## Migration moves forward to 2027

On December 5, 2026, [OpenAI](<https://openai.com/index/joint-statement-recent-advances-cryptography/>) and [Anthropic](<https://www.anthropic.com/news/joint-statement-cryptography>) reported that their researchers had separately identified mathematical weaknesses in some cryptographic systems used on the internet while testing unreleased models. Both informed the US government and say they are bringing their own migration forward to the first half of 2027, prioritizing critical systems.

The announcement follows a [December 2 joint statement](<https://openai.com/index/joint-statement-post-quantum-cryptography/>) also signed by Amazon, Apple, Cloudflare, Google, Meta, Microsoft and Oracle in support of faster adoption. The [NSA advisory](<https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/>) issued that day specifically addresses US national security systems.

02 / Evidence

## What remains unknown about the weaknesses

According to the joint statement, the findings do not affect NIST's post-quantum standards or pose an immediate public threat. They are separate from Anthropic's recent lattice cryptography research. The companies have not released the methods or precise discovery timeline and are strengthening model safeguards.

The statement therefore does not identify which specific algorithms are affected or establish the cost of a practical attack. It does not show that RSA, ECC or all HTTPS connections are compromised. The confirmed operational development is the change in migration plans.

03 / Standards

## What post-quantum cryptography changes

Post-quantum cryptography (PQC) encompasses algorithms designed to resist adversaries with quantum computers and can run on conventional hardware. In 2024, [NIST approved three standards](<https://csrc.nist.gov/News/2024/postquantum-cryptography-fips-approved/>): FIPS 203 (ML-KEM) for establishing shared keys, and FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) for digital signatures.

These functions are not interchangeable: establishing a key for an encrypted connection and verifying a software update signature require different mechanisms. Adoption depends on protocol, library and device support. Signature and cryptographic message sizes can differ from earlier systems, affecting compatibility and performance.

04 / Migration

## Where businesses can start

The [October 2026 NIST guidance](<https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography>) describes a transition involving the entire supply chain. Before choosing new algorithms, identify where certificates, VPNs, TLS, code signatures, encrypted backups and authentication systems are used, distinguishing internally managed components from those operated by suppliers.

Priorities depend on how long data must remain confidential, system exposure and upgrade lead times. The risk of collecting encrypted data now and decrypting it later makes long-lived sensitive information particularly relevant. For example, an ERP accessed through a VPN also depends on the cryptographic capabilities and versions of the devices terminating that connection.

An operational plan should include interoperability checks, staged updates and recovery procedures. Crypto-agility means being able to replace cryptographic mechanisms without rebuilding the entire system. Even in [on-premise AI infrastructure](<https://empv.it/en/research-notes/ai-on-premise-vs-cloud-when-it-makes-sense/>), access and connections remain part of the problem. The companies' announced schedule is not a general legal deadline for Italian SMEs.

Inventorying cryptographic dependencies and AI vendors is part of managing technical and regulatory risk for production systems; EMPV supports organizations in this mapping through [AI Act consulting](<https://empv.it/en/ai-act-consulting/>).

EMPV / TAKEAWAY

The findings disclosed on December 5 accelerate migration but do not establish a widespread cryptographic compromise. Inventory, prioritization and compatibility are the first steps in preparing business systems.

[Research Notes](<https://empv.it/en/research-notes/>)
