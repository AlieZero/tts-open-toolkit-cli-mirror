# API request logs

Inspect the installed command contract first:

```bash
tts_open_toolkit commands log --json
tts_open_toolkit help log api list --json
tts_open_toolkit help log api get --json
```

## Commands

```bash
tts_open_toolkit log region list --json
tts_open_toolkit log api path list --log-region global --json
tts_open_toolkit log api list --log-region us \
  --from 2026-11-09T00:00:00Z --to 2026-11-10T00:00:00Z \
  --request-id REQUEST_ID --json
tts_open_toolkit log api get --log-region us \
  --request-id REQUEST_ID --include request --include response --json
tts_open_toolkit log api get DOCUMENT_ID --index INDEX \
  --log-region us --json
```

`--log-region` accepts `global`, `us`, `eu`, `uk` or `mexico`. It selects the
log data page origin independently of account site and shop market.
`log region list` does not accept it: discovery uses fixed
`authorization-origin`, with explicit `--api-base-url` taking priority.
It reports `queried_origin`, `route_source` and API/Webhook support;
select a region only for the subsequent data query.

List defaults to the previous six days and rejects a range longer than six
days. `--from` and `--to` must be supplied together as ISO8601 timestamps with
a timezone. The API receives whole seconds. Pagination starts at page 1 with a
default size of 10 and a maximum size of 100.

Filters include Request ID, App Key, Shop ID, error/HTTP code including zero,
error text, path, GET/POST/PUT/DELETE method, success state and parameter text.
Repeated path and method values are deduplicated. `complete` only describes the
requested page against the returned `total`.

Prefer `get --request-id`. It runs an exact list lookup and proceeds only when
one record is returned. An ambiguous or missing candidate is an error. Direct
detail lookup requires both `DOCUMENT_ID` and `--index`; these storage fields
come from list output and are not business identifiers.

Detail omits `request_query`, `request_body` and `response` unless selected with
`--include query|request|response`. Included text is privacy-redacted and may be
truncated. Keep `log_id`, path, method, time, region, App/Shop identifiers,
version, HTTP success and OpenAPI error evidence distinct. Use
`tts-openapi-guide` for schema interpretation.

HTTP or business failure of the log query itself is not an API log record.
Report only the safe status, numeric code and validated request ID exposed by
the CLI. An empty result applies only to the selected account, region, time
range and filters.
