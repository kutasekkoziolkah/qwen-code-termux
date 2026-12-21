#!/usr/bin/env node

/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

// TERMUX PATCH: Suppress DEP0169 (url.parse deprecation) from bundled deps
// node-fetch, normalize-package-data, form-data still use the legacy url.parse() API.
const origEmit = process.emit.bind(process) as (
  event: string,
  ...args: unknown[]
) => boolean;
process.emit = function (event: string, ...args: unknown[]): boolean {
  if (
    event === 'warning' &&
    args[0] &&
    typeof args[0] === 'object' &&
    (args[0] as { name?: string }).name === 'DeprecationWarning' &&
    (args[0] as { code?: string }).code === 'DEP0169'
  ) {
    return false;
  }
  return origEmit(event, ...args);
} as typeof process.emit;

// --- Global Entry Point ---

// Java's private stdio worker bypasses the normal CLI module graph.
const startup =
  process.argv.length === 3 && process.argv[2] === 'managed-runtime-bootstrap'
    ? Promise.all([
        import('./src/serve-host.js'),
        import('./src/serve/managed-runtime-bootstrap.js'),
      ]).then(([{ installCliServeHost }, { runManagedRuntimeBootstrap }]) => {
        installCliServeHost();
        return runManagedRuntimeBootstrap();
      })
    : process.argv.length === 4 &&
        process.argv[2] === 'managed-runtime-bootstrap-worker'
      ? Promise.all([
          import('./src/serve-host.js'),
          import('./src/serve/managed-runtime-ssh-worker.js'),
        ]).then(
          ([{ installCliServeHost }, { runManagedRuntimeBootstrapWorker }]) => {
            installCliServeHost();
            return runManagedRuntimeBootstrapWorker(process.argv[3]!);
          },
        )
      : process.argv.length === 3 &&
          process.argv[2] === '--workspace-recovery-worker'
        ? import('./src/serve/workspace-recovery-worker.js').then(
            ({ runWorkspaceRecoveryWorker }) => runWorkspaceRecoveryWorker(),
          )
        : import('./src/cli.js').then(({ runCliEntryPoint }) =>
            runCliEntryPoint(),
          );

void startup.catch((error: unknown) => {
  process.stderr.write(
    `${error instanceof Error ? error.message : 'CLI startup failed.'}\n`,
    () => process.exit(1),
  );
});
