# O: Order creation

## O0 Read conditions and select the mode

Use same-market account list/detail to confirm activation=1, onboarding=4 and
Shop ID. Return product gaps to P and inventory/warehouse/logistics gaps to I,
then resume O after completing them; do not recreate the shop.
Build order inputs from actual Shop/SKU/delivery candidates, the schema and the
user's quantities and intent. Reuse regional handling from the shop route;
do not invent separate order APIs for SG/US/EU.

| Mode | Creation route | Facts that cannot be substituted |
| --- | --- | --- |
| Core | Current inputs → default/custom simulated buyer → single v3 create → exact order readback | Generation quota does not block existing SKUs; simulated payment is not actual receipt of funds |
| Full | KYC/required settings → published product → test buyer can see the product → actual checkout → same-order readback | CLI `buyer_checkout_required` is routing; do not bypass it by sending a Core simulation request |

## O1 Core simulated orders

1. The default platform buyer needs no binding. Query actual candidates from the
   market's `sandbox buyer list` only when the user selects a custom buyer and
   `enable_use_custom_buyer=true`. Pass numeric country fields explicitly as
   documented in help; a missing RegionCode does not mean OAuth login is required again.
2. Select actual SKUs, quantities and cumulative inventory from `product list`,
   and an actual logistics service from `shipping-info get`. The frontend summary
   records a maximum of 3 products; execution must still read current UI/help
   limits rather than treating a historical quantity as a permanent maximum.
3. Assemble the current `shop_orders` schema. Do not guess enum values for Shop,
   SKU, logistics_service_id, payment_method, order_quantity or other fields.

   ```bash
   tts_open_toolkit help sandbox order create --json
   tts_open_toolkit sandbox order create --shop-orders '<JSON array built from the actual schema and candidates>' --target-market <market> --dry-run --json
   ```

4. Once authorization covers the action and fields are complete, remove dry-run
   and submit once according to installed help. The CLI uses fixed v3; do not
   add a version parameter or call the removed v1.
5. Execute O3. A new order may be On Hold; do not recreate it to obtain Awaiting Shipment.

## O2 Full buyer checkout

1. Verify Full requirements separately along the shop route: necessary KYC/tax,
   distinct new Official/Buyer accounts, and account/device regions. Reuse
   completed nodes; confirm permanent conversion by binding and payment scope separately.
2. Create/publish new products through P2 ticket login to Seller Center; skip
   creation for an existing usable product. Use I to confirm inventory, warehouses
   and delivery, and verify that this test buyer can see the product.
3. When current CLI order create returns `buyer_checkout_required`, continue this
   route directly without repeated retries. Full Buyer View in the frontend does
   not prove simulation writes are available.
4. The test buyer selects the product and an actual payment method in the TikTok
   app and checks out. A Seller Center ticket provides only a seller session;
   **it cannot log in to the buyer app or replace payment confirmation**.
   Continue with authorized applicable tools where available; otherwise hand over
   only the minimum checkout steps that require the user. Actual payment requires
   explicit authorization; an official low-price example is not authorization
   to change prices automatically.
5. Use `seller-center open --page orders` under the page contract to query actual
   orders in the same shop, or obtain Main Order ID through an applicable order
   API. Opening the orders page does not prove successful payment. If payment is
   unknown, verify the transaction/order first; do not ask the user to pay again.
   Then execute O3.

## O3 Single creation result and recovery

For CLI creation responses, check top-level code and each
`data.results[].fail_code` and valid `order_id`. An overall nonzero code can
still include partial success. Save successful IDs; missing results are unknown.
Do not fabricate Shop ownership from array positions; read the actual order to
recover its Shop. Verify Full page checkout using its actual order/payment
results, without requiring CLI code/results fields on the page.
The routes converge at the exact order ID and current state.

Current source sends creation once, then polls exact-ID queries for up to
30 seconds. `created_and_read_back` confirms every returned ID in exactly one
requested shop. `creation_accepted_readback_pending` preserves successful
creation acceptance while query visibility is delayed or reads fail; query the
returned IDs without resubmitting. A rejected/partial batch is reported separately.
Cancellation stops readback and does not undo an attempted creation.

```bash
tts_open_toolkit sandbox order list --shop-id <shop-id> --main-order-ids '["<main-order-id>"]' --target-market <market> --json
```

Require total=1 only for exact single-order filtering; check main_order_id, Shop
and actual state. If an API is inapplicable to Full, use a currently supported API
or actual Seller Center page to read the same ID. A read failure does not mean
creation never occurred. Current source's automatic readback does not replace
explaining partial success; old installed packages need manual readback.

| Result | Recovery point |
| --- | --- |
| Product/inventory/warehouse/delivery gaps | Return to the corresponding P/I node and rebuild required inputs after completion; query unknown creation results first |
| Core write timeout or missing batch results | Query the same objects first; do not resubmit unknown items or resend successful items |
| Creation accepted, exact-ID readback still pending | Query the returned IDs in the same market; do not send another create |
| Full product not visible/payment rejected | Check publication, test account, region and payment facts separately; continue with the original product/transaction |
| Only the page opened, or the user says they clicked submit | Await readback; do not declare order ready |
| Exact order and current state confirmed | Creation goal complete; enter T/R only if the user requests fulfillment or after-sales work |

Return mode, market, Shop, Order ID, actual state, successful/failed/unknown items
and the next action. Successful creation does not automatically authorize all
payment, fulfillment or after-sales writes.
