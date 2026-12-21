# I: Inventory, sales warehouses and delivery

Start with the selected Shop and product/SKU. If the shop is not ready, return to
the original shop node; if a product is missing, follow P. Do not start this
preparation route when diagnosing an existing order. Complete only settings
required by the current goal.

| Node | Read and assess | Perform missing actions | Completion evidence / next step |
| --- | --- | --- | --- |
| I1 SKU inventory | Inventory for the same SKU in product list and cumulative purchase quantity | Use ticket login, then `/product/stock` | The same SKU's stock_count covers the requested quantity → I2 |
| I2 Sales warehouse | Actual warehouse API/page; `seller has no sales warehouse` identifies a specific gap | `/profile/seller-profile?tab=warehouse_address` | Actual sales warehouse ready; retain unknown if no readable evidence exists → I3 |
| I3 Delivery service | Use `sandbox shipping-info get` to read available services and applicable scenarios | `/logistics/delivery` | Obtain a logistics_service_id usable for this order → I4 |
| I4 Shipping coverage | For Seller Shipping, verify coverage of the buyer's region | `/logistics/shipping-template` | Actual coverage of this buyer's region → O order creation |

Route:
`Same Shop/SKU → I1 → I2 → I3 → I4 (only when applicable) → selected order inputs ready`.
shipping-info does not prove sales warehouse readiness; a SKU's existence does not
prove Active status. If page/API fields are missing, retain unknown rather than
claiming all prechecks passed. Read only necessary facts; do not rewrite
configuration just to make the workflow uniform.

There are no current CLI page enum values for the inventory, warehouse, delivery
or template pages above. Follow `tts-sandbox/references/page-handoff.md` and
actually execute `--page home --yes` to log in to the target account with a
ticket. Then use the complete target link with the same safe domain and
shop_region/global_seller_id. Verify the account on the page and complete actual
addresses, inventory and delivery rules within authorization; ask only for
missing information. Without browser capabilities, only open automatically and
hand over the minimum page actions, explicitly stating that page steps are unfinished.

Reuse the shop route's regional branches: return US publication/tax issues to
P/the KYC configuration node; return an ID Tokopedia goal to association status.
For cross-border shops, use the actual warehouse/shipping scenario. A US_SHIPPING
tag does not prove that a warehouse has been established. Do not infer a default
logistics service or warehouse address from the country.

The current catalog includes `sandbox shop settings update`. Use it only if its
actual schema supports the setting at hand; a command containing settings in its
name is not a way to create a sales warehouse. Read back unknown write results
first and return the current I node. On completion, hand Product/SKU, actual
inventory, warehouse facts, logistics service and coverage to O. For an
inventory-only request, stop once the user's goal is reached.
