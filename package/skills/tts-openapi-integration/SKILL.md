---
name: tts-openapi-integration
description: Implement a TikTok Shop OpenAPI client and business calls with source-backed API versions, App permission packages, signing and merchant credentials. Use for building OpenAPI integration code. Do not use for merchant authorization-system development or one-off Testing Tool calls alone.
---

# OpenAPI Code Integration

Before live App/configuration work, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover supported operations and prepare only their required access; keep
public contract lookup and independent coding available without login.

Use this Skill to implement client and business code when the user wants to
integrate order, product or other TikTok Shop OpenAPIs into a project.
Delegate field/protocol-only questions to `tts-openapi-guide`, one-off Testing
Tool calls to `tts-testing-tool`, and merchant authorization systems to
`tts-merchant-authorization`.

## Workflow

1. Read the project's language, existing HTTP/SDK code, business entry points
   and configuration. Reuse the confirmed App, market, merchant and target
   capability. Identify required APIs by business step and retain user-pinned versions.
2. Read [Implementation and Sources](references/implementation.md). Use
   `tts-openapi-guide` to verify each API's applicable version, request/response
   and current signing protocol. Use `tts-knowledge-search` when conditions,
   permissions or error explanations are missing, or execution is blocked.
3. Create API and input/configuration tables covering the specific API, version,
   permission package, App, merchant Token, Shop/cipher, host, parameters and
   their sources. Query current status where possible. Missing values block
   only related execution; continue code preparation.
4. Implement credential resolution, request serialization and signing, the HTTP
   client, error handling and target business calls using the existing stack.
   Prefer mature SDKs/libraries verified as applicable. Do not duplicate
   authorization logic per API or force every resource into a Shop API model.
5. Delegate required App permission packages, IP allowlist and other actual
   configuration needs to `tts-app-manage`. Follow the
   [shared credential rules](../tts-open-toolkit/references/credential-handling.md)
   for Secret. Prefer obtaining/storing it through App details in a controlled
   program, or reuse configuration. Filtered CLI output does not prove it is missing.
6. Run verification and actual integration testing only with user permission.
   Business write calls must remain within the authorized scope. Deliver code,
   configuration sources, error recovery and unfinished items, with separate
   status for each stage.

## Delivery

- Actual method/path/version and official sources for each business step.
- This project's information acquisition/configuration table: API permission
  packages are configured in the App, Token comes from merchant authorization,
  and Secret comes from App details or protected configuration.
- Client and business implementation files, with applicable shop selection,
  pagination, timeout, rate-limit, error and write-idempotency handling.
- Separate implemented, configured and verified states, plus the next action.
  Testing Tool success does not prove this system's signing, credentials and
  business flow have run successfully.
