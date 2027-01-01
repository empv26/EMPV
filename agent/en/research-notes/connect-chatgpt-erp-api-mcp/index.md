Canonical: https://empv.it/en/research-notes/connect-chatgpt-erp-api-mcp/
Language: en
Type: note
Last updated: 2026-10-19

EMPV / RESEARCH NOTES NOTE / 012

TECH NOTE / AI INTEGRATION

# How to connect ChatGPT to an ERP system: APIs, MCP and security

Connecting ChatGPT to an ERP or CRM system makes it possible to query business data and prepare operations using natural language. APIs and Model Context Protocol provide the integration layer, while access rights and changes must remain under the business system's control.

Published 2026-10-19 · 3 min

ChatGPT ERP MCP API integration Security

01 / The integration

## ChatGPT can work with an existing ERP system

Connecting ChatGPT to an ERP or CRM does not necessarily require replacing the software a company already uses.

An integration can enable users to check orders, retrieve inventory information, look up customer records or prepare document drafts.

In 2026, OpenAI supports [custom MCP servers in ChatGPT](<https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt>). Write actions depend on workspace permissions and server configuration; custom server connections are available to Business and Enterprise/Edu workspaces.

[Odoo 20 also documents an MCP server](<https://www.odoo.com/documentation/20.0/applications/productivity/ai/mcp_server.html>) for connecting AI clients to its ERP environment.

However, the availability of a connector does not mean every business operation is automatically supported or safe.

02 / How it works

## APIs and MCP serve different purposes

APIs allow applications to retrieve or modify information through interfaces provided by business software.

Model Context Protocol (MCP) is a standard for exposing tools to AI assistants. An MCP server can call an ERP's existing APIs while enforcing the required permissions.

Consider a request: “Check order 125 and confirm whether the products are available.”

In a system designed for this task, ChatGPT requests a tool call, the server retrieves authorized information and returns structured data. The model then uses that result to prepare its answer.

There is also another approach for building an independent business application: using the [OpenAI API with function calling](<https://developers.openai.com/api/docs/guides/function-calling>), where the application's backend executes the requested operations.

MCP and function calling are different integration mechanisms, although they can address similar use cases.

03 / Security

## Reading an order and changing it require different permissions

An integration should separate read-only tools from actions that modify records or produce financial consequences.

Checking an order's status is different from confirming it. Preparing a quotation draft is different from sending it to a customer.

[OpenAI's MCP server documentation](<https://developers.openai.com/plugins/build/mcp-server>) requires authorization checks on the server for every request, rather than relying on the model to decide what users can access.

Sensitive workflows also need identity verification, limited permissions, input validation, audit logs and approval before consequential actions.

Prompt injection is another concern. Malicious instructions embedded in retrieved content can attempt to influence the assistant's behavior.

Restricting available tools and avoiding unrestricted database access helps reduce that risk.

04 / When integration makes sense

## Start with one workflow, not the entire ERP

For a small or medium-sized company, an initial integration might cover only order-status queries, inventory lookups or quotation drafts that require human review.

Before implementation, the team should verify available APIs, data exposure, access controls and the handling of errors and duplicate requests.

If the existing ERP lacks suitable interfaces, MCP alone will not solve that limitation.

We explored this boundary in our Research Note on [when to integrate an ERP instead of replacing it](<https://empv.it/en/research-notes/integrating-an-erp-without-replacing-it/>).

A carefully designed integration gives AI access to specific business functions while keeping the ERP responsible for authoritative data and operational rules. Reviewing available interfaces is therefore a key step in [custom software development and integration](<https://empv.it/en/custom-software-development/>).

To scope a first ERP workflow—separating read-only queries from permissioned actions over APIs or MCP—EMPV designs [business process automation](<https://empv.it/en/business-process-automation/>) integrations that keep authorization and audit controls inside the existing system.

EMPV / TAKEAWAY

AI can use ERP functions, but access control, approvals and data integrity must remain enforced by the business system.

[Research Notes](<https://empv.it/en/research-notes/>)
