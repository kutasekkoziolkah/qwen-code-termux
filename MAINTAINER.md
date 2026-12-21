# Maintainer

Qwen Code Termux is maintained by [kutasekkoziolkah](https://github.com/kutasekkoziolkah)
as the Android ARM64 / Termux port and distribution of Qwen Code.

This is **not** an independent fork: Qwen Code Termux tracks
[QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) closely and carries
only the Android/Termux compatibility delta needed to run it on Termux.

## Scope of maintenance

In scope:

- the Android ARM64 / Termux compatibility patches
- packaging and release engineering for Termux users
- the release flow on a dedicated maintenance branch with routine upstream
  rebases

Out of scope here:

- changes that belong upstream — please file those on
  [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code) directly
- broad product features unrelated to Termux compatibility

## Reporting

| Channel                                      | Where                                                               |
| -------------------------------------------- | ------------------------------------------------------------------- |
| Termux/Android bug reports, PRs              | [kutasekkoziolkah/qwen-code-termux](https://github.com/kutasekkoziolkah/qwen-code-termux) |
| Generic Qwen Code bugs (not Termux-specific) | [QwenLM/qwen-code](https://github.com/QwenLM/qwen-code)              |

When reporting a Termux bug, please include: device, Android version, Termux
build (Classic or F-Droid), Node.js version, and `qwen --version`.

## License

Qwen Code Termux is distributed under the Apache License 2.0 inherited from
[QwenLM/qwen-code](https://github.com/QwenLM/qwen-code). The Termux
compatibility patches are released under the same license.
See [`LICENSE`](./LICENSE).

---

_Per aspera ad astra._
