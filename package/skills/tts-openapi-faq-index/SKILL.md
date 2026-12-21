---
name: tts-openapi-faq-index
description: Route TikTok Shop OpenAPI FAQs and integration or troubleshooting questions to topics, knowledge search, and source verification. Use for authorization, signatures, webhooks, orders, or sandbox questions.
---

# TTS OpenAPI FAQ Index

Use this skill to route common TikTok Shop OpenAPI developer questions to the right topic area and diagnostic checklist.

## Workflow

1. Read `references/faq-index.md`.
2. Match the user's question to the closest FAQ category and question title.
3. Treat the category and matched FAQ title as routing hints; verify the evidence before recommending a remedy.
4. For business rules, eligibility, workflows, state meaning, applicability or error causes, apply the `tts-knowledge-search` diagnosis and resolution flow. Search again for missing cause or remedy evidence as needed and read applicable sources. Deliver the supported cause, ordered solution and verification; a query result or matching FAQ title does not prove a cause. Distinguish retrieval failure, no matches and source-supported conclusions.
5. For exact API paths, types, required fields, payloads or protocol enums, use `tts-openapi-guide` and `oas get`. Use `commands`/`help` for CLI syntax and live queries for current state. For mixed questions, retrieve missing business conditions before verifying the needed contract; start with OAS when the concrete API is known. Keep source links and recommend only evidence-supported next steps.
6. If useful follow-up searches and supported checks cannot resolve the issue, identify the remaining evidence gap and direct the developer to TTSPC / TikTok Shop Partner Center `Contact Us` to submit a support ticket. Tell them to include App Key, API name, redacted request and response payloads, error codes, timestamps, shop or region context, and screenshots when available.

## Output Shape

```text
Question:
Matched FAQ category:
Closest FAQ title(s):
Root cause and evidence:
Solution and verification:
Remaining evidence gap:
Docs/tooling to verify:
Escalation:
```

## Reference

- `references/faq-index.md` contains the categorized FAQ index.
