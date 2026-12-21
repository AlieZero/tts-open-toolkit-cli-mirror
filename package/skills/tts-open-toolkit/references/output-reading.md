# Read complete output before judging

Prefer `--json --compact` when the installed command's help lists `--compact`;
otherwise use `--json`. Compact mode keeps complete business data, HTTP status,
business code/message, returned request/log IDs and workflow evidence. It removes
only duplicate `rawBody`, unrelated HTTP response headers and JSON indentation.
It does not guarantee that long results fit the host's display limit.

Run help and each business query separately. Check command exit and HTTP/business
status before interpreting data. For knowledge search, read `body.data.items`;
successful non-empty retrieval is not proof of a cause or remedy.

If the host truncates output:

1. Read its complete persisted output when available. Otherwise repeat only the
   read-only query with the same account, config, market and headers, directing
   stdout to a private temporary JSON file. Do not repeat a write to recover its
   display; use saved output or a supported readback.
2. Inspect status and the result index, then read every related item in ordered
   character ranges until its end. Page the index too when it is long. Fetch the
   full source when a snippet lacks the needed context.
3. Judge only after obtaining complete related evidence. Display truncation,
   malformed JSON, missing fields and failed queries do not mean no match. An
   empty `items` array in a complete successful response means this query found
   no match; it does not prove that the knowledge base contains no applicable rule.
4. Remove task-created temporary files after reading. Preserve source links for
   citations without copying credentials or unrelated private data.

Example on a Unix shell, using an already available external `jq`:

```bash
result_file="$(mktemp "${TMPDIR:-/tmp}/tts-knowledge.XXXXXX")"
tts_open_toolkit knowledge search --query "<question>" --json --compact > "$result_file"
```

Preserve any existing context flags. Omit `--compact` if unsupported. Stop and
diagnose on non-zero exit; do not interpret the saved file as a successful search.
After confirming the complete response's `ok`, `status` and `body.code`:

```bash
jq '{ok, status, code: .body.code, message: .body.message,
  documents: (.body.data.items | to_entries | map({
    index: .key, title: .value.title, doc_url: .value.doc_url
  }))}' "$result_file"
jq -r '.body.data.items[0].content |
  if type == "string" then .[0:1500] else error("Missing snippet text") end' "$result_file"
```

Continue with `[1500:3000]`, `[3000:4500]`, and subsequent ranges until the text is
fully read; repeat for the other related item indices. Use the same approach for
`body.data.content` when reading a full PC document. `jq` is an external program,
not a Toolkit flag or dependency. If it is unavailable, use the host's structured
JSON/file reader or Node.js with equivalent selection and range reading; do not
install tools just to inspect output. On other platforms use their private
temporary-file facilities and the same reading steps.
