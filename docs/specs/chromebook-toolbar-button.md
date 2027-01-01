---
id: spec-chromebook-toolbar-button
status: approved
derived-from:
  - story-chromebook-launcher#acceptance-criteria: 6e65bc69c6a5
  - docs-chromebook#watch-something: b4399f2192d6
  - docs-chromebook#if-something-goes-wrong: cdc74751e252
  - design-chromebook#flow: dd483e66aeed
  - design-chromebook#how-it-works: cdb034ed58ca
tests: [tests/chromebook]
tests-commit: 25f7c54854e13145a6ab92eb4d32fc966b997c0e
---

# The Chromebook launcher: the toolbar button

<!-- docs/specs/chromebook-toolbar-button.md. The project lead's request of 2026-12-31: "yes. add
launching from toolbar button". -->

## Problem

On 2026-12-31 the project lead found both shortcuts unset at `chrome://extensions/shortcuts`, and
the extension's icon in Chrome's toolbar greyed out, because the extension had no toolbar button.
With no shortcut there was no way to bring up the launcher, nor to see its own message saying that
the shortcut is not set. Why Chrome dropped the shortcuts is not known.

## User stories

- story-chromebook-launcher: clicking the button in Chrome's toolbar does the same as the shortcut,
  and works when no shortcut is set.

## Acceptance criteria

| # | Criterion | Verified by | Source |
|---|---|---|---|
| AC-1 | The manifest declares a toolbar button (`action`) with the tooltip **Open the quiet launcher** and no popup, so a click reaches the extension (design-chromebook#how-it-works). | test: toolbar-button.test.js | story-chromebook-launcher#acceptance-criteria |
| AC-2 | Clicking the button does exactly what `go-home` does: it brings up the one launcher window, full screen, or brings the open one forward (design-chromebook#flow step 1). | test: toolbar-button.test.js | story-chromebook-launcher#acceptance-criteria, docs-chromebook#watch-something |
| AC-3 | In the extension in Chromium, the button is enabled and the service worker listens for its click. | test: toolbar-button-extension.test.js | docs-chromebook#if-something-goes-wrong |

A test cites a criterion as `chromebook-toolbar-button#AC-1` in its title or a comment.

## Scope

- In: `chromebook/manifest.json` and `chromebook/background.js`; their tests.
- Out: an icon of the extension's own (Chrome draws the letter Q); pinning the button, which only
  the viewer can do; finding out why Chrome dropped the shortcuts.

## APIs and assumptions

- `chrome.action.onClicked` fires only when the action has no popup, and needs no permission.
- With an action declared, Chrome lists a third entry, for activating the extension, with no keys,
  at `chrome://extensions/shortcuts`. `chrome.commands.getAll` returns it as `_execute_action`, and
  the launcher's hint line already ignores it (launcher-view.test.js).

## Non-functional requirements

No new permission.

## Delivery

- Plan item: PLAN.md, 2026-12-31, the toolbar button.
- One pull request: the amended requirement, story, design and user documentation, this spec, the
  tests first, then the manifest and service worker change.

## Risks and decisions

- The button does what the shortcut does rather than showing a menu, so there is one behaviour to
  learn.
