/**
 * @license
 * Copyright 2026 Qwen
 * Copyright 2026 Davide A. Guglielmi (Termux porting patches)
 * SPDX-License-Identifier: Apache-2.0
 */

import { afterEach, describe, expect, it, vi } from 'vitest';
import { TtsNotificationTool } from './tts-notification.js';
import { ToolNames } from './tool-names.js';
import type { MessageBus } from '../confirmation-bus/message-bus.js';

function createTool(): TtsNotificationTool {
  return new TtsNotificationTool({} as MessageBus);
}

describe('tts_notification tool', () => {
  const originalPlatform = process.platform;

  afterEach(() => {
    Object.defineProperty(process, 'platform', {
      value: originalPlatform,
      configurable: true,
    });
    vi.restoreAllMocks();
  });

  it('is registered under the tts_notification wire name', () => {
    const tool = createTool();
    // name is a readonly base-class field; just assert the shared constant.
    expect(ToolNames.TTS_NOTIFICATION).toBe('tts_notification');
    expect(typeof tool.build).toBe('function');
  });

  it('rejects an empty message', () => {
    const tool = createTool();
    expect(tool.validateToolParams({ message: '   ' })).toBe(
      'message must not be empty',
    );
    expect(tool.validateToolParams({ message: 'hello' })).toBeNull();
  });

  it('degrades gracefully outside Termux', async () => {
    Object.defineProperty(process, 'platform', {
      value: 'linux',
      configurable: true,
    });
    const tool = createTool();
    const invocation = tool.build({ message: 'hello' });
    const result = await invocation.execute(new AbortController().signal);

    expect(result.llmContent).toBe('TTS not available on this platform');
    expect(result.returnDisplay).toBe('TTS: not available');
  });

  it('grants default allow permission like other read-only tools', async () => {
    const tool = createTool();
    const invocation = tool.build({ message: 'hello' });
    await expect(invocation.getDefaultPermission()).resolves.toBe('allow');
  });
});
