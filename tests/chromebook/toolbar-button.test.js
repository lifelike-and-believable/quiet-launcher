// docs/specs/chromebook-toolbar-button.md, AC-1 and AC-2.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const manifest = JSON.parse(readFileSync(new URL('../../chromebook/manifest.json', import.meta.url)));

test('chromebook-toolbar-button#AC-1: a toolbar button with a tooltip and no popup', () => {
  assert.ok(manifest.action, 'the manifest declares an action');
  assert.equal(manifest.action.default_title, 'Open the quiet launcher');
  assert.equal(manifest.action.default_popup, undefined, 'a popup would keep clicks from the extension');
});

test('chromebook-toolbar-button#AC-2: clicking the button does what the go-home shortcut does', async () => {
  // The service worker, run against events that only record their listeners.
  const event = () => { const listeners = []; return { addListener: l => listeners.push(l), fire: (...a) => listeners.forEach(l => l(...a)) }; };
  const chrome = {
    runtime: { getURL: path => `chrome-extension://quiet/${path}`, onMessage: event() },
    commands: { onCommand: event() },
    action: { onClicked: event() },
    windows: { onFocusChanged: event(), onRemoved: event() },
    tabs: { onUpdated: event() },
  };
  globalThis.chrome = chrome;
  await import('../../chromebook/background.js');
  const calls = [];
  globalThis.quietLauncher = { goHome: (...args) => { calls.push(args); } };
  chrome.commands.onCommand.fire('go-home');
  chrome.action.onClicked.fire({ id: 7, windowId: 1 });
  assert.equal(calls.length, 2, 'the shortcut and the button each went home once');
  assert.deepEqual(calls[1], calls[0]);
});
