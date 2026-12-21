# Test credentials and merchant authorization

Verify Toolkit OAuth, quick test credentials, standard merchant authorization and
Seller Center login separately. Prepare an App only if the current action needs
API calls. The selected App must support the shop market, SellerType and API
permissions. Follow `tts-open-toolkit/references/credential-handling.md`:
the Agent uses only references/status, controlled programs consume sensitive
values, and the Agent does not read plaintext file contents.

| Mode | When to use | Inputs and completion facts |
| --- | --- | --- |
| quick (default) | One-click sandbox authorization and ordinary sandbox API testing | App Key, actual Shop ID, market and private output; both Token and shop_cipher ready |
| standard | Only when the user explicitly tests the real merchant authorization journey | Seller ID, App GlobalService ID and market; merchant confirmation and valid authorization readback |

First inspect `help sandbox shop authorize --json` and reuse valid credentials.
A request to authorize a sandbox shop selects quick by default; it does not
select the real merchant journey. Use standard and its authorization link only
when the user explicitly wants to test that journey.
If an old version lacks quick, explain the capability/version gap and follow
the Toolkit update gates; retain quick as the intended method. Diagnose quick
failures and resume the same context without silently falling back to standard
or opening a merchant authorization link. Do not fabricate parameters or
change a deliberately selected real-authorization test while resuming it.

## quick

1. Read actual candidates with
   `sandbox shop authorize --mode quick --app-key <app-key> --target-market <market> --dry-run --json`.
2. Match market and source site separately. For cross-site candidates, switch to
   the corresponding OAuth profile/config; do not infer Seller ID from Shop ID.
3. Once user authorization covers issuance and writing a private file, remove
   dry-run and append `--shop-id <shop-id> --output <private-file> --yes`.
4. Read only safe status. Token belongs to AppKey+SellerID; cipher belongs to
   AppKey+ShopID. `credentials_ready` does not mean standard merchant authorization passed.
5. If Token is saved but cipher fails, use help to resume cipher retrieval from
   the same file; do not issue again. Query unknown issuance results first,
   without automatic retry. A private file does not establish that a generic
   credential store has been implemented.

## standard

1. Query applicable valid authorization for the same App/shop first and reuse it if present.
2. Obtain Seller ID/Shop ID from account list/details, and **GlobalService ID**
   from App details. Do not substitute App Key or LocalService ID.
3. Read-only preview:

   ```bash
   tts_open_toolkit sandbox shop authorize --mode standard --seller-id <seller-id> --service-id <global-service-id> --target-market <market> --dry-run --json
   ```

4. The CLI checks activation, onboarding and App market/type/state. Custom or
   draft markets use the corresponding authorization page; other eligible
   Public cases use App-detail authorization. Preview obtains no ticket and opens nothing.
5. When opening is authorized, replace dry-run with `--yes`; internally exchange
   one ticket for login and redirect. The user must still confirm merchant
   authorization. Do not report `awaiting_confirmation` as authorized.
6. After returning, execute the response's `verification_command` or a currently
   supported authorization query. Read back with the same profile/config,
   App/Shop and market. Use page evidence if reading is unsupported; without
   evidence, retain pending.

Pass only explicitly authorized environment Header values and retain them
through query/ticket context; do not put them in page URLs.
Report cancellation, ticket retrieval failure or opening failure by stage;
do not retrieve tickets repeatedly. Search failures in `tts-knowledge-search`
using operation/safe error information and continue the original task.
