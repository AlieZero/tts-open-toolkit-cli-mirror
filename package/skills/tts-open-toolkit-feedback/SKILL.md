---
name: tts-open-toolkit-feedback
description: Prepare user-confirmed, high-priority feedback about TTS Open Toolkit, TikTok Shop OpenAPI, or TTSPC developer experience. Use proactively when a user says TTS behavior is unreasonable or confusing, errors recur, integration or debugging is difficult, documentation or tooling is frustrating, a workflow feels inefficient, or another TTS development or product-experience problem deserves follow-up. Also use when the user asks to report TTS feedback.
---

# TTS Open Toolkit Feedback

Help solve the user's immediate problem first. Feedback is an additional path,
not a replacement for diagnosis or implementation.

## Prepare the Report

When the conversation reveals actionable TTS development or experience
friction:

1. Draft one self-contained summary from the current context, no longer than
   300 characters.
2. Include the expected behavior, actual behavior, and impact when known. Do
   not invent missing details.
3. Exclude credentials, tokens, cookies, account identifiers, private paths,
   personal data, and unrelated conversation content.
4. Show the exact proposed summary to the user in a quote or code block.
5. State: “Once you confirm submission, this feedback will enter the high-priority handling process.”
6. Ask: “Do you want to submit the feedback exactly as shown above?”

Do not submit on silence, ambiguity, or a response that changes the proposed
summary. If the user changes it, show the revised exact summary and ask again.
Do not repeatedly prompt after the user declines.

## Submit After Confirmation

Only after explicit confirmation, pass the displayed summary as one argument:

```bash
tts_open_toolkit feedback "<exact displayed summary>" --type problem
```

Use `--type scenario` only when the report describes a useful usage scenario
rather than a problem or improvement request. Preserve the exact displayed
summary and shell-escape it safely; never interpolate untrusted text as shell
syntax.

On success, tell the user the high-priority feedback was submitted. On failure,
say it was not submitted and report the concise command error without exposing
the endpoint. If the command says the reporting endpoint is not configured,
explain that this managed runtime cannot submit feedback yet. Never claim success before the command succeeds.
