# Capability discovery, access and page handoff

Use this entry before performing a business task or reading personal progress.
Keep the original goal, selected object, account, environment and method.
General explanations, public document questions and documented link-only
requests do not require login. An explicit page choice can go directly to that
page; prepare Toolkit access only if a necessary supporting operation needs it.

## Discover the supported action

1. Reuse capability evidence for the same installed CLI version, otherwise run
   `tts_open_toolkit commands <module> --json` and inspect the relevant
   `tts_open_toolkit help <command...> --json`. Omit the module when unknown.
   Both are local discovery and require no login.
2. Prefer the matching business command. If none fits, inspect
   `tts_open_toolkit devapi list --json` and the listed method's contract.
   Do not invent commands or treat an uninspected capability as unsupported.
   If the CLI is absent or too old, explain that installation/version gap;
   retain the local option and follow the existing installation/update gates.
3. Separate static `availability`, `authentication.requirement` and current
   account/business state. Discovery returns `accountStatus` and
   `businessEligibility` as `not_checked`; it does not prove execution access.
   For older versions without these fields, read the relevant help and this
   Skill's access rules. Unknown metadata is not evidence of public access or
   a reason to switch to a page.

## Prepare only the access this action needs

- For protected execution, check `auth status --json` in the same configuration.
  Reuse valid access; use an available refresh credential through the intended
  protected request. If credentials are missing or unrecoverable and no failed
  authorization is pending, proactively explain why login is needed and guide
  `auth login` once. After completion, resume the original command.
- For an authorization failure, follow [authorization recovery](authorization-recovery.md).
  Do not repeat login across commands. When developer onboarding is required,
  continue its SOP with the existing account, confirmed business choices and
  drafts. Present the business action without an upstream error name.
- Optional OAuth reads can run anonymously without login or refresh. Website
  sessions, merchant authorization and Toolkit OAuth are separate requirements.
  Explain a supported protected action as “available after authorization”;
  do not hide it because the account is not yet authorized.

## Select the method and continue

Reuse the user's method choice. When App/form flows require a method choice,
present discovered CLI/file support and the verified page with actual
requirements before collecting inputs; do not silently choose either method.
For supported category forms, recommend local Agent/file handling if no method
is selected, show the original page as an alternative and confirm only that
undecided choice. Keep an explicit page selection. Missing required materials
or unresolved validation stay on the same local track; collect actual values
and files, then validate/save/submit within existing authorization.
For other authorized work, continue with the supported command.

Transfer to a page only when the user chooses it, a specific tool gap or
diagnosed access restriction requires page handling, or a step necessarily
requires human interaction (such as consent, CAPTCHA or an unsupported form).
Form length, missing OAuth or an uninspected command are not sufficient reasons.
Apply the same rule before delegating to another Skill.

For sandbox authorization, use one-click quick by default. Standard and merchant
authorization links are reserved for an explicit request to test the real
merchant authorization journey. A generic sandbox authorization request,
quick failure or old CLI version must not select that journey automatically;
diagnose the gap, follow existing update gates as needed and resume quick.
Preserve the mode when resuming a deliberately selected real-authorization test.

Hand over only that step, with its exact entry, required action and completion
criterion. Retain prepared values and the original object. On return, read
the affected state and continue; a page opening does not complete the task.
Never repeat an uncertain write. Preserve existing confirmation and credential
handling rules; capability discovery itself authorizes no business writes.
