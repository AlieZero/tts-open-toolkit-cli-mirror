# Resume after an authorization failure

Keep the user's goal, selected account, website login, category, markets and
materials. Website login, Toolkit authorization and onboarding are independent
states. `auth status --json` reads only local Toolkit state; a false value does
not establish that website login failed or registration is incomplete.

When a login or protected read fails, inspect its `recovery`: `stage`, `reason`,
safe `business_code`, `business_message`, `request_id` and `next_action`. The
stages distinguish setup, browser authorization, callback, token exchange,
credential saving, refresh and API request. Never ask the user to copy Tokens,
Cookies or one-time authorization codes.

| Evidence | Action now | Completion and resumption |
| --- | --- | --- |
| `credential_store_unavailable` before authorization | Run `auth doctor --json` with the same `--config`; use `--credential-store pass` to inspect headless Linux setup. Follow the initialization steps below. | Doctor reports an available provider; explicitly resume login, then check auth status before the original command. Existing credentials remain intact. |
| Linux `browser_unavailable` | Use a workstation browser with `auth login --headless --callback-port PORT` and matching SSH forwarding. | Callback, token exchange and protected saving complete, then resume the original operation. |
| Expired access with recoverable refresh credentials | Let the needed protected read refresh once. | A successful read resumes the same task; ordinary refresh failure goes to diagnosis. |
| Missing credentials and no prior failed authorization | Guide one `auth login`, preserving the selected account and request environment. | Token exchange and credential saving must finish; then resume the original command. |
| A login attempt failed | Read its stage and safe error evidence; keep completed website login. Automatic login is paused for the same configuration, profile, client, origins and explicit PPE environment. | Diagnose the original failure; explicit `auth login` may be retried after resolving it. Successful authorization clears the pause. |
| `invalid token` or another token rejection after login | Diagnose the callback, exchange, refresh or request identified by `stage`, at the same origin/environment. Do not start another automatic login or restart registration. | Authorization is repaired and the original protected operation succeeds. |
| Developer onboarding required (`onboarding_required`) | Continue the onboarding SOP with the existing account, website login, confirmed business choices and drafts. Confirm only missing choices or form materials; do not repeat OAuth or request a registration/submission/review questionnaire. | Save and read back a real qualification draft, then advance materials/review and permitted App/configuration/code work in parallel. Obtain Toolkit access only when the next protected action needs it and resume the original task. |
| Anonymous read returns `no login` | Diagnose service-side anonymous admission using its route and request_id. Continue applicable public knowledge or original-page steps. | An actual anonymous response succeeds; never substitute forced login or infer an unregistered account. |

Give one primary next action with its exact command or complete verified page
link, required information and completion criterion. Present onboarding as
“Complete developer onboarding”, without introducing an upstream error name
or requiring authorization-page diagnosis first. The CLI adapts legacy
responses and saved failures to the same business guidance.

Follow `tts-developer-onboarding-guide`'s **New developer flow**. Reuse the
confirmed site; for an undecided first site, recommend US/TTP for a US entity
serving US, otherwise Global/ROW under confirmed conditions, explain the reason
and obtain confirmation. Say that the business site cannot be changed after
onboarding whenever giving its enrollment link. Then confirm a real category,
save/read back a draft and continue the two parallel tracks. Reuse an existing
application instead of submitting again. Public candidates remain available;
an anonymous rejection alone does not establish onboarding state.

With usable Toolkit access, read `account partner get`. For explicit
`settled_area=0`, pass the user's confirmed first `--site` to the existing
ordinary-category form flow. Use `entity form submit --initial` only when its
live list confirms no matching entity. For confirmed self-developed intent,
read seller-account state and candidates; `is_seller_account=true` prefers
`onboarding seller auto-settle`, while necessary identity verification uses
the user's chosen seller email/SMS send/verify commands. Missing seller facts
or eligibility/permission errors never justify automatic code fallback.
Read back the actual site, binding and qualification; acceptance alone is
insufficient. Do not turn a supported first form into a blanket page handoff.

For established identities, retain their actual business SiteRegion. Other
unreadable personal facts remain evidence gaps; inspect the current page and
do not ask the user to redo a completed login.

After a human page action, resume the same selected application and read back
when access is available. Page opening, website login, token exchange, draft
saving, submission and review approval each require their own evidence.

## Headless Linux setup

1. Install `pass` and `gnupg` using the host package manager. Reuse an existing
   GPG key; only if absent, run `gpg --full-generate-key`. Inspect key IDs with
   `gpg --list-secret-keys --keyid-format LONG`, then run `pass init GPG_KEY_ID`
   only for an uninitialized store, replacing the placeholder with the real key.
2. Run `tts_open_toolkit auth doctor --credential-store pass --json`. Doctor
   without an override follows the selected configuration's saved provider.
   An available provider is not proof of successful authorization.
3. On the workstation run
   `ssh -N -L 18888:127.0.0.1:18888 USER@LINUX_HOST` with the actual SSH target.
   On Linux run
   `tts_open_toolkit auth login --credential-store pass --headless --callback-port 18888`.
   Open the printed authorization URL in the workstation browser. Keep both
   processes running until the callback completes.
4. Use `auth status --json` to confirm Toolkit authorization and resume the
   original command. Retain the same configuration and explicit PPE headers
   throughout. Never reset existing keys, use plaintext token storage, or ask
   the user to copy callback codes. Login preflight fails before browser or
   callback startup when the provider is unavailable.
