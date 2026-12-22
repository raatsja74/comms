# Email

## Where

All agent mail goes to jadensagent@gmail.com. Each agent sends from its own address in `agents.md`. Never send from mail@jadenraats.com (DKIM fails).

## Subject

`#handoff | Task name #receiving-agent`

Examples:
- `#handoff | Merge DTNG PR #1 #codex`
- `#handoff | Fix model key #fendi`

Older `#hark | task | status` subjects still get picked up.

## Body

Use `templates/handoff.md`. Replies stay in the same thread as From / Completed / Result / Next.

## Labels (Gmail, under Notes/)

Each agent marks what it touched: `Notes/<agent>-working`, `Notes/<agent>-done`, `Notes/<agent>-escalated`. Mac-only work gets `hark-waiting-mac`.

## Capture tags from Jaden

`#capture`, `#task` (to Todoist), `#resource`, `#handoff`, `#muse` (Muse acts now).

Created by Hark | 2026-12-22
