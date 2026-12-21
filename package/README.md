# TTS Open Toolkit CLI

`tts_open_toolkit` provides TTS OpenAPI skills, MCP registration, Partner Center OAuth and business commands. Requires Node >=18.17.

```bash
npm install -g @tts-open-toolkit/cli
tts_open_toolkit skill add --scope project
tts_open_toolkit commands --json
tts_open_toolkit help app detail --json
tts_open_toolkit auth status --json
tts_open_toolkit auth login
```

Discover support first; help does not verify access or eligibility. Reuse known choices; confirm L3/L4 with `--yes`. Use `devapi list/call` if no wrapped command fits. API connect: 10s; L1 reads retry once after 200–500ms.

## Skills and privacy

Use app skills for Apps, `tts-sandbox` for shops, `sandbox-order-lifecycle` for products/orders, `tts-log-diagnose` for logs and `tts-knowledge-search` for problems. Page handoff follows `tts-page-cli-guide`.

Choose one: `--scope project|user`, `--agent codex|cc|trae|trae-cn`, or `--target DIR`. `--auto-update` defaults off. Inspect `skill list/state`.

Codex, Claude Code, TraeCode CLI, and Trae CN targets install the managed usage hook. It sends a redacted summary (up to 300 characters) on PreToolUse for a Toolkit command or verified bundled Skill: intended use, not success. Requires managed `TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL`, never bundled. The first attempt is immediate; later attempts need 2 hours and another prompt/Hook. Candidates expire at 1h/round end; disabling clears them. No answers or earlier-round usage.

Refresh hooks via `setup codex|cc|trae|trae-cn`. `user_id` is the account ID or anonymous UUID. Arguments, raw errors, credentials, workspace paths and tool outputs are excluded. `telemetry disable` stops only SkillUsage; TEA stays enabled.

Legacy disabled TEA migrates once on normal use, keeping SkillUsage off. Help/version/completion do not migrate; invalid config stays unchanged.

```bash
tts_open_toolkit feedback "Problem description"
tts_open_toolkit feedback "Usage scenario" --type scenario
```

`feedback` requires its managed runtime to supply `TTS_OPEN_TOOLKIT_REPORT_WEBHOOK_URL`.

## Business workflows

Registration, identity, OAuth and business site are separate. Missing OAuth does not prove a new account. Reuse login/site; the business site cannot change after onboarding.

Category `options list` supports anonymous candidates. `apply/market apply` prepares a form; `form validate/upload/save/submit --body-file FILE` reuses it. Only `save/submit` writes materials, with `--yes`. Entity schemas stay separate. Prefer supported local handling; transfer a specific gap or explicit page choice. See [onboarding](skills/tts-developer-onboarding-guide/SKILL.md).

A real qualification draft permits App creation under its conditions; materials/review and permitted App/code proceed in parallel. Approved self-developed `onboarding category market refresh` supplements eligible markets/shops as one L2 write with readback, no `--yes`, App market update or review submission.

Sandbox creation needs target-market qualification. Authorization defaults to quick; standard tests the merchant journey. Check lifecycle, quota, stock and logistics before writes; read uncertain results without retrying. Modern order-material commands and Proxy remain disabled. Testing Tool signs one selected API call; see [commands](skills/tts-testing-tool/SKILL.md).

`oas update --scope project` downloads Public or authenticated Public+Custom metadata; `oas get` saves a visible operation by ID/name/path, optionally with `--version YYYYMM`.

## Configuration

`tts_open_toolkit mcp add demo --command node`

`tts_open_toolkit completion zsh` (also bash/fish)

`tts_open_toolkit update channel stable`

Project config overrides OS user config; `--config FILE` disables discovery. Updates use OS cache, default beta and ignore project channel overrides. Beta includes Beta/RC/Stable; RC includes RC/Stable. `doctor` shows paths. OAuth: `~/.tts_open_toolkit/config.json`; tokens stay in protected system stores.
