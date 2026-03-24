# Code Generation

**Purpose**: Plan and execute code generation through dual-agent workflow (ClawdDev writes task-specs, Kiro implements)

**Always Execute**: This is a mandatory stage.

**CRITICAL**: This stage is fundamentally different from single-agent code generation.
ClawdDev does NOT write code. ClawdDev writes task-specs; Kiro implements them autonomously.

## Prerequisites
- Per-unit design stages complete (Functional Design, NFR, Infrastructure as applicable)
- All design artifacts available

## Phase 1: Code Generation Planning

### Step 1: Identify Target Components
- [ ] Review Application Design artifacts (`components.md`, `component-methods.md`)
- [ ] Identify all files to create or modify
- [ ] Map components to files

### Step 2: Write task-specs
- [ ] Create one task-spec per component (see task-spec.md for template and rules)
- [ ] Store in `aidlc-docs/construction/tasks/`
- [ ] Each task-spec: 500-1000 tokens, precise interfaces, concrete values
- [ ] Include scheduling metadata: `depends_on` and `touches`
- [ ] Verify: every task has clear acceptance criteria

### Step 3: Dual-Calculation DAG Scheduling
- [ ] **Hand-calculate**: Manually assign Execution Groups and Waves based on business understanding
- [ ] **Script-calculate**: Run dag-scheduler.mjs (see dag-scheduling.md)
  ```bash
  node skills/aidlc/scripts/dag-scheduler.mjs aidlc-docs/construction/tasks/ \
    --out aidlc-docs/construction/plans/execution-plan.md
  ```
- [ ] **Compare results**: Consistent → adopt; inconsistent → analyze difference
- [ ] **Manual checks** (script doesn't cover):
  - [ ] Business semantic coupling (tasks that must co-test despite no file conflicts)
  - [ ] Wave 0 shared types need human approval?
  - [ ] Parallelism within Kiro concurrent session limit?

### Step 4: Generate Code Gen Plan

Create `aidlc-docs/construction/plans/{unit}-code-gen-plan.md`:
- [ ] Task inventory with dependencies
- [ ] Execution Group assignments
- [ ] Wave schedule (Mermaid DAG + text fallback)
- [ ] Kiro session plan (which sessions to create, naming)

### Step 5: Present for Approval
- [ ] Upload execution-plan.md and code-gen-plan to CloudFront
- [ ] Present plan with CloudFront links
- [ ] Clearly show: Waves, Groups, parallelism, estimated time
- [ ] Wait for explicit user approval

**audit.md entry (Plan Approval)**:
```markdown
## Code Generation Planning — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Code generation plan ready. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Total Tasks**: [count]
**Total Waves**: [count]
**Total Groups**: [count]
**Max Parallelism**: [count]
**Dual-Calc Result**: [Consistent/Inconsistent — details]
**CloudFront Links**: [execution-plan + code-gen-plan links]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Code Generation Planning` in Stage Progress
- [ ] Record task/wave/group counts

## Phase 2: Code Generation Execution

### Step 6: Wave 0 — Shared Types & Contracts (if applicable)
- [ ] Execute shared types task-spec via Kiro
- [ ] Verify output (L1: tsc + tests)
- [ ] Present shared types for human approval
- [ ] **Lock**: Subsequent Waves must NOT modify Wave 0 outputs
- [ ] Notify via Discord DM: "🔒 Wave 0 complete — types locked"

### Step 7: Wave 1..N — Parallel Execution
- [ ] For each Wave:
  - [ ] Create Kiro sessions for each Execution Group (if not exists)
  - [ ] Launch tmux background scripts (see kiro-ops skill)
  - [ ] Each Group: independent tmux + independent Kiro persistent session
  - [ ] Intra-group: serial execution (shared context)
  - [ ] Inter-group: parallel execution (isolated)
  - [ ] After each task: L1 verification (tsc + unit tests)
  - [ ] On L1 failure: Kiro fixes in same session, max 3 retries
  - [ ] After 3 failures: suspend Group, DM notify user
  - [ ] After Wave complete: L2 verification (full tsc)
  - [ ] Notify via Discord DM with Wave progress

### Step 8: Handle Failures
- [ ] L1 failure: Kiro self-fix in same session (max 3 retries)
- [ ] L2 failure: Analyze tsc errors → locate Group → fix in original session → re-verify
- [ ] Critical failure: Suspend execution, DM notify user with error details

### Step 9: Update Progress

**audit.md entries (per Wave)**:
```markdown
## Code Generation — Wave [N] Complete
**Timestamp**: [ISO 8601]
**Wave**: [N]
**Groups Executed**: [list]
**Tasks Completed**: [list with status]
**L1 Failures**: [count, details]
**L2 Result**: [Pass/Fail]
**Duration**: [time]
**DM Notification Sent**: [Yes/No]
---
```

**audit.md entry (per failure)**:
```markdown
## Code Generation — Failure
**Timestamp**: [ISO 8601]
**Task**: [task-id]
**Wave**: [N]
**Group**: [group-id]
**Error Type**: [L1/L2/Critical]
**Error Details**: [description]
**Retry Count**: [N/3]
**Resolution**: [self-fixed/manual intervention/suspended]
---
```

**aidlc-state.md update (after each Wave)**:
- [ ] Mark completed tasks as `[x]` in task list
- [ ] Update `Current Wave` indicator
- [ ] Record L1/L2 verification results
- [ ] On all Waves complete: set `Current Stage` to Build and Test

## Code Location Rules

- **Brownfield**: Use existing structure, modify in-place. NEVER create `Foo_modified.java`.
- **Greenfield single unit**: `src/`, `tests/`, `config/` at project root
- **Greenfield multi-unit (microservices)**: `{unit-name}/src/`
- **Greenfield multi-unit (monolith)**: `src/{unit-name}/`

## Degradation Mode

Simple project (1-2 tasks) → DAG degrades to linear chain. Single Kiro session, serial execution.
