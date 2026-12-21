# agy-tasks

> **This project moved to [Plumrow](https://github.com/yshaish1/plumrow)**, which has these task lines plus a status line and a theme in one plugin. This repo is archived and gets no more updates.
>
> To switch, run `claude plugin uninstall agy-tasks@agy-tasks`, then in Claude Code: `/plugin install plumrow --marketplace yshaish1/plumrow`

**Compact, agy-style task lines for [Claude Code](https://claude.com/claude-code).**
Every tool call becomes one short line with a colored dot: what Claude explored, what it ran and what came of it. You also get live timers, step progress on the spinner, and a one-line summary when the turn ends.

<p align="center">
  <img src="assets/working.svg" alt="agy-tasks while Claude works: compact Explored / Ran / Edited lines, a live Running timer and step progress on the spinner" width="760">
</p>

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install agy-tasks --marketplace yshaish1/claude-agy-tasks
```

Answer `y` to add the marketplace, then press Enter to pick the user scope. It turns on right away, and from then on in every new session.

<details>
<summary>From a shell, or in the desktop app</summary>

From a shell:

```sh
claude plugin install agy-tasks --marketplace yshaish1/claude-agy-tasks
```

In the desktop app, where `/plugin` doesn't run: click **+** next to the prompt box, then **Plugins**, then **Add marketplace** with `yshaish1/claude-agy-tasks`, then **Add plugin**.

</details>

## What you get

| Before | With agy-tasks |
| --- | --- |
| `Read 3 files, ran 2 shell commands (ctrl+o to expand)` | `● Explored 3 files (SKILL.md, board.py, export.py)`<br>`● Ran 2 commands (npm test → 42 passed · ls → 12 lines) 3.4s` |
| A multi-line Bash block with its output | `● Ran (git status -s → 3 lines) 0.2s (ctrl+o to expand)` |
| `Sauteing… (12s)` | `1/3 steps · Building the bundle…` |
| `> fix this [Image #1]` | `> fix this`<br>`  ▸ 📎 1 image (111 KB)` |
| `Baked for 1m 4s` | `● Done in 1m 4s · 4 files · 3 commands · 2 edits · 1 failed` |

- **One line per kind of work.** Reads and listings are *Explored*, shell commands are *Ran*, fetches are *Fetched*, edits are *Edited*, subagents are *Delegated*, and MCP tools are grouped by service (*Used Gmail*, *Used Drive*).
- **Results inline.** Commands show test counts (`42 passed, 1 failed`), a short one-line output, `exit 1` or a line count. Reads show line counts, edits show `+added −removed` lines, and fetches show the HTTP status.
- **The dot tells you the state.** 🟠 running, 🔴 something failed, 🟢 done.
- **Live timers.** While a call runs, the line says *Running* / *Reading* / *Delegating* with a timer that updates every second.
- **Step progress on the spinner.** When Claude plans steps, the spinner shows `done/total steps · current step`. The step list itself is Claude Code's own, right under it, so there is only one list.
- **Turn summary.** The end-of-turn line counts what the turn did.
- **Each prompt stands apart.** Your prompt is drawn in bold purple, with a blank line and a faint rule above it (as wide as the terminal, up to 120 columns), so each turn starts clearly where the last one ended.
- **Attachments, before and after you send.** In the prompt box, each `[Image #1]` tag is painted as a chip, ` 📎 1234567890123456...jpg [Image #1] `, and a `▸ 📎 2 images attached` line sits above the box. Once sent, your prompt gets one tidy line, `▸ 📎 2 images (166 KB)  photo.jpg · 1234567890123456...jpg`. Long file names are cut to 16 characters plus the extension.
- **Same colors everywhere.** A fixed hex palette, so it looks the same in every Claude Code theme and terminal.
- **Nothing is lost.** Press **ctrl+o** to see the full transcript, with every call's complete output. Errors are never hidden, and edit diffs stay visible.

<p align="center">
  <img src="assets/done.svg" alt="agy-tasks at the end of a turn: a Done in 1m 4s summary line" width="760">
</p>

## Turn on step progress

Step progress is built from Claude Code's task tools (`TaskCreate` / `TaskUpdate`, or `TodoWrite`). If your Claude Code doesn't offer them, add this to `~/.claude/settings.json` and start a new session:

```json
{
  "env": {
    "CLAUDE_CODE_ENABLE_TODO_TOOLS": "1"
  }
}
```

## Customize

Everything is in one file, [`hooks/register.tsx`](hooks/register.tsx):

- `PAST` / `NOW`: the verbs (*Explored*, *Running*, …)
- `PAL`: the palette, as hex colors, so it looks the same in every theme and terminal
- `HUE`: which palette color each verb uses
- `HIDE_RESULT`: the tools whose output is folded away
- `result()`: what each tool's result turns into

To work on your own copy, clone the repo and run Claude Code with it loaded:

```sh
git clone https://github.com/yshaish1/claude-agy-tasks
claude --plugin-dir ./claude-agy-tasks
```

Run `claude plugin validate ./claude-agy-tasks` to check your changes.

## Uninstall

```
/plugin uninstall agy-tasks
```

Or turn it off for a while with `claude plugin disable agy-tasks@agy-tasks`.

## Notes

- It works in the terminal. Other surfaces (desktop, VS Code) keep Claude Code's own rows.
- The "Thought for 4.5s" line can't be restyled: Claude Code doesn't let plugins redraw it yet.
- After a plugin reload, turns that ended before the reload keep the stock end-of-turn line.

## License

[MIT](LICENSE)
