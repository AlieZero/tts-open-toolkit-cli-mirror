# TTS Open Toolkit CLI

`tts_open_toolkit` installs TTS OpenAPI skills and provides Partner Center OAuth commands.

## Install

```bash
npm install -g @tts-open-toolkit/cli
```

## Quick Start

Install bundled TTS skills into the current project:

```bash
tts_open_toolkit skill add --scope project
```

Install into an agent's user directory:

```bash
tts_open_toolkit skill add --agent codex
```

Check skill state:

```bash
tts_open_toolkit skill list --scope project
tts_open_toolkit skill state --scope project
```

Use Partner Center OAuth-backed commands:

```bash
tts_open_toolkit auth login
tts_open_toolkit auth login --add --profile work
tts_open_toolkit auth use work
tts_open_toolkit auth basic-info --json
tts_open_toolkit app list --json
tts_open_toolkit sandbox shop list --json
tts_open_toolkit sandbox product list --shop-id <shop-id> --json
tts_open_toolkit devapi list --json
tts_open_toolkit devapi call partner-profile --json
```

## Skill Targets

- `--scope project` installs under the current project's `.codex/skills`.
- `--scope user` installs under `~/.codex/skills`.
- `--agent codex|cc|trae|trae-cn` selects an agent user directory.
- `--target DIR` installs into an explicit custom directory.

`--scope`, `--agent`, and `--target` are mutually exclusive.

## Shell Completion

Load command, subcommand, option, and enum-value completion in the current
shell:

```bash
# Bash
source <(tts_open_toolkit completion bash)

# Zsh
source <(tts_open_toolkit completion zsh)

# Fish
tts_open_toolkit completion fish | source
```

Add the matching line to `.bashrc`, `.zshrc`, or
`~/.config/fish/config.fish` to enable completion in future sessions.

## Other Commands

```bash
tts_open_toolkit mcp add demo --command node --scope user
tts_open_toolkit mcp add demo --command node --scope project
tts_open_toolkit mcp list --json
tts_open_toolkit setup codex
tts_open_toolkit setup cc
tts_open_toolkit auth doctor
tts_open_toolkit update channel
tts_open_toolkit update channel stable
tts_open_toolkit update --check
tts_open_toolkit doctor
```

## Configuration

User config follows OS conventions. Project `.tts_open_toolkit/config.json` is
an optional override; `--config FILE` disables discovery. Update state uses the
OS cache. Run `tts_open_toolkit doctor` for exact paths.

The user update channel defaults to `beta`; project config cannot change it.
Beta includes Beta, RC, and Stable releases; RC includes RC and Stable.

OAuth profile metadata is stored in `~/.tts_open_toolkit/config.json`; tokens
stay in macOS Keychain or Windows CurrentUser DPAPI.
