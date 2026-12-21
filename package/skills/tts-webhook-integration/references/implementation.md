# Webhook Implementation and Configuration Sources

Prefix candidate CLI commands with `tts_open_toolkit` and confirm the installed
version's help before execution. Use the sibling `tts-openapi-guide`'s public
references for event payloads/signature verification. If references are missing,
obtain the corresponding material or read official documentation; do not
duplicate the entire event catalog. The storage, queue, idempotency and recovery
designs below are engineering advice. Event fields follow the contract.

## Information Sources and Configuration

| Information | Source/field | Configuration or usage location |
| --- | --- | --- |
| App Key and Service ID | Actual mapping from selected App detail; App settings fields `data.key` and `data.service_id`; Partner detail field `service_info.app_key`. | App configuration. Use the actual Service ID for event lists; App Key is not Service ID. |
| App Secret | Prefer valid protected configuration/details. A controlled program reads `data.secret` from `GET /api/v1/open/app/detail`; existing details use `data.app_basic_info.app_secret`. | Protected storage owned by App; signature verification inside the receiver. |
| Webhook receiver URL | This application's actual public deployment address plus Webhook route; current value from `app webhook get --app-key KEY` -> `GET /api/v1/webhook/sub/query`, field `data.web_hook_url`. | Partner Center App Webhook configuration; `app webhook save` -> `POST /api/v1/webhook/sub/url_save`, with body fields `app_key` and `webhook_url`. |
| App-subscribable events and current conditions | `app webhook event list --service-id ID` -> `GET /api/v1/bso/partner/get_webhook_event_detail`; fields/status follow the actual response and current official event page. | Select target App events. Visibility does not mean subscription or delivery. |
| Subscribed events | `data.sub_event_types` from the same `app webhook get`. | App Webhook subscription configuration. |
| Subscribe/unsubscribe | `app webhook subscription update --app-key KEY --event-type TYPE --action 1\|2 --yes` -> `POST /api/v1/partner/service/manage_webhook_sub`. | App event subscriptions: action 1 subscribes, 2 unsubscribes and 0 does nothing. TYPE comes from the actual subscribable list. |
| Event/API scopes (permission packages) and status | App permission configuration; `app scope search --app-key KEY`, with package APIs from `authorization open-api list`. Verify event dependencies against event details/official documentation. | Apply for/enable App permissions when needed. Do not fabricate package IDs from event names or assume each event has a separate package. |
| Event type, payload and version | Locate through `tts-openapi-guide/references/webhooks/index.json`, then read the corresponding `oas/<file>.yaml`; `webhooks/documents.json` maps official documents. | Receiver routes and event-processing schemas; preserve actual requiredness, types and nesting. |
| Authorization signature verification contract and ACK | Same target event YAML plus `references/webhook-guide.md`; verify the current official event page. | HTTP receiver: accept events after signature verification. This is not OAuth Bearer authentication. |
| Merchant/shop, notification ID, business ID and event time | Target event's actual schema and verified authorization bindings; fields differ by event. | Tenant association, idempotency keys and out-of-order handling. Do not assume all events have SellerID/ShopID/the same notification ID. |
| Retries, available markets, delivery conditions and revocation semantics | Current official event body/knowledge sources. | Consumption/recovery policy. Do not infer retry counts or schedules from the bundled ACK contract. |
| Existing delivery results | Live Webhook queries through `tts-log-diagnose`, using actual scope and available log regions. | Locate delivery/signature verification/processing stages and present safe evidence. |

App settings update's `web_hook_url` is deprecated. Do not change the event
address through `POST /api/v1/open/app/update`. Change the authorization
Redirect URL in App settings and the Webhook URL in the separate Webhook
configuration above.

Existing `app detail`/`app settings get` saves returned Secret internally.
The Agent sees only redacted details and `credential`; do not add a retrieval
command. Explicit `--env-file .env --yes` on the existing detail command can
merge private receiver configuration; the Agent does not read the file.
Keep lifecycle `unknown`. Verify the installed version first. If an older
runtime lacks controlled handling, fix the version or backend; do not default
to page copying. An ordinary detail query does not prove Secret was saved,
and redacted output does not prove the App has no Secret.

## App Configuration Versus Shop Subscriptions

By default, this request configures App URL and event subscriptions using the
App management capabilities above. Only if the user explicitly requests
shop-level subscription management, or current official rules require that
layer, use `tts-openapi-guide` to verify applicable `/event/...` operations and
their authorization. Bundled candidate `/event/202309/webhooks` supports
GET/PUT/DELETE; PUT uses `address` and `event_type`. This is not the App
configuration write contract.

Shop API symbolic topics and the delivery catalog's numeric event_type are
different representations. Map them using actual contracts/official mappings;
do not convert based on names or numbers alone. App `manage_webhook_sub` TYPE
also comes from the actual event list.

Reuse `tts-app-manage`'s permission package type/status rules. Do not apply for
Public packages by default. For Custom, only `need_apply_scope: true` means an
application is currently needed. Disabled is merged into NoPermission; that
status alone is insufficient to apply. Verify approval, enablement, subscription
and delivery eligibility separately. Missing inputs pause only dependent
execution; writing a receiver does not require waiting for all reviews.

## Project Implementation Tasks

1. **Endpoint and raw body.** Reuse the existing HTTP framework to implement
   the application's Webhook route. Ensure the gateway and body parser preserve
   raw request bytes and enforce a reasonable request size. Do not parse JSON
   and reserialize it before signature verification. For multiple Apps, select
   candidate Apps through trusted configuration/routes. Do not trust an
   unverified payload to determine business writes for arbitrary tenants.
2. **Signature verification.** Implement the target event's current contract.
   The bundled baseline uses App Secret as the HMAC-SHA256 key over
   `{app_key}{raw request bytes}`, with lowercase hexadecimal output. The
   `Authorization` header has no `Bearer` prefix. Validate format and compare
   in constant time. Missing/invalid signatures must not enter business
   processing. Reuse the Node example in
   `tts-openapi-guide/references/webhook-guide.md` where applicable. Do not
   output plaintext Secret or signing input. If multiple Secrets are valid,
   verify against a bounded set according to their actual lifecycle; do not
   rotate them on your own for integration.
3. **Parsing and association.** After signature verification, parse required
   fields, types and event version according to the target YAML. Confirm
   App/merchant/shop association with this system's tenant through actual
   authorization bindings. Do not guess semantics for unknown types/changed
   fields. Retain permitted safe records, mark them pending and avoid incorrect
   business writes.
4. **Reliable acceptance and ACK.** Persist accepted events to an inbox/reliable
   queue, then promptly return the target contract's ACK. The bundled baseline
   requires HTTP 200 with an empty body within three seconds. Do not put slow
   business processing before ACK or claim success without reliable acceptance.
   If persistence fails, return failure according to the target contract.
   Explicitly establish durability for both queues and databases. There is no
   universal challenge response; implement required event/platform validation
   separately according to its current contract.
5. **Idempotency and consumption.** When a notification ID exists, construct
   the key using the actual ID and required boundaries such as App/source.
   Without an ID, design a stable business key using verified event identity
   and document limitations. Do not approximately merge events by time.
   Use database uniqueness or atomic deduplication to prevent concurrent
   duplicates; record acceptance/processing/failure. Business writes and
   processing state must be recoverable. Inbox deduplication alone does not
   prevent repeated external side effects; use transactions, outbox or external
   idempotency keys as appropriate for the target business.
6. **Out-of-order and missing events.** Use event-provided version/sequence/time
   and business state to handle disorder. Arrival order is not business order.
   When needed, query current state through the current OpenAPI and compensate;
   delegate credentials, permissions and version for that call to
   `tts-openapi-integration`. State gaps when official ordering/retry guarantees
   are incomplete.
7. **Failure and lifecycle.** Retry temporary failures using a configurable,
   bounded policy. For permanent failures, retain pending manual
   handling/compensation status and safe evidence. Delegate authorization
   revocation/expiry events to the authorization module according to official
   semantics. Do not expand a single-shop event into merchant-wide revocation.
   Read the current official body for platform retry schedules; do not invent
   them in code/Skill instructions.
8. **Configuration and observability.** After obtaining the actual public URL
   and event list, delegate App changes within existing authorization to App
   management. URL/subscription changes are L3; use confirmation and `--yes`
   according to the command's actual contract. Read back with `app webhook get`
   after saving. Query uncertain results first; do not repeat writes. Logs
   retain disclosable event identifiers, reception time, signature verification,
   ACK/consumption status and duration. Protect persisted business events under
   project permissions/retention policy; do not send raw sensitive payloads externally.

## Final Delivery

Deliver implementation files, each event's contract/source, information
configuration tables and App configuration tasks. Record receiver implemented,
URL configured, event subscribed, delivery received, signature verified,
event reliably accepted and business processed as separate states.
Configuration readback does not prove actual event delivery; HTTP 200 does not
prove slow business processing completed. Run verification and event triggers
only with user permission. When testing is prohibited, retain an unverified
status. SPI synchronous callbacks must follow their own response data/time
limits; do not apply the empty-body HTTP 200 ACK to them.
