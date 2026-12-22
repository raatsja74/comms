# Communications playbook

## Four lanes, one source of truth

| Lane | Responsibility |
|---|---|
| Intake & coordination | Identify the project, existing record, owner, and next action; verify pickup. |
| Tool manager | Maintain app rules, naming, permissions and inventory. Coordinate structural changes; don't duplicate execution. |
| Task owner | Do the approved work, report evidence or blocker in the original thread. |
| Independent QA | Verify results against the original request; no competing ownership. |

Keep personal and agent mailboxes separate. Resolve the actual identity and address from the private directory, never an old chat screenshot. If an agent lacks an inbox, use its existing native chat/project. Direct chat is not automatically interchangeable with email.

## Copy-ready conventions

**Subject:** `#handoff | @receiver | Project: short topic | #from/sender`

Use one of `#task`, `#capture`, `#handoff`, `#review`, `#context`, `#memory`, `#notes`, `#rules`, `#assets`, `#report`. Use `#from/<agent>` for attribution; optional source category belongs in the body. Body: original source link (when safe), actual content or attachment, and one concrete request. Use @agents only for context broadcasts, not work assignments. A named owner receives action requests; the shared inbox can hold the receipt when approved.

```text
Goal: one sentence
Current state: completed / active / blocked
Source: original link or stable source ID
Next: one action
```

For direct captures:
- `#capture` + item: shared active context when relevant; route to existing project.
- `#capture ref` + item: reference only; no task or tracker entry.
- `#screenshot`: raw screenshot storage under the existing dated folder; project screenshot uses #capture.
- `#clipboard`: temporary snippet, only if the chosen store is accessible.
- “just saving”: file quietly, no new execution.

## Mail and Telegram

Use existing Notes/Tasks, Notes/Handoffs, Notes/Captures, Notes/Reports, Notes/Review and Notes/Archive classification; do not invent an additional agent label tree. Audit label accuracy before activating filters. Protect Apple Notes-backed email, financial/security messages, and receipts; never treat an archive operation as a deletion. Personal email stays outside agent-mail cleanup. Keep actual addresses and verified aliases in the private directory.

Chat is a quick coordination and capture surface. A source-of-truth tool manager maintains the inventory of groups, bots, and channels; local runtime agents execute device-specific work; a connector provides read access, not necessarily complete live coverage or admin privileges. A bridge is one-way, only for approved sources and purpose, with original source pointers and durable dedupe receipts. Do not make private groups public for access. Confirm source type, allowed access, and test delivery separately for every chat. Retain only required data.

## Pilot & maintenance

1. Select an existing Tools/Shortcuts issue. Ask two agents to discover the project, current record, owner and next action independently. No new project or task.
2. Check that both resolve the same source; if not, correct the shared directory once. Keep older decisions as history.
3. Run one harmless tagged message through the approved route. Verify exactly one resulting record, intact payload/source pointer, intended owner, and pickup receipt. A replay must not create another record.
4. Review existing schedules before adding one. Weekly, inspect stale links, conflicting role maps, broken connector access, unused bots, label false positives, duplicate handoffs, and privacy exposure. Send only actionable exceptions to the owner. Mutating fixes require approval.

**Do not claim live readiness on the basis of this prototype.** Every connector and destination must be verified in the real environment. Keep live queue state, source links, and actual identities in private records. Use the current shared index as the directory instead of mirroring its contents here.
