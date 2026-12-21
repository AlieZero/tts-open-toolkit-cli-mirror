# Work items and module handoff

A qualification draft satisfies only the qualification prerequisite for App
creation. Supplementing materials, submission/review, permitted configuration
and code preparation can proceed in parallel. Delegate sandbox shop creation to
`tts-sandbox`, which checks prerequisites by market, mode and actual entry point;
delegate products and orders to `sandbox-order-lifecycle`. Actual integration
testing waits for the required shop, materials, permissions and credentials.
Check the applicable release prerequisites separately.

The overall guide schedules work items; business modules verify operation
conditions and return facts. This agreement lives in Skills and conversation
context. It does not add a Toolkit API, scheduler or business database.

For first onboarding, prepare and save/read back the minimum draft allowed by
the current schema and server before full submission materials. Candidate
templates and seller verification alone are not drafts. Self-developed handoffs
retain binding, real draft, approval, requested markets and returned seller
markets separately. Resolve a different full market set by user acceptance or
cancellation before dependent continuation; never change the original target,
repeat verification or automatically refresh to reconcile it. Cancellation
stops further work without claiming rollback of an accepted backend write.

For a new first category form, hand off `form save` (`is_draft: true`) and
original-draft readback first; continue remaining content and permitted
development afterward. Full submission uses `form submit` (`is_draft: false`)
only when its requirements are ready. The CLI injects the flag; do not put it
in the private file. Existing real drafts/qualifications are reused.

## Minimum shared information

Reuse the current goal and action, confirmed business needs, account/original
site and execution method, target object, user choices and write scope as needed.
If an existing account is not logged in, guide login first; Global/TTP login and
registration are interoperable. After login, check Toolkit authorization and read
available facts. Ask only for necessary information, intent or choices the tools
cannot obtain; do not require all materials at once.

For each fact, record the object, actual content, source, observation time and
evidence boundary. Use App GlobalService ID, LocalService ID, App Key,
qualification Identity, category ID, Seller ID and Shop ID separately. Display
times as dates and times with an explicit time zone; do not guess units.

| Work item status | Meaning |
| --- | --- |
| Unverified / Ready to start | Conditions unknown / Required conditions verified |
| In progress / Waiting for user | Running / User materials or page confirmation missing |
| Waiting for external result | Application submitted; review tracked separately |
| Blocked by a condition | A verified rejection condition applies to the current action |
| Awaiting readback / Complete | Write accepted or uncertain / Evidence required for this action obtained |

Application submission can be complete while a new review follow-up remains
pending. Saving configuration can be complete while verification that it has
taken effect remains unverified. Existing qualifications and change applications
are independent; review for an additional region does not automatically revoke
the existing scope.

## Operation dependencies

Evaluate each action using the [eight module prerequisites](module-prerequisites.md).
Permission to prepare does not establish permission to create or run actual
integration tests.

- At least one qualification draft allows App creation without waiting for
  submission or approval. Materials/submission/review and App, development and
  test preparation are independent; check all applicable prerequisites at release.
- After submitting regional qualifications, App region applications and editable
  configuration changes can proceed in parallel. The applications do not replace
  one another.
- For App creation, verify creation capability, options and quotas. Creation
  scope does not replace the conditions for adding regions to an existing App.
- For sandbox creation, use the shop Skill to verify market qualifications and
  entry gates. Official Full creation and the current CLI/guide have different
  App requirements; do not apply one uniform blocking rule. App authorization
  still requires support for the shop market and SellerType.
- Code, required configuration, materials and permissions/authorization converge
  at actual integration testing. A missing input blocks only tests that depend on it.
- Advance review/publication using their respective live conditions and the
  user's selected markets. Being able to enter publication while UnderReview
  does not prove the service is live.

## Calls and returns

Pass the module the current action and purpose, selected object/method, necessary
access context, existing authorization scope, unverified gaps and the original
action to return to.

The module returns the completed action, object and new facts, sources and
observation times, which operations are affected by waiting, and the next
readback or candidate action. After preparing access or reading account facts,
the account module returns to its caller. The overall guide continues reading
business state needed for the next decision. Access on demand does not prohibit
proactive queries. When developer onboarding is required, hand off to its SOP
with the existing account, website login, drafts and known business choices;
saving, submission and review remain separate facts. Do not require another
OAuth attempt or expand this into an unrelated full inspection.

Handoffs between the two sandbox Skills also retain market, Core/Full,
SellerType, entity location, Seller ID, Shop ID, activation/onboarding status and
the current goal. Include Product/SKU/Order/Reverse ID as needed. New materials
require a usable shop; reading existing orders does not add prerequisites for
new materials.

For page handoff, provide the complete safe link, login-state switching,
remaining actions and readback; resume the original step on return. Record shop
authorization, browser login and quick credentials separately rather than
passing only a single "ready" state.

Also pass the selected regional group/special direction, current route and node,
the basis for completed/skipped steps, pending actions, next read and target
endpoint. Record waiting for Core automatic onboarding separately from Full KYC
awaiting the user's action. Full product listing goes to the P2 page; Core
listing branches according to actual generation capabilities. When page access
is already authorized, obtain the actual ticket, open the page and continue
available actions. Read back the original node on return; do not restart the
overall flow.

Prioritize the user's explicit current action. Otherwise, advance an ongoing
item that can produce a result, then choose an item that opens subsequent work.
While waiting, retain the pending item and move to another available action
under the same goal. Lead with one item per turn and at most two related
parallel suggestions.

## Evidence and recovery

Opening a page does not establish submission; dry-run does not establish a
write; submission does not establish approval; an accepted save/publication
does not establish that it has taken effect or is live. Unknown enums, empty
fields and failed reads remain unverified.

Use only the preview and execution contracts actually supported by the command.
Reuse existing specific write authorization; recommending a next step does not
authorize all writes. After a timeout or partial success, query the object and
individual results first, retain successful parts and avoid blind retries or
resource recreation.

After changing the account, App, market or configuration, recheck affected
conditions and do not mix evidence from old objects. Do not invent a cache
expiry. Preserve the original goal when the user changes direction; end it only
on explicit cancellation.

Without automatic subscriptions, provide a recheck entry point and do not
promise proactive follow-up. Across sessions, use the host's existing handoff
capability and explain its limits. Handoff and memory retain only references
and states without actual secret values. Do not retain Secrets, Tokens,
Cookies, login tickets, private application materials or review passwords.
Credential storage by controlled programs follows the shared workflow and is
not prohibited by this restriction on handoff content.
