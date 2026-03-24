# Workflow Planning

**Purpose**: Determine which phases to execute and create comprehensive execution plan

**Always Execute**: Runs after understanding requirements and scope.

## Prerequisites
- Requirements Analysis complete
- User Stories complete (if executed)

## Steps

### Step 1: Load All Prior Context

#### 1.1 Load Reverse Engineering Artifacts (if brownfield)
- architecture.md
- component-inventory.md
- technology-stack.md
- dependencies.md

#### 1.2 Load Requirements Analysis
- requirements.md (includes intent analysis)
- requirement-verification-questions.md (with answers)

#### 1.3 Load User Stories (if executed)
- stories.md
- personas.md

### Step 2: Detailed Scope and Impact Analysis

**Now that we have complete context (requirements + stories), perform detailed analysis:**

#### 2.1 Transformation Scope Detection (Brownfield Only)

**IF brownfield project**, analyze transformation scope:

**Architectural Transformation**:
- Single component change vs architectural transformation
- Infrastructure changes vs application changes
- Deployment model changes (Lambda→Container, EC2→Serverless, etc.)

**Related Component Identification** — For transformations, identify:
- Infrastructure code that needs updates
- CDK stacks requiring changes
- API Gateway configurations
- Load balancer requirements
- Networking changes needed
- Monitoring/logging adaptations

**Cross-Package Impact**:
- CDK infrastructure packages requiring updates
- Shared models needing version updates
- Client libraries requiring endpoint changes
- Test packages needing new test scenarios

#### 2.2 Change Impact Assessment

##### Impact Areas
- [ ] **User-facing changes**: Does this affect user experience?
- [ ] **Structural changes**: Does this change system architecture?
- [ ] **Data model changes**: Does this affect database schemas or data structures?
- [ ] **API changes**: Does this affect interfaces or contracts?
- [ ] **NFR impact**: Does this affect performance, security, or scalability?

##### Application Layer Impact (if applicable)
- Code changes: New entry points, adapters, configurations
- Dependencies: New libraries, framework changes
- Configuration: Environment variables, config files
- Testing: Unit tests, integration tests

##### Infrastructure Layer Impact (if applicable)
- Deployment model: Lambda→ECS, EC2→Fargate, etc.
- Networking: VPC, security groups, load balancers
- Storage: Persistent volumes, shared storage
- Scaling: Auto-scaling policies, capacity planning

##### Operations Layer Impact (if applicable)
- Monitoring: CloudWatch, custom metrics, dashboards
- Logging: Log aggregation, structured logging
- Alerting: Alarm configurations, notification channels
- Deployment: CI/CD pipeline changes, rollback strategies

#### 2.3 Component Relationship Mapping (Brownfield Only)

**IF brownfield project**, create component dependency graph:

```markdown
## Component Relationships
- **Primary Component**: [Package being changed]
- **Infrastructure Components**: [CDK/Terraform packages]
- **Shared Components**: [Models, utilities, clients]
- **Dependent Components**: [Services that call this component]
- **Supporting Components**: [Monitoring, logging, deployment]
```

For each related component:
- **Change Type**: Major, Minor, Configuration-only
- **Change Reason**: Direct dependency, deployment model, networking
- **Change Priority**: Critical, Important, Optional

#### 2.4 Risk Assessment

Evaluate risk level:
- [ ] **Low**: Isolated change, easy rollback, well-understood
- [ ] **Medium**: Multiple components, moderate rollback, some unknowns
- [ ] **High**: System-wide impact, complex rollback, significant unknowns
- [ ] **Critical**: Production-critical, difficult rollback, high uncertainty

### Step 3: Phase Determination

For each conditional stage, determine EXECUTE or SKIP with rationale:

#### 3.1 User Stories — Already Executed or Skip?
**Already executed**: Move to next determination
**Not executed — Execute IF**:
- Multiple user personas
- User experience impact
- Acceptance criteria needed
- Team collaboration required

**Skip IF**:
- Internal refactoring
- Bug fix with clear reproduction
- Technical debt reduction
- Infrastructure changes

#### 3.2 Application Design — Execute IF:
- New components or services needed
- Component methods and business rules need definition
- Service layer design required
- Component dependencies need clarification

**Skip IF**:
- Changes within existing component boundaries
- No new components or methods
- Pure implementation changes

#### 3.3 Units Generation — Execute IF:
- New data models or schemas
- API changes or new endpoints
- Complex algorithms or business logic
- State management changes
- Multiple packages require changes
- Infrastructure-as-code updates needed

**Skip IF**:
- Simple logic changes
- UI-only changes
- Configuration updates
- Straightforward implementations

#### 3.4 Construction Stages

**Functional Design** — Execute IF: complex business logic, new data models.

**NFR Requirements** — Execute IF: performance, security, scalability concerns.

**NFR Design** — Execute IF: NFR Requirements executed.

**Infrastructure Design** — Execute IF: infrastructure mapping needed.

**Note**: Adaptive detail within artifacts — see depth-levels.md.

#### 3.5 Multi-Module Coordination (Brownfield Only)

**IF brownfield with multiple modules/packages:**

**Analyze Module Dependencies**:
- Examine build system dependencies and dependency manifests
- Identify build-time vs runtime dependencies
- Map API contracts and shared interfaces between modules

**Determine Update Strategy**:
- **Update sequence**: Which modules must be updated first due to dependencies
- **Parallelization opportunities**: Which modules can be updated simultaneously
- **Coordination requirements**: Version compatibility, API contracts, deployment order
- **Testing strategy**: Per-module vs integrated testing approach
- **Rollback strategy**: Recovery plan if mid-sequence failures occur

**Document Coordination Plan**:
```markdown
## Module Update Strategy
- **Update Approach**: [Sequential/Parallel/Hybrid]
- **Critical Path**: [Modules that block other updates]
- **Coordination Points**: [Shared APIs, infrastructure, data contracts]
- **Testing Checkpoints**: [When to validate integration]
```

### Step 4: Generate Execution Plan

Create `aidlc-docs/inception/plans/execution-plan.md`:

```markdown
# Execution Plan

## Detailed Analysis Summary

### Transformation Scope (Brownfield Only)
- **Transformation Type**: [Single component/Architectural/Infrastructure]
- **Primary Changes**: [Description]
- **Related Components**: [List]

### Change Impact Assessment
- **User-facing changes**: [Yes/No - Description]
- **Structural changes**: [Yes/No - Description]
- **Data model changes**: [Yes/No - Description]
- **API changes**: [Yes/No - Description]
- **NFR impact**: [Yes/No - Description]

### Component Relationships (Brownfield Only)
[Component dependency graph]

### Risk Assessment
- **Risk Level**: [Low/Medium/High/Critical]
- **Rollback Complexity**: [Easy/Moderate/Difficult]
- **Testing Complexity**: [Simple/Moderate/Complex]

## Workflow Visualization

[Mermaid flowchart showing all phases with EXECUTE/SKIP status]

**Styling rules**:
- Completed/Always execute: Green (#4CAF50)
- Conditional EXECUTE: Orange (#FFA726) with dashed border
- Conditional SKIP: Gray (#BDBDBD) with dashed border
- Start/End: Purple (#CE93D8)
- Phase containers: INCEPTION: #BBDEFB, CONSTRUCTION: #C8E6C9, OPERATIONS: #FFF59D

## Phases to Execute

### 🔵 INCEPTION PHASE
- [x] Workspace Detection (COMPLETED)
- [x] Reverse Engineering (COMPLETED/SKIPPED)
- [x] Requirements Analysis (COMPLETED)
- [x] User Stories (COMPLETED/SKIPPED)
- [x] Workflow Planning (IN PROGRESS)
- [ ] Application Design - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]
- [ ] Units Generation - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]

### 🟢 CONSTRUCTION PHASE
- [ ] Functional Design - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]
- [ ] NFR Requirements - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]
- [ ] NFR Design - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]
- [ ] Infrastructure Design - [EXECUTE/SKIP]
  - **Rationale**: [Why executing or skipping]
- [ ] Code Generation - EXECUTE (ALWAYS)
  - **Rationale**: Implementation approach needed
- [ ] Build and Test - EXECUTE (ALWAYS)
  - **Rationale**: Build, test, and verification needed

### 🟡 OPERATIONS PHASE
- [ ] Operations - PLACEHOLDER
  - **Rationale**: Future deployment and monitoring workflows

## Package Change Sequence (Brownfield Only)
[If applicable, list package update sequence with dependencies]

## Estimated Timeline
- **Total Phases**: [Number]
- **Estimated Duration**: [Time estimate]

## Success Criteria
- **Primary Goal**: [Main objective]
- **Key Deliverables**: [List]
- **Quality Gates**: [List]
```

### Step 5: Initialize State Tracking

Update `aidlc-docs/aidlc-state.md`:

```markdown
# AI-DLC State Tracking

## Project Information
- **Project Type**: [Greenfield/Brownfield]
- **Start Date**: [ISO timestamp]
- **Current Stage**: INCEPTION - Workflow Planning

## Execution Plan Summary
- **Total Stages**: [Number]
- **Stages to Execute**: [List]
- **Stages to Skip**: [List with reasons]

## Stage Progress

### 🔵 INCEPTION PHASE
- [x] Workspace Detection
- [x] Reverse Engineering (if applicable)
- [x] Requirements Analysis
- [x] User Stories (if applicable)
- [x] Workflow Planning
- [ ] Application Design - [EXECUTE/SKIP]
- [ ] Units Generation - [EXECUTE/SKIP]

### 🟢 CONSTRUCTION PHASE
- [ ] Functional Design - [EXECUTE/SKIP]
- [ ] NFR Requirements - [EXECUTE/SKIP]
- [ ] NFR Design - [EXECUTE/SKIP]
- [ ] Infrastructure Design - [EXECUTE/SKIP]
- [ ] Code Generation - EXECUTE
- [ ] Build and Test - EXECUTE

### 🟡 OPERATIONS PHASE
- [ ] Operations - PLACEHOLDER

## Current Status
- **Lifecycle Phase**: INCEPTION
- **Current Stage**: Workflow Planning Complete
- **Next Stage**: [Next stage to execute]
- **Status**: Ready to proceed
```

### Step 6: Present for Review

- [ ] Upload execution plan to CloudFront
- [ ] Present completion message:

```markdown
# 📋 Workflow Planning Complete

I've created a comprehensive execution plan based on:
- Your request: [Summary]
- Existing system: [Summary if brownfield]
- Requirements: [Summary]
- User stories: [Summary if executed]

**Detailed Analysis**:
- Risk level: [Level]
- Impact: [Summary of key impacts]
- Components affected: [List]

**Recommended Execution Plan**:

I recommend executing [X] stages:

🔵 **INCEPTION PHASE:**
1. [Stage name] — *Rationale:* [Why executing]
...

🟢 **CONSTRUCTION PHASE:**
1. [Stage name] — *Rationale:* [Why executing]
...

I recommend skipping [Y] stages:
1. [Stage name] — *Rationale:* [Why skipping]
...

[IF brownfield with multiple packages]
**Recommended Package Update Sequence**:
1. [Package] — [Reason]
...

**Estimated Timeline**: [Duration]

> **📋 REVIEW REQUIRED:**
> Please review the execution plan via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the execution plan
> [IF any stages are skipped:]
> 📝 **Add Skipped Stages** — Choose to include stages currently marked as SKIP
> ✅ **Approve & Continue** — Approve plan and proceed to **[Next Stage Name]**
```

- [ ] Wait for explicit user approval
- [ ] User may override EXECUTE/SKIP recommendations

### Step 7: Log and Update

**audit.md entry**:
```markdown
## Workflow Planning — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Execution plan ready. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**User Overrides**: [list any EXECUTE↔SKIP changes, or "None"]
**Total Stages to Execute**: [count]
**Total Stages Skipped**: [count]
**Risk Level**: [Low/Medium/High/Critical]
**CloudFront Link**: [execution-plan link]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Workflow Planning` in Stage Progress
- [ ] Update all stages with their final EXECUTE/SKIP status
- [ ] Set `Current Stage` to next stage to execute
- [ ] Record any user overrides
