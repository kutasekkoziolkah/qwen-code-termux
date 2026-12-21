# Qwen Code Termux

> Native Qwen Code CLI for **Termux / Android ARM64**.
> This fork tracks upstream [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) closely and carries only the Android/Termux compatibility delta needed to package and run it.

[![latest release](https://img.shields.io/github/v/release/kutasekkoziolkah/qwen-code-termux?style=flat-square)](https://github.com/kutasekkoziolkah/qwen-code-termux/releases/latest)
[![license](https://img.shields.io/badge/license-Apache--2.0?style=flat-square)](./LICENSE)

- Upstream baseline: [`QwenLM/qwen-code` v0.30.9](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.9)
- Latest release: [releases/latest](https://github.com/kutasekkoziolkah/qwen-code-termux/releases/latest)
- Package: `@kutasekkoziolkah/qwen-code-termux` (GitHub Releases tarball)

## Install (Termux / Android ARM64)

```bash
pkg update && pkg upgrade -y
pkg install nodejs-lts -y
pkg install termux-api -y   # optional, only for TTS notifications
npm install -g \
  --allow-scripts=@kutasekkoziolkah/qwen-code-termux,@mmmbuto/node-pty-android-arm64,sharp \
  ./qwen-code-termux-*.tgz
hash -r
qwen --version
```

npm 12 blocks install scripts by default. The narrow allowlist above permits
only the fork package and its two native Termux dependency installers. If npm
previously installed the package without running those scripts, rerun the same
command; do not replace the allowlist with a blanket override.

Requirements:

- Android 7+ / API 24+
- ARM64 device
- Termux from F-Droid (Google Play build is outdated)
- Node.js >= 22

The release tarball is attached to the [GitHub Release](https://github.com/kutasekkoziolkah/qwen-code-termux/releases/latest) with a `SHA256SUMS` checksum. Download the `qwen-code-termux-*.tgz` file and install it with the command above.

On other platforms use upstream:

```bash
npm install -g @qwen-code/qwen-code
```

## Scope

What this fork does:

- tracks upstream Qwen Code release by release
- preserves only the Android/Termux compatibility delta upstream does not ship
- publishes a Termux-ready tarball on GitHub Releases
- maintains a small, verifiable patch surface (`scripts/check-termux-patches.sh`)

What this fork does not do:

- maintain a broad feature fork or product divergence
- replace upstream Qwen Code on non-Termux platforms
- carry fork-only features unrelated to Termux compatibility
- publish SDKs, VS Code extensions, channels, or Docker images downstream

## Current Termux Delta

- Android ARM64 PTY fallback via `@mmmbuto/node-pty-android-arm64` (prebuilt, bundled as optional dependency)
- Termux runtime detection (`isTermux()` checks `process.platform`, `TERMUX_VERSION`, `PREFIX`)
- base64 polyfills (`btoa` / `atob`) for older Android Node builds
- `tts_notification` tool backed by `termux-tts-speak` (requires `termux-api`)
- `DEP0169` (`url.parse` deprecation) warning suppression in the CLI entry point
- install / update commands point users at `@kutasekkoziolkah/qwen-code-termux`
- managed background npm updates remain pinned to the fork package
- when npm lifecycle scripts are authorized, `postinstall` safely moves an exact orphaned upstream standalone wrapper out of PATH after the npm launcher is ready; the original is retained as `qwen.qwen-code-termux-orphan`
- `prepare-termux` skips husky and the bundle step inside Termux
- package metadata published under `@kutasekkoziolkah/qwen-code-termux` (GitHub Releases tarball, no npm registry publish)

Fork delta is verifiable end-to-end with:

```bash
bash scripts/check-termux-patches.sh
```

(21 markers across `getPty.ts`, `termux-detect.ts`, `termux-runtime.ts`, `tts-notification.ts`, `cli/index.ts`, `installationInfo.ts`, `managed-npm-update.ts`, `scripts/`, `package.json`)

If `qwen` still resolves to a shell-cached path after upgrading from the
upstream standalone installer, run `hash -r` and verify the active launchers
with `type -a qwen`.

## Releases and Updates

- Latest GitHub release: [releases/latest](https://github.com/kutasekkoziolkah/qwen-code-termux/releases/latest)
- Upstream baseline: [`QwenLM/qwen-code` v0.30.9](https://github.com/QwenLM/qwen-code/releases/tag/v0.30.9), packaged as `0.30.9-termux`

Maintainer publish flow:

- merge upstream release tag into `develop` (or the maintenance branch)
- verify the Termux delta with `scripts/check-termux-patches.sh`
- push the tagged commit to the repository
- run the **Termux Release** workflow with the tag (it builds, packs, and uploads the tarball + checksum to the GitHub Release)
- install that tarball on a real Termux device with the narrow script allowlist,
  then confirm the release

## Authentication

Qwen Code Termux keeps upstream Qwen Code authentication behavior. Interactive:

```text
/auth
```

API-key auth can be configured through `~/.qwen/settings.json` or upstream provider environment variables. For Alibaba Cloud ModelStudio / DashScope:

```bash
export DASHSCOPE_API_KEY="YOUR_API_KEY"
qwen
```

> The Qwen OAuth free tier was discontinued upstream on **April 15, 2026**. Use Alibaba Cloud Coding Plan, OpenRouter, Fireworks AI, or another configured API provider.

## Validation

Termux on-device smoke suite: [test-reports/suites/latest/termux.md](./test-reports/suites/latest/termux.md)

Minimum smoke:

```bash
qwen --version
qwen --help
qwen -p "Reply with OK"
```

Validation history under [test-reports/](./test-reports/).

## Documentation

- [Maintainer / scope of maintenance](./MAINTAINER.md)
- [Notice](./NOTICE)
- [Security policy](./SECURITY.md)
- Termux delta verifier: [scripts/check-termux-patches.sh](./scripts/check-termux-patches.sh)
- Latest Termux smoke suite: [test-reports/suites/latest/termux.md](./test-reports/suites/latest/termux.md)
- Upstream docs index: [docs/index.md](./docs/index.md)

For generic Qwen Code documentation, refer to [upstream](https://github.com/QwenLM/qwen-code).

## License

Apache-2.0. This project remains under the Apache 2.0 license inherited from upstream Qwen Code.

- Original work: Alibaba Cloud (Qwen Team)
- Termux port: minimal Android compatibility patches

See [LICENSE](./LICENSE).

---

_Per aspera ad astra._
