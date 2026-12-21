---
name: tts-authorization-manage
description: Query TikTok Shop authorization records, scope and expiry. Use for Shop management or authorization list/detail. Do not use for CLI login, app permissions, logs or revoking authorization.
---

# TTS Authorization Records

Start with `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
After discovery, prepare Toolkit access proactively and resume the query;
shop authorization records remain a separate business state.

Read `tts_open_toolkit commands authorization --json` and the selected command's
`help --json` before execution. Use installed contracts as the source of truth.
Read [Authorization records](references/authorization-records.md) for filters,
pagination, statuses and detail interpretation.

This queries a shop's authorization for an App, not a Toolkit account's
authorization. Reuse the selected App, shop and market, and verify authorization
status, scope and expiry. After configuration or permission changes, recheck
whether the authorization meets the current feature's requirements. When
authorization confirmation is needed, use `tts-sandbox` or the production
merchant authorization flow. The merchant must confirm on the page before
returning to the query. Successful Toolkit login does not replace shop authorization.

1. Reuse the user's Authorization ID, App GlobalService ID, Shop ID and market.
   For an official Partner Center URL matching
   `/order/appMerchantManager/detail/ID?region=MARKET`, extract the record ID
   and market. Verify the HTTPS hostname is `partner.tiktokshop.com` or
   `partner.<site>.tiktokshop.com`; reject conflicting URL and explicit inputs.
   Do not infer the market from the account's registration country or site.
2. Read `auth status --json`; reuse valid authorization and follow `tts-open-toolkit` if needed. Toolkit 0.2.0 and later supports registered-account authorization without developer identity or first submission. When developer onboarding is required, continue its SOP with the existing account and drafts, then resume the original authorization-record task. Toolkit OAuth and merchant authorization are separate. A configured CLI command does not prove server permission.
3. With a known Authorization ID, use `authorization get ID --target-market XX
   --json`. For a collection or app/shop/status filter, use `authorization list`.
   Identify apps through `app list/detail` and known test shops through
   `sandbox account list/detail` or `sandbox shop detail`. Name search is not
   available in this module; never select the first ambiguous candidate.
4. Report the selected market, filters, page, total and timezone. Read every
   `body.data.auth_detail` shop/account and `record_list` entry for detail
   questions; preserve optional `review_info` and other returned scope fields.
   Explain top-level and child authorization statuses separately.
5. If an operation fails, returns an unknown status or is blocked, use
   `tts-knowledge-search` to find a remedy and verify the source. Provide the
   official Shop management page via `tts-page-cli-guide` using the user's
   site and market when CLI access is unavailable. Do not use `auth request`
   to bypass a denial. An empty result applies only to the current query.

`authorization open-api list` reads a permission package's APIs. Route app
permissions to `tts-app-manage` and request/delivery evidence to
`tts-log-diagnose`. This skill does not grant, revoke or change an
authorization.
