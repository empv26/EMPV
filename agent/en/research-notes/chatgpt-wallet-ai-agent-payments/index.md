Canonical: https://empv.it/en/research-notes/chatgpt-wallet-ai-agent-payments/
Language: en
Type: note
Last updated: 2026-11-16

EMPV / RESEARCH NOTES NOTE / 022

NEWS NOTE / AI COMMERCE

# ChatGPT Wallet: AI agents can make purchases, but payments remain under user control

OpenAI is introducing an agent payment system developed with Visa, Mastercard and American Express. Every transaction still requires user authorization, while businesses need to make websites and fraud systems ready for purchases initiated by agents.

Published 2026-11-16 · 4 min

OpenAI ChatGPT Wallet Agentic Commerce Payments E-commerce

01 / The payment

## The agent reaches checkout without seeing the card details

On November 13, 2026, [OpenAI introduced ChatGPT Wallet](<https://openai.com/index/introducing-chatgpt-wallet/>), a system that lets agents complete online purchases on a user's behalf. The launch is being developed with American Express, Mastercard and Visa.

The user adds a card to Wallet once. When the agent reaches checkout, it presents the merchant, items, total and selected card. The user then authorizes the transaction with a security check, such as Face ID or a fingerprint scan.

The payment network generates a token: a substitute credential containing a card number, security code and expiration date. It can be used to process the transaction without exposing the user's actual card details to the agent or the merchant. The charge is made to the card selected by the user.

02 / User control

## Every purchase still requires explicit approval

In the initial release, the agent can reach the payment step but cannot authorize it on its own. The user reviews the details and confirms each individual transaction through the required device security check.

OpenAI says existing card rewards and protections for eligible disputes remain in place. The commercial relationship stays between the customer and the merchant: pricing, fulfillment, returns and customer service remain the seller's responsibility.

OpenAI also describes a possible next step: delegated purchases within predefined spending limits, categories or time periods. This is presented as a future capability, not a feature available in the initial release.

03 / Business requirements

## Existing checkout flows can remain, but access and fraud controls need attention

According to OpenAI's [Commerce Partner Playbook](<https://developers.openai.com/commerce/guides/overview>), ChatGPT Wallet is designed to work with existing web checkout flows. A separate payment system or Wallet-specific integration is not required.

The first area to check is website access. CDNs, firewalls and security tools may unintentionally block the browser used by an agent. OpenAI points to Web Bot Auth as a way to recognize verified requests and recommends reviewing rules that filter automated traffic.

The second area is fraud prevention. Payment tokens work with existing checkout flows, but risk systems may interpret an agent-initiated session as unusual activity and decline a legitimate transaction. OpenAI is working with fraud providers and payment processors to improve recognition of these purchases.

04 / Data and integrations

## Accurate catalogs and agent-accessible tools reduce friction

To help agents find accurate products and terms, OpenAI recommends keeping business profile information up to date and, for retail businesses, providing feeds containing products, prices and availability.

Businesses can also expose capabilities through plugins and WebMCP tools, for example to check availability, manage a cart or trigger other actions in existing systems. These integrations expand what an agent can do, but are separate from using a standard web checkout.

The practical priority is to keep product information, prices, availability and commercial terms consistent, while ensuring that the website, checkout and risk controls do not prevent an agent-initiated purchase.

05 / Availability and limitations

## The rollout starts in the US, and approval does not guarantee a completed order

At launch, ChatGPT Wallet is gradually rolling out through Dots to ChatGPT Pro users aged 18 or older in the United States, with an eligible US-issued card and a US billing address. It is not generally available and has not been extended to Italy.

OpenAI's documentation also notes that some websites may not support purchases made by agents. Approving a payment does not confirm that an order has been placed: users should check the merchant's confirmation after checkout.

For businesses, Wallet is an early step toward agent-led purchases, but reliability still depends on familiar e-commerce requirements: website accessibility, accurate data, checkout compatibility and fraud-system decisions.

EMPV / TAKEAWAY

ChatGPT Wallet brings agents to the payment step, but every purchase still requires user authorization. For businesses, readiness is mainly about product data, website access, checkout and fraud systems.

[Research Notes](<https://empv.it/en/research-notes/>)
