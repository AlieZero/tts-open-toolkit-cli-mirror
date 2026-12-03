#!/usr/bin/env bash
set -euo pipefail

package_name='@tts-open-toolkit/cli'
registry='https://registry.npmjs.org'
latest=$(npm view "${package_name}@latest" version --registry="$registry")
stable_version='^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$'

if ! [[ "$latest" =~ $stable_version ]]; then
  echo "Unexpected npm latest version: $latest" >&2
  exit 1
fi

if [[ -e package/package.json ]]; then
  synced=$(node -p "require('./package/package.json').version")
  if ! [[ "$synced" =~ $stable_version ]]; then
    echo "Unexpected snapshot version: $synced" >&2
    exit 1
  fi
  highest=$(printf '%s\n' "$latest" "$synced" | sort -V | tail -n 1)
  if [[ "$synced" == "$highest" ]]; then
    echo "npm latest is $latest. The repository already contains $synced."
    exit 0
  fi
fi

staging=$(mktemp -d)
trap 'rm -rf -- "$staging"' EXIT
archive=$(npm pack "${package_name}@${latest}" --registry="$registry" \
  --ignore-scripts --silent --pack-destination "$staging")
mkdir "$staging/extracted"
tar -xzf "$staging/$archive" -C "$staging/extracted"

node - "$staging/extracted/package/package.json" "$package_name" "$latest" <<'NODE'
const [manifestPath, name, version] = process.argv.slice(2);
const { readFileSync } = require('node:fs');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
if (manifest.name !== name || manifest.version !== version) {
  throw new Error('The extracted package does not match the requested release.');
}
NODE

rm -rf -- package
mv -- "$staging/extracted/package" package
git add --all --force -- package
git -c user.name='github-actions[bot]' \
    -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
    commit -m "Sync @tts-open-toolkit/cli $latest"

if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  echo 'changed=true' >> "$GITHUB_OUTPUT"
fi
