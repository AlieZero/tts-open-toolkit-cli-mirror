# Account Entry: Check Local Authorization Before Assessing Progress

A qualification draft satisfies only the qualification prerequisite for App creation. Materials, submission/review, permitted configuration and code preparation can proceed in parallel. Delegate sandbox shop creation to `tts-sandbox` to check the region, mode and entry; delegate products and orders to `sandbox-order-lifecycle`. Actual integration testing waits for the required shop, inputs, permissions and credentials. Check publication prerequisites separately.

Global/TTP Partner Center login sessions are shared, and registration and login can be completed through either entry. Business pages and API regions still require verification against actual account facts.

## Execution Order

For other failed logins or `invalid token`, follow `tts-open-toolkit`'s
`references/authorization-recovery.md` before another authorization attempt.
Keep the completed website login; distinguish callback, token exchange,
credential saving, refresh and business-request failures. Use the current page
or verified business site to continue the original application, with one exact
next action and a completion check. Never restart registration or repeatedly
request login because local Toolkit authorization is unavailable.

1. When personal status is needed, read `auth status --json` first and follow `tts-open-toolkit` to reuse the current account and authorization. Read `auth list --json` if account selection is unclear. Call the required identity/application/App APIs before asking the user to report facts the tools can obtain. If the Access Token has expired, try the Refresh Token through the required protected read first; guide OAuth only when credentials cannot be recovered. If registration is unknown and cannot be queried, ask only for the necessary missing information. Missing OAuth does not prove that the account is unregistered. An explicit onboarding requirement continues the business SOP without a status questionnaire.
2. Both Global/TTP support login and registration. Reuse the entry the user is using or has selected. If none is selected, list the complete links and explain that they are interoperable; selecting a site is not a login prerequisite. Do not register an existing account again. Guide registration followed by login only when the user is actually unregistered.
3. Keep website login and CLI OAuth separate. Existing local OAuth does not require proof of browser login first. Guide website login only when the current page action or authorization with unrecoverable credentials needs it. Reuse valid authorization and refresh expired access first; diagnose ordinary refresh errors first. Guide `auth login` only when refresh credentials are missing/expired or the authorization record is explicitly invalid. Do not make onboarding submission a prerequisite for every attempt. Page navigation alone, knowledge and public candidates do not require OAuth or refresh.
4. Once authorization is usable, use `account partner get`, `onboarding category list` and `review get` for the same Identity. Live `settled_area=0` requires the user's confirmed `--site ROW|US` for first onboarding; missing fields remain unknown. Read `is_seller_account` for a confirmed self-developed goal and follow [seller onboarding](seller-workflows.md). Query related objects only when the current decision needs them. Keep failures unknown rather than empty; claims of logout, cleared credentials or switched accounts require current evidence.
5. When developer onboarding is required, continue the parent Skill's **New developer flow** directly. Reuse the account, website login, drafts and known business facts. Ask only for missing business choices or actual form materials, without another OAuth attempt or authorization-page diagnosis. Registration, draft saving, submission and approval remain separate facts.
6. Recommend one main action based on verified status. For supported form steps, recommend local Agent/private-file handling when no method is selected, show the original page as an alternative and reuse an existing choice. Follow the form-handling reference to export private files and fill only actual gaps; private materials alone do not require a page. Proactively read back status when possible and ask only for necessary facts that cannot be obtained. At least one real qualification draft permits App creation; materials/review, permitted configuration, coding and test preparation can proceed in parallel. Actual integration testing waits for its shop, permissions, credentials and inputs.

| Entry | Log In to an Existing Account | Register a New Account |
| --- | --- | --- |
| Global | https://partner.tiktokshop.com/account/login | https://partner.tiktokshop.com/account/sign-up |
| TTP | https://partner.us.tiktokshop.com/account/login | https://partner.us.tiktokshop.com/account/sign-up |

## Separate Login Entry From Business Region

For first identity onboarding, use **Choose the first business site** in the parent Skill: US entity serving US → US/TTP; non-US entity or non-US-only markets such as MY → Global/ROW. Ask only for missing decisive entity country/markets. Whenever showing an enrollment link, state in the same response that the business site cannot be changed after onboarding, explain the actual applicable conditions and recommendation reason, and confirm the site unless already selected. Login/OAuth domains do not select this site; do not require settled_area before an identity exists.

For established developer identities and protected API routing, use actual `partner_info.settled_area` or its trusted account cache: 1 maps to ROW and 2 maps to US. Login domain, entity country, target market, IP and OAuth origin do not prove existing business region. Unknown values stay unverified; first-site recommendation does not establish API access or migrate an existing account. Shared login does not make qualifications, Apps or service markets interchangeable.

Record the source and observation time separately for registration, website login, Toolkit OAuth, identity application submission/approval, App creation and shop authorization. The user still confirms identity intent and candidate selection; do not infer business requirements from account information.

## Existing CLI Contract

For `onboarding category`, `--account-status registered|unregistered` accepts only user-confirmed registration facts. `--site ROW|US` uses the server's fixed site, or the user's confirmed first site when live `settled_area=0`; a login origin or stale cache is insufficient. `category apply/form get/save/submit` handles supported first forms locally. Independent entity submission uses `entity form submit --initial` after a live list confirms no matching record. `category page open --action enrollment` is an explicit page alternative or verified unsupported-step handoff; it does not create a PC account. Registered users without a token may pass `--account-status registered` to page open.

When developer onboarding is required, the CLI reports `onboarding_required`
and continues the same business SOP. Legacy responses and saved failures are
adapted internally. Preserve explicit existing-record actions; otherwise offer
the supported local onboarding branch with the confirmed site. An explicit page action may proceed without
another OAuth attempt; a query alone does not open a browser.

The CLI's `site_confirmation_required` indicates missing navigation evidence. For confirmed first onboarding, recommend and confirm the site using the entity/market rule, explicitly explaining that the business site cannot be changed after onboarding before navigation. Retain the choice and repeat that reminder with any enrollment link without asking for the choice again. For established identities, reuse available account facts/authorization to resolve actual region; do not apply the new-user rule to change it. Do not ask the original login domain, loop OAuth or require settled_area from an unestablished identity. The CLI does not read browser cookies, so website login may remain unknown; use the user's description or page evidence without inventing successful detection.

## Example: Logged In With a Selected Category

The user is logged in, has a CN entity, serves SG and is building an ISV/ERP: reuse valid authorization and a real draft. If an ERP/SG draft exists and the goal is development, explain that App creation/reuse can already proceed and delegate to tts-app-create; materials/submission proceed separately in parallel. Only when no qualification record actually exists should you save a draft using the supported selected method, satisfy only the actual saving requirements, read it back and immediately continue creation. Hand over a necessary unsupported first-identity step separately. Unknown is not an empty record. Do not make "tell me after submitting" a creation prerequisite. Publication still requires all applicable conditions.
