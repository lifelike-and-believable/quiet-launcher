---
id: docs-chromebook
status: approved
derived-from:
  - design-chromebook: a356dd24e3ce
  - story-chromebook-launcher: f9e8936396d6
  - story-chromebook-open-service: 29eca37df80b
  - story-chromebook-go-back: 3342b71ad5f4
  - story-chromebook-search: e76b0c88e535
  - story-chromebook-services: 0ed11c4ae63d
  - story-chromebook-install: 7dd879387fea
---

# The quiet launcher on your Chromebook

<!-- docs/user/chromebook.md. For the Chromebook viewer (persona-chromebook-viewer): the project
lead, the only person who uses the Chromebook. Written from design-chromebook as if the extension
exists. Specs cite sections by heading, for example docs-chromebook#install-it. -->

The quiet launcher is a Chrome extension that puts all your streaming services in one place, full
screen, in the same look as the TV's quiet home screen. One shortcut brings it up from anywhere in
Chrome; the rest of the time Chrome works as it always has.

## Install it

You need the repository's `chromebook` folder on the Chromebook. Nothing is published to the
Chrome Web Store; this is the only way to get it.

1. Download the repository as a ZIP:
   <https://github.com/lifelike-and-believable/quiet-launcher/archive/refs/heads/main.zip>.
2. In the Files app, open the ZIP and copy its `chromebook` folder into **My files**. Keep it there:
   Chrome loads the extension from that folder every time it starts.
3. In Chrome, go to `chrome://extensions` and turn on **Developer mode** (top right).
4. Choose **Load unpacked** and pick the `chromebook` folder you copied.

**Quiet Launcher** appears in the list of extensions. Press **Alt+Shift+H**: the launcher opens,
full screen, with no services yet.

To keep a button for it in Chrome's toolbar as well, choose the extensions button (the puzzle
piece) in the toolbar, then the pin beside **Quiet Launcher**.

If Chrome says a shortcut could not be set, see [If something goes wrong](#if-something-goes-wrong).

## Add your services

1. On the launcher, choose **Edit services**, then **Add a service**.
2. Choose a service from the list (Prime Video, YouTube, Apple TV+, Criterion Channel, MUBI, CBC Gem,
   Tubi, Plex, myfilmfriend, and others available in Canada), or type another site's address and
   choose **Add**.
3. Add the rest the same way, then choose **Done**.

Nothing more is asked: each service's video pauses when you go back to the launcher, and its own
icon appears on its tile.

The extension may read and change pages on every site, which is what lets it pause any service and
show its Home button; Chrome's extension page says so. It only acts in the launcher's own service
windows, never in your ordinary browsing. If you narrow its site access in Chrome's settings, a
service it can no longer reach says **Videos won't pause** under it; to let that one pause again,
choose **Edit services**, select it, and choose **Allow pausing**.

## Watch something

1. Press **Alt+Shift+H** from anywhere in Chrome, or choose the **Quiet Launcher** button in Chrome's
   toolbar. The launcher comes up full screen. The window you
   were browsing in stays as it was, behind it.
2. Choose a service: click or tap it, or move to it with the arrow keys and press **Enter**.

The service opens full screen in its own window, with no tabs or address bar. If it was already
open (the launcher marks it **Open**), you are back exactly where you left it.

Only one service is open at a time. Choosing a different one closes the one you had open, so trying
a few services while you look for something to watch doesn't leave them all running. When you
open that service again, it starts from its own home page; the service itself remembers where you
were in a show, as it does anywhere else.

## Go back to the launcher

- With a keyboard: press **Alt+Shift+H**.
- In tablet mode, or with no keyboard to hand: touch the service's page. A round Home button
  appears in the bottom-left corner for a few seconds; tap it.
- Or switch windows the ChromeOS way: swipe up from the bottom and hold (tablet mode), or press
  **Alt+Tab**, and choose the launcher.

Whichever way you go, the launcher comes forward and the video you left pauses. It stays paused
until you play it again.

To go straight back to the last service you used, without choosing it, press **Alt+Shift+J** on the
launcher.

## Find which service has a show

1. On the launcher, type the name of a show or film in **Search for a show** and press **Enter**.
2. JustWatch's results for Canada open, full screen, in their own window, and the service you had
   open closes. They list every film and show with that name, and the services that stream each
   one.
3. Choose one of your services from the results. It opens in that same window, and from then on it
   is that service's window: Alt+Shift+H, the Home button, and pausing all work in it.

The launcher keeps no record of what you search for.

## Arrange your services

1. Choose **Edit services**.
2. Select a service. Its menu offers **Move**, **Hide**, **Choose picture**, **Remove**, and
   **Cancel**.
   - **Move**: move it with the arrow keys, or drag it with the touchpad or your finger. Press
     **Enter** or let go to put it down; **Esc** puts it back where it was.
   - **Hide**: it leaves the launcher but stays in your list. Hidden services are shown after the
     others while you edit; select one and choose **Show** to bring it back.
   - **Choose picture**: pick an image saved on the Chromebook, such as the service's logo with its
     name, to fill its tile the way the TV's banners do. A wide picture (16:9) fits best. **Remove
     picture** goes back to the service's icon.
   - **Remove**: it leaves your list altogether, and its window closes. To have it again, add it
     again.
3. Choose **Done**.

Changes are saved as you make them, and are kept when Chrome or the Chromebook restarts. Your
Chromebook's list is its own: it does not change the TV's, or the other way round.

## Use the TV's banners

The TV's tiles show each app's banner, with its logo and name. To give the Chromebook's tiles the
same pictures:

1. On the PC, in the Quiet Launcher folder, double-click **quiet-banners** (`quiet-banners.cmd`).
   It connects to the TV as quiet-arrange does (docs-arranging) and saves every app's banner in
   `tv-banners.json`, in `Documents\QuietLauncher`. It changes nothing on the TV.
2. Copy `tv-banners.json` to the Chromebook, for example with Google Drive or a USB stick.
3. On the launcher, choose **Edit services**, then **Import TV pictures**, and pick the file.

Each of your services whose name matches a TV app's (Apple TV+ matches Apple TV) gets that app's
banner as its picture, replacing any it had. The status line says how many were set and names the
services with no TV banner; they keep their icon or picture, and you can choose one for them with
**Choose picture**. Import again whenever you like: nothing else changes.

If quiet-banners says the quiet launcher on the TV is too old, update it with quiet-setup (docs-setup)
first.

## Go back to browsing

Choose **Back to browsing** on the launcher. This turns the launcher off: its window and your
services' windows close, and the Chrome window you were last browsing in comes forward. The next
Alt+Shift+H starts it afresh, and your services open from the beginning.

New tabs and new windows are Chrome's own, as always: the launcher only comes up when you ask for
it.

## Change the shortcuts

1. Go to `chrome://extensions/shortcuts`.
2. Under **Quiet Launcher**, set new keys for **Back to the launcher** and **Back to the last
   service**.

The launcher's hint line, at the bottom, shows the shortcuts in use.

## Update it

1. Download the ZIP again (step 1 of [Install it](#install-it)) and replace the `chromebook`
   folder in **My files** with the new one.
2. In `chrome://extensions`, choose the reload arrow on **Quiet Launcher**.

Your services, their order, and what is hidden are kept.

## Remove it

1. If the launcher is on, choose **Back to browsing** first, so its windows close.
2. In `chrome://extensions`, choose **Remove** on **Quiet Launcher**, and confirm.
3. If you turned on **Developer mode** only for this, turn it off.
4. You can delete the `chromebook` folder from **My files**.

Chrome is exactly as it was before: no launcher or service windows are left open, and nothing it
stored is left behind.

## If something goes wrong

- The launcher says a shortcut is used by something else, or Alt+Shift+H does nothing: Chrome has no
  shortcut set, or another extension or ChromeOS already uses those keys. Set them again, or set
  different ones (see [Change the shortcuts](#change-the-shortcuts)). Until then, the **Quiet
  Launcher** button in Chrome's toolbar opens the launcher, and services' Home buttons still work.
- A video keeps playing when I go back: if the service says **Videos won't pause**, the extension's
  site access has been narrowed (see [Add your services](#add-your-services)). A few players start
  again by themselves; the launcher does not fight them.
- The Home button does not appear: it appears only on a touch, not with the touchpad or a mouse.
  If it never appears on one service, that service probably says **Videos won't pause** too (as
  above).
- Tabs or the address bar show: the window has left full screen, for example after the
  Chromebook's full-screen key. Press Alt+Shift+H, or choose the service again, to go back to full
  screen.
- I closed the launcher's window: press Alt+Shift+H to open it again.
- "Load unpacked" is missing: turn on **Developer mode** at the top right of
  `chrome://extensions`. If your Chromebook is managed by a school or workplace, its
  administrator may have turned developer mode off.
