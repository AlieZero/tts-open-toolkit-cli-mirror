# TTS Open Toolkit CLI npm mirror

This repository mirrors the published files of [`@tts-open-toolkit/cli`](https://www.npmjs.com/package/@tts-open-toolkit/cli) under [`package/`](package/). The mirrored version is recorded in [`package/package.json`](package/package.json) and in each sync commit.

GitHub Actions checks the npm `latest` tag every Monday at 01:23 UTC (09:23 Taipei). A higher version triggers a download and a commit. If the version is unchanged or the tag moves backward, the check exits without changing the repository. Prerelease tags are outside this mirror's scope.

Use **Actions → Sync npm package → Run workflow** to check manually. GitHub can disable scheduled runs after 60 days without repository activity. If that happens, re-enable the workflow on its Actions page.

This is an unofficial mirror of the package as distributed by npm.
