# Shop state and recovery

Read `sandbox account list` for the target market, then detail using candidate
Seller IDs. Shop ID must come from `detail.shop_info.shop_id`, not Seller ID.
account_type=1 is Full, 2 is Core; seller_type=1 is cross-border, 2 is local.
Use this run's market list for `activation_status`, and matching top-level detail
fields and `sandbox_account_basic` for onboarding. Detail activation may be absent
or default to `0`; it does not override the list. Missing/unknown/inactive list
activation still blocks readiness. Do not reuse an old list or fill missing
detail onboarding from list onboarding.

## Decide onboarding by mode first

- **Core**: Ordinary creation uses platform automatic onboarding. For settled=5,
  retain the original account and wait for readback. The shop is ready only with
  settled=4, activation and Shop ID. Do not default to actual KYC in Seller
  Center or infer synchronous success from "automatic".
- **Full**: Read current state first; skip KYC if already successful. Only when
  submission or correction is needed, use `seller-center open --page onboarding`
  for ticket login to the target Seller Center and complete required KYC in the
  actual form. While awaiting review/creating, continue the original application;
  do not resubmit.
- **Abnormal Core onboarding states**: Do not automatically apply Full's materials
  checklist to 1/2/3/6. Verify the same account_type, state source, explicit page
  requirements and knowledge base. Act only when the actual scenario proves an
  operation is needed. Without evidence, record abnormal/unknown; neither skip
  it nor force manual KYC.
- The frontend has no fixed country-specific KYC switch. After entering the
  regional route, **use this shop's state and page**. Do not invent rules such as
  "all EU exempt from KYC" or "all Full shops must repeat KYC".

Current CLI `sandbox-account-state.mjs` also returns generic `onboarding_required`
for Core settled=1. This is a runtime-message granularity limitation, not proof
that Core requires manual KYC. Diagnose the exception first; retain runtime
readiness gates.

## Recover according to current state

| Current fact | Allowed next step | Completion evidence |
| --- | --- | --- |
| No suitable account | Check creation rules and create if necessary; distinguish App blockers by entry | Creation result and details for the exact account name |
| activation_status=2, inactive/expired | Check current quota and reactivation help; activate after authorization or use management page | Fresh market account list activation_status=1 for the same Seller ID |
| activation_status=1 | Continue reading onboarding state; do not order directly | Onboarding state and Shop ID |
| settled=1, awaiting submission | Full: ticket login to onboarding and process; Core: verify actual pending actions using the exception branch above | Actual operation result and fresh detail state |
| settled=2, awaiting review | Retain the original application; explain waiting and next check; continue code preparation | Later detail for the same account; do not promise automatic listening |
| settled=3, rejected | Full: inspect/correct the original page; Core: verify the exception first and correct only if proven necessary | Original application result and state change |
| settled=4, complete | Enter new-product/order preparation only with activation and Shop ID; Full also checks goal-specific settings | activation=1, settled=4 and known Shop ID |
| settled=5, creating | Read original account details and preserve unknown results; do not recreate/resubmit | Actual state after creation finishes |
| settled=6, finally rejected | Read the reason in the original record; search knowledge to confirm support/appeal paths | Clear reason and actionable next step; do not default to another shop |
| settled=0, missing or unknown | Stop readiness-dependent writes for new inputs; inspect page/support sources | Explainable current state |

Readiness requirements apply only to new products, logistics preparation and new
orders. For existing-order reads and state diagnosis, read the order first; do
not add new-shop creation, App or new-product prerequisites.
Current CLI product list/generate, shipping-info and order create check accounts
internally; old versions may require explicit reads.

A returned Shop ID with settled=5 is still pending. A page opened without
submission is still missing. Output `ready / missing / pending / unsupported / failed / unknown`
separately for each item, with safe sources and observation time.
Do not turn failure into an empty result or unknown into failure.

After Full KYC has been handled according to onboarding state, verify tax,
logistics and Official/Buyer test accounts required by the current goal; see
[regional rules](regional-rules.md). For API integration testing, check the
selected App's scope and [credentials](credentials.md). Act only when the goal
requires it; do not automatically expand into actual payment.

Official guidance previously listed limits including 10 total accounts,
reactivation after 180 days, 10 Buyer accounts and QPH<18,000.
Actual actions use current metadata/configuration and the latest guide, not
historical numbers overriding live quota. After page return, read the same
object under the same profile/config, retain the original task and continue.
Do not ask the user to describe everything again from creation.

Every recovery follows lifecycle-routes.md back to the original node.
Actually open, process and read back page steps under page-handoff.md.
A link or opened=true alone cannot mark "awaiting user action" complete.
