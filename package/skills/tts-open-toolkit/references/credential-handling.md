# Shared handling of sensitive return values

This is the shared workflow for TTS Skills. Actual field paths, identity mappings, permissions and expiry semantics follow tools, OAS/IDL and applicable knowledge sources. These are usage rules, not a claim that the current CLI implements a general credential store or field-reference mechanism.

## Workflow

1. **Identify**: Use the API contract to identify sensitive fields and ownership. Only controlled programs consume raw responses internally, processing them before returning to the Agent. Do not let the Agent read the response before asking it to redact.
2. **Store**: Save only values needed by subsequent authorized tasks, using protected storage. Remove non-reusable values from public output. Failed storage must not report ready or silently fall back to ordinary plaintext files.
3. **Return**: The Agent receives only references, ownership, sources, expiry and stage without actual values. References must not encode secrets or bypass permission checks on later calls.
4. **Use**: Controlled programs verify references, ownership, actual authorization and target API, injecting values only where the contract allows. Business request files, command arguments, code examples and Agent context use references/runtime configuration inputs only. Do not reconstruct actual values in arbitrary shell commands or outbound addresses.
5. **Recover**: For missing ownership, query non-sensitive identity facts first; if unavailable, retain not-ready status. Handle expiry, revocation, storage failure or uncertain call results at the relevant stage, without automatically reissuing credentials or replaying business requests. Wait only for credential-dependent calls; continue available coding/preparation.

## Ownership and call context

| Protected value | Business ownership | Usage rule |
| --- | --- | --- |
| shop_cipher | AppKey + ShopID | Must match the selected App and actual shop; ShopID does not replace SellerID |
| Merchant access_token / refresh_token | AppKey + SellerID | Record each Token's type/expiry separately. Actual authorization relationships/scope determine usability across the Seller's shops |
| App Secret | App, identified by verified AppKey or stable App ID | Retain version, effective and revoked states. Do not copy per shop or create/rotate merely to read an existing value |
| Toolkit OAuth Token | OAuth client + current account/configuration and authorization source | Separate credential type under its own contract, not merchant AppKey + SellerID |
| code, PKCE verifier, Cookie, one-time tickets and other sensitive fields | Contract-defined principal and short-lived flow | Follow actual expiry/purpose; do not automatically treat as long-lived reusable credentials |

Besides business ownership, isolate storage by current account/configuration, source system, site/environment and credential type. Record authorization batch/scope, version and source time. The same AppKey + SellerID does not mean two Tokens have identical purpose/scope; do not overwrite blindly. Do not overwrite still-valid Secret versions during rotation. Target API, market and Shop are call context, not values to concatenate into every credential's ownership key.

SellerID/ShopID relationships must come from actual tools/contracts. Verify semantics of open_id, user_id or other field names rather than guessing. Values with incomplete ownership must not enter a reusable namespace. Existing managed sessions may be reused within their actual boundaries, without claiming Seller-level ownership or cross-shop reuse. shop_cipher is a protected identifier in this workflow, not an independent authorization credential.

## Agent and tool boundaries

- The Agent does not read, display or request plaintext. Controlled programs may read, store and use actual values within authorized flows. Reuse authorization for the same action; references do not expand its scope.
- Prefer valid references/protected configuration. If import is needed, use supported private-file/backend import without echoing. Keep secrets out of chat, command arguments, logs, Skills, handoffs, version control and telemetry. Private input is not pasting secrets into a visible terminal.
- If tools cannot process responses before return, pause that sensitive-read path and provide a secure-page/controlled-backend next step. Do not call unredacted-output APIs, read browser storage or bypass redaction to obtain values. If accidental output occurred, do not repeat/spread it; respond according to actual exposure and credential type.
- Process JSON, response headers, error bodies, nested JSON, raw text, examples and telemetry at the program's public-output boundary. Unknown sensitive fields default to neither public output nor automatic storage. A name containing token does not prove a secret; document-resource tokens and other identifiers require contract checks.

## Current tool boundaries

### App Secret retrieval

Retrieve existing App Secrets only within the current authorized task. Prefer valid protected configuration or already obtained App details. If missing, prefer App detail:
`GET /api/v1/open/app/detail?app_key=<AppKey>` returns `data.secret`; existing `GET /api/v1/app/detail?app_key=<AppKey>` returns `data.app_basic_info.app_secret`. Select paths by actual contract. Controlled programs store/use values before Agent output and return only references/status. Retain OAuth/team permissions, App ownership and actual API admission conditions.

Secret create/list/revoke are disabled in this version. Do not execute or bypass these routes. Version/effective/deletion times absent from detail remain unknown. Reading existing values does not authorize creation, rotation or revocation. Do not default to user page copying.

Existing `app detail --service-id ID --json` and `app settings get --app-key KEY --json` consume the corresponding Secret internally at the HTTP boundary. After checking the selected App, they default to system credential storage/readback; the Agent receives redacted details and `credential` only. Do not add Secret retrieval/status commands or require page copying. Controlled local programs may store/use actual values.

Environment/request headers participate in hash isolation; Secret still belongs to App, not each shop. `stored` establishes local storage/access, with lifecycle still unknown, not online validity. Reuse the record for the same context/value. Replacement requires explicit `--force --yes` on the original detail command and retains the old system record; it does not create, rotate or revoke. Unsupported/failed system storage must not fall back to ordinary files.

For a local application needing env configuration, explicitly add `--env-file .env --yes` to the original detail command. Merge only `TTS_APP_KEY/TTS_APP_SECRET`; the Agent does not read the file. The current user must own it; reject links/multiple hard links. Inside Git repositories it must be untracked and ignored. Tighten POSIX permissions to 0600; check/tighten Windows ACLs for the current user. Preserve other configuration and do not overwrite a different App binding. Report env failure separately from system storage; correct the export location and resume. `--dry-run` neither requests Secret nor changes files. This is not a general credential resolver or automatic signing implementation.

App-detail public output continues filtering Secret and redacting repetitions of its actual value in other fields. `not_returned` does not prove no backend Secret. Report failed storage `unavailable` separately from successful `stored`; do not invent unknown lifecycle facts. Verify installed-version controlled-detail support first. For older runtime gaps, record the version gap and update/add controlled backend handling under existing authorization. Do not remove redaction, invent parameters or default to page copying. Do not try these commands when verification is prohibited.

Testing Tool has internal session/call consumers, but business credentials remain permission-restricted private plaintext JSON, not system credential storage, and lack a SellerID ownership key. This does not implement the entire workflow. `credentials-file` import uses existing fields; do not invent flags. standard page authorization has no verified automatic return. Without import support, the user configures a secure page/application backend, while the Agent sees results without actual values. API Testing Tool already signs server-side and does not additionally require local Secret.

0700/0600 cannot isolate arbitrary shell/file reads under the same user. Full model isolation needs an additional permission boundary; Skills cannot guarantee secrets already output stay unread by the model. When verification is prohibited, do not run previews, trial calls, tests or builds to prove capability.
