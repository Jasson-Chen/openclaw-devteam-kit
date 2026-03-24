# AI-DLC Terminology Glossary

## Core Terminology

### Phase vs Stage

**Phase**: One of the three high-level lifecycle phases
- 🔵 **INCEPTION** — Planning & Architecture (WHAT and WHY)
- 🟢 **CONSTRUCTION** — Design, Implementation & Test (HOW)
- 🟡 **OPERATIONS** — Deployment & Monitoring (future)

**Stage**: An individual workflow activity within a phase
- Examples: Workspace Detection stage, Requirements Analysis stage
- Each stage has prerequisites, steps, and outputs
- Stages can be ALWAYS-EXECUTE or CONDITIONAL

### Dual-Agent Terms

| Term | Definition |
|------|-----------|
| **Lead / Architect** | ClawdDev — writes task-specs, designs architecture, manages DAG scheduling |
| **Coder / QA** | Kiro — implements code per task-spec, runs tests, fixes bugs |
| **task-spec** | A 500-1000 token construction specification containing everything Kiro needs to complete a single task |
| **Execution Group** | A set of tasks that must run in the same Kiro session (due to file conflicts or tight coupling) |
| **Wave** | A scheduling tier; all Groups within a Wave execute in parallel; Waves execute sequentially |
| **Wave 0** | Special first Wave for shared types/contracts; locked after approval |
| **DAG** | Directed Acyclic Graph representing task dependencies |

### Verification Terms

| Term | Definition |
|------|-----------|
| **L1 Verification** | Per-task: tsc + unit tests (run by Kiro after each task) |
| **L2 Verification** | Per-wave: incremental integration (full tsc after all tasks in a Wave) |
| **L3 Verification** | Global: full build + all tests after all Waves complete |

### Scheduling Terms

| Term | Definition |
|------|-----------|
| **depends_on** | task-spec metadata: list of tasks that must complete before this one |
| **touches** | task-spec metadata: list of files this task creates or modifies |
| **File conflict** | Two tasks with overlapping `touches` — must merge into same Group |
| **Dual calculation** | Hand-calculate + script-calculate DAG, compare for consistency |
| **dag-scheduler.mjs** | Automated tool for Group/Wave computation from task-spec metadata |

### Architecture Terms

| Term | Definition |
|------|-----------|
| **Unit of Work** | Logical grouping of stories for development (becomes service or module) |
| **Service** | Independently deployable component (microservices) |
| **Module** | Logical grouping within a service (monolith) |
| **Component** | Functional unit with specific responsibilities |
| **Method** | Function/operation within a component |

### Infrastructure Terms

| Term | Definition |
|------|-----------|
| **Persistent session** | Kiro CLI session that preserves context across multiple calls |
| **tmux pipeline** | Background script execution via tmux for non-blocking task dispatch |
| **acpx** | ACP extension CLI for managing Kiro sessions |
