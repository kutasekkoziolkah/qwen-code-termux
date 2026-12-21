/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// Upstream moved scripts/prepare.js to ESM. package.json "prepare" points at
// prepare-termux.cjs, which skips husky/build on Termux and delegates to this
// small spawn wrapper everywhere else.
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const result = spawnSync(
  process.execPath,
  [path.join(__dirname, 'prepare.js')],
  { stdio: 'inherit', env: process.env },
);

if (result.error) {
  throw result.error;
}
if (result.signal) {
  process.kill(process.pid, result.signal);
}
process.exit(result.status ?? 1);
