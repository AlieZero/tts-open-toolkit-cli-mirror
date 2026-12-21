---
name: tts-merchant-authorization
description: Implement TikTok Shop merchant authorization callbacks, token storage and refresh, and seller-to-shop bindings with source-backed App configuration. Use for building a merchant authorization system. Do not use for Toolkit OAuth login or authorization-record queries alone.
---

# Merchant Authorization Integration

Before live App/configuration work, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support and prepare Toolkit access as needed. Merchant consent is
a separate required human step; independent coding does not require login.

Use this Skill to implement project code and configuration instructions when
the user wants merchants to authorize their system, authorization callbacks,
Token management or multi-shop bindings. Delegate queries of existing
authorization records to `tts-authorization-manage` and Toolkit login to
`tts-open-toolkit`.

## Workflow

Follow the [task completion rules](../tts-open-toolkit/references/task-completion.md).
Complete the parts that can be queried, configured or implemented first.
Prefer retrieving Secret through App details in a controlled program; do not
default to asking the user to copy it from a page. The merchant performs only
the necessary authorization confirmation. On their return, continue callback
handling, Token storage and shop binding. Opening the authorization page does
not complete the authorization flow.

1. Read the project's existing login, tenant, callback, database and credential
   management code. Reuse the selected App, site and integration method. Query
   available App/authorization status before asking for necessary choices that
   cannot be obtained. For coding alone, do not require login or wait for
   qualification/App review.
2. Read [Implementation and Sources](references/implementation.md) and the
   [shared credential rules](../tts-open-toolkit/references/credential-handling.md).
   Verify the current merchant authorization protocol through
   `tts-openapi-guide`. For business restrictions or blocked execution, use
   `tts-knowledge-search` to search for and read applicable sources.
3. Present an input table for this project: information, source, App
   configuration entry, code usage location and current status. Keep App Key,
   App Secret, merchant Token, SellerID, ShopID and shop_cipher separate.
   Specific Token endpoints, fields and expiry units require current official
   sources.
4. Use the implementation reference to separate authorization initiation,
   callback handling, protected storage, shop binding, refresh and recovery
   from invalid authorization into tasks, then implement the requested code.
   Missing Secret, callback deployment or merchant authorization blocks only
   execution that depends on it; continue independent implementation.
5. Configure Redirect URL in App settings. API/event permissions are determined
   by App permissions and the corresponding official contract. Delegate
   configuration changes to `tts-app-manage`. Explain the specific App, old
   value, new value and impact first, and reuse existing authorization for the
   action. Writing code does not authorize changes to a real App.
6. Run appropriate checks and authorization integration testing only when the
   user permits verification. When testing is prohibited, retain an unverified
   status. Record web authorization completed, Token stored under controlled
   handling and shop bindings ready as separate states.

## Delivery

- Implementation files and this project's authorization flow: initiation ->
  merchant confirmation -> callback -> Token exchange -> storage -> retrieval
  of authorized shops -> binding.
- A source/configuration table explaining how the Redirect URL in App settings
  maps to the actual callback route. Show only protected configuration entries
  or references, not secrets.
- Token ownership, expiry, refresh concurrency control and revocation handling.
- Separate implemented, configured, verified and pending states, with the next
  executable action.

The current official documentation/OAS governs the protocol. This Skill's
storage, concurrency and task breakdown guidance is engineering advice, not
new platform fields. Do not describe a Testing Tool private session as a
complete merchant authorization system. A Toolkit OAuth Token cannot replace
a merchant Token.
