# Build and Test — Three-Layer Verification

**Purpose**: Comprehensive verification at three layers to catch issues early

**Always Execute**: This is a mandatory stage.

**CRITICAL**: Unlike single-agent AI-DLC which has one Build & Test step,
our dual-agent workflow uses three-layer verification integrated throughout
Code Generation (L1, L2) with a final global pass (L3).

## Three-Layer Overview

| Level | When | What | Executor | On Failure |
|-------|------|------|----------|------------|
| **L1** | After each task | tsc + unit tests | Kiro (in task session) | Kiro self-fix, max 3 retries |
| **L2** | After each Wave | Full tsc (incremental integration) | ClawdDev (or script) | Locate Group → fix in original session |
| **L3** | After all Waves | Full build + all tests | ClawdDev | Locate task → fix in original session |

## L1: Per-Task Verification (During Code Generation)

Executed by Kiro within each task, per the task-spec acceptance criteria:

- [ ] File existence check — all specified files created
- [ ] `npx tsc --noEmit` — zero type errors
- [ ] Unit test execution — all tests pass
- [ ] Self-fix bugs found during testing

**Failure handling**:
- [ ] Kiro retries in same session (context preserved)
- [ ] Max 3 retries per task
- [ ] After 3 failures: suspend Group, DM notify user
- [ ] Error details logged for analysis

## L2: Per-Wave Verification (During Code Generation)

Executed after all Execution Groups in a Wave complete:

- [ ] Full `npx tsc --noEmit` across entire project
- [ ] Check for interface mismatches between Groups
- [ ] Verify no regressions from parallel development

**Failure handling**:
- [ ] Analyze tsc errors
- [ ] Locate which Group/task introduced the error
- [ ] Fix using original Kiro session (context preserved)
- [ ] Re-run L2 after fix
- [ ] DM notify user if manual intervention needed

## L3: Global Verification (This Stage)

After all Waves complete:

### Step 1: Full Build
- [ ] Execute complete project build
- [ ] Verify all build artifacts generated
- [ ] Check for build warnings

### Step 2: Full Test Suite
- [ ] Run all unit tests
- [ ] Run integration tests (if applicable)
- [ ] Run performance tests (if applicable)
- [ ] Run end-to-end tests (if applicable)

### Step 3: Generate Build Instructions

Create `aidlc-docs/construction/build-and-test/build-instructions.md`:
- [ ] Prerequisites (tools, versions, dependencies)
- [ ] Build steps
- [ ] Environment configuration
- [ ] Troubleshooting guide

### Step 4: Generate Test Instructions

Create test instruction files as needed:
- [ ] `unit-test-instructions.md` — How to run unit tests
- [ ] `integration-test-instructions.md` — Integration test setup and execution
- [ ] `performance-test-instructions.md` — Performance test plan (if applicable)

### Step 5: Fix Failures
- [ ] Analyze test failures
- [ ] Locate specific task/file that caused the failure
- [ ] Fix using original Kiro session (context preserved)
- [ ] Re-run affected tests
- [ ] Repeat until all tests pass

### Step 6: Generate Summary

Create `aidlc-docs/construction/build-and-test/build-and-test-summary.md`:
- [ ] Build status (success/failed)
- [ ] Unit test results (total/passed/failed/coverage)
- [ ] Integration test results
- [ ] Performance test results (if applicable)
- [ ] Overall status
- [ ] Issues found and resolved

### Step 7: Present Results
- [ ] Upload summary to CloudFront
- [ ] Present results with CloudFront link
- [ ] Include test metrics
- [ ] Wait for explicit user approval

### Step 8: Log and Update

**audit.md entry**:
```markdown
## Build and Test (L3) — Complete
**Timestamp**: [ISO 8601]
**Build Status**: [Success/Failed]
**Unit Tests**: [total/passed/failed/coverage%]
**Integration Tests**: [total/passed/failed or N/A]
**Performance Tests**: [Pass/Fail or N/A]
**Issues Found**: [count]
**Issues Resolved**: [count]
**Files Generated**: build-instructions.md, unit-test-instructions.md, integration-test-instructions.md, build-and-test-summary.md
**CloudFront Link**: [summary link]
**DM Notification Sent**: [Yes/No]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Build and Test` in Stage Progress
- [ ] Mark CONSTRUCTION PHASE as complete
- [ ] Set `Current Phase` to OPERATIONS (or mark project complete)
- [ ] Record final test metrics
- [ ] Record overall project status

**execution-plan.md update**:
- [ ] Mark Build and Test as COMPLETED
- [ ] Mark all CONSTRUCTION stages as COMPLETED
