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
- `onSave` merges back a snapshot, citing "Core 1.3.0" save behaviour. That rationale is stale: the pinned core 1.4.0 save path already keeps unknown keys, and the snapshot merge reverts the script's own toggles (see `architecture.md`). Pending code fix.
- The page guard is a URL test at load. In-app navigation onto a watch page needs a reload. This is intended.
- `GM_xmlhttpRequest` and `@connect *` stay for the shared AI section of the settings popup.

Source: `yt-bookmarks.user.js` and `AGENTS.md`.
