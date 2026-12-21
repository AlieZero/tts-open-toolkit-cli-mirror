# T: Order payment and forward lifecycle

Process sandbox orders only. To diagnose an existing order, read that exact
order first; do not require shop creation or input preparation again.
Seller ID is for login; Shop ID and Main Order ID are for order APIs.
See [sources.md](sources.md).

Route: `T0 Read the exact order → T1 Assess mode/goal/allowed actions → T2 Execute once →
T3 Read back the same order's result → goal reached or original node resumed`.
For cancellation, refunds, returns or negotiation, enter
[R reverse and after-sales lifecycle](reverse-lifecycle.md) directly.
This route handles existing orders; it does not require recreating shops or products.

| Mode/goal | T1 Routing | T2 Execution |
| --- | --- | --- |
| Core, testing simulated states | Compare current state with server-supported operations | Use pay/transition below once, then read back |
| Full, actual payment/fulfillment | Assess actual payment, packages and fulfillment rules for the same order | Actual buyer payment/applicable fulfillment API/target Seller Center orders page; do not default to the Core simulation chain |
| Full, user explicitly requests simulation of a specific operation | First prove that the scenario is allowed; UI visibility is not evidence | Without evidence, do not send a simulation write; continue the actual order flow |
| Any mode, API capability missing or seller page action needed | Read existing order context and the actual goal | Ticket login with `--page orders`; for shipping configuration, enter the actual menu from the logged-in account |

Follow `tts-sandbox/references/page-handoff.md` for page actions. With existing
authorization, actually open the page, read the target order and complete
authorized actions; providing a link alone does not complete T2.
Retain actual market/Shop/entity context. The frontend does not define separate
EU/US/SG versions of this button chain; do not invent country-specific fixed
state diagrams. Prioritize server package and capability fields.

```bash
tts_open_toolkit sandbox order list --shop-id <shop-id> --main-order-ids '["<main-order-id>"]' --target-market <market> --json
```

Read again before each write and verify the same Shop/ID, current order_status,
fulfillment packages and reverse_limits. Require total=1 only for an exact
single-ID query; do not use a shop-wide list total. Screenshots, old responses
and UI labels do not replace currently allowed operations.

## State interpretation

| code / state | Handling |
| --- | --- |
| 100 UNPAID | The frontend shows simulated Pay only in this state; execute only if the user requests payment simulation and it is currently supported |
| 105 ON_HOLD | A new Core order may legitimately be in this state; check current progression/cancellation conditions, without recreating it |
| 110 TO_SHIP | Query current operation capabilities; this is not 111 in the verified simulation button chain |
| 111 AWAITING_SHIPMENT | The frontend may show next-step/cancel; SKU-level cancellation still requires live restriction checks |
| 112 AWAITING_COLLECTION | Check current progression and refund/return capabilities |
| 113 CANCEL_PENDING | Follow cancellation status; do not force fulfillment progression |
| 114 PARTIALLY_SHIPPING | Use package/SKU facts; do not claim the entire order has shipped |
| 120 SHIPPED | Check actual capabilities; do not equate this with 121 |
| 121 IN_TRANSIT | Check next-step and reverse support |
| 122 DELIVERED | Check after-sales conditions; do not assume simulation can continue to Completed |
| 130 COMPLETED | Forward terminal state; after-sales availability still depends on live restrictions |
| 140 CANCELLED | Already cancelled; do not pay or advance it |
| 0 / unknown | Stop state-dependent writes and inspect returned facts and knowledge sources |

The frontend `ChangeOrderStatusButton` displays
`105 → 111 → 112 → 121 → 122`, calling the same v3 update API each time.
This is a frontend button mapping, **not** a complete production state machine,
and it does not guarantee that each call reaches the displayed state.
CLI transition has no arbitrary target-status; the server determines the next
currently supported step.

## Execute only the step selected by the user each time

Explain current state, the specific action and readback. Reuse existing explicit
authorization for this object/operation. Obtain confirmation when required,
then add `--yes`. Do not choose an action merely because a button is available.

Simulated payment:

```bash
tts_open_toolkit sandbox order pay --shop-id <shop-id> --main-order-ids '["<main-order-id>"]' --target-market <market> --yes --json
```

Advance once:

```bash
tts_open_toolkit sandbox order transition --shop-id <shop-id> --order-id <main-order-id> --target-market <market> --yes --json
```

The current transition handler reads the exact order before sending one
mutation, then polls the same ID for up to 30 seconds. A changed status is
reported as `transition_accepted_status_changed`; the CLI does not invent a
target status or prove that another actor did not change the order.
`transition_accepted_readback_pending` means no change was observed in that
window. Continue exact-ID reads before any further advance. Cancellation stops
waiting and does not undo the mutation. Older installed versions require manual
readback; source changes alone do not upgrade them.

Read payment back through an exact order list query. pay is simulated and
does not establish receipt of funds. Check each fail_code in batch payment
responses; top-level success does not mean every item completed.
Do not loop through progression unless the user requested a business goal.

## Stop when the goal is reached

At T3, read the actual state of the same order/related packages and compare it
with the selected goal. For a single transition request, report that result.
If the user requests testing up to an allowed business stage, reread allowed
actions at each step and advance within authorization; do not skip state checks
or guess a target-state parameter. For unchanged states, timeouts, rejection or
partial shipment, recover using the table below rather than looping unconditionally.
Record actual mode, Order/Package ID, before/after states, source/time and next
action. For after-sales requests, hand the same object to R; do not create a
replacement order.

## Evidence-based recovery

| Situation | Next action |
| --- | --- |
| Timeout, interruption or network failure | Write result is unknown; read the exact object first, without retrying |
| Top-level nonzero code | Retain safe code/stage information; preserve any per-item successes separately |
| Top-level success with some nonzero fail_code values | List successful, failed and unknown items separately; do not resend the batch |
| Reported success but state unchanged | Stop repeated writes; retain before/after facts and inspect knowledge/logs and server-allowed conditions |
| On Hold cannot advance | Verify the order and current capabilities; do not recreate it or repeatedly transition to "unlock" it |
| reverse unsupported or quantity 0 | Explain the specific restriction; select another supported flow/page according to the goal, without bypassing it by changing enums |
| Permission, market or field error | Retain the original goal and inspect help/request context and `tts-knowledge-search`; OAuth login is not always the remedy |
| Command missing from installed package | Provide a verified specific page; do not restore old v1 or invent version/state parameters |

Output only necessary order facts, safe error information, source/time and
actionable next steps. Do not expose tickets, Tokens, request headers or complete
upstream responses.
