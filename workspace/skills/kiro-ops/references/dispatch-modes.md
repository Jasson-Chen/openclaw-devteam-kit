# Task Dispatch Modes

## Mode 1: Single Task

One task, one acpx command + DM notification.

```bash
#!/bin/bash
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$HOME/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin:$PATH"
cd /path/to/project
LOG="/tmp/kiro-$(date +%Y%m%d-%H%M%S).log"
exec > >(tee "$LOG") 2>&1
acpx --approve-all kiro -s <session> "Read the task-spec and implement per specification."
openclaw message send --channel discord --target "user:1481843677797158994" --message "✅ Complete! Log: $LOG"
```

Launch: `tmux new-session -d -s kiro-xxx 'bash /tmp/script.sh; exec bash'`

**Use for**: Bug fixes, small features, one-off tasks.

## Mode 2: DAG Scheduling

N tasks, dag-scheduler computes dependencies → parallel where possible, serial when fully linear.

### Architecture

```
Wave 0: [G0] types → locked → approval
Wave 1: [GA] [GB] [GC] parallel (independent tmux + Kiro sessions)
Wave 2: [GD] depends on GA+GB
```

When all tasks have linear dependencies (A→B→C), each Wave has one Group → equivalent to serial pipeline.

### Unified Script Template

```bash
#!/bin/bash
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$HOME/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin:$PATH"
PROJECT_DIR="/path/to/project"
DM_TARGET="user:1481843677797158994"

notify() {
  openclaw message send --channel discord --target "$DM_TARGET" --message "$1" 2>/dev/null
}

# === Wave 0 (if shared types exist) ===
cd "$PROJECT_DIR"
acpx --approve-all kiro -s wave0 "$(cat aidlc-docs/construction/tasks/task-000-types.md)"
notify "🔒 Wave 0 complete — types locked"

# === Wave N (parallel or serial, depends on Group count) ===
notify "⚡ Wave 1 starting..."

# One sub-script per Group
for group in ga gb gc; do
  cat > "/tmp/kiro-${group}.sh" << 'SCRIPT'
#!/bin/bash
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$HOME/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin:$PATH"
cd PROJECT_DIR_PLACEHOLDER
LOG="/tmp/kiro-GROUP_PLACEHOLDER-$(date +%Y%m%d-%H%M%S).log"
exec > >(tee "$LOG") 2>&1
# ... task execution per group ...
echo "[GROUP_PLACEHOLDER] Done (exit=$?)"
SCRIPT
  sed -i "s|PROJECT_DIR_PLACEHOLDER|$PROJECT_DIR|g" "/tmp/kiro-${group}.sh"
  sed -i "s|GROUP_PLACEHOLDER|$group|g" "/tmp/kiro-${group}.sh"
  tmux new-session -d -s "kiro-${group}" "bash /tmp/kiro-${group}.sh; exec bash"
done

# Wait for all Groups to complete
while true; do
  all_done=true
  for group in ga gb gc; do
    log=$(ls -t /tmp/kiro-${group}-*.log 2>/dev/null | head -1)
    [ -z "$log" ] && { all_done=false; break; }
    grep -q "Done (exit=" "$log" || { all_done=false; break; }
  done
  $all_done && break
  sleep 5
done

notify "✅ Wave 1 complete"

# === L2 Verification ===
cd "$PROJECT_DIR"
npx tsc --noEmit
notify "🔍 L2 verification complete"
```

### Failure Retry

- L1: Kiro self-verifies → script checks exit code → max 3 retries → 3 failures suspends Group → DM notification
- L2/L3: Analyze error → locate task → fix using original session → re-verify

### Parallel Wait Mechanism

Each sub-script writes a completion marker → main script polls for markers → all complete → next Wave.

## DAG Scheduling Tool

Use `dag-scheduler.mjs` to auto-calculate Groups and Waves:

```bash
node skills/aidlc/scripts/dag-scheduler.mjs aidlc-docs/construction/tasks/ \
  --out aidlc-docs/construction/plans/execution-plan.md

# JSON output
node skills/aidlc/scripts/dag-scheduler.mjs aidlc-docs/construction/tasks/ --json
```

### Grouping Rules

**Merge into same Group**:
1. `touches` overlap (file conflict)
2. B needs A's internal implementation details
3. Same tightly-coupled component

**Don't merge**:
1. Only imports public interface
2. `touches` have no overlap
3. Dependency locked in Wave 0

### Verified Results

| Test Project | Tasks | Waves | Parallel | Result |
|-------------|-------|-------|----------|--------|
| Task Tracker CLI | 6 | 4 | Wave1×3 | ✅ |
| Event Bus | 7 | 5 | Wave1×3 | ✅ |
