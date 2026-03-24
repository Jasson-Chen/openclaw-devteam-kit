# Application Design

**Purpose**: High-level component identification and service layer design

**Conditional**: Execute when new components/services needed or dependencies need clarification.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment that "documents are detailed enough" or "questions are unnecessary".
Skip when changes are within existing component boundaries.

**Note**: Detailed business logic design happens later in Functional Design (CONSTRUCTION phase).

## Prerequisites
- Requirements Analysis complete
- User Stories recommended (provides user context)
- Workflow Planning indicates Application Design should execute

## Steps

### Step 1: Analyze Context
- [ ] Read `requirements.md` and `stories.md`
- [ ] Identify key business capabilities and functional areas
- [ ] Determine design scope and complexity

### Step 2: Generate Design Questions
- [ ] Analyze requirements for design ambiguities
- [ ] Generate context-appropriate questions via chat (see question-format-guide.md)
- [ ] **CRITICAL**: Default to asking when ANY ambiguity exists
- [ ] Focus on: component boundaries, methods, service orchestration, dependencies, design patterns

**Example question categories** (adapt as needed — skip entire categories if not applicable):
- **Component Identification** — Only if component boundaries or organization is unclear
- **Component Methods** — Only if method signatures need clarification (detailed business rules come later)
- **Service Layer Design** — Only if service orchestration or boundaries are ambiguous
- **Component Dependencies** — Only if communication patterns or dependency management is unclear
- **Design Patterns** — Only if architectural style or pattern choice needs user input

### Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for vague/contradictory responses
- [ ] **MANDATORY**: Follow-up on ANY ambiguities
- [ ] Do NOT proceed until all ambiguities are resolved

### Step 4: Generate Application Design Artifacts

Create in `aidlc-docs/inception/application-design/`:

#### components.md Template
```markdown
# Application Components

## Component: [Component Name]
- **Purpose**: [What this component does]
- **Responsibilities**:
  - [Responsibility 1]
  - [Responsibility 2]
- **Interfaces**:
  - [Interface description]

## Component: [Component Name]
...
```

#### component-methods.md Template
```markdown
# Component Methods

## [Component Name]

### [Method Name]
- **Purpose**: [High-level purpose of this method]
- **Input**: [Input types and parameters]
- **Output**: [Return types]
- **Note**: Detailed business rules will be defined in Functional Design (CONSTRUCTION phase)

### [Method Name]
...

## [Component Name]
...
```

#### services.md Template
```markdown
# Service Definitions

## Service: [Service Name]
- **Purpose**: [Service responsibility]
- **Orchestration**: [How it coordinates components]
- **Interactions**:
  - Calls [Component/Service] for [purpose]
  - Called by [Component/Service] for [purpose]

## Service: [Service Name]
...
```

#### component-dependency.md Template
```markdown
# Component Dependencies

## Dependency Matrix

| Component | Depends On | Communication Pattern | Data Flow |
|-----------|------------|----------------------|-----------|
| [Name]    | [Name]     | [Sync/Async/Event]   | [Direction] |

## Data Flow Diagrams
[Mermaid diagrams showing data flow between components]

## Communication Patterns
### [Pattern Name]
- **Components**: [Which components use this pattern]
- **Mechanism**: [How they communicate]
- **Data Format**: [What data is exchanged]
```

### Step 5: Present for Review
- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🏗️ Application Design Complete

[AI-generated summary of application design artifacts in bullet points]

> **📋 REVIEW REQUIRED:**
> Please review the application design artifacts via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the application design
> [IF Units Generation is skipped:]
> 📝 **Add Units Generation** — Choose to include **Units Generation** stage (currently skipped)
> ✅ **Approve & Continue** — Approve design and proceed to **[Units Generation/CONSTRUCTION PHASE]**
```

- [ ] Wait for explicit user approval

### Step 6: Log and Update

**audit.md entry**:
```markdown
## Application Design — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Application design complete. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Components Defined**: [count and names]
**Services Defined**: [count and names]
**Artifacts Generated**: components.md, component-methods.md, services.md, component-dependency.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Application Design` in Stage Progress
- [ ] Set `Current Stage` to next stage (Units Generation or CONSTRUCTION)
- [ ] Record component and service count

**execution-plan.md update**:
- [ ] Mark Application Design as COMPLETED
