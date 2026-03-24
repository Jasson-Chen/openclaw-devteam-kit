# Operations — Vibe Coding & Iteration

**Purpose**: After AIDLC Construction completes and L3 verification passes, the project enters
Operations phase for ongoing vibe coding, bug fixes, feature tweaks, and deployment.

## CRITICAL: All Code Work via Kiro

**After AIDLC completes, ClawdDev MUST NOT write code directly.**
All code changes go through a Kiro persistent session. ClawdDev's role is:
- Translate user intent into precise Kiro instructions
- Review Kiro's results
- Relay corrections back to the same Kiro session

## Step 1: Start Kiro Persistent Session

Create a named persistent session for the project:

```bash
acpx --approve-all kiro --ttl 0 sessions new --name <project>-vibe
```

Run from the **project directory** (cwd-sensitive).

**CRITICAL**: `--ttl 0` keeps the Queue Owner alive indefinitely. Without it, default TTL=300s (5 min) causes Owner to exit, LSP to close, and subsequent `session/load` to fail.

**Session naming convention**: `<project>-vibe` (e.g., `tiny-sword-vibe`, `event-bus-vibe`)

## Step 2: Present Completion Message

After AIDLC Build and Test passes AND vibe coding session is created:

```markdown
# 🎉 AIDLC Complete — Vibe Coding Ready

**Project**: [project name]
**L3 Verification**: ✅ Passed
**Kiro Session**: `<project>-vibe` (persistent)

The structured AIDLC workflow is complete. You're now in **vibe coding mode**:
- Tell me what you want changed in natural language
- I'll translate your request into precise Kiro instructions
- Kiro implements and verifies in the persistent session
- Context is preserved across conversations

**Examples**:
- "把标题改大一点"
- "加个暗黑模式"
- "这个按钮点了没反应，修一下"
- "加个 loading 动画"

> **🚀 Ready to vibe!** Just tell me what you want.
```

## Step 3: Vibe Coding Loop

For each user request:

1. **Parse intent**: What does the user actually want changed?
2. **Locate targets**: Which files/components are affected?
3. **Formulate instruction**: Write a clear, specific prompt for Kiro including:
   - Which files to modify
   - What to change (specific behavior, not vague goals)
   - Expected result
   - Any constraints
4. **Dispatch to Kiro**: Send via persistent session (see kiro-ops skill)
5. **Report result**: Tell user what was changed
6. **Handle feedback**: If user says "不对" or wants adjustments → send correction to SAME session

### Instruction Quality Rules

| Good | Bad |
|------|-----|
| "In `src/ui/hud.ts`, change the title font size from 24px to 32px" | "make the title bigger" |
| "Add a CSS transition `opacity 0.3s` to `.loading-overlay` in `src/styles.css`" | "add animation" |
| "In `src/game/player.ts`, the `handleClick()` method is not calling `attack()` — add the call" | "button doesn't work, fix it" |

**ClawdDev translates vague user intent into precise Kiro instructions. This is the core value of the dual-agent model in vibe coding.**

## Step 4: Session Management

- **Session persists** across conversations — no need to recreate
- If session is lost (server restart, etc.), recreate: `acpx --approve-all kiro --ttl 0 sessions new --name <project>-vibe`
- Use `acpx kiro sessions list` to check status
- For complex multi-step changes, send one instruction at a time and verify before next

## Future Scope

The Operations phase will expand to include:
- Deployment planning and execution
- CI/CD pipeline setup
- Monitoring and observability
- Production readiness checklists
