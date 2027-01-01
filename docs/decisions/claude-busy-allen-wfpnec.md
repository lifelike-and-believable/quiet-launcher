# The Chromebook launcher's toolbar button

The project lead's request, 2026-12-31: "yes. add launching from toolbar button". They had found
both shortcuts unset at `chrome://extensions/shortcuts`, with no other way to bring up the launcher.
Setting the shortcuts again fixed that. Why Chrome dropped them is not known.

Changed: requirements-chromebook (REQ-chromebook-1), story-chromebook-launcher (a new acceptance
criterion), design-chromebook (Flow step 1, How it works), and docs-chromebook (Install it, Watch
something, If something goes wrong). The revision and its delivery are in one pull request because
the change is small. Links were recorded again in these, which needed no other change:

- epic-chromebook: unaffected; its outcome, one place for every service, is the same.
- spec-chromebook-one-service: unaffected; the button calls what the shortcut calls.
- tutorial-chromebook-watch-something: unaffected; its steps use the shortcut, which still works.

The mock-ups are unchanged: the button is in Chrome's toolbar, not on the launcher.
