# Self-developed seller onboarding

Discover installed commands before execution and reuse the current OAuth
account, environment and confirmed business choices. This flow serves tools for
the user's own shops; confirm a real self-developed candidate using
`onboarding category options list`. Read its generated `category_type`, country,
category and market. Role 2 or an App's Custom/Public type alone is insufficient.

Read `account partner get` and `onboarding category list` first. Reuse an
approved self-developed qualification; existing pending or restricted records
continue their original review. For a fixed site, keep the server's site.
For an explicit `settled_area=0`, confirm `--site ROW|US` with the user before
the first write. Missing fields are unknown. A proposed site is never stored
as an established account site; each request checks live account facts.

| Account evidence | Next action |
| --- | --- |
| Approved self-developed qualification | Reuse it; existing `onboarding category market refresh` handles all eligible missing markets under its own rules |
| No approved qualification and `is_seller_account=true` | Prefer `onboarding seller auto-settle`; do not ask for a verification code first |
| `is_seller_account=false` | Present email/SMS choices and reuse the chosen method; send once, then verify |
| Seller state missing or unreadable | Read or diagnose account facts; do not infer non-seller or choose a code method |
| Verification accepted, seller binding read back, no approved qualification | Reuse a real draft if present; otherwise prepare the original category form and save/read back its minimum permitted draft. Do not repeat seller verification |
| Returned seller-market set differs from the requested set | Show both full sets and ask the user to accept the actual markets or cancel further onboarding; resolve this before continuation or expansion |
| Network failure or uncertain write | Read back account and qualifications before any subsequent write |
| Region, sub-account, seller-review, permission or qualification restriction | Resolve the actual business condition; codes cannot bypass it |

## Commands

All examples omit `tts_open_toolkit`. Replace selections with live confirmed
values; commands accept the usual config/API-origin/header and JSON options.
`--dry-run` makes no requests, exports no materials and sends no code.
Each actual seller operation requires `--yes`.

| Operation | Command | Private input |
| --- | --- | --- |
| Automatic seller onboarding | `onboarding seller auto-settle --site ROW --country CODE --category-id ID --market CODE --yes --json` | Optional `--body-file FILE` with the confirmed `business_identity`; never pass contact details or codes in arguments |
| Send seller code | `onboarding seller code send --method email\|sms --site SITE --country CODE --category-id ID --market CODE --body-file FILE --yes --json` | Email: `{"email":"..."}`; SMS: `{"mobile":"..."}`. An optional confirmed `business_identity` can supply selectors |
| Verify seller | `onboarding seller verify --method email\|sms --site SITE --body-file FILE --yes --json` | Email: `email`, string `code`, live `business_identity`; SMS: `mobile`, string `code`, live `business_identity` |

Use the same account, site, contact and self-developed selection for sending
and verification. Do not invent IDs or copy a candidate from another account.
When several markets match, obtain the missing selection rather than choosing
the first. No command silently selects the verification method.

Seller verification uses `/verify_seller/send_email`, `/email`, `/send_sms`
and `/sms`; automatic onboarding uses `/verify_seller/auto_settle`, all under
`/api/v1/partner/profile`. Form-contact email verification is a separate flow
under `onboarding email code send/verify`, with its own tickets. Do not mix them.
Contacts, codes and credential fields are excluded from normal output/logging.

## Readback and recovery

Automatic onboarding can open the seller's actual eligible markets; the
requested market is a target, not a restriction on the server's side effects.
The backend may accept an already-qualified seller with an empty `markets`
response. Always read actual personal qualifications and seller binding.

Compare the complete returned set, not just whether it includes the selected
market. For a requested JP and returned MY, or requested JP and returned JP+MY,
show the difference and wait for acceptance or cancellation. Preserve the
original requested selection. Acceptance permits continuing with the confirmed
actual markets using their real records; it does not authorize another seller
write or an unrelated expansion. Cancellation stops further onboarding; it
does not roll back bindings or qualifications already written by the backend.
Missing, empty or malformed response markets remain unknown. Never substitute
approved qualification markets for that response or retry to obtain it.

- Code sending acceptance does not prove delivery, identity verification or
  qualification creation. It never saves/submits an ordinary category form.
- `write_accepted=true` records the API's acceptance.
- `seller_markets` contains only a valid, nonempty complete set from the
  accepted seller response; `null` means unknown. `market_confirmation_required`
  is `true` for a different set, `false` for the same set, and `null` when
  comparison is unavailable. `selection.market` retains the original target.
- `seller_action_verified=true` means the accepted seller action's binding was
  read back; site establishment remains separate in `site_state`. It does not
  mean qualification approval or a fixed business site.
  `draft_verified` records a real draft for the selected category/market.
  Ordinary sellers may only be bound by email/SMS verification; other eligible
  seller paths may create approved qualifications. Use the observed state,
  never assume all verification methods have the same qualification effect.
- `readback_verified=true` requires an approved self-developed qualification
  with actual markets, seller binding and an established server site.
- `target_market_available` reports whether the selected market is among
  approved qualifications; `markets` keeps this existing approved-scope meaning.
  A market difference must be confirmed first. Use existing market refresh only
  for a confirmed eligible expansion goal, not as automatic recovery from a
  seller-market mismatch. App scope remains independent.
- When binding is verified but qualification approval is absent, reuse a real
  draft or use `onboarding category apply` / `onboarding category form get`,
  then `form save` and read back.
  Keep the original selection until any market change is confirmed. Minimum
  draft requirements follow the current schema and backend eligibility; seller
  verification alone is not a draft. With a real draft, progress permitted
  App/code work and remaining materials/review in parallel.
- After accepted but incomplete readback, use `account partner get` and
  `onboarding category list` with the same config and headers. Do not repeat
  registration, OAuth, code sending or auto-settle merely to recover output.
- Diagnose the original business code and request ID on failure. Switch to a
  code method only for verified seller-linkage/identity-verification need;
  unknown errors do not authorize this fallback. Use `tts-knowledge-search`
  for an unresolved business restriction.

Retain explicit page choices and transfer only a verified unsupported human
step to the original page, matching account/site/environment/application.
Afterward, read back and resume the original task.
