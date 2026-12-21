# Selecting a development shop mode

Source: [Seller Center development shops](https://partner.tiktokshop.com/docv2/page/seller-center-development-shops).
When current rules are needed, read the body with
`document get --document-id seller-center-development-shops --json`.
Redirect metadata is not the document body. On failure, state the failure and
mark current document rules as unverified.

| Dimension | Core Function | Full Function |
| --- | --- | --- |
| Goal | Product, order, fulfillment and after-sales API simulation | Complete TikTok buyer experience, actual checkout, finance, customer service and other flows |
| Basic KYC | No actual business/KYC materials required; Partner qualification is not waived | Actual materials and market-specific onboarding steps required |
| Buyer | Default simulated buyer needs no binding; check switches/candidates separately for custom buyers | Two distinct new test accounts: Official and Buyer |
| Payment | Simulated; no actual funds collected | Actual buyer checkout/payment, under explicit authorization |
| Visibility | No product discovery in the TikTok app | Discoverable with bound test accounts; invisible to ordinary accounts |
| Fidelity | Simulated states are not the complete production flow | Suitable for tests that depend on an actual buyer flow |

Separate post-creation onboarding routes. Core is normally processed automatically
by the platform; while creating, wait and read back the same object.
For Full, inspect current state to decide whether actual KYC in Seller Center
is needed; reuse directly if already complete. See lifecycle-routes.md for the
complete region → mode → settings → readiness route and shop-lifecycle.md for
exceptions. Core/Full names do not establish actual completion.

Recommend a mode based on the goal first. Core/Full, local/cross-border and
Individual/Business are independent dimensions. Full cross-border is unsupported;
see [regional-rules.md](regional-rules.md) for the matrix and exceptions.
Assess App prerequisites using entry differences in
[creation-workflow.md](creation-workflow.md). New shops, existing shops, App
authorization and actual API tests each require their own condition checks.

Current CLI Full order create returns `buyer_checkout_required` and routes to
actual checkout. The frontend still mounts Full Buyer View; this establishes
only that the UI exists, not that the simulation backend supports the action.
Do not infer from old documentation that the backend will never support it;
use the installed CLI contract and actual scenario facts.

Binding permanently converts a TikTok account to a test account; unbinding does
not restore it. Do not use production accounts. Binding and payment require
explicit user authorization. On failure, check actual account region,
device/network, publication state and other relevant facts, and use
`tts-knowledge-search` for applicable sources.

Return shop creation and state handling to [tts-sandbox](../SKILL.md).
Delegate products/inventory/logistics, ordering and forward/reverse workflows
to `sandbox-order-lifecycle`.
