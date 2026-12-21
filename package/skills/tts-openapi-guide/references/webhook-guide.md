# Webhook Guide

Use this guide together with the bundled public webhook OAS. It separates the API used to manage subscriptions from the HTTP delivery contract used by a receiver.

## Source Map

| Need | Bundled source |
| --- | --- |
| List configured shop webhooks | `references/oas/paths/event.json` → `GET /event/202309/webhooks` |
| Create or update a callback address for one topic | `references/oas/paths/event.json` → `PUT /event/202309/webhooks` |
| Delete one topic subscription | `references/oas/paths/event.json` → `DELETE /event/202309/webhooks` |
| Find an incoming event by numeric type or display name | `references/webhooks/index.json` |
| Inspect the incoming Authorization header and JSON body | Matching `references/webhooks/oas/<file>.yaml` |
| Find the official Partner Center document for an event type | `references/webhooks/documents.json` |
| Check current availability, scope, region, or policy | Official Partner Center docv2 |

`references/webhooks/documents.json` maps each bundled webhook event type to its official Partner Center document by numeric `event_type`. It contains only metadata (`document_id`, `document_path`, `title`, `update_time`, `page_url`, `detail_request`); it does not contain the Markdown body. `matched_count` is the number of webhooks with an official document; `missing_count` is the number without one. To download the Markdown body on demand, run `node scripts/documents.mjs download <document_path>`.

The subscription API's symbolic `event_type` and the delivery index's numeric `event_type` are different representations. Do not derive one from the other by name or number. Use the subscription operation schema or current official page for the exact symbolic topic.

## Integration Workflow

1. Identify the business event and check `references/webhooks/index.json` by display name or numeric event type.
2. Open the indexed YAML and inspect `webhooks.<name>.post.requestBody.content.application/json.schema` for the exact payload. Preserve nested `required`, `properties`, array items, types, descriptions, and examples.
3. Check `references/oas/paths/event.json` for the subscription operation. Confirm the current official version and exact symbolic topic in Partner Center docv2 before changing a real shop subscription.
4. Configure a callback address through the selected subscription operation. The bundled `PUT /event/202309/webhooks` schema carries `address` and `event_type`; do not add fields absent from the selected official schema.
5. Preserve the raw request body bytes. Verify the `Authorization` header before parsing JSON or performing a business action.
6. Validate the payload against the matching delivery OAS and process it idempotently. When the schema includes a notification identifier, prefer it as part of the deduplication key; do not assume every event has the same identifier.
7. Return the acknowledgement described by the delivery OAS. The bundled documents require HTTP 200 with an empty body within three seconds for acceptance. Invalid signatures should not enter business processing.
8. Treat retry timing and current delivery policy as online documentation questions. The public OAS states which responses are accepted or failed but intentionally contains no custom `x-*` runtime extensions.

## Signature Verification

Every bundled delivery document defines `TikTokShopWebhookSignature` and an `Authorization` header. The signature is lowercase hexadecimal HMAC-SHA256 of the byte sequence `{app_key}{raw_webhook_payload}`, keyed by the app secret. It is not a bearer token and has no `Bearer` prefix.

Node.js outline:

```js
import { createHmac, timingSafeEqual } from 'node:crypto';

function verifyWebhook({ appKey, appSecret, rawBody, authorization }) {
  if (!/^[0-9a-f]{64}$/.test(authorization ?? '')) return false;

  const expected = createHmac('sha256', appSecret)
    .update(appKey, 'utf8')
    .update(rawBody)
    .digest();
  const received = Buffer.from(authorization, 'hex');
  return received.length === expected.length && timingSafeEqual(received, expected);
}
```

`rawBody` must be the exact bytes received from the network. Re-serializing a parsed object can change whitespace or key ordering and invalidate the signature. Keep the app secret in a protected secret store and never log it, the computed digest input, or sensitive webhook payloads.

## Receiver Checklist

- Route by the verified event contract, not by an inferred field.
- Reject a missing or malformed signature before business mutations.
- Parse JSON only after preserving and verifying the raw body.
- Validate required fields and types from the indexed OAS.
- Make processing idempotent and separate acknowledgement from slow downstream work.
- Return an empty HTTP 200 response within the documented deadline after safe acceptance.
- Record only privacy-safe identifiers and request metadata needed for debugging.
- Recheck Partner Center docv2 for current topic availability, scopes, regions, retry policy, and deprecation state.

## Public Snapshot Boundary

The bundled webhook directory contains only an index and individual public-ready OpenAPI YAML documents. Test or unresolved entries, source metadata, nonstandard extensions, and non-public links, assets, or presentation tags are excluded. If a required policy or mapping is absent from the public contract, use official Partner Center documentation instead of reconstructing it.
