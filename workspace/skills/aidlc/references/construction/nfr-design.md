# NFR Design

**Purpose**: Incorporate NFR requirements into unit design using patterns and logical components

**Conditional**: Execute when NFR Requirements was executed.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment.

## Prerequisites
- NFR Requirements complete for the unit

## Steps

### Step 1: Analyze NFR Requirements
- [ ] Read NFR requirements from `construction/{unit-name}/nfr-requirements/`
- [ ] Understand scalability, performance, availability, security needs

### Step 2: Generate Design Questions
- [ ] Generate context-appropriate questions via chat
- [ ] Focus on: resilience patterns, scalability patterns, performance optimization, security implementation, logical components (queues, caches, etc.)

**Example question categories** (adapt as needed — skip entire categories if not applicable):
- **Resilience Patterns** — Only if fault tolerance approach needs clarification
- **Scalability Patterns** — Only if scaling mechanisms are unclear
- **Performance Patterns** — Only if performance optimization strategy is ambiguous
- **Security Patterns** — Only if security implementation approach needs input
- **Logical Components** — Only if infrastructure components (queues, caches, etc.) need clarification

### Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] Check for ambiguities, follow up as needed

### Step 4: Generate NFR Design Artifacts

Create in `aidlc-docs/construction/{unit-name}/nfr-design/`:

#### nfr-design-patterns.md Template
```markdown
# NFR Design Patterns — [unit-name]

## Resilience Patterns

### [Pattern Name]
- **Purpose**: [What problem this solves]
- **Implementation**: [How to apply this pattern]
- **Configuration**: [Key parameters]
- **Fallback**: [What happens when pattern triggers]

## Scalability Patterns

### [Pattern Name]
- **Purpose**: [What problem this solves]
- **Trigger**: [When to scale]
- **Mechanism**: [How scaling works]
- **Limits**: [Upper bounds]

## Performance Patterns

### [Pattern Name]
- **Purpose**: [What performance issue this addresses]
- **Approach**: [How it improves performance]
- **Trade-offs**: [What is sacrificed]

## Security Patterns

### [Pattern Name]
- **Purpose**: [What security concern this addresses]
- **Implementation**: [How to apply]
- **Scope**: [Where this applies]
```

#### logical-components.md Template
```markdown
# Logical Components — [unit-name]

## Component: [Component Name]
- **Type**: [Cache/Queue/Load Balancer/API Gateway/CDN/etc.]
- **Purpose**: [Why this component is needed]
- **NFR Addressed**: [Which NFR requirement this supports]
- **Configuration**:
  - [Key configuration parameters]
- **Dependencies**: [What depends on this, what it depends on]

## Component: [Component Name]
...

## Component Interaction Diagram
[Mermaid diagram showing how logical components interact]
```

### Step 5: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🎨 NFR Design Complete — [unit-name]

[AI-generated structured bullet-point summary:
- Format: "NFR design has incorporated [description]:"
- List key design patterns implemented (bullet points)
- List logical components and infrastructure elements
- Mention resilience, scalability, and performance patterns applied
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the NFR design via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the NFR design
> ✅ **Continue to Next Stage** — Approve NFR design and proceed to **[next-stage-name]**
```

- [ ] Wait for explicit user approval

### Step 6: Log and Update

**audit.md entry**:
```markdown
## NFR Design — [unit-name] — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "NFR design complete for [unit-name]. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Artifacts Generated**: nfr-design-patterns.md, logical-components.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] NFR Design - [unit-name]` in Stage Progress
- [ ] Set `Current Stage` to Infrastructure Design (or Code Generation if skipped)

**execution-plan.md update**:
- [ ] Mark NFR Design as COMPLETED for [unit-name]
