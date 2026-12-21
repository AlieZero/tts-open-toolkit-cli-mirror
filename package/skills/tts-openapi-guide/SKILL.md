---
name: tts-openapi-guide
description: Verify TikTok Shop API/webhook contracts and guide integration code. Use for API integration, coding, signatures, Webhook/SPI or exact paths, versions and schemas. Use lifecycle guidance for cross-stage plans.
---

# TTS OpenAPI Guide

For live business/configuration work, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover before choosing execution and prepare only required access. Public
API contract questions and independent coding do not require login.

## Module Prerequisites

Coding alone requires confirming the feature and verifying the contract;
App or qualification approval is not a universal prerequisite. For actual API/callback integration testing,
check configuration, credentials, permissions and authorization for the target
interface. Shop integration also needs a usable shop and scenario materials;
new shops must first meet corresponding market review requirements. Missing
inputs block only dependent execution; continue implementation and preparation
that can proceed. Submit actual demonstrations for the applicable review afterwards.

Use this skill to answer exact TikTok Shop OpenAPI and webhook structure questions and avoid selecting a stale endpoint version.
For unpinned requests, prefer the newest applicable official API version and check official Partner Center docv2 for newer candidates.

## Code Development and Integration Testing

For implementation requests, confirm or reuse the target feature, APIs,
integration method and App/market. Verify contracts as described below, then
implement using the available coding capabilities. Include the application
logic, merchant authorization callbacks, signing and Webhook/SPI handling
actually required; do not stop at interface explanations.

- Inspect existing code/configuration; use `tts-app-manage` to configure permissions
  and callbacks required for the current implementation/execution. Match Redirect URL
  to the actual authorization callback. Missing App/configuration does not stop
  contract verification or feasible implementation.
- Follow `tts-open-toolkit`'s shared sensitive-return workflow: Agent uses only
  references/protected configuration. Store Secret by App, merchant Token by
  AppKey+SellerID and cipher by AppKey+ShopID. Prefer existing configuration/App
  details. Delegate missing Secret to `tts-app-manage`; prefer obtaining and
  saving it through App details using a supported controlled program. Use list only for
  multiple keys, rotation/status or history. Do not default to user page copying.
  Current detail/list CLI output filters plaintext values. That does not prove
  the credential was stored or that the backend has no Secret. The Agent does
  not read plaintext or invent retrieval/import commands. Server-side Testing
  Tool signing does not require a local Secret.
- Advance qualification review, App/configuration and sandbox preparation
  independently. Implement the parts that can proceed and record specific
  integration testing tasks awaiting inputs. Run local validation or actual integration testing
  only with corresponding user authorization; when tests are prohibited,
  retain unverified status and continue preparation.
- Produce actual integration demonstrations and materials, then use
  `tts-app-release` for applicable review and publication in user-selected
  markets. For an already live App, advance only this change's configuration,
  development, testing and any necessary rereview.
- Delegate a selected API call to `tts-testing-tool`: verify the actual API version
  and App permission package, reuse/prepare a matching Shop's private session,
  then preview and execute an explicitly authorized call. Default to `quick`;
  use `standard` for merchant authorization. Waiting on a page does not establish
  CLI credential readiness. This is development/integration work and does not
  require publishing the App first. Continue feasible code preparation while
  execution inputs are missing; do not make trial calls when tests are prohibited.

For protocol-only questions, use the contract workflow below; delegate
cross-stage planning to the [canonical developer lifecycle](../tts-open-toolkit/references/developer-lifecycle.md). Verify specific business
rules and execution syntax using knowledge sources and the installed version's help.

Return implementation files, separate evidence for local/simulated validation
and actual integration testing, sources, observation time and missing inputs.
Simulated responses do not establish actual API success or Webhook delivery.
Delay only execution/tests that depend on missing inputs and continue other
development; an integration demonstration request does not automatically
authorize publication.

## Evidence boundary

Use OAS for exact paths, methods, headers, field types, requiredness,
request/response structure and protocol enum values. Use `tts-knowledge-search`
when missing evidence concerns eligibility, business workflow conditions, state
consequences, applicability, error causes or remedies. A schema value does not
establish why a user's business state occurred.

Use `commands`/`help` for Toolkit CLI syntax and supported live business queries
for current account, seller or app state. For a business-only question, route to
knowledge retrieval without running OAS update/get. For a mixed question, resolve
unclear business conditions first, then verify the required contract; if the
concrete API is already known, start with OAS and retrieve missing business
explanations. Follow the retrieval conditions in `tts-knowledge-search`.

## Workflow

1. Read `references/oas-guide.md`.
2. If the request concerns webhooks, read `references/webhook-guide.md`. Use `references/webhooks/index.json` and the matching `references/webhooks/oas/<file>.yaml` for delivery payload, signature, and acknowledgement questions. Use `references/oas/paths/event.json` for webhook subscription management.
3. Define the requested business capability before comparing paths. Record any explicit method/path or version pin and any region, authorization, rollout, lifecycle, or workflow constraint.
4. For a normal request/response API, determine `<skills-root>` as the parent of this installed `tts-openapi-guide` directory. Run `tts_open_toolkit oas update --target <skills-root>` before selecting a current operation. Without OAuth this refreshes the Public Index; with the current OAuth profile it also includes visible Custom APIs. If the CLI or network is unavailable, continue with the bundled baseline and report that freshness could not be verified.
5. Inspect `references/oas/index.json`. Prefer its `apis[].api_id`, exact `api_name`, `latest_version`, and complete `available_versions` when present. Collect candidates that implement the requested capability and satisfy any explicit method/path or version pin.
6. Run one matching command before reading an exact request/response schema: `tts_open_toolkit oas get --api-id <id> [--version YYYYMM] --target <skills-root>`, `--api-name <exact-name>`, or `--path <resolved-path> --method <method>`. API-name candidates that only differ by case or partially match require an explicit user choice; never auto-select them.
7. Inspect the refreshed `references/oas/paths/<first_level_path>.json` operation. Toolkit revalidates visibility for every `oas get`; do not treat the local Index as authorization evidence.
8. Use `references/oas/documents.json` to map a bundled OAS operation to its official Partner Center document when a mapping exists. Of the 544 bundled operations, 306 have an exact official document mapping; the other 238 have no official API document and are listed in `oas_operations_without_document_list` without forged links — for those, keep using the OAS schema and search Partner Center docv2. Use `references/webhooks/documents.json` to map a webhook event type to its official document; 44 of the 49 bundled events are mapped and 5 are honestly recorded as missing. The document indexes contain metadata only and do not contain Markdown bodies.
9. Treat local OAS as a baseline, not proof that its newest entry is current. Before finalizing method and path, search official Partner Center docv2 by API name, endpoint, and module for newer candidate versions that may be absent from the Index.
10. Filter out candidates that do not satisfy the recorded constraints. Unless the user or a registered workflow pins an exact version, choose the highest six-digit version among the applicable official candidates.
11. Do not replace the requested capability with a semantically adjacent operation solely because its version is newer. For a multi-step workflow, apply version selection to each required capability without silently dropping, adding, reordering, or deduplicating steps.
12. If a newer official operation is missing from local OAS, use its official docv2 schema and report the OAS coverage gap. Do not silently fall back to an older familiar version.
13. Select an older version only for an explicit pin or a documented applicability constraint. State the reason and supporting source; if the constraint cannot be verified, report the uncertainty instead of guessing.
14. Do not infer fields, enum values, required flags, response shapes, webhook topics, or numeric-to-symbolic event mappings that are absent from the selected official schema.
15. When online docs are useful, use the `page_url` from `documents.json` or build the URL as `https://partner.tiktokshop.com/docv2/page/{document_path}`.
16. To read a PC document body with the current OAuth profile, use `tts_open_toolkit document get --document-id <document_path> --json` and read `body.data.content`. The workspace defaults to `3`; use `--workspace-id` to select another known workspace. On an installed release without this command, `node scripts/documents.mjs download <document_path>` remains the public detail fallback. Neither path stores bodies in the bundled skill or npm package. Use `node scripts/documents.mjs search <query>` to find documents by title, method/path, or document_path. For semantic integration or troubleshooting lookup and returned Feishu links, use `tts-knowledge-search`; keep exact API schema verification in steps 4–7.
17. If OAS and docv2 differ, state the difference clearly and use the current official docv2 operation for the final answer.

## Output Shape

```text
API:
Requested capability:
Source checked:
Candidate versions:
Selected version and reason:
Older-version exception:
Method and path:
Required headers:
Query/path parameters:
Request body:
Response:
OAS coverage gap:
Unresolved gaps:
Fallback docs:
Online doc URL:
```

For webhook questions, also include:

```text
Webhook event:
Subscription operation:
Delivery OAS:
Signature verification:
Payload and required fields:
Acknowledgement behavior:
Retry or policy gap:
```

## References

- `references/oas-guide.md` explains how to search and read the split OAS references.
- `references/oas/index.json` maps first-level API paths to split OAS files and, after `oas update`, records API IDs plus all available versions.
- `references/oas/paths/*.json` contains split OAS paths; `oas get` atomically refreshes one server-authorized operation in place.
- `references/oas/documents.json` maps 306 of the 544 bundled OAS operations to their official Partner Center document; the 238 operations without an official API document are listed in `oas_operations_without_document_list` without forged links (metadata only, no Markdown body).
- `references/webhook-guide.md` explains subscription, delivery, signature, acknowledgement, and source boundaries.
- `references/webhooks/index.json` maps public webhook event types and names to individual OpenAPI 3.1.1 YAML files.
- `references/webhooks/oas/*.yaml` contains one sanitized public delivery contract per webhook event.
- `references/webhooks/documents.json` maps 44 of the 49 bundled webhook event types to their official Partner Center document; the 5 unmapped events are listed as missing without forged links (metadata only, no Markdown body).
- `scripts/documents.mjs` searches bundled document indexes and downloads official Markdown on demand from the public detail API.
