---
name: kiro-ops
description: >
  Kiro CLI operations manual for dispatching coding tasks via tmux pipelines.
  Covers Kiro persistent session management, tmux background execution, single-task dispatch,
  DAG parallel scheduling with multiple Kiro sessions, Discord DM notifications, and troubleshooting.
  Use when: (1) dispatching coding tasks to Kiro, (2) creating pipeline scripts,
  (3) managing Kiro sessions, (4) debugging tmux execution issues,
  (5) setting up parallel code generation with DAG scheduling.
---

# Kiro Operations Manual

Complete operations manual for ClawdDev × Kiro collaboration.
Read this skill before any Kiro interaction.

## Roles

| Role | Responsibility |
|------|---------------|
| **ClawdDev** | Architecture, task-spec writing, DAG scheduling, quality review |
| **Kiro** | Implement code per task-spec, test, fix bugs |

ClawdDev defines "what"; Kiro decides "how".

## Infrastructure

| Item | Value |
|------|-------|
| acpx binary | `~/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin/acpx` |
| acpx global config | `~/.acpx/config.json` → `{"ttl": 0}` |
| Discord DM target | `user:1481843677797158994` |

### Critical Configuration

| Config | Value | Why |
|--------|-------|-----|
| `ttl` | `0` | Queue Owner never expires. Default 300s causes session/load failures |
| `--approve-all` | `acpx --approve-all kiro ...` | Must go AFTER `acpx` and BEFORE `kiro` |

## Kiro Session Commands

```bash
# ⚠️ MUST cd to project directory first! Sessions are cwd-bound.
cd /path/to/project

acpx kiro sessions new --name <name>           # Create
acpx --approve-all kiro -s <name> "task"       # Execute (sync, blocks until done)
acpx --approve-all kiro -s <name> "follow-up"  # Multi-round (context preserved)
acpx kiro sessions list                         # List
acpx kiro sessions close <name>                 # Close
```

## ALL Kiro Calls Run in tmux Background

Even a single task blocks the main session for minutes. Two dispatch modes:

| Mode | Description |
|------|-------------|
| **Single task** | One task, one acpx command |
| **DAG scheduling** | N tasks, dag-scheduler computes dependencies → parallel where possible, serial when linear |

Details: [references/dispatch-modes.md](references/dispatch-modes.md)

### Quick Reference: Script Template

```bash
#!/bin/bash
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$HOME/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin:$PATH"
cd /path/to/project

LOG="/tmp/kiro-$(date +%Y%m%d-%H%M%S).log"
exec > >(tee "$LOG") 2>&1

DM_TARGET="user:1481843677797158994"
notify() {
  openclaw message send --channel discord --target "$DM_TARGET" --message "$1" 2>/dev/null
}

acpx --approve-all kiro -s <session> "$(cat aidlc-docs/construction/tasks/task-001.md)"
notify "✅ task-001 complete"
```

### Launch

```bash
tmux new-session -d -s kiro-xxx 'bash /tmp/script.sh; exec bash'
```

### Monitor

```bash
tmux capture-pane -t <name> -p | tail -30    # Quick preview
cat /tmp/kiro-*.log                           # Full log
tmux list-sessions                            # List sessions
```

## Pitfall Checklist

| Pitfall | Symptom | Fix |
|---------|---------|-----|
| Session cwd binding | `No acpx session found` | Must `sessions new` in project dir; all calls from same dir |
| `set -e` + acpx stderr | Script aborts unexpectedly | Don't use `set -e`; check exit codes manually |
| `--approve-all` placement | `unknown option` | Place between `acpx` and `kiro` |
| TTL timeout | session/load failure | Set `{"ttl": 0}` in `~/.acpx/config.json` |
| Parallel sub-script forgot cd | Session not found | Every sub-script must `cd $PROJECT_DIR` at top |
| tmux capture-pane truncation | Long output invisible | Use `exec > >(tee "$LOG") 2>&1` for complete logs |
| acpx stderr warnings | `Error handling notification _kiro.dev/metadata` | Harmless; acpx doesn't recognize Kiro LSP's new method |

## Discord DM Notifications

### Format Convention

```
✅ [3/7] Wave1: event-bus complete [2m30s]
⚠️ scheduler failed (attempt 2), retrying...
❌ scheduler failed 3 times! Log: /tmp/kiro-xxx.log
🔒 Wave 0 complete — types locked [1m15s]
⚡ Wave 1 — 3 Groups executing in parallel...
🎉 All done! 7/7 tasks, 5 Waves, total 4m39s
```

### Command

```bash
openclaw message send --channel discord --target "user:1481843677797158994" --message "..."
```
