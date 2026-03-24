# DAG Scheduling

**Purpose**: Dependency-driven task scheduling with automatic parallelization

**This file is unique to our dual-agent workflow.** The community single-agent AI-DLC executes tasks serially per unit.

## Core Principle

- **Dependent tasks → same session, serial** (context preserved)
- **Independent tasks → separate sessions, parallel** (isolated)
- **File conflicts → merged into same Execution Group** (Union-Find algorithm)

## dag-scheduler.mjs

Automated tool for Group/Wave computation from task-spec metadata.

### Usage

```bash
# Generate execution-plan.md (Mermaid DAG + Wave schedule)
node skills/aidlc/scripts/dag-scheduler.mjs aidlc-docs/construction/tasks/ \
  --out aidlc-docs/construction/plans/execution-plan.md

# JSON output for pipeline script automation
node skills/aidlc/scripts/dag-scheduler.mjs aidlc-docs/construction/tasks/ --json
```

### What It Does

1. Parses `depends_on` and `touches` from task-spec scheduling metadata
2. Detects file conflicts using Union-Find grouping
3. Performs topological sort on dependency graph
4. Assigns tasks to Waves (topological layers)
5. Groups tasks into Execution Groups (file conflict merging)
6. Detects cycles (reports error)
7. Detects missing dependencies (reports warning)
8. Generates Mermaid DAG diagram
9. Outputs execution-plan.md or JSON

## Scheduling Metadata

Every task-spec must include scheduling metadata at the bottom:

```markdown
## Scheduling Metadata
- depends_on: [task-001-types]
- touches: [src/service.ts, src/service.test.ts]
```

- **depends_on**: List of task IDs that must complete before this task
- **touches**: List of files this task creates or modifies (for conflict detection)

## Grouping Rules

### Merge into Same Execution Group (any one condition)
1. `touches` overlap — modifying same file would conflict
2. B needs A's internal implementation details (not just public interface)
3. Same tightly-coupled component (marked in component-dependency.md)

### Don't Merge
1. Only imports public interface (no internal details needed)
2. `touches` have no overlap
3. Dependency already locked in Wave 0 (read-only)

## Dual Calculation

**MANDATORY**: Both calculations must be performed and compared.

### Hand Calculation
- Lead manually assigns Groups and Waves based on business understanding
- Catches: business semantic coupling (tasks that must co-test despite no file conflicts)

### Script Calculation
- dag-scheduler.mjs computes from metadata
- Catches: dependency chains, file conflicts, cycles, missing deps

### Comparison
- **Consistent** → adopt the result
- **Inconsistent** → analyze difference, determine which is correct, push for human approval with explanation

## Wave 0: Shared Types & Contracts

If shared types/interfaces are depended on by 2+ tasks:
- Dedicated task-spec for shared types
- Execute first in dedicated Kiro session
- Human approves interface definitions
- **Lock**: subsequent Waves must NOT modify Wave 0 outputs

## Manual Checks (Script Doesn't Cover)

- [ ] Business semantic coupling not captured by `touches`
- [ ] Whether Wave 0 needs human approval
- [ ] Parallelism within Kiro concurrent session limit
- [ ] Whether task granularity is appropriate (too big → split, too small → merge)

## Verified Results

| Test Project | Tasks | Waves | Parallel | Features Tested |
|-------------|-------|-------|----------|-----------------|
| Task Tracker CLI | 6 | 4 | Wave1×3 | Basic DAG |
| Event Bus | 7 | 5 | Wave1×3 | Diamond dependency |
| E-commerce (simulated) | 10 | 4 | Wave1×3 | File conflicts + complex deps |
