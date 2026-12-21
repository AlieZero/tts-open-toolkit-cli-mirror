---
name: tts-knowledge-search
description: Search knowledge for TikTok Shop operation problems, errors and blocked workflows. Read applicable sources and give verified remedies. Use tts-openapi-guide for exact API contracts.
---

# TTS Knowledge Search

Help the user understand the cause of their problem and resolve it. Use
retrieval to build an applicable diagnosis and actionable solution.

Knowledge search and PC document reads support anonymous access. When no valid
Toolkit token exists, omit the entire `Authorization` header, keep Toolkit
client/version and explicitly requested PPE headers, and do not run OAuth login
or refresh. An onboarding requirement does not block this retrieval. Visibility remains
server-enforced.

`knowledge search` uses the fixed SG API origin
`https://api-partner-sg.tiktokshop.com` independently of saved OAuth origins,
without account-region lookup. Explicit API overrides remain supported.

## When to retrieve

When the user reports an operation problem, or a CLI/page operation fails or
cannot continue during execution, search knowledge for the corresponding
solution before proposing a fix. This includes disabled buttons, unavailable
actions, authorization failures, form validation, eligibility restrictions
and unexpected states. Reuse a current source only when it directly covers
the same symptom and conditions. Do not stop at the error, repeat a failed
write, or offer a page link as the entire diagnosis.

Search with the operation name, observed symptom/error, market, account/shop
type and environment; exclude secrets and unnecessary identifiers. Read the
applicable source, explain the supported remedy and how to verify it. If the
remedy needs a form or an unavailable/awkward CLI operation, use
`tts-page-cli-guide` to provide and, when requested, open the exact page.
An operation problem is a retrieval trigger even when it arises inside another
business Skill rather than an explicit troubleshooting question.

Retrieve knowledge before explaining business meaning, asserting a root cause
or recommending a remedy when the available evidence does not directly support
that conclusion. Check these six situations:

| Situation | Evidence to retrieve |
| --- | --- |
| Business rules and eligibility | Prerequisites for onboarding, seller binding, permissions or AM requirements. |
| Errors and root causes | Documented causes, diagnostic conditions and remedies for the reported error. |
| Business workflows | Required steps, dependencies and operation order. |
| Field and state meaning | Business consequences of a value and allowed subsequent actions. |
| Applicability and differences | Account type, market, API version or production/sandbox constraints. |
| Tool capability gaps | Official diagnostic or support paths when available tools cannot resolve the question. |

Use an already available, directly applicable and current official source
without repeating search. Read a supplied document URL directly. A verified
glossary entry is sufficient for a simple term definition. Pure command
execution or displaying a query result does not itself require retrieval.

## Choose the evidence source

| Question | Source |
| --- | --- |
| API path, method, headers, field types, requiredness, request/response structure or protocol enum values | `tts-openapi-guide` and OAS. |
| Why a business state occurs, eligibility, business limits, workflow conditions, error causes or remedies | Knowledge retrieval and source documents. |
| CLI command spelling, flags, defaults or available commands | `tts_open_toolkit commands` and `help`. |
| Current account, seller, shop or app state | A supported live business query. |

For mixed questions, retrieve missing business conditions first when the
capability or applicability is unclear; then verify any needed API contract
through OAS and query live state when needed. When a concrete API is already
identified, start with OAS and retrieve only the missing business explanation.
Do not refresh OAS for a business-only question or use retrieved examples to
replace exact schema verification.

## Diagnose and resolve

1. Identify the symptom, desired outcome, exact error and relevant account,
   market, environment or workflow context. Separate observed facts from
   suspected causes and identify the missing evidence.
2. Translate the question faithfully into Chinese and English and search each
   language separately, preserving the action, constraints, API names,
   identifiers and exact error messages. Omit credentials. Merge relevant
   results and deduplicate identical snippets while retaining distinct useful
   passages from the same document. Read the applicable source and check its
   diagnostic conditions against available facts. Reading help or querying an
   account is not enough when the cause still requires knowledge.
3. If the evidence is insufficient, search again for the specific missing cause,
   prerequisite or remedy. Use new terms from sources, split a compound question
   or narrow by account type, market and environment. For empty or irrelevant
   results, broaden or rephrase the query while preserving decisive context,
   then search each reformulation in both languages. Do not invent background
   or treat a non-empty result list as sufficient evidence. For partial snippets,
   read the full source. Resolve conflicting sources by
   checking applicability and version, rather than choosing by relevance score.
4. Continue as many searches as useful progress requires; do not impose a fixed
   query count. Each follow-up must address a remaining diagnosis or solution
   gap. Stop when the evidence supports the cause and remedy, no useful next
   query remains, or progress requires live facts, user context or unavailable
   access. Do not repeat unchanged queries or retry permission failures without
   a changed condition.
5. Connect the applicable rule to the observed facts, then give ordered solution
   steps with prerequisites and an expected result or verification for each
   meaningful action. Verify the result with supported tools when authorized;
   otherwise explain how the user can verify it. If the cause is still uncertain,
   give the supported candidate cause and the next check that would distinguish
   it, along with any safe, evidence-supported next step.

Ask only for missing context that changes the diagnosis and cannot be obtained
from available sources or tools. Continue independent evidence gathering first.

Inspect `tts_open_toolkit help knowledge search --json`, then run the command
separately with faithful Chinese and English versions of the user's question:

```bash
tts_open_toolkit knowledge search --query "<question>" --json --compact
```

Use `--compact` only when the installed help lists it; otherwise omit it.
It retains complete `body.data.items`, business code/message, HTTP status and
returned request/log IDs, while removing duplicate `rawBody` and unrelated
response headers. Compact output can still be truncated by the host. Keep help
and each search in separate calls. If output is truncated, follow
[complete output reading](../tts-open-toolkit/references/output-reading.md):
obtain complete persisted JSON or save this read-only search to a private
temporary file, check status, then read the related snippets one by one in
ordered character ranges until complete. Read the full source if a snippet is
insufficient. Never claim that the knowledge base has no match from incomplete
output; complete relevant evidence is required before judging.

The Agent performs translation and result merging; the CLI sends each query
unchanged. Reuse this command for each refined query. It uses optional Toolkit OAuth and the concrete
v1 route. `--top-k` is an optional
positive int32; `--min-score` is an optional finite relevance threshold, not a
probability, and supports zero or negative values. Omit them unless needed.
Read `body.data.items`: `content` is a retrieved snippet and `doc_url` is its
source. Cite the source and read the full document when the snippet is insufficient.
An empty list means no match; authentication, deployment or visibility errors
must be reported as failures. Backend deployment and document visibility still
require runtime verification; do not claim successful retrieval from help alone.

Check that the source applies to the user's account type, market, version and
environment before using it. Keep observations, documented rules and hypotheses
distinct. Search relevance does not prove a root cause.

For example, `is_seller_account=false` is an observed account field. It does not
by itself prove that a particular seller's AM is unassigned or establish an
onboarding root cause. Retrieve the relevant rules and query the seller's actual
state if a supported tool exists; otherwise report the missing live evidence.
A missing query command is a tool gap, not evidence that the business state
cannot exist or be repaired.

State whether retrieval failed, succeeded with no matches, or returned sources
supporting the conclusion. No match does not prove that a rule or remedy does
not exist. Cite the supporting document and leave unsupported conclusions
unresolved.

## Answer the user's problem

Lead with the root cause and solution; keep retrieval details brief:

- **Cause:** confirmed or suspected, with the observations and applicable source
  that support it. Do not turn a plausible explanation into a confirmed cause.
- **Solution:** ordered actions, prerequisites and expected outcomes. Use
  verified commands or official steps; include how to confirm the issue is fixed.
- **Remaining gap:** only when needed, name the missing evidence and the next
  diagnostic check or support path.

Provide this useful synthesis after reviewing the evidence. A list of documents
or a search summary alone does not resolve the user's problem.

## Read source documents

**Get Document (`document get`) retrieves PC documents only.** Route each
knowledge-search result using `body.data.items[].doc_type` before reading its
full source; do not pass every returned `doc_id` to this command.

| Search result source | PC document interface rule |
| --- | --- |
| `doc_type=1` — PC / Arcosite | Use `document get` with the returned PC `doc_id` or verified `/docv2/page/<document_path>` path. |
| `doc_type=2` — Feishu Wiki / Docx | Never pass its token, `doc_id` or URL to `document get`. |
| Missing, unknown or conflicting source type | Verify the source before selecting a reader; do not guess PC or probe it with `document get`. |

The `doc_type` in a `document get` response describes a PC content category,
such as API documentation. It is a different field contract and must not be
used as the knowledge-search source discriminator.

For a confirmed PC result or known official PC `/docv2/page/<document_path>` URL, inspect
`tts_open_toolkit help document get --json`, then read the source:

```bash
tts_open_toolkit document get --document-id "<document_path>" --json --compact
```

Confirm `--compact` in installed document help first; omit it on older versions.
Apply the same complete-output reading rule to `body.data.content`.

The workspace defaults to `3`. Use `--workspace-id` only when another workspace
is known. Never invent an ID from a title. Read `body.data.content` and cite
the original URL; redirect metadata does not mean the target was fetched.

Do not send TTSPC credentials to non-PC source URLs.
If the full source cannot be read, state the evidence gap rather than claiming
the full source was read.
For exact API contracts and protocol enum values, use `tts-openapi-guide`.
