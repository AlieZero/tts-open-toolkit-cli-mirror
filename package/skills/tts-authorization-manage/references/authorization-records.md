# Authorization record queries

```bash
tts_open_toolkit authorization list --target-market BR --json
tts_open_toolkit authorization list --target-market BR \
  --app-id APP_ID --shop-id SHOP_ID --status active --page 1 --page-size 10 --json
tts_open_toolkit authorization list --target-market BR --status expiring --json
tts_open_toolkit authorization get AUTHORIZATION_ID \
  --target-market BR --timezone Asia/Shanghai --json
```

IDs are positive int64 strings. App ID means Partner App GlobalService ID,
not App Key. Keep IDs as strings when reading, storing or quoting them.
`--target-market` accepts the declared CountryCode number or two-letter alpha
code. The API receives an alpha `market`; routing uses the first trusted domain
returned for that market by region-domain discovery. Each API declares routing.
The existing `authorization open-api list --pkg-id ID [--app-key KEY]` uses
account-site routing.

| Input | Request meaning |
| --- | --- |
| `--authorization-id` | Exact `subscription_id` |
| `--app-id` | `global_service_id` |
| `--shop-id` | Exact `shop_id` |
| `--status all` (default) | No status filter |
| `--status active` | `status=2` |
| `--status expiring` | `status=2`, `expiring_days=30` |
| `--status canceled` | `status=4` |
| `--status expired` | `status=3` |
| `--start-time` | ISO8601 with timezone, inclusive start-time lower bound in milliseconds |
| `--page`, `--page-size` | Defaults 1 and 10; wire offset `(page-1)*page_size+1`, int32 bounded; page size 1..10000 |
| `--sort asc/desc` | Authorization start time only |
| `--timezone` | Display dates in an IANA timezone; default UTC |

List is bound to the ISV page's `business_role=8`. Each call reads one page;
`has_more` and `total` describe the returned query. Continue only as needed.
Do not describe a partial page as the complete collection.

JSON retains the sanitized HTTP response in `body`, including all `body.data`
fields; summaries and formatted dates are additional fields. Raw timestamps
remain in milliseconds. A missing/zero/invalid timestamp has no displayed date.
Only explicit `is_unlimited=true` means Unlimited.

Top-level `CREATED=2` is the page's Active state, `COMPLETED=3` is Expired and
`CANCELLED=4` is Canceled. Other protocol symbols retain their own names;
unknown values remain UNKNOWN with their original numeric value. Shop/account
`AUTHORIZATION_OPEN=1`, `AUTHORIZATION_BANNED=2` and
`AUTHORIZATION_UNLINKED=3` are independent statuses. Never infer valid access to
every child from an Active record.

Detail is one API call after domain discovery. It includes the app and ordering
shop, authorization period, every `auth_detail` shop/account, `record_list`,
optional `review_info`, and other returned authorization/configuration data.
Do not collapse authorization scope to only the ordering shop. Human output
shows dates, statuses, accounts, history and optional reviews; use JSON for all
scope/configuration fields.

The APIs require Partner account permissions and market OAuth admission.
Static implementation and local tests do not prove access for a real account.
On rejection report the safe HTTP/code/request ID, search knowledge and use the
verified page workflow. Do not print credentials in errors or reports.
