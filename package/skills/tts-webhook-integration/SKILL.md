---
name: tts-webhook-integration
description: Implement TikTok Shop Webhook receivers with source-backed App permissions, callback URL and event subscriptions, signature verification and reliable event processing. Use for building Webhook integration code. Do not use for delivery-log queries or SPI callbacks alone.
---

# Webhook Code Integration

Before live App/subscription work, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover supported operations and prepare only their required access; keep
public contract lookup and independent coding available without login.

Use this Skill to implement a receiver and App configuration instructions for
platform event reception, callback signature verification and event-driven
business logic. Delegate delivery-log-only queries to `tts-log-diagnose`.
Handle SPI using its separate request/response contract in `tts-openapi-guide`.

## Workflow

1. Read the project's HTTP framework, gateway/body parser, database/queue and
   existing event handling. Reuse the App and target events. Continue independent
   coding when callback deployment or event configuration is missing.
2. Read [Implementation and Sources](references/implementation.md), then
   `tts-openapi-guide`'s Webhook guide, event index and target event YAML.
   If current subscription eligibility, permissions, retry policy or errors
   are unclear, use `tts-knowledge-search` to search for and read applicable sources.
3. Present an itemized source/configuration table: App, Secret, callback URL,
   subscribable events, permission packages, subscribed events, payload,
   signature and ACK. Default to the user's App configuration request.
   Do not substitute shop `/event/...` APIs for App subscriptions.
4. Implement raw-body preservation, signature verification, schema validation,
   durable event acceptance, idempotency and asynchronous business processing.
   Provide applicable handling for duplicates, out-of-order delivery, failures
   and event version changes.
5. Delegate configuration to `tts-app-manage`: use `app webhook save` for the
   App Webhook URL and `app webhook subscription update` for events. Configure
   related permission packages in the App according to actual status. First
   list this App's specific changes, respect existing authorization and write
   contracts, and read back after saving. Generating code does not authorize
   changes to a real App.
6. Run verification/actual integration testing only with user permission.
   Record URL saved, subscribed, event received, signature verified and
   business processing completed separately; no single step completes the flow.

## Delivery

- Receiver, signature verification, event persistence/consumption and business
  processing implementation files.
- Event contracts and sources; specific App permission, Webhook URL and
  subscription configuration tasks.
- ACK, idempotency, failure recovery and required authorization invalidation handling.
- Current implementation/configuration/verification states and the next action,
  retaining unverified official policy gaps.

Manage Secret by App and reuse the shared credential rules. Redirect URL
configures merchant authorization callbacks; Webhook URL configures event
delivery. They cannot replace each other.
