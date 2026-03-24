# User Stories

**Purpose**: Create user stories with personas and acceptance criteria

**Conditional**: Execute when user-facing features, multiple roles, or complex business logic.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment that "documents are detailed enough" or "questions are unnecessary".
Skip for pure refactoring, simple bug fixes, infrastructure changes.

## Prerequisites
- Requirements Analysis complete
- Execution plan indicates User Stories should execute

## Intelligent Assessment Guidelines

**WHEN TO EXECUTE USER STORIES**: Use this enhanced assessment before proceeding:

### High Priority Execution (ALWAYS Execute)
- **New User Features**: Any new functionality users will directly interact with
- **User Experience Changes**: Modifications to existing user workflows or interfaces
- **Multi-Persona Systems**: Applications serving different types of users
- **Customer-Facing APIs**: Services that external users or systems will consume
- **Complex Business Logic**: Requirements with multiple scenarios or business rules
- **Cross-Team Projects**: Work requiring shared understanding across multiple teams

### Medium Priority Execution (Assess Complexity)
- **Backend User Impact**: Internal changes that indirectly affect user experience
- **Performance Improvements**: Enhancements with user-visible benefits
- **Integration Work**: Connecting systems that affect user workflows
- **Data Changes**: Modifications affecting user data, reports, or analytics
- **Security Enhancements**: Changes affecting user authentication or permissions

### Complexity Assessment Factors
For medium priority cases, execute user stories if ANY of these apply:
- **Scope**: Changes span multiple components or user touchpoints
- **Ambiguity**: Requirements have unclear aspects that stories could clarify
- **Risk**: High business impact or potential for misunderstanding
- **Stakeholders**: Multiple business stakeholders involved in requirements
- **Testing**: User acceptance testing will be required
- **Options**: Multiple valid implementation approaches exist

### Skip Only For Simple Cases
- **Pure Refactoring**: Internal code improvements with zero user impact
- **Isolated Bug Fixes**: Simple, well-defined fixes with clear scope
- **Infrastructure Only**: Changes with no user-facing effects
- **Developer Tooling**: Build processes, CI/CD, or development environment changes
- **Documentation**: Updates that don't affect functionality

### Default Decision Rule
**When in doubt, include user stories AND ask clarifying questions.** The overhead of creating comprehensive stories with proper clarification is typically outweighed by the benefits of:
- Clearer requirements understanding
- Better team alignment
- Improved testing criteria
- Reduced implementation risks
- Better user experience outcomes

---

# PART 1: PLANNING

## Step 1: Validate User Stories Need (MANDATORY)

**CRITICAL**: Before proceeding with user stories, perform this assessment:

### Assessment Process
1. **Analyze Request Context**:
   - Review the original user request and requirements
   - Identify user-facing vs internal-only changes
   - Assess complexity and scope of the work
   - Evaluate business stakeholder involvement

2. **Apply Assessment Criteria**:
   - Check against High Priority indicators (always execute)
   - Evaluate Medium Priority factors (complexity-based decision)
   - Confirm this isn't a simple case that should be skipped

3. **Document Assessment Decision**:
   - Create `aidlc-docs/inception/plans/user-stories-assessment.md`
   - Include reasoning for why user stories are valuable for this request
   - Reference specific assessment criteria that apply
   - Explain expected benefits (clarity, testing, stakeholder alignment)

### Assessment Documentation Template
```markdown
# User Stories Assessment

## Request Analysis
- **Original Request**: [Brief summary]
- **User Impact**: [Direct/Indirect/None]
- **Complexity Level**: [Simple/Medium/Complex]
- **Stakeholders**: [List involved parties]

## Assessment Criteria Met
- [ ] High Priority: [List applicable criteria]
- [ ] Medium Priority: [List applicable criteria with complexity justification]
- [ ] Benefits: [Expected value from user stories]

## Decision
**Execute User Stories**: [Yes/No]
**Reasoning**: [Detailed justification]

## Expected Outcomes
- [List specific benefits user stories will provide]
- [How stories will improve project success]
```

## Step 2: Create Story Planning Questions
- [ ] Assume the role of a product owner
- [ ] Generate context-appropriate questions about user personas, workflows, priorities
- [ ] Use structured A/B/C/D format (see question-format-guide.md)
- [ ] Present questions via chat

**Question categories to evaluate** (consider ALL categories):
- **User Personas** — Ask about user types, roles, characteristics, and motivations
- **Story Granularity** — Ask about appropriate level of detail, story size, and breakdown approach
- **Story Format** — Ask about format preferences, template usage, and documentation standards
- **Breakdown Approach** — Ask about organization method, prioritization, and grouping strategies
- **Acceptance Criteria** — Ask about detail level, format, testing approach, and validation methods
- **User Journeys** — Ask about user workflows, interaction patterns, and experience flows
- **Business Context** — Ask about business goals, success metrics, and stakeholder needs
- **Technical Constraints** — Ask about technical limitations, integration requirements, and system boundaries

## Step 3: Present Story Options
Include different approaches for story breakdown:
- **User Journey-Based**: Stories follow user workflows and interactions
- **Feature-Based**: Stories organized around system features and capabilities
- **Persona-Based**: Stories grouped by different user types and their needs
- **Domain-Based**: Stories organized around business domains or contexts
- **Epic-Based**: Stories structured as hierarchical epics with sub-stories
- Explain trade-offs and benefits of each approach
- Allow for hybrid approaches with clear decision criteria

## Step 4: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for contradictions and ambiguities
- [ ] Create follow-up questions for ANY unclear responses
- [ ] Do NOT proceed until all ambiguities are resolved

**MANDATORY answer analysis — look for:**
- **Vague or ambiguous responses**: "mix of", "somewhere between", "not sure", "depends", "maybe", "probably"
- **Undefined criteria or terms**: References to concepts without clear definitions
- **Contradictory answers**: Responses that conflict with each other
- **Answers that combine options**: Responses that merge different approaches without clear decision rules
- **Assumption-based responses**: Answers that assume knowledge not explicitly stated

**Follow-up question examples:**
- "You mentioned 'mix of A and B' — what specific criteria should determine when to use A vs B?"
- "You said 'somewhere between A and B' — can you define the exact middle ground approach?"
- "You indicated 'not sure' — what additional information would help you decide?"
- "You chose 'hybrid approach' — what are the specific rules for when to use each method?"

## Step 5: Get Plan Approval
- [ ] Present story approach for approval
- [ ] Wait for explicit user approval before generation

---

# PART 2: GENERATION

## Step 6: Generate User Story Artifacts

Create in `aidlc-docs/inception/user-stories/`:

### personas.md Template
```markdown
# User Personas

## Persona: [Name]
- **Role**: [Role description]
- **Goals**: [What they want to achieve]
- **Motivations**: [Why they use the system]
- **Technical Proficiency**: [Beginner/Intermediate/Advanced]
- **Pain Points**: [Current frustrations]
- **Key Scenarios**: [Primary use cases]

## Persona: [Name]
...
```

### stories.md Template
```markdown
# User Stories

## Epic: [Epic Name]

### Story: [Story Title]
- **As a** [persona], **I want** [goal], **so that** [benefit]
- **Priority**: [Must/Should/Could/Won't]
- **Complexity**: [S/M/L/XL]

#### Acceptance Criteria
- **Given** [context], **When** [action], **Then** [expected result]
- **Given** [context], **When** [action], **Then** [expected result]

### Story: [Story Title]
...
```

**Ensure stories follow INVEST criteria:**
- **I**ndependent — Can be developed in any order
- **N**egotiable — Details can be refined
- **V**aluable — Delivers user value
- **E**stimable — Can be estimated
- **S**mall — Completable in one iteration
- **T**estable — Has clear acceptance criteria

- [ ] Map personas to relevant user stories

## Step 7: Validate Completeness
- [ ] All requirements mapped to at least one story
- [ ] All stories have acceptance criteria
- [ ] All personas have associated stories
- [ ] No orphaned requirements

## Step 8: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 📚 User Stories Complete

[AI-generated structured bullet-point summary:
- Format: "User stories generation has created [description]:"
- List key personas generated (bullet points)
- List user stories created with counts and organization
- Mention story structure and compliance (INVEST criteria, acceptance criteria)
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the user stories and personas via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the stories or personas
> ✅ **Approve & Continue** — Approve user stories and proceed to **Workflow Planning**
```

- [ ] Wait for explicit user approval

## Step 9: Log and Update

**audit.md entry**:
```markdown
## User Stories — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "User stories complete. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Personas Generated**: [count and names]
**Stories Generated**: [count]
**INVEST Compliance**: [Yes/Partial]
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] User Stories` in Stage Progress
- [ ] Set `Current Stage` to Workflow Planning
- [ ] Record story count and persona count

---

# CRITICAL RULES

## Planning Phase Rules
- **CONTEXT-APPROPRIATE QUESTIONS**: Only ask questions relevant to this specific context
- **MANDATORY ANSWER ANALYSIS**: Always analyze answers for ambiguities before proceeding
- **NO PROCEEDING WITH AMBIGUITY**: Must resolve all vague answers before generation
- **EXPLICIT APPROVAL REQUIRED**: User must approve plan before generation starts

## Generation Phase Rules
- **FOLLOW APPROVED METHODOLOGY**: Use the story approach from Planning
- **VERIFY COMPLETION**: Ensure all story artifacts are complete before proceeding
- **INVEST COMPLIANCE**: All stories must meet INVEST criteria

## Completion Criteria
- All planning questions answered and ambiguities resolved
- Story approach explicitly approved by user
- All story artifacts generated (stories.md, personas.md)
- Generated stories explicitly approved by user
- Stories verified and ready for next stage
