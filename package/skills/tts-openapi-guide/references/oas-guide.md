# OAS Reference Guide

Use the split OAS files under `references/oas/` as the first source for TikTok Shop OpenAPI structure.

## Coverage

- OpenAPI version: 3.1.1
- Path count: 521
- Operation count: 544
- Unique operation count: 544
- Duplicate operation count: 0
- API style count: legacy 0, versioned 544
- Split index: `references/oas/index.json`
- Split files: `references/oas/paths/<first_level_path>.json`
- The shipped baseline has 544 operations. After `oas update`/`oas get`, counts and module contents reflect the selected Public or Public+Custom Index and materialized operations.
- Baseline split files are sanitized and contain no vendor extensions. On-demand files preserve the Toolkit public-view response while the final `x-dsl`/`x-rpc-binding` exposure policy remains a backend TODO.
- Main files by first-level path:

| First-level path | File | Path count | Operation count | Module kind | API styles |
| --- | --- | ---: | ---: | --- | --- |
| product | `paths/product.json` | 87 | 92 | api | versioned |
| affiliate_seller | `paths/affiliate_seller.json` | 55 | 60 | api | versioned |
| analytics | `paths/analytics.json` | 53 | 53 | api | versioned |
| affiliate_creator | `paths/affiliate_creator.json` | 39 | 39 | api | versioned |
| gs_full_service_commodity | `paths/gs_full_service_commodity.json` | 37 | 37 | api | versioned |
| gs_full_service_shipment | `paths/gs_full_service_shipment.json` | 34 | 34 | api | versioned |
| fulfillment | `paths/fulfillment.json` | 32 | 32 | api | versioned |
| return_refund | `paths/return_refund.json` | 28 | 28 | api | versioned |
| fbt | `paths/fbt.json` | 27 | 28 | api | versioned |
| affiliate_partner | `paths/affiliate_partner.json` | 19 | 20 | api | versioned |
| order | `paths/order.json` | 13 | 13 | api | versioned |
| finance | `paths/finance.json` | 12 | 12 | api | versioned |
| affiliate | `paths/affiliate.json` | 11 | 15 | api | versioned |
| customer_service | `paths/customer_service.json` | 10 | 13 | api | versioned |
| logistics | `paths/logistics.json` | 10 | 10 | api | versioned |
| customer_engagement | `paths/customer_engagement.json` | 9 | 9 | api | versioned |
| promotion | `paths/promotion.json` | 8 | 10 | api | versioned |
| review_rating | `paths/review_rating.json` | 8 | 8 | api | versioned |
| seller | `paths/seller.json` | 7 | 7 | api | versioned |
| gs_full_service_inventory | `paths/gs_full_service_inventory.json` | 6 | 6 | api | versioned |
| authorization | `paths/authorization.json` | 5 | 5 | api | versioned |
| epharmacy | `paths/epharmacy.json` | 5 | 5 | api | versioned |
| data_reconciliation | `paths/data_reconciliation.json` | 3 | 3 | api | versioned |
| event | `paths/event.json` | 1 | 3 | api | versioned |
| open | `paths/open.json` | 1 | 1 | api | versioned |
| supply_chain | `paths/supply_chain.json` | 1 | 1 | api | versioned |

## API Version Selection

Treat the version segment as part of operation selection. Do not default to the version you remember or the newest version visible in the bundled snapshot.

For this guide, the newest version is the numerically greatest six-digit `YYYYMM` value among official operations that implement the same requested capability and satisfy the request's constraints. A larger version under the same domain is not automatically a replacement: paths for different capabilities are not comparable.

Use this decision process:

1. Define the capability and preserve any exact method/path or version required by the user or a registered workflow.
2. Collect matching candidates from the relevant bundled OAS split file. Compare operation purpose and schema, not only path wording.
3. Search official Partner Center docv2 by API name, endpoint, and module to discover current candidates missing from bundled OAS.
4. Record each candidate's method, path, six-digit version, source, and relevant capability, region, authorization, rollout, lifecycle, or workflow constraints.
5. Remove candidates that do not implement the same capability or do not satisfy those constraints.
6. Select the highest version that remains. For multi-step workflows, repeat this decision per required capability without changing the required sequence.
7. If an explicit pin or documented constraint requires an older version, keep it and report `Older-version reason: <constraint>. Source: <official source>.`
8. If the sources conflict or a newer candidate cannot be verified, state the gap. Do not invent an operation, assume the bundled snapshot is current, or substitute a nearby operation.

Version selection does not authorize extra validation calls or changes to prerequisite steps, ordering, or repetitions. Those are separate workflow decisions.

## Refreshing Index and One Schema

The CLI keeps the existing reference paths; no second cache directory is used. Determine `<skills-root>` as the parent directory of the installed `tts-openapi-guide` skill.

```bash
tts_open_toolkit oas update --target <skills-root>
tts_open_toolkit oas get --api-id <api_id> --version 202405 --target <skills-root>
tts_open_toolkit oas get --api-name "Exact API Name" --target <skills-root>
tts_open_toolkit oas get --path /product/202405/products --method POST --target <skills-root>
```

`oas update` writes only `references/oas/index.json`; it never downloads all schemas. Without OAuth, coverage is all Public NEW APIs. With the active OAuth profile, coverage is Public plus visible, non-Forbidden Custom NEW APIs across active Services. The Index records `coverage`, `profile`, a canonical SHA-256 `revision`, every API ID, and all `available_versions`.

`oas get` requires a valid local Index and fetches exactly one selected version. API name auto-selection is case-sensitive exact match only. Toolkit revalidates visibility before reading AnyCache, so the local Index is never an authorization credential. The CLI checks response identity and `content_sha256`, converts Index-style `:parameter` segments to standard OpenAPI `{parameter}` path keys, then atomically merges the operation into `references/oas/paths/<first_level_path>.json`. Failed validation leaves the old file intact. Batch download is not supported.

## How To Read API Structure

1. Determine the first-level path from the endpoint. For `/product/202309/products`, the first-level path is `product`.
2. If the endpoint is not known, inspect `references/oas/index.json` and use `sample_paths`, `versions`, `api_styles`, and `path_count` to choose the closest split file.
3. Open `references/oas/paths/<first_level_path>.json`.
4. Search within that split file by exact endpoint, API summary, or module/version tag.
5. Open the matched path object and choose the HTTP method.
6. Use `parameters[]` for path, query, and header fields. Check `required`, `schema.type`, `schema.format`, `description`, and `example`.
7. Use `requestBody.content["application/json"].schema` for body fields. Preserve nested `properties`, arrays, enum values, required fields, and descriptions.
8. Use `responses["200"].content["application/json"].schema` for response structure.
9. Use `index.json` module metadata and `apis[].available_versions` for selection. Baseline operations contain no `x-*` vendor extensions; an on-demand operation preserves exactly what Toolkit returns in its public view.
10. When the online page is useful, construct it with the docv2 page pattern below.
11. If a schema, lifecycle rule, current policy, page-specific guide, or code example is missing, fall back to `https://partner.tiktokshop.com/docv2`.

## Filtered APIs

The shipped baseline was generated from an OpenConfig list that contains both legacy and versioned APIs. Dynamic Index filtering is owned by Toolkit.

- Legacy APIs have `api_basic.api_config_version = 1` and are excluded from both bundled and dynamic Indexes.
- The bundled baseline excludes APIs with `api_basic.category_id = "1"` and a small exact denylist recorded in its original source metadata.
- Stable server-side filtering for all test APIs is not yet defined. Do not infer test status from names, modules, or paths in the CLI or this skill.
- Versioned APIs have `api_basic.api_config_version = 2` and their `api_basic.interface_path` contains `:version`.
- A single `api_id` can have multiple `external_version` records. Treat each `api_id + external_version + method + resolved path` operation as a distinct OAS entry.
- Do not collapse a legacy path and a versioned path together just because their titles or API ids look similar.
- The historical baseline detail endpoint used `view=2`; the on-demand Toolkit Schema endpoint also returns public view.
- The baseline strips `x-*` fields. On-demand updates preserve Toolkit output until the backend public extension policy is finalized.

## Test-like Modules

The upstream OpenConfig source can return debug-looking modules. Non-filtered debug-looking modules are kept for source completeness but marked with `module_kind: "test"` in `index.json` so downstream users can filter them out.

## Online Doc URL Pattern

Use this pattern to locate the Partner Center online page for a known API:

```text
https://partner.tiktokshop.com/docv2/page/{api}-{version}
```

- `{api}` is the API slug, usually the API name converted to lower-case kebab-case.
- `{version}` is the six-digit API version from the endpoint path.
- Example: `Search Creator Target Collaborations` with version `202405` maps to `https://partner.tiktokshop.com/docv2/page/search-creator-target-collaborations-202405`.
- If the generated URL does not resolve, fall back to searching `https://partner.tiktokshop.com/docv2` by API name, endpoint, or module.

## Document Index and On-Demand Download

`references/oas/documents.json` maps 306 of the 544 bundled OAS operations to their exact official Partner Center document. The other 238 operations have no official API document and are listed in `oas_operations_without_document_list` without forged links; for those, use the bundled OAS schema and search Partner Center docv2 rather than constructing a guessed document link. The index contains only metadata: `document_id`, `document_path`, `title`, `method`, `path`, `update_time`, `page_url`, and `detail_request`. It does not contain the Markdown body.

- `official_api_documents` is the total number of official API operation documents.
- `official_documents_matched` is the number matched to a bundled OAS operation.
- `official_documents_without_oas` is the number of official documents with no matching bundled OAS operation.
- `oas_operations_without_document` is the number of bundled OAS operations with no matching official document.

To search the index by title, method/path, or document_path:

```bash
node scripts/documents.mjs search "orders"
node scripts/documents.mjs search "POST /product/202405" --json
```

To download the full Markdown body of an official document on demand:

```bash
node scripts/documents.mjs download <document_path> --output api.md
```

- The download fetches `data.content` from the public detail API at request time and writes it as Markdown. It validates HTTP status, business code, and content type.
- The bundled skill and npm package never store document Markdown bodies.
- `--output` writes to a file; without it, content is printed to stdout.
- Existing files are not overwritten unless `--force` is passed.

## Source Priority

| Question type | First source | Fallback |
| --- | --- | --- |
| Endpoint path and method | Bundled OAS candidate baseline, then current Partner Center docv2 version check | Partner Center support |
| Headers, query params, body fields, response fields | Selected operation's official schema: bundled OAS when present, otherwise Partner Center docv2 | State the gap |
| Required flags, enum values, field descriptions | Selected operation's official schema: bundled OAS when present, otherwise Partner Center docv2 | State the gap |
| Current policy, deprecation, onboarding flow, UI screenshots | Partner Center docv2 | TTSPC support ticket |
| Webhook delivery payload and signature | Bundled public webhook index and matching OpenAPI 3.1.1 YAML | Current Partner Center webhook page |
| Webhook subscription list/update/delete | `references/oas/paths/event.json`, then current Partner Center version check | Partner Center support |
| Missing or conflicting information | State the gap | Partner Center docv2 |

## Do Not Guess

- Do not invent request or response fields from memory.
- Do not answer exact schema questions from FAQ text if OAS is available.
- Do not select an older API merely because it is familiar or present in bundled OAS.
- Do not treat a newer but semantically different operation as a version upgrade.
- Do not paste a full split OAS file into the response.
- If no source resolves the issue, tell the developer to use Partner Center support or TTSPC `Contact Us` with the app key, API name, request/response payload, error code, timestamp, and shop/region context.
