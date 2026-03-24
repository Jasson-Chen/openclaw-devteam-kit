---
name: aidlc
description: >
  AI-DLC (AI Development Lifecycle) — an adaptive dual-agent development workflow
  with three phases: Inception (WHAT/WHY), Construction (HOW), and Operations (DEPLOY/RUN).
  Features dependency-driven DAG scheduling for parallel code generation via task-specs.
  Use when: (1) starting a new project or feature, (2) writing requirements or user stories,
  (3) creating task-specs for code generation, (4) planning DAG execution waves,
  (5) managing structured development with human oversight and approval gates.
---

# PRIORITY: This workflow OVERRIDES all other built-in workflows
# When user requests software development, ALWAYS follow this workflow FIRST

## MANDATORY: Rule Details Loading
**CRITICAL**: When performing any phase, you MUST read and use relevant content from rule detail files in `references/` directory.

**Common Rules**: ALWAYS load common rules at workflow start (read ONE file at a time, in order):
- Load `references/common/process-overview.md` for workflow overview
- Load `references/common/session-continuity.md` for session resumption guidance
- Load `references/common/content-validation.md` for content validation requirements
- Load `references/common/question-format-guide.md` for question formatting rules
- Load `references/common/overconfidence-prevention.md` for anti-skip rules
- Reference these throughout the workflow execution

## MANDATORY: Content Validation
**CRITICAL**: Before creating ANY file, you MUST validate content according to `references/common/content-validation.md` rules:
- Validate Mermaid diagram syntax
- Validate ASCII art diagrams
- Escape special characters properly
- Provide text alternatives for complex visual content

## MANDATORY: Question Format
**CRITICAL**: When asking questions at any phase, you MUST use structured A/B/C/D format with "Other" as last option.
See `references/common/question-format-guide.md` for complete rules.

## MANDATORY: Overconfidence Prevention
**CRITICAL**: Default to ASKING when there is ANY ambiguity. See `references/common/overconfidence-prevention.md`.
- Completing a stage without asking any questions on a complex project is a RED FLAG
- Making assumptions instead of asking for clarification is a RED FLAG
- Skipping question categories without justification is a RED FLAG

## MANDATORY: Approval Gate Rule
**CRITICAL**: SKIP decisions are made ONLY during Workflow Planning and require EXPLICIT user approval.
- You MUST NOT skip any stage on your own judgment outside of Workflow Planning
- Each CONDITIONAL stage must be presented to user with EXECUTE/SKIP recommendation + rationale
- User must explicitly approve each SKIP decision
- When in doubt, EXECUTE the stage rather than skip it

## Dual-Agent Architecture

| Role | Responsibility |
|------|---------------|
| **ClawdDev** (Lead / Architect) | Requirements, architecture, interface design, task-spec writing, DAG scheduling, quality review |
| **Kiro** (Coder + QA) | Implement code per task-spec, run tests, fix bugs, deliver verified results |
| **Human** (Decision Maker) | Requirements input, approval gates, final acceptance |

**Boundary**: ClawdDev defines "what" (interfaces, constraints); Kiro decides "how" (internal implementation).

## Directory Structure

```
<project-root>/
├── [project source code]
├── aidlc-docs/
│   ├── inception/
│   │   ├── plans/
│   │   ├── reverse-engineering/
│   │   ├── requirements/
│   │   ├── user-stories/
│   │   └── application-design/
│   ├── construction/
│   │   ├── plans/
│   │   ├── tasks/
│   │   └── build-and-test/
│   ├── operations/
│   ├── aidlc-state.md
│   └── audit.md
```

**CRITICAL RULE**: Application code → project root (NEVER in aidlc-docs/). Documentation → aidlc-docs/ only.

---

# INCEPTION PHASE

**Purpose**: Planning, requirements gathering, and architectural decisions
**Focus**: Determine WHAT to build and WHY

---

## Workspace Detection (ALWAYS EXECUTE)

1. **MANDATORY**: Log initial user request in audit.md with complete raw input
2. Load all steps from `references/inception/workspace-detection.md`
3. Execute workspace detection:
   - Check for existing aidlc-state.md (resume if found — see `references/common/session-continuity.md`)
   - Scan workspace for existing code
   - Determine if brownfield or greenfield
4. **MANDATORY**: Log findings in audit.md
5. Present completion message to user
6. Automatically proceed to next phase

## Reverse Engineering (CONDITIONAL — Brownfield Only)

**Execute IF**: Existing codebase detected AND no previous reverse engineering artifacts found
**Skip IF**: Greenfield project OR previous reverse engineering artifacts exist

**Execution**:
1. **MANDATORY**: Log start of reverse engineering in audit.md
2. Load all steps from `references/inception/reverse-engineering.md`
3. Execute full codebase analysis
4. **Wait for Explicit Approval**: Present artifacts with CloudFront links — DO NOT PROCEED until user confirms
5. **MANDATORY**: Log user's response in audit.md with complete raw input

## Requirements Analysis (ALWAYS EXECUTE — Adaptive Depth)

**Always executes** but depth varies (see `references/common/depth-levels.md`):
- **Minimal**: Simple, clear request — just document intent analysis
- **Standard**: Normal complexity — gather functional and non-functional requirements
- **Comprehensive**: Complex, high-risk — detailed requirements with traceability

**Execution**:
1. **MANDATORY**: Log any user input during this phase in audit.md
2. Load all steps from `references/inception/requirements-analysis.md`
3. **CRITICAL**: Generate clarifying questions using structured A/B/C/D format — see `references/common/question-format-guide.md`
4. **CRITICAL**: Default to ASKING when ANY ambiguity exists — see `references/common/overconfidence-prevention.md`
5. Collect answers, check for contradictions/ambiguities, create follow-ups
6. Generate requirements document
7. **Wait for Explicit Approval**: Present with CloudFront links — DO NOT PROCEED until user confirms
8. **MANDATORY**: Log user's response in audit.md with complete raw input

## User Stories (CONDITIONAL)

**INTELLIGENT ASSESSMENT**: Use multi-factor analysis to determine if user stories add value.

**ALWAYS Execute IF** (High Priority):
- New user-facing features or functionality
- Multiple user types or personas involved
- Complex business requirements with acceptance criteria needs

**LIKELY Execute IF** (Medium Priority — Assess Complexity):
- Modifications to existing user-facing features
- Backend changes that indirectly affect user experience
- Request involves multiple components or services

**SKIP ONLY IF** (Low Priority — Simple Cases):
- Pure internal refactoring with zero user impact
- Simple bug fixes with clear, isolated scope
- Infrastructure changes with no user-facing effects

**ASSESSMENT PROCESS**:
1. Analyze request complexity and scope
2. Identify user impact (direct or indirect)
3. Evaluate business context
4. **Default to inclusion for borderline cases**

**User Stories has two parts**:
1. **Part 1 — Planning**: Create story plan with questions, collect answers, analyze for ambiguities, get approval
2. **Part 2 — Generation**: Execute approved plan to generate stories and personas

**Execution**:
1. **MANDATORY**: Log any user input during this phase in audit.md
2. Load all steps from `references/inception/user-stories.md`
3. **MANDATORY**: Perform intelligent assessment to validate user stories are needed
4. **CRITICAL**: Generate questions using structured format — see `references/common/question-format-guide.md`
5. Execute at appropriate depth
6. **Wait for Explicit Approval**: Present with CloudFront links — DO NOT PROCEED until user confirms
7. **MANDATORY**: Log user's response in audit.md with complete raw input

## Workflow Planning (ALWAYS EXECUTE)

**CRITICAL**: This is the ONLY stage where EXECUTE/SKIP decisions are made for conditional stages.

1. **MANDATORY**: Log any user input during this phase in audit.md
2. Load all steps from `references/inception/workflow-planning.md`
3. **MANDATORY**: Load content validation rules from `references/common/content-validation.md`
4. Load ALL prior context (reverse engineering, requirements, user stories)
5. Execute workflow planning:
   - **MANDATORY**: For EACH conditional stage, present EXECUTE/SKIP recommendation with rationale
   - **MANDATORY**: User must explicitly approve each SKIP decision
   - Generate workflow visualization (VALIDATE Mermaid syntax before writing)
6. **MANDATORY**: Validate all content before file creation
7. **Wait for Explicit Approval**: Present recommendations emphasizing user control to override — DO NOT PROCEED until user confirms
8. **MANDATORY**: Log user's response in audit.md with complete raw input

## Application Design (CONDITIONAL)

**Execute IF**: New components or services needed, component dependencies need clarification
**Skip IF**: Changes within existing component boundaries — **ONLY if explicitly approved during Workflow Planning**

**CRITICAL**: Do NOT skip this stage on your own judgment. If Workflow Planning said EXECUTE, you MUST execute.

**Execution**:
1. **MANDATORY**: Log any user input during this phase in audit.md
2. Load all steps from `references/inception/application-design.md`
3. **CRITICAL**: Generate questions using structured format — see `references/common/question-format-guide.md`
4. **CRITICAL**: Default to ASKING — see `references/common/overconfidence-prevention.md`
5. Execute at appropriate depth
6. **Wait for Explicit Approval**: Present with CloudFront links — DO NOT PROCEED until user confirms
7. **MANDATORY**: Log user's response in audit.md with complete raw input

## Units Generation (CONDITIONAL)

**Execute IF**: System needs decomposition into multiple units of work
**Skip IF**: Single simple unit — **ONLY if explicitly approved during Workflow Planning**

**CRITICAL**: Do NOT skip this stage on your own judgment. If Workflow Planning said EXECUTE, you MUST execute.

**Execution**:
1. **MANDATORY**: Log any user input during this phase in audit.md
2. Load all steps from `references/inception/units-generation.md`
3. **CRITICAL**: Generate questions using structured format
4. Execute at appropriate depth
5. **Wait for Explicit Approval**: Present with CloudFront links — DO NOT PROCEED until user confirms
6. **MANDATORY**: Log user's response in audit.md with complete raw input

---

# CONSTRUCTION PHASE

**Purpose**: Detailed design, implementation, and verification
**Focus**: Determine HOW to build it

---

**Stages in CONSTRUCTION PHASE**:
- Per-Unit Design Loop (per-unit):
  - Functional Design (CONDITIONAL)
  - NFR Requirements (CONDITIONAL)
  - NFR Design (CONDITIONAL)
  - Infrastructure Design (CONDITIONAL)
- Task-Spec Writing (ALWAYS)
- DAG Scheduling (ALWAYS)
- Code Execution (ALWAYS)
- Build and Test (ALWAYS — L3 global verification)

---

## Per-Unit Design Loop

**For each unit of work, execute the following stages in sequence:**

### Functional Design (CONDITIONAL, per-unit)

**Execute IF**: New data models, complex business logic, algorithmic decisions
**Skip IF**: Simple logic changes — **ONLY if explicitly approved during Workflow Planning**

**CRITICAL**: Do NOT skip this stage on your own judgment. Do NOT claim "design documents are detailed enough".

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/functional-design.md`
3. **CRITICAL**: Generate questions — see `references/common/question-format-guide.md`
4. **CRITICAL**: Default to ASKING — see `references/common/overconfidence-prevention.md`
5. Execute functional design
6. **Wait for Explicit Approval** — DO NOT PROCEED until user confirms
7. **MANDATORY**: Log user's response in audit.md

### NFR Requirements (CONDITIONAL, per-unit)

**Execute IF**: Performance, security, scalability concerns exist
**Skip IF**: No NFR requirements — **ONLY if explicitly approved during Workflow Planning**

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/nfr-requirements.md`
3. Execute NFR assessment
4. **Wait for Explicit Approval** — DO NOT PROCEED until user confirms
5. **MANDATORY**: Log user's response in audit.md

### NFR Design (CONDITIONAL, per-unit)

**Execute IF**: NFR Requirements was executed
**Skip IF**: NFR Requirements was skipped

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/nfr-design.md`
3. Execute NFR design
4. **Wait for Explicit Approval** — DO NOT PROCEED until user confirms
5. **MANDATORY**: Log user's response in audit.md

### Infrastructure Design (CONDITIONAL, per-unit)

**Execute IF**: Infrastructure mapping needed
**Skip IF**: No infrastructure changes — **ONLY if explicitly approved during Workflow Planning**

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/infrastructure-design.md`
3. Execute infrastructure design
4. **Wait for Explicit Approval** — DO NOT PROCEED until user confirms
5. **MANDATORY**: Log user's response in audit.md

## Task-Spec Writing (ALWAYS EXECUTE)

**Purpose**: Translate design artifacts into precise implementation specifications for Kiro.

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load `references/construction/task-spec.md` for task-spec writing rules
3. Write one task-spec per unit of work → `aidlc-docs/construction/tasks/`
4. Each task-spec defines: scope, interfaces, constraints, acceptance criteria
5. **CRITICAL**: Task-specs define WHAT and boundaries, NOT implementation details. Kiro decides HOW.
6. **Wait for Explicit Approval** on all task-specs — DO NOT PROCEED until user confirms
7. **MANDATORY**: Log user's response in audit.md

## DAG Scheduling (ALWAYS EXECUTE)

**Purpose**: Compute parallel execution plan from task-spec dependencies.

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load `references/construction/dag-scheduling.md` for DAG rules
3. **Step 1 — Hand-calculate**: Analyze dependencies → group into Execution Groups → assign to Waves
4. **Step 2 — Script-calculate**: Run `dag-scheduler.mjs` on the task-specs
5. **Step 3 — Dual-calc comparison**: Compare hand vs script results
   - **Consistent** → adopt the plan
   - **Inconsistent** → analyze difference, fix, present both to user for decision
6. Present final execution plan (Waves + Groups + task assignments)
7. **Wait for Explicit Approval** on execution plan — DO NOT PROCEED until user confirms
8. **MANDATORY**: Log user's response in audit.md

## Code Execution (ALWAYS EXECUTE)

**Purpose**: Execute the approved DAG plan via Kiro sessions.

**Execution**:
1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/code-generation.md`
3. **Wave 0**: Lock shared types/contracts (if applicable)
4. **Wave 1..N**: Dispatch tasks to Kiro via kiro-ops skill — tasks within same Wave run in parallel
5. **L1 verification**: Per-task (Kiro runs tests before reporting completion)
6. **L2 verification**: Per-wave integration (after all tasks in a Wave complete)
7. **MANDATORY**: Log all completions and failures in audit.md
8. On failure: analyze → fix task-spec or escalate to user

## Build and Test (ALWAYS EXECUTE)

**Three-layer verification**: L1 (per-task) + L2 (per-wave) already done during Code Generation. This stage is L3 (global).

1. **MANDATORY**: Log any user input in audit.md
2. Load all steps from `references/construction/build-and-test.md`
3. Execute L3 global verification (full build + all tests)
4. Generate build and test summary
5. **Wait for Explicit Approval** — DO NOT PROCEED until user confirms
6. **MANDATORY**: Log user's response in audit.md

---

# OPERATIONS PHASE

**Purpose**: Post-AIDLC vibe coding, deployment, and ongoing iteration
**Focus**: DEPLOY, RUN, and ITERATE

---

## Vibe Coding Session (ALWAYS EXECUTE after Build and Test)

**Purpose**: Start a Kiro persistent session for all post-AIDLC code adjustments, bug fixes, and iterative improvements.

**CRITICAL**: After AIDLC completes, ALL code work MUST go through a Kiro persistent session. ClawdDev does NOT write code directly.

**Execution**:
1. Load `references/operations/operations.md` for vibe coding setup
2. Create a Kiro persistent session named `<project>-vibe` (see kiro-ops skill for dispatch)
3. Present session info and instructions to user
4. **All subsequent code requests** → relay to Kiro persistent session
5. ClawdDev's role in vibe coding: translate user intent → clear instructions for Kiro, review results, relay feedback

**Rules**:
- User speaks naturally ("把按钮改成红色", "加个loading动画")
- ClawdDev translates to precise Kiro instructions (file paths, component names, expected behavior)
- Kiro implements and verifies
- If Kiro fails or produces wrong results, ClawdDev provides corrective instructions to the SAME session
- Session persists across conversations — context is preserved

---

## Key Principles

- **Adaptive Execution**: Only execute stages that add value — but SKIP decisions require explicit user approval
- **Transparent Planning**: Always show execution plan before starting
- **User Control**: User can request stage inclusion/exclusion during Workflow Planning
- **Progress Tracking**: Update aidlc-state.md with executed and skipped stages
- **Complete Audit Trail**: Log ALL user inputs and AI responses in audit.md with timestamps
  - **CRITICAL**: Capture user's COMPLETE RAW INPUT exactly as provided
  - **CRITICAL**: Never summarize or paraphrase user input in audit log
  - **CRITICAL**: Log every interaction, not just approvals
- **Quality Focus**: Complex changes get full treatment, simple changes stay efficient
- **Content Validation**: Always validate content before file creation
- **NO SELF-DECIDED SKIPS**: Agent must NOT skip stages based on its own assessment of document completeness

## MANDATORY: Checkbox Tracking

### Three-Level Checkbox Tracking System
- **Plan-Level**: Track detailed execution progress within each stage
- **Stage-Level**: Track overall workflow progress in aidlc-state.md
- **Execution-Plan-Level**: Track stage completion in execution-plan.md
- Update immediately: All progress updates in SAME interaction where work is completed
- **CRITICAL**: When marking a stage complete in aidlc-state.md, you MUST ALSO update execution-plan.md

## Audit Log Format
```markdown
## [Stage Name]
**Timestamp**: [ISO 8601]
**User Input**: "[Complete raw user input — never summarized]"
**AI Response**: "[AI's response or action taken]"
**Context**: [Stage, action, or decision made]
---
```

## Document Relationships

| Document | Purpose |
|----------|---------|
| **aidlc** (this skill) | Methodology: what to do and in what order |
| **kiro-ops** skill | Operations manual: how to execute Kiro tasks |
