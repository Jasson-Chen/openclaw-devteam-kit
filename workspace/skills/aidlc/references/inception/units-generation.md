# Units Generation

**Purpose**: Decompose system into manageable units of work

**Conditional**: Execute when multiple work units needed. Skip for single simple unit.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment that "documents are detailed enough" or "questions are unnecessary".

**Definition**: A unit of work is a logical grouping of stories for development. For microservices, each unit becomes an independently deployable service. For monoliths, the single unit has logical modules.

**Terminology**: Use "Service" for independently deployable components, "Module" for logical groupings within a service, "Unit of Work" for planning context.

## Prerequisites
- Application Design REQUIRED (determines components, methods, services)
- Workflow Planning indicates Units Generation should execute

---

# PART 1: PLANNING

## Step 1: Create Decomposition Plan
- [ ] Analyze components, stories, and dependencies
- [ ] Generate decomposition plan with checkboxes

## Step 2: Generate Questions
- [ ] Generate context-appropriate questions via chat
- [ ] Focus on: story grouping, dependencies, team alignment, technical considerations, code organization
- [ ] For greenfield multi-unit: ask deployment model and directory structure preferences

**Example question categories** (adapt as needed — skip entire categories if not applicable):
- **Story Grouping** — Only if multiple stories exist and grouping strategy is unclear
- **Dependencies** — Only if multiple units likely and integration approach is ambiguous
- **Team Alignment** — Only if team structure or ownership is unclear
- **Technical Considerations** — Only if scalability/deployment requirements differ across units
- **Business Domain** — Only if domain boundaries or bounded contexts are unclear
- **Code Organization (Greenfield multi-unit only)** — Ask deployment model and directory structure preferences

## Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for contradictions and ambiguities
- [ ] Follow-up on ANY unclear responses
- [ ] Do NOT proceed until resolved

## Step 4: Get Plan Approval
- [ ] Present decomposition plan
- [ ] Wait for explicit user approval

---

# PART 2: GENERATION

## Step 5: Generate Unit Artifacts

Create in `aidlc-docs/inception/application-design/`:

### unit-of-work.md Template
```markdown
# Units of Work

## Unit: [Unit Name]
- **Type**: [Service/Module]
- **Boundaries**: [What's included and excluded]
- **Responsibilities**:
  - [Responsibility 1]
  - [Responsibility 2]
- **Stories Assigned**:
  - [Story reference]
  - [Story reference]
- **Code Organization** (greenfield):
  - Directory structure
  - Key modules/packages

## Unit: [Unit Name]
...
```

### unit-of-work-dependency.md Template
```markdown
# Unit Dependencies

## Dependency Matrix

| Unit | Depends On | Type | Reason |
|------|-----------|------|--------|
| [Unit A] | [Unit B] | [Build-time/Runtime/Test] | [Why dependency exists] |

## API Contracts Between Units
### [Unit A] → [Unit B]
- **Interface**: [API/Event/Shared Library]
- **Contract**: [Description]
- **Data Format**: [What data is exchanged]

## Shared Interfaces
- [Interface name] — Used by [Unit A, Unit B]
```

### unit-of-work-story-map.md Template
```markdown
# Story-to-Unit Mapping

## [Unit Name]
| Story | Priority | Complexity | Notes |
|-------|----------|------------|-------|
| [Story title] | [Must/Should/Could] | [S/M/L] | [Any notes] |

## [Unit Name]
...

## Unassigned Stories
[Should be empty — all stories must be assigned]

## Summary
- **Total Stories**: [count]
- **Total Units**: [count]
- **Coverage**: 100% (all stories assigned)
```

## Step 6: Validate Completeness
- [ ] All stories assigned to at least one unit
- [ ] Unit boundaries are clear and non-overlapping
- [ ] Dependencies are acyclic
- [ ] Each unit can be independently developed and tested

## Step 7: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🔧 Units Generation Complete

[AI-generated summary of units and decomposition in bullet points]

> **📋 REVIEW REQUIRED:**
> Please review the units generation artifacts via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the units generation
> ✅ **Approve & Continue** — Approve units and proceed to **CONSTRUCTION PHASE**
```

- [ ] Wait for explicit user approval

## Step 8: Log and Update

**audit.md entry**:
```markdown
## Units Generation — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Units generation complete. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Units Generated**: [count and names]
**Stories Mapped**: [count]
**Deployment Model**: [Monolith/Microservices]
**Artifacts Generated**: unit-of-work.md, unit-of-work-dependency.md, unit-of-work-story-map.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Units Generation` in Stage Progress
- [ ] Mark INCEPTION PHASE as complete
- [ ] Set `Current Phase` to CONSTRUCTION
- [ ] Set `Current Stage` to first CONSTRUCTION stage to execute
- [ ] Record unit count and deployment model

---

## Critical Rules

### Planning Phase Rules
- Generate ONLY context-relevant questions
- Analyze all answers for ambiguities before proceeding
- Resolve ALL ambiguities with follow-up questions
- Get explicit user approval before generation

### Generation Phase Rules
- **FOLLOW APPROVED APPROACH**: Use the decomposition methodology from Planning
- **UPDATE CHECKBOXES**: Mark [x] immediately after completing each step
- **VERIFY COMPLETION**: Ensure all unit artifacts are complete before proceeding

### Completion Criteria
- All planning questions answered and ambiguities resolved
- User approval obtained for the plan
- All unit artifacts generated:
  - `unit-of-work.md` with unit definitions
  - `unit-of-work-dependency.md` with dependency matrix
  - `unit-of-work-story-map.md` with story mappings
- Units verified and ready for per-unit design stages
