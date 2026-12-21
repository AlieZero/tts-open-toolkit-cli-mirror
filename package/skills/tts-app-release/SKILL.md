---
name: tts-app-release
description: Validate and submit TikTok Shop Partner App review materials and publish explicitly selected service markets through TTS Open Toolkit. Use for review submission, publication or eligibility checks with result readback.
---

# TTS App Review and Release

Before business execution, follow `tts-open-toolkit`'s
[capability discovery and access](../tts-open-toolkit/references/capability-entry.md).
Discover support, proactively prepare required access and preserve the shared
page-transfer conditions through review and publication steps.

## Module prerequisites

Review submission requires complete, authentic materials applicable to the
current App. Publication requires all applicable qualifications, permissions,
compliance, Listing and service/feature reviews for the selected markets,
plus authorization for the publication operation. A draft, App creation or
partial testing does not replace publication prerequisites. Entering the
publication flow does not mean live. Skip an inapplicable requirement only
when there is actual evidence that it does not apply.

Use this skill when the user asks to submit Partner App review or publish a
service, or check whether those actions are currently available. Inspect
`commands app --json` and the installed command's `help <command...> --json`
before preparing inputs. Read the relevant review/publish conditions in
[App details capabilities](../tts-app-manage/references/app-details-capabilities.md).
If that sibling Skill is not installed, rely on installed help and the checks
below; do not invent the missing reference.

For availability only, read detail and use publication dry-run without
collecting review passwords. Check command support/static availability
separately from object eligibility and observed server access. A valid
dry-run does not prove the write route's live admission. Do not use a real
submission as a probe.

## Guide review and publication

A qualification draft allows creation and development to start; it does not
replace publication prerequisites. Before publishing, complete all applicable
target-market requirements: entity/category/market qualifications, permissions,
compliance, Listing and service/feature reviews. Do not skip them because the
App has been created, testing succeeded or qualifications were submitted.
Skip only requirements that are explicitly inapplicable. Opening the
publication page or entering the flow does not prove eligibility.

Development and sandbox preparation can start after App creation. Publication
materials can be prepared in advance; feature demonstrations, screenshots
and videos must come from actual development and integration testing.
For changes to an existing live App, handle only the reviews required by the
current change, without onboarding or creating the App again. Perform only
reviews applicable to the current App and the user's selected markets.

1. Read entity, category and market qualifications. Verify that required
   permission packages have been obtained and enabled. When USDS/OPIS applies,
   use `tts-app-manage` to read the requirements, open the corresponding form
   for the user to complete and submit, then follow up on the result.
2. When the App needs a merchant-facing display, use `tts-app-manage` to
   complete each market's Listing description, media, contact details and
   applicable service review. Do not require every App to provide the same Listing.
3. Prepare the materials below and submit them only when App Review is required.
   Skip feature review if the actual self-developed review-exemption conditions
   are met; Custom alone does not establish an exemption. If materials cannot
   be entered or uploaded through the CLI, use `tts-page-cli-guide` to open
   the review form.
4. Follow up per market: wait or recheck while under review, correct rejected
   submissions according to the reason, and meet new review requirements when
   configuration changes require another review. Eligible markets can proceed
   independently; do not require every market to finish at once.
5. Show publishable markets and blockers. After the user confirms the scope,
   publish and read back. Report accepted submission separately from actual
   go-live; completion depends on the user's selected markets actually being
   live. Provide a recheck entry point when the status is uncertain.

Steps 2–4 below apply only to paths that actually require App Review.
Review-exempt paths proceed directly to publication eligibility checks.

1. Reuse the OAuth account and valid authorization; obtain OAuth when access requires it; App creation already starts from a qualification draft independently of submission/review. When developer onboarding is required, continue its SOP with the existing account and drafts, then resume the original release task. Release eligibility still requires its own checks. Read `app detail --service-id ID --json`.
   Confirm the GlobalService ID and actual App review/market states.
   Prefer per-region review statuses; distinguish partial approval from full
   approval. Missing/unknown statuses leave eligibility unverified.
2. Review submission requires a local `--review-file` JSON AppReviewInfo:
   website URL, nonblank test account/password, testing instructions, feature
   introduction, 1–10 uploaded screenshots and uploaded demo videos.
   Use the actual schema from command help for media references. Video duration
   must exceed 10 seconds; server admission verifies uploaded video metadata.
   Do not manufacture media IDs or claim a local upload was performed.
3. The CLI reads realtime achieved API packages for current review forms.
   Legacy forms require explicitly selected `integrated_apis`. Custom service
   draft IDs come from the current Listing response; `--draft-id` only asserts
   that selection. If review is already pending/approved, inspect its state
   instead of submitting again.
4. Run `app review submit --service-id ID --review-file FILE
   --dry-run --json`. Keep the file private; passwords are omitted from
   preview, readback and errors. Obtain any missing materials before execution.
5. To publish, first run `app publish --service-id ID --dry-run --json`.
   Show `candidates` and `unchanged_market_list`, including status names,
   `blockers` and `next_action`. A blocked dry-run completes the eligibility
   read; it does not publish. Select LocalService IDs
   explicitly from eligible candidates; never auto-select all markets.
   This publishes existing markets. For adding a market, editing seller
   types, C2P or submitting USDS/OPIS, use `tts-app-manage` to discover the
   separate `app market`, `app public-upgrade` or `app compliance` command.
   Enrollment and unsupported form interactions use `tts-page-cli-guide`.
6. Review the concrete submission and selected market scope with the user. Existing explicit
   authorization is sufficient; otherwise obtain authorization for this
   business write. Execute the chosen command with `--yes`.
7. Read back the actual review/market state. `submitted: true` means the
   server accepted the submission. It does not mean approved or live.
   `all_selected_live` and each selected market's state report the observed
   publication outcome. Use the printed recovery command for any uncertain
   response; do not blindly retry.

For a Custom App in `BETA_TESTING`, do not repeat `app publish`: the backend
excludes Beta markets from publication candidates. When `need_app_review=true`,
follow the selected market's review: WaitSubmit/Reject requires authentic
materials and submission/correction; UnderReview requires waiting and readback;
Approved requires checking the review-to-LIVE transition. Review approval
advances Custom Beta markets to LIVE. Unknown review state requires a detail
read, not a guessed submission. Already-LIVE markets need no repeat publication.
Keep Public App review/Listing checks separate; UnderReview can enter publication.

Formal failure output distinguishes `blocked` (no write), `rejected`,
`submission_unconfirmed` and `readback_pending`. Inspect `write_attempted`,
`submitted`, `readback_verified` and `next_action`; unconfirmed submission uses
`submitted=null`. `submitted_pending` is accepted but not fully LIVE.
Read back before retrying an uncertain write; never replace a blocked target
with another market automatically.

```bash
tts_open_toolkit app review submit --service-id ID \
  --review-file ./review.json --dry-run --json
tts_open_toolkit app publish --service-id ID --dry-run --json
tts_open_toolkit app publish --service-id ID \
  --local-service-id LOCAL_ID --yes --json
```

Publication checks server candidates, partner certificate, required USDS/OPIS
compliance, public-service Listing completion and per-market App review.
The frontend allows an under-review App review to enter the publication flow;
the CLI reports the resulting state and does not promise immediate launch.
Fix blocked Listing content with `tts-app-manage`.

Do not print, commit or persist review credentials in history. Remove temporary
material files you created after execution. Do not approve review, change
permissions, create services or expand markets as part of this skill.

While waiting for manual review, continue code, sandbox and material preparation
that does not depend on approval. Reuse an explicitly authorized publication
scope; rechecking state is not a reason to ask the user to confirm the same
operation again.

Return review submission, review results and the actual state of each selected
market, with sources and observation times. Follow reviews and markets
independently. A missing real demonstration blocks only materials/submissions
that need it; other materials can be prepared first. A recommendation to publish
in the overall guidance does not authorize publication. One market awaiting
review is not a shared gate for every market. If subscriptions are unsupported,
provide a recheck entry point rather than promising automatic review notifications.
