---
type: Playbook
description: Offline checks for the YT Bookmarks userscript with healthy output.
tags: [userscript, checks]
generated: {by: claude-code, at: 2026-12-07}
---

# Commands

Run from the repository root. There is no package manifest or build.

Tests (Node built-in runner, no dependencies). Healthy output ends with `# fail 0` (verified 2026-12-10).

```bash
node --test tests/
```

Syntax check. Healthy output is empty with exit code 0 (verified 2026-12-07).

```bash
node --check yt-bookmarks.user.js
```

Exactly one menu entry. Healthy output: `1` (verified 2026-12-07).

```bash
grep -c "GM_registerMenuCommand('Settings…', settingsPopup);" yt-bookmarks.user.js
```

No `innerHTML`. Healthy output: `0` (verified 2026-12-07; grep exits 1 on zero matches).

```bash
grep -c "innerHTML" yt-bookmarks.user.js
```

Static checks are not a live test. See AGENTS.md for the manual check on a real video.
