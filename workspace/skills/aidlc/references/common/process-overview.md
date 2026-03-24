# Process Overview

## AI-DLC Three-Phase Lifecycle

```
                         User Request
                              |
                              v
        +=======================================+
        |     INCEPTION PHASE                   |
        |     Planning & Application Design     |
        +---------------------------------------+
        | * Workspace Detection (ALWAYS)        |
        | * Reverse Engineering (COND)          |
        | * Requirements Analysis (ALWAYS)      |
        | * User Stories (CONDITIONAL)          |
        | * Workflow Planning (ALWAYS)          |
        | * Application Design (CONDITIONAL)    |
        | * Units Generation (CONDITIONAL)      |
        +=======================================+
                              |
                              v
        +=======================================+
        |     CONSTRUCTION PHASE                |
        |     Design, Implementation & Test     |
        +---------------------------------------+
        | * Per-Unit Design Loop:               |
        |   - Functional Design (COND)          |
        |   - NFR Requirements (COND)           |
        |   - NFR Design (COND)                 |
        |   - Infrastructure Design (COND)      |
        | * Code Generation Planning (ALWAYS)   |
        | * Code Generation Execution (ALWAYS)  |
        | * Build and Test (ALWAYS)             |
        +=======================================+
                              |
                              v
        +=======================================+
        |     OPERATIONS PHASE                  |
        |     Deployment & Monitoring           |
        +---------------------------------------+
        | * Operations (PLACEHOLDER)            |
        +=======================================+
```

## Dual-Agent Architecture

Unlike single-agent workflows, AI-DLC uses a dual-agent model:

| Role | Agent | Responsibility |
|------|-------|---------------|
| **Lead / Architect** | ClawdDev | Requirements, architecture, interface design, task-spec writing, DAG scheduling, quality review |
| **Coder + QA** | Kiro | Implement code per task-spec, run tests, fix bugs, deliver verified results |
| **Decision Maker** | Human (Yunqi) | Requirements input, approval gates, final acceptance |

**Boundary**: ClawdDev defines "what" (interfaces, constraints); Kiro decides "how" (internal implementation).

## Key Differences from Single-Agent AI-DLC

| Aspect | Single-Agent | Dual-Agent (Ours) |
|--------|-------------|-------------------|
| Code generation | AI writes code directly | ClawdDev writes task-specs → Kiro implements |
| Parallelism | Serial, one unit at a time | DAG scheduling, parallel Waves |
| Verification | Single Build & Test step | L1/L2/L3 three-layer verification |
| Interaction | File-based Q&A ([Answer]: tags) | Conversational Q&A via chat |
| Construction | Plan → Generate loop per unit | task-spec → DAG → parallel Kiro sessions |

## Adaptive Principle

The workflow adapts to the project, not the other way around.

- **Always execute**: Workspace Detection, Requirements Analysis, Workflow Planning, Code Generation, Build & Test
- **Conditional**: Based on project type and complexity
- **Depth**: minimal / standard / comprehensive (see depth-levels.md)

## Interaction Model

- **Questions**: ClawdDev asks structured questions via chat (A/B/C/D options)
- **User answers**: User replies in chat with their choice
- **Approval gates**: User gives explicit approval before proceeding to next stage
- **Document review**: Artifacts uploaded to CloudFront with accessible links
