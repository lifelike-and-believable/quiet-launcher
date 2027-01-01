// docs/specs/chromebook-toolbar-button.md, AC-3: in the extension, in Chromium.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { loadExtension } from './extension-harness.js';

let ext;
before(async () => { ext = await loadExtension(); });
after(async () => { await ext?.close(); });

test('chromebook-toolbar-button#AC-3: the button is enabled and its click is listened for', async () => {
  const button = await ext.worker.evaluate(async () => (chrome.action ? {
    enabled: await chrome.action.isEnabled(),
    title: await chrome.action.getTitle({}),
    popup: await chrome.action.getPopup({}),
    listening: chrome.action.onClicked.hasListeners(),
  } : null));
  assert.deepEqual(button, { enabled: true, title: 'Open the quiet launcher', popup: '', listening: true });
});
