# R: Cancellation, refunds, returns and negotiation

Start from an existing order or reverse order. First read the exact Main Order ID
in the same Shop; do not create new products/orders first. Retain market, mode,
entity and the user's intended after-sales result. Assess capabilities separately
for Core simulation and Full actual after-sales work; do not claim simulated
results establish receipt of a real refund.

## R0 → R1 Read restrictions and select the action

```bash
tts_open_toolkit sandbox order list --shop-id <shop-id> --main-order-ids '["<main-order-id>"]' --target-market <market> --json
```

Read order_status, reverse_main_orders, order/SKU-specific reverse_limits,
reverse_reasons and returnable quantities. Check whether an existing reverse
request can be reused to avoid starting a duplicate.

| User goal | Conditions to assess | Next node |
| --- | --- | --- |
| Cancel | cancel currently allowed, whole-order/SKU scope and valid reason | R2 initiate, then R4 readback |
| Refund only | Currently supported type/reason, corresponding SKU and quantity | R2 initiate → R3 if actual response/negotiation is needed → R4 |
| Return and refund | Above conditions plus current return-flow requirements | R2 initiate → R3 seller response/return shipment according to state → R4 |
| Negotiate/ship back an existing request | Exact reverse ID and currently actionable operations | Directly R3; do not start again |
| Unsupported or missing information | Verify actual restrictions and sources; do not select the first supported type instead of the user's intent | Explain the gap; change route only after the user selects another allowed goal |

Match reason, quantity and action at the same order/SKU level; do not mix in
another SKU's restrictions. Frontend On Hold cancellation is whole-order;
SKU-level cancellation is shown only at 111 and still requires live support.
If `count_limit` is missing or 0, do not fall back to purchased quantity.
Do not fabricate unknown values. There is no verified country-hardcoded
after-sales allowlist; do not infer supported types from a region name.

`reverse_type=4` retains the protocol symbol `RETURN_REQUEST_CANCEL`. Its
historical "cancel return request" label does not establish the current sandbox
simulation action. Select type/reason from the same order's returned restrictions;
do not change numeric enum values or infer cancellation eligibility from a label.

## R2 Initiate and read the reverse order

For Core, or a current scenario verified to allow simulation, reuse authorization
for the selected object/action and construct the request from actual restrictions:

```bash
tts_open_toolkit sandbox order reverse start --shop-id <shop-id> --main-order-id <main-order-id> --start-reverse-request '<JSON containing the currently allowed fields>' --target-market <market> --yes --json
```

Handle actual Full after-sales work through currently supported APIs or buyer/seller
pages. Do not default to simulated reverse as a substitute for a real refund.
If no usable CLI exists or a response must be performed on a page, follow R3's
page branch. After initiation, read the exact reverse record for the same main
order and obtain Reverse Main Order ID. Request acceptance does not mean
cancellation is complete or refunded funds have arrived.

## R3 Continue according to current reverse state

| Current need | Actual action | Read after returning |
| --- | --- | --- |
| Seller response or negotiation | Target Seller Center `/order/return`; for buyer-side actions, use supported PC Buyer View buttons or an actual buyer entry | Operation/state result for the same main order and reverse ID |
| CLI does not expose negotiate | Do not invent a command; perform actual ticket login to home under the page contract, then enter the same account's complete after-sales link | Original reverse record; opening the page does not establish completed negotiation |
| Simulated return shipment currently allowed | Call reverse ship with the actual reverse ID, returned carrier and actual test tracking number | Return-shipment record/logistics state |
| Full actual return shipment | Follow the order's actual return/logistics flow and explicit authorization | Actual package/logistics and reverse state; do not present simulation as reality |
| Review/response pending | Retain the request and identify the waiting party and exact recheck action | Same reverse record; do not start again |

```bash
tts_open_toolkit sandbox order reverse ship --shop-id <shop-id> --reverse-main-order-id <reverse-main-order-id> --shipping-provider-id <provider-id> --tracking-number <tracking-number> --target-market <market> --yes --json
```

Do not substitute Main Order ID for Reverse ID or invent a carrier/tracking number.
An `invalid order status` response while review/response is pending is a state
restriction. Resolve the seller/buyer response through the applicable page or
supported API, then reread the reverse order; do not repeat shipment or initiate
a replacement request to bypass it.
Follow `tts-sandbox/references/page-handoff.md` for page actions. Reuse actual
opening authorization and business response/refund permissions separately;
permission to open does not imply a broader write scope.

## R4 Endpoint and recovery

Assess the user's goal from the same order and reverse record. Record request
submitted, response completed, cancelled, shipped back, refund processing and
refund completed separately. Without evidence of funds arriving, do not claim
receipt of a refund. Reverse-state enums follow live responses/contracts;
do not treat forward 140 as every after-sales endpoint.
Read unknown results first, preserve partial success and do not repeat start/ship.
For rejection, inspect the actual reason; use `tts-knowledge-search` with
operation, market and safe error information to find remedies.

Return Main/Reverse ID, current forward/reverse states, completed actions, waiting
conditions and recovery node. Stop once the authorized request-initiation goal
is complete. For a complete after-sales goal awaiting external results, state
pending explicitly; do not claim the entire lifecycle was executed or promise
background automatic follow-up that the tool does not provide.
