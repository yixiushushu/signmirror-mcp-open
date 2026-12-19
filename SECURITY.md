# Security policy

## Local runtime boundary

The server makes zero external network requests, sends zero telemetry, and
performs zero persistence. Its tool schemas do not accept user question text;
it neither receives through a question field nor saves users' original divination
questions. Do not send question text in structural input fields.

Inputs and entropy traces exist in process memory and results are returned over
stdio. The MCP client, operating system, package manager, and linked website have
separate behavior and policies: clients may retain conversations or tool results.
Installing dependencies or using npx may access the network; this is outside the
server runtime. Canonical URLs in outputs are references, not fetched resources.

## Reporting vulnerabilities

Use the repository's GitHub Issues for non-sensitive security reports after the
repository is published. Never post secrets, personal data, or exploitable details
in public issues. For sensitive reports, consult the contact and privacy routes at
https://signmirror.com/en/legal/privacy and use a private channel identified there.
This document does not assert that GitHub Issues is private or that a dedicated
private vulnerability-reporting channel is enabled. No unverified security email
address is provided. If no private route is available, open a minimal public issue
requesting one without disclosing vulnerability details.

Include the affected version, environment, impact, and a minimal reproduction
without user questions or credentials. No response-time commitment is made.
