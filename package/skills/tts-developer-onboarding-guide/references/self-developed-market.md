# Self-Developed Category Market Expansion

For first self-developed onboarding or seller binding, read
[seller onboarding](seller-workflows.md). A confirmed seller account uses
`onboarding seller auto-settle`; necessary email/SMS verification uses the
shared seller send/verify commands. This reference keeps the existing
approved-qualification market-refresh behavior unchanged.

For market expansion of an existing self-developed qualification, first check `onboarding category market refresh`, which corresponds to the refresh button in the original qualification list. It automatically fills all eligible missing markets according to the current Partner's associated merchants and service-scope rules. It does not use an ordinary market application form or resubmit for review in this flow. Delegate App markets separately to `tts-app-manage`. Refresh does not prove App market expansion or completed shop authorization.

## Choose the Path

Identify self-developed qualifications using the current account's personal `business_identity.category_type`, category information and original review status. Enum meanings come from generated IDL. Do not infer identity from an App's Custom/Public type, `--entity-role 2` or a category name.

| Scenario | Handling | Completion Evidence |
| --- | --- | --- |
| Approved self-developed category needs newly available markets synchronized | `tts_open_toolkit onboarding category market refresh --json` | Read back personal qualifications to confirm actual new markets and original review status |
| Ordinary category needs a specified market | `tts_open_toolkit onboarding category market apply --country CODE --category-id ID --market CODE --output FILE`; reuse a known Identity when available | Preparation only; subsequent `form save/submit --body-file FILE` handles material writes. Use `category page open --action market-apply` for the original page |
| No approved self-developed qualification or associated merchant yet | Follow [seller onboarding](seller-workflows.md); reuse existing applications and their actual state | Verify approved self-developed qualification and associated merchant separately before refreshing |
| Qualification exists but App scope is insufficient | Delegate `app market add` to `tts-app-manage` | Use the App's own market configuration and review results; self-developed refresh cannot replace them |

Use the actually installed `help onboarding category market refresh --json` to confirm the command and preview capability. Self-developed refresh is a regular L2 write; it does not require `--yes` or additional high-risk confirmation. If only source has changed and the pinned RC/installed package has not been updated, explain that the local entry does not yet support it and use the original page. Do not automatically build, install, call a raw API or claim that live OAuth access has been enabled.

## Offer Both Methods First

| Method | Current Entry | Scope and Restrictions |
| --- | --- | --- |
| CLI | Preview with `tts_open_toolkit onboarding category market refresh --dry-run --json`; actually refresh with `tts_open_toolkit onboarding category market refresh --json`, without `--yes` | Do not pass market, country, category or Partner ID; fills all missing markets allowed by the rules and creates associated shops; requires the installed command and API permission |
| Partner Center page | ROW https://partner.tiktokshop.com/approval/profile ; US https://partner.us.tiktokshop.com/approval/profile ; the application-developer tab can use `?tab=4` | Locate the existing self-developed qualification and use the refresh button actually shown; this is not a single-market application form either |

Reuse the user's selected method. Business pages use trusted `settled_area`; do not select ROW because an API address contains `sg` or change the account site by target market. Reuse the same account's existing website login for page actions. CLI OAuth does not prove browser login. If website login is missing, continue login according to account-entry guidance. Do not request cookies or a copy of the Toolkit Token, or construct one-time tickets or Identity drawer links.

## Refresh and Read Back

1. Reuse the current account and authorization first, reading `auth status --json` and `onboarding category list --json` as needed. Record the existing markets and original review status for this self-developed category. Do not ask the user to enter facts the tools can query. Mark missing fields/read failures unverified; do not infer absence of self-developed qualification.
2. When the user requests self-developed market expansion, explain that the API fills **all eligible missing markets**, then handle it directly without high-risk or second confirmation. If the user explicitly limits the operation to one market, explain that the current API cannot select a single market and continue through actually available entries. Do not silently widen the specified scope or automatically use a generic form.
3. `--dry-run` only shows effects and restrictions: zero API requests, no browser or file writes. It does not check live qualifications or prove which markets can ultimately be added. Execute with `market refresh --json`, without `--yes`; the user need not select a category ID or materials.
4. `refresh_accepted=true` only means the API accepted the request successfully. The original HTTP response contains only `code/message`, not a list of added markets. Immediately read back `onboarding category list --json` using the same account, configuration and applicable headers. Compare the corresponding self-developed category's market set and original review status.
5. Only a target market appearing in the approved self-developed qualification proves that qualification scope is available. No difference means no addition was observed; do not claim that a new market was definitely added. If readback fails, report that refresh was accepted but actual scope remains unverified; do not send another write. App markets, sandbox access, authorization and publication continue under their own module conditions.

The backend queries open-service rules using the approved self-developed qualification's entity country. Ordinary merchants use their associated merchant's available markets; internal type GKA uses open-rule markets and AM uses supplyable markets. All paths add only open markets without an existing approved record. Types come from server-side facts; do not ask the user to choose them or guess merchant type from country. New records reuse the original approved qualification status and create associated shops. Existing markets are not deleted and App configuration is not changed.

## Recovery

| Current Situation | Handling and Resumption |
| --- | --- |
| Command absent from the installed version | Distinguish repository support from installation; give the original qualification-page refresh path, then read back the same account's qualifications after page completion |
| OAuth missing or unrecoverable | Restore access through the account module and reuse the original account; page-only handling does not require Toolkit OAuth and does not imply registration or application must be repeated |
| HTTP 403, nonzero business code or missing permission | Preserve safe HTTP status, business code and request ID; check account, original qualification and API access, searching applicable knowledge as needed; a failed response alone cannot establish the exact cause |
| Associated Seller or approved self-developed qualification not found | Verify existing binding and original review status separately; use original-page seller verification if binding is missing, and follow the original record if an application exists; do not apply again |
| Refresh succeeded but target market is still absent | Check the merchant's available/supplyable markets and open rules for the entity country; label unavailable evidence explicitly; do not claim any market can be added or that a new review must be awaited |
| Network failure, cancellation or uncertain write result | Read qualification scope first; partial associated-shop/qualification side effects may already exist; do not automatically log in and resend or immediately refresh again on the page |
| No page refresh button or different regional behavior | Check current self-developed identity and page conditions and search applicable knowledge; do not invent a button, single-market selector or guarantee that US displays the button |

## Interface boundary

The HTTP API is `POST /api/v1/partner/profile/self_developed/update_market`,
owned by Partner Center; its request has no business fields.
Partner and operator come from the current authentication context.
Refresh the personal qualification list afterward to determine actual scope.
The capability description does not establish production access or successful
market updates; act only within the current task's authorization.
