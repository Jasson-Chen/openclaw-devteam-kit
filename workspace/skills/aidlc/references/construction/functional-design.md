# Functional Design

**Purpose**: Detailed business logic design per unit (technology-agnostic)

**Conditional**: Execute when new data models, complex business logic, or algorithmic decisions needed.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment.

**Note**: Builds upon high-level component design from Application Design (INCEPTION phase).

## Prerequisites
- Units Generation complete
- Application Design recommended

## Steps

### Step 1: Analyze Unit Context
- [ ] Read unit definition from `unit-of-work.md`
- [ ] Read assigned stories from `unit-of-work-story-map.md`
- [ ] Understand unit responsibilities and boundaries

### Step 2: Generate Design Questions
- [ ] Thoroughly analyze unit for ALL areas needing clarification
- [ ] **CRITICAL**: Default to asking — overconfidence leads to poor designs
- [ ] Present questions via chat (see question-format-guide.md)
- [ ] Categories to evaluate:
  - **Business Logic Modeling** — Core entities, workflows, data transformations, business processes
  - **Domain Model** — Domain concepts, entity relationships, data structures, business objects
  - **Business Rules** — Decision rules, validation logic, constraints, business policies
  - **Data Flow** — Data inputs, outputs, transformations, persistence requirements
  - **Integration Points** — External system interactions, APIs, data exchange
  - **Error Handling** — Error scenarios, validation failures, exception handling
  - **Business Scenarios** — Edge cases, alternative flows, complex business situations

### Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for vague/contradictory responses
- [ ] **CRITICAL**: Follow-up on ANY ambiguities — do not proceed with uncertainty
- [ ] Look for responses like "depends", "maybe", "not sure", "mix of", "somewhere between"
- [ ] Do NOT proceed until ALL ambiguities are resolved

### Step 4: Generate Functional Design Artifacts

Create in `aidlc-docs/construction/{unit-name}/functional-design/`:

#### business-logic-model.md Template
```markdown
# Business Logic Model — [unit-name]

## Core Business Processes

### [Process Name]
- **Description**: [What this process does]
- **Trigger**: [What initiates this process]
- **Flow**: [Step-by-step business flow]
- **Outcome**: [Expected result]

### [Process Name]
...

## Algorithm Selection
### [Algorithm/Approach Name]
- **Purpose**: [Why this algorithm]
- **Constraints**: [Operating constraints]
- **Parameters**: [Key parameters and values]

## State Machine (if applicable)
### [State Machine Name]
- **States**: [List of states]
- **Transitions**: [State transition rules]
- **Diagram**: [Mermaid state diagram]

## Interface Contracts
### [Interface Name]
- **Input**: [Input specification]
- **Output**: [Output specification]
- **Behavior**: [Expected behavior description]
```

#### business-rules.md Template
```markdown
# Business Rules — [unit-name]

## Validation Rules
### [Rule Name]
- **Applies to**: [Entity/field]
- **Rule**: [Validation logic description]
- **Error**: [Error message/code when violated]

## Decision Rules
### [Rule Name]
- **Condition**: [When this rule applies]
- **Action**: [What happens]
- **Priority**: [If rules conflict, which wins]

## Constraints
### [Constraint Name]
- **Type**: [Numeric/Temporal/Relational]
- **Specification**: [Exact constraint definition]
- **Enforcement**: [When/how enforced]
```

#### domain-entities.md Template
```markdown
# Domain Entities — [unit-name]

## Entity: [Entity Name]
- **Description**: [What this entity represents]
- **Attributes**:
  - [attribute]: [type] — [description]
  - [attribute]: [type] — [description]
- **Relationships**:
  - [relationship type] [Target Entity] — [description]
- **Lifecycle**: [Created/Updated/Deleted conditions]

## Entity: [Entity Name]
...

## Entity Relationship Diagram
[Mermaid ER diagram]
```

**CRITICAL Functional Design Principle**:
- ✅ Write: algorithm selection ("A*, 4-directional"), numeric params ("4.0 tiles/s"), behavior rules, state machines, interface contracts
- ❌ Don't write: while loops, internal data structures, variable names, pseudocode
- **Test**: If your content can be directly translated to code, it's too detailed.

### Step 5: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🔧 Functional Design Complete — [unit-name]

[AI-generated structured bullet-point summary:
- Format: "Functional design has created [description]:"
- List key business logic models and entities (bullet points)
- List business rules and validation logic defined
- Mention domain model structure and relationships
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the functional design artifacts via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the functional design
> ✅ **Continue to Next Stage** — Approve functional design and proceed to **[next-stage-name]**
```

- [ ] Wait for explicit user approval

### Step 6: Log and Update

**audit.md entry**:
```markdown
## Functional Design — [unit-name] — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Functional design complete for [unit-name]. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Artifacts Generated**: business-logic-model.md, business-rules.md, domain-entities.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Functional Design - [unit-name]` in Stage Progress
- [ ] Set `Current Stage` to next stage for this unit

**execution-plan.md update**:
- [ ] Mark Functional Design as COMPLETED for [unit-name]
