---
type: Reference
description: Design decisions evident in the YT Bookmarks code and AGENTS.md.
tags: [userscript, decisions]
generated: {by: claude-code, at: 2026-12-07}
---

# Decisions

- The video id is read fresh on every use, because YouTube swaps videos without a page reload.
- Display sorting carries each entry's original position, so Delete removes the right one.
- Auto-label is a prompt default. With it off, a blank name is refused with a toast.
- Adding at a second that already has a bookmark replaces it.
- Script settings are read from the raw `settings` blob, since `Ytk.settings()` returns only core keys.
- No `onSave`: the pinned core 1.4.0 save path already keeps unknown keys. The old snapshot merge reverted the script's own toggles and was removed in 1.0.2 (2026-12-10).
- The page guard is a URL test at load. In-app navigation onto a watch page needs a reload. This is intended.
- `GM_xmlhttpRequest` and `@connect *` stay for the shared AI section of the settings popup.

Source: `yt-bookmarks.user.js` and `AGENTS.md`.
