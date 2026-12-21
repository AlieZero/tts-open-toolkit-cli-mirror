---
name: tts-app-create
description: Create TikTok Shop apps with Toolkit CLI. Use for app creation, category, market and optional logo choices, validation and readback. Use tts-page-cli-guide for page links and method choice.
---

# Create an app

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support before presenting methods; prepare required access and resume
the original task without treating missing OAuth as a page-only capability.

## Module prerequisites

At least one real qualification draft satisfies the qualification prerequisite
for creation; do not wait for submission or approval. Still check the selected
type, category/market, SellerType/Base, creation permission and quota, and confirm
required fields and creation intent. API access is fixed on. App creation does
not prove that target-market qualifications are approved; it is not sufficient
by itself to create a sandbox shop or publish.

For publishing, review or existing app settings, use `tts-app-release` or `tts-app-manage`.

## Check reuse and creation conditions first

Reuse known App and qualification facts first. Show the CLI/page methods below
before collecting creation fields. Prepare authorization for personal-state
reads through `tts-open-toolkit` without waiting for method selection.
Reuse an existing method choice without asking again. A personal-state query
is not required just to offer a documented page; capability discovery remains
the entry for business tasks without an explicit page choice.

1. Understand or reuse the features/APIs, service markets and merchant types,
   then inspect existing Apps. If a suitable App exists and the user wants to
   reuse it, identify the target App and proceed to configuration/development.
   Continue creation when none is suitable or the user wants a new App.
2. Read currently permitted App types, categories and Market+SellerType.
   Include Base where required for cross-border scenarios. Assess self-developed/ISV
   identity separately from Custom/Public. Explain the currently available
   service models and restrictions for both App types; Custom does not
   establish an exemption from review.
3. If the user needs help choosing, recommend based on the target features/APIs,
   markets and merchant types, explain why and obtain confirmation. Route
   missing entity-category qualifications to `tts-developer-onboarding-guide`
   as an independent application while continuing creation-specific checks;
   do not impose a blanket wait for qualification approval. Use `tts-app-manage`
   to expand an existing App's insufficient scope instead of recreating it.
4. Reuse the confirmed CLI/page choice and creation intent. Collect the name,
   Redirect URL, applicable support email and optional Logo as described below.
   After choices and content are confirmed, create and read back, then identify
   the App to configure.

Personal App/qualification reads require corresponding access. Reuse valid
OAuth and handle missing authorization through the shared login workflow.
At least one qualification draft satisfies the qualification prerequisite
for App creation without submission or approval. A missing record for one
market does not rule out other drafts on the account. When developer onboarding
is required, continue its SOP with the existing account and drafts, then return
to creation; do not repeatedly log in or register again.

## Choose the creation method first

Before collecting app fields, show both methods in a compact table and ask
the user to choose. Authorization needed for personal-state reads follows
`tts-open-toolkit` and does not wait for method selection. For a required
operation without usable or recoverable credentials, explicitly guide
`auth login`, then resume the original task; missing authorization must not
hide the local method or silently switch the user to the page. Use
`tts-page-cli-guide` to replace the page-link entry with the complete verified
`/service/create` URL for the confirmed SiteRegion. When SiteRegion is unknown,
show the Global and US links as labeled alternatives. Do not guess from the
app market or require installation/login just to offer the page.

| Method | Entry | What the user does |
| --- | --- | --- |
| Local CLI | `tts_open_toolkit app create` | Select options locally; the agent prepares a preview, then creates and reads back after authorization. |
| Partner Center page | Complete routed creation link | Fill and submit the creation form in the browser. |

Follow an already selected method without asking again. If CLI availability
is unknown, label it unverified; do not silently choose the page or CLI.
For the page method, use the page's current choices without requiring Toolkit
login, scope queries or a local logo path. Keep API access enabled, then verify
the created app after the user returns.

## Present choices and fixed values

Use a compact table for relevant inputs with columns for parameter, available
values, business meaning, constraints and current selection. Obtain categories,
markets, seller types, base regions, permissions and quotas from live scopes
for CLI or the current form for the page. Explain these identifiers in the
user's language. Do not invent choices or select the first eligible category.

| Parameter | Values / source | Business meaning / constraint |
| --- | --- | --- |
| App type | `1` Custom, `2` Public, subject to live scope | Application model; show the applicable category and creation permissions. |
| Category | Returned permitted categories | The business category under which this app is created. |
| App name | User text, up to 200 characters | Display name of the app. |
| Market / seller type | Permitted markets and CB / L2L | The markets and merchant types the app serves. |
| Base region | Returned base region options, when required | The merchant entity's location for the selected cross-border scenario. |
| API access (`need_api`) | **`true` - fixed, not a selectable option** | Create an app with API access; do not offer API off. |
| Redirect URL | User HTTP/HTTPS URL, up to 255 characters | App authorization redirect destination; required because API access is on. |
| Support email | User email, required for ISV Public apps | Customer support contact. |
| Logo | Platform default or user image | Branding; a local file is optional in the CLI flow. |

The table is a presentation template; populate only relevant rows with current
source-backed choices and known selections. `need_api=true` is this Skill's
fixed creation policy in both methods. Every CLI preview and submission must
explicitly include `--need-api true`; never rely on the category-dependent CLI
default. If the category, market or page disallows API access, explain the
restriction and retrieve its remedy with `tts-knowledge-search`. Do not
change it to false or silently choose a different category.

## CLI creation

1. Reuse known installed capability evidence or inspect help app create when needed. Reuse valid authorization or obtain access when missing. At least one real qualification draft on the current account satisfies the qualification prerequisite for App creation; do not wait for submission or approval. Materials and qualification review continue independently.
2. Run `tts_open_toolkit app service-scope list --json`. Show permitted app types, categories, markets, seller types, creation limits, API restrictions and base region options in a table with business meanings. Reuse a confirmed category; otherwise ask the user to select one explicitly. Do not silently choose a category or a US entity identity.
3. Collect the service type (1 custom, 2 public), category ID, name and market/seller targets. Explain Custom/Public using the applicable source-backed scope and service model, then obtain the selection independently of ISV/Seller Developer identity. Fix API access to true; collect the required redirect URL and applicable base regions/customer support email. A local logo is optional.
4. Omit `--logo-file` to use the platform default logo selected by the CLI from the verified account region; no upload is performed. If the user supplies a logo, require one local PNG or JPEG/JPG, at most 10 MiB inclusive and a strict 1:1 aspect ratio, with no minimum pixel size. Run `tts_open_toolkit app image upload --file PATH --purpose logo --dry-run --json` for local validation. Do not silently replace a supplied file after validation or upload failure.
5. Prepare `app create` with repeated `--target MARKET:CB,L2L:BASE,BASE`, or JSON targets containing `market`, `seller_type_list` and optional `base_regions`. CB=1, L2L=2. Use permitted base regions when the live scope requires them for ISV cross-border sellers. Use each market once.
6. Run the prepared command with `--need-api true --dry-run --json`. This queries current eligibility and validates all inputs without uploading or creating. Show `need_api=true` as fixed in the preview table. API access requires an HTTP/HTTPS redirect URL up to 255 characters. ISV public services require a customer support email. Names are limited to 200 characters.
7. When the user has authorized creating this app/service, execute the same command without `--dry-run`, retaining `--need-api true`. `app create` uses the platform default logo or uploads the supplied local logo, submits once and reads back details. Do not upload separately first; the standalone upload command is available when the user only wants an image URI.
8. Report the Partner App ID, returned App Key and actual state in a compact table. Distinguish a created ID from incomplete readback; never invent an App Key. Creation is not publishing; use `tts-app-manage` for subsequent settings/Listing and `tts-app-release` for `app review submit` or `app publish`.
9. If the command reports a created ID but incomplete detail readback, run the supplied `app detail --service-id ID` command. If submission is uncertain, inspect `app list` before retrying. Never automatically repeat creation.

Use `help` and live scopes as the source for exact flags and account-specific options. Do not call auxiliary upload-token APIs manually or expose credentials.

After creation and readback, use `tts-app-manage` to complete only configuration
needed for the target features. Code development and `tts-sandbox` shop
preparation run in parallel; delegate products/orders to `sandbox-order-lifecycle`.
Use integration results for applicable review materials, then route to
`tts-app-release`. These activities can start after App creation.

Qualification approval is not a universal creation gate; retain actual creation
permission, option, API restriction and quota checks. Creation scope does not
replace conditions for adding a region to an existing App. Return the target
App, creation/readback evidence and observation time; recover queries first
when results are uncertain. For a new sandbox shop, `tts-sandbox` verifies
qualifications/App/quota by market, mode and entry point. Official Full and
current CLI/guide App gates differ, so do not universally require an App first.
Check scope and materials separately for actual authorization/integration testing.
