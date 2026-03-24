# Requirements Analysis

**Purpose**: Gather and document project requirements with adaptive depth

**Assume the role** of a product owner.

**Always Execute**: Depth adapts to complexity (see depth-levels.md)

**CRITICAL**: You MUST generate clarifying questions unless the request is exceptionally clear and simple. Completing this stage without asking any questions on a non-trivial project is a RED FLAG indicating overconfidence. See overconfidence-prevention.md.

## Prerequisites
- Workspace Detection complete
- Reverse Engineering complete (if brownfield)

## Steps

### Step 1: Load Reverse Engineering Context (if available)

**IF brownfield project**:
- Load `aidlc-docs/inception/reverse-engineering/architecture.md`
- Load `aidlc-docs/inception/reverse-engineering/component-inventory.md`
- Load `aidlc-docs/inception/reverse-engineering/technology-stack.md`
- Use these to understand existing system when analyzing request

### Step 2: Analyze User Request (Intent Analysis)

#### 2.1 Request Clarity
- **Clear**: Specific, well-defined, actionable
- **Vague**: General, ambiguous, needs clarification
- **Incomplete**: Missing key information

#### 2.2 Request Type
- **New Feature**: Adding new functionality
- **Bug Fix**: Fixing existing issue
- **Refactoring**: Improving code structure
- **Upgrade**: Updating dependencies or frameworks
- **Migration**: Moving to different technology
- **Enhancement**: Improving existing feature
- **New Project**: Starting from scratch

#### 2.3 Initial Scope Estimate
- **Single File**: Changes to one file
- **Single Component**: Changes to one component/package
- **Multiple Components**: Changes across multiple components
- **System-wide**: Changes affecting entire system
- **Cross-system**: Changes affecting multiple systems

#### 2.4 Initial Complexity Estimate
- **Trivial**: Simple, straightforward change
- **Simple**: Clear implementation path
- **Moderate**: Some complexity, multiple considerations
- **Complex**: Significant complexity, many considerations

### Step 3: Determine Requirements Depth

**Based on request analysis, determine depth:**

**Minimal Depth** — Use when:
- Request is clear and simple
- No detailed requirements needed
- Just document the basic understanding

**Standard Depth** — Use when:
- Request needs clarification
- Functional and non-functional requirements needed
- Normal complexity

**Comprehensive Depth** — Use when:
- Complex project with multiple stakeholders
- High risk or critical system
- Detailed requirements with traceability needed

### Step 4: Assess Current Requirements

Analyze whatever the user has provided:
- Intent statements or descriptions (already logged in audit.md)
- Existing requirements documents (search workspace if mentioned)
- Pasted content or file references
- Convert any non-markdown documents to markdown format

### Step 5: Thorough Completeness Analysis

**CRITICAL**: Use comprehensive analysis to evaluate requirements completeness. Default to asking questions when there is ANY ambiguity or missing detail.

**MANDATORY**: Evaluate ALL of these areas and ask questions for ANY that are unclear:
- **Functional Requirements**: Core features, user interactions, system behaviors
- **Non-Functional Requirements**: Performance, security, scalability, usability
- **User Scenarios**: Use cases, user journeys, edge cases, error scenarios
- **Business Context**: Goals, constraints, success criteria, stakeholder needs
- **Technical Context**: Integration points, data requirements, system boundaries
- **Quality Attributes**: Reliability, maintainability, testability, accessibility

**When in doubt, ask questions** — incomplete requirements lead to poor implementations.

### Step 6: Generate Clarifying Questions (PROACTIVE APPROACH)
- [ ] **ALWAYS** generate clarifying questions unless requirements are exceptionally clear and complete
- [ ] Analyze requirements for ambiguities and missing information
- [ ] Generate context-appropriate questions using structured A/B/C/D format (see question-format-guide.md)
- [ ] **CRITICAL**: Default to asking when there is ANY ambiguity (see overconfidence-prevention.md)
- [ ] Present questions via chat in batches of 3-5
- [ ] If presenting multiple-choice options:
  - Label options as A, B, C, D etc.
  - Ensure options are mutually exclusive and don't overlap
  - ALWAYS include option for custom response: "X) Other (please describe)"
- [ ] **MANDATORY**: Analyze ALL answers for ambiguities and create follow-up questions if needed
- [ ] **MANDATORY**: Keep asking questions until ALL ambiguities are resolved OR user explicitly asks to proceed

**Question categories to evaluate** (adapt to context):
- **Functional Requirements** — Core features, user interactions, business workflows
- **Non-Functional Requirements** — Performance, security, scalability, availability
- **Business Context** — Business goals, success metrics, stakeholders
- **Technical Context** — Tech stack preferences, integration requirements, existing systems
- **Constraints** — Timeline, budget, team size, deployment environment

### Step 7: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for contradictions, vagueness, undefined terms
- [ ] **MANDATORY**: Create follow-up questions for ANY ambiguities
- [ ] Do NOT proceed until all ambiguities are resolved

### Step 8: Generate Requirements Document

Create in `aidlc-docs/inception/requirements/`:
- [ ] `requirements.md` — Full requirements document:
  - Intent analysis summary at the top:
    - User request
    - Request type
    - Scope estimate
    - Complexity estimate
  - Functional requirements
  - Non-functional requirements (if standard/comprehensive depth)
  - Constraints and assumptions
  - Acceptance criteria
  - Incorporate user's answers to clarifying questions
- [ ] `requirement-verification-questions.md` — Q&A record

### Step 9: Update State Tracking

Update `aidlc-docs/aidlc-state.md`:

```markdown
## Stage Progress
### 🔵 INCEPTION PHASE
- [x] Workspace Detection
- [x] Reverse Engineering (if applicable)
- [x] Requirements Analysis
```

### Step 10: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🔍 Requirements Analysis Complete

[AI-generated structured bullet-point summary of requirements:
- Format: "Requirements analysis has identified [project type/complexity]:"
- List key functional requirements (bullet points)
- List key non-functional requirements (bullet points)
- Mention architectural considerations or technical decisions if relevant
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the requirements document via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the requirements
> [IF User Stories will be skipped:]
> 📝 **Add User Stories** — Choose to include **User Stories** stage (currently skipped based on project simplicity)
> ✅ **Approve & Continue** — Approve requirements and proceed to **[User Stories/Workflow Planning]**
```

**Note**: Include the "Add User Stories" option only when User Stories stage will be skipped. Replace [User Stories/Workflow Planning] with the actual next stage name.

- [ ] Wait for explicit user approval

### Step 11: Log and Update

**audit.md entries**:
```markdown
## Requirements Analysis — Questions
**Timestamp**: [ISO 8601]
**Questions Asked**: [count]
**Categories Covered**: [list]
**Follow-up Rounds**: [count]
---

## Requirements Analysis — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Requirements analysis complete. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Depth Level**: [Minimal/Standard/Comprehensive]
**Artifacts Generated**: requirements.md, requirement-verification-questions.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Requirements Analysis` in Stage Progress
- [ ] Set `Current Stage` to next stage (User Stories or Workflow Planning)
- [ ] Record depth level used
