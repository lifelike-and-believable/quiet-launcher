// The extension's service worker: the shortcuts, the toolbar button, window events, and the
// launcher's requests go to the controller.
import { createController } from './lib/controller.js';

// Exposed so the extension tests can call what the shortcuts call (commands cannot be pressed in
// headless Chromium); the launcher's messages also go through it.
globalThis.quietLauncher = createController(chrome);

chrome.commands.onCommand.addListener(command => {
  if (command === 'go-home') globalThis.quietLauncher.goHome();
  if (command === 'go-last') globalThis.quietLauncher.goLast();
});

// chromebook-toolbar-button#AC-2: the button in Chrome's toolbar does what the shortcut does.
chrome.action.onClicked.addListener(() => globalThis.quietLauncher.goHome());

chrome.windows.onFocusChanged.addListener(windowId => globalThis.quietLauncher.onFocus(windowId));
chrome.tabs.onUpdated.addListener((tabId, change, tab) => globalThis.quietLauncher.onTabUpdated(tabId, change, tab));
chrome.windows.onRemoved.addListener(windowId => globalThis.quietLauncher.onWindowRemoved(windowId));

chrome.runtime.onMessage.addListener(message => {
  if (message?.type === 'refresh-icons') globalThis.quietLauncher.refreshIcons();
  if (message?.type === 'home-button') globalThis.quietLauncher.goHome();
  if (message?.type === 'back-to-browsing') globalThis.quietLauncher.backToBrowsing();
  if (message?.type === 'open-service') globalThis.quietLauncher.openService(message.id);
  if (message?.type === 'search') globalThis.quietLauncher.search(message.text);
  if (message?.type === 'close-service') globalThis.quietLauncher.closeService(message.id);
});
