---
type: Architecture
description: Structure, storage and runtime flow of the YT Bookmarks userscript.
tags: [userscript, youtube, architecture]
generated: {by: claude-code, at: 2026-12-07}
---

# Architecture

- One file, `yt-bookmarks.user.js`, version 1.0.1, runs at `document-idle` on `www.youtube.com/*`.
- It `@require`s yt-core-lib 1.4.0, exposed as the global `Ytk`. If `Ytk` is missing it logs an error and stops.
- Guards: feature flag `Ytk.featureOn('bookmarks', true)` and `location.pathname === '/watch'`.
- UI: one toolbar button `Bookmarks` via `Ytk.mountToolbar`, one menu entry `Settings…` via `GM_registerMenuCommand`.
- Panel: `Ytk.panel` draws the list with `Ytk.kv`, `Ytk.note` and `Ytk.h`. No `innerHTML`.
- Storage: key `bm.<videoId>` through `Ytk.storeGet/storeSet/storeDel` (stored as `ytk.bm.<videoId>`; the core sets `var NS = 'ytk'` and builds `NS + '.' + key`, `lib/yt-core/yt-core-lib-1.4.0.js:31,52,65,71` [VERIFIED]). `storeSet` writes to both `GM_setValue` and youtube.com `localStorage`; `storeGet` falls back to `localStorage` (`yt-core-lib-1.4.0.js:52-67`) [VERIFIED]. Value is `[{ t, label }]` in insertion order. An empty list deletes the key.
- Limits: 200 bookmarks per video, labels cut to 120 characters, `t` is whole seconds.
- Seeking sets `video.currentTime` only.
- Settings `bmAutoLabel` and `bmSortByTime` live in the core `settings` blob. Core 1.4.0 save already merges the draft into the stored blob (`yt-core-lib-1.4.0.js:953-956`). The script's `onSave` then writes `Object.assign({}, before, next)` with `before` snapshotted when the popup opened, which restores the OLD `bmAutoLabel`/`bmSortByTime` values: a known bug [VERIFIED by reading code; not live-tested]. Fix: drop `onSave` or merge from a fresh `raw()`.
