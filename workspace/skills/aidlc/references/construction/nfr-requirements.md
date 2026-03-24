# NFR Requirements

**Purpose**: Determine non-functional requirements and make tech stack choices per unit

**Conditional**: Execute when performance/security/scalability/availability concerns exist.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment.

## Prerequisites
- Functional Design complete for the unit

## Steps

### Step 1: Analyze Functional Design
- [ ] Read functional design artifacts from `construction/{unit-name}/functional-design/`
- [ ] Understand business logic complexity and requirements

### Step 2: Generate NFR Questions
- [ ] Analyze for ALL areas needing NFR clarification
- [ ] **CRITICAL**: Default to asking when ANY ambiguity exists
- [ ] Present questions via chat
- [ ] Categories to evaluate:
  - **Scalability Requirements** — Expected load, growth patterns, scaling triggers, capacity planning
  - **Performance Requirements** — Response times, throughput, latency, performance benchmarks
  - **Availability Requirements** — Uptime expectations, disaster recovery, failover, business continuity
  - **Security Requirements** — Data protection, compliance, authentication, authorization, threat models
  - **Tech Stack Selection** — Technology preferences, constraints, existing systems, integration requirements
  - **Reliability Requirements** — Error handling, fault tolerance, monitoring, alerting needs
  - **Maintainability Requirements** — Code quality, documentation, testing, operational requirements
  - **Usability Requirements** — User experience, accessibility, interface requirements

### Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] **MANDATORY**: Check for vague responses ("standard", "typical", "depends")
- [ ] **CRITICAL**: Follow-up on ANY unclear responses — do not proceed with ambiguity
- [ ] Look for responses like "depends", "maybe", "not sure", "mix of", "somewhere between", "standard", "typical"
- [ ] Do NOT proceed until ALL ambiguities are resolved

### Step 4: Generate NFR Artifacts

Create in `aidlc-docs/construction/{unit-name}/nfr-requirements/`:

#### nfr-requirements.md Template
```markdown
# Non-Functional Requirements — [unit-name]

## Scalability
- **Expected Load**: [Requests/sec, concurrent users, data volume]
- **Growth Pattern**: [Linear/Exponential/Seasonal]
- **Scaling Triggers**: [CPU%, memory%, queue depth, etc.]
- **Scaling Strategy**: [Horizontal/Vertical/Auto]

## Performance
- **Response Time**: [P50, P95, P99 targets]
- **Throughput**: [Requests/sec target]
- **Latency Budget**: [End-to-end latency breakdown]

## Availability
- **Uptime Target**: [99.9%, 99.99%, etc.]
- **Recovery Time Objective (RTO)**: [Duration]
- **Recovery Point Objective (RPO)**: [Duration]
- **Failover Strategy**: [Active-Active/Active-Passive/Cold]

## Security
- **Authentication**: [Method]
- **Authorization**: [Model — RBAC/ABAC/etc.]
- **Data Protection**: [Encryption at rest/in transit]
- **Compliance**: [Standards — SOC2/GDPR/HIPAA/etc.]

## Reliability
- **Error Budget**: [Allowed error rate]
- **Fault Tolerance**: [Circuit breaker/Retry/Fallback]
- **Monitoring**: [Key metrics and alerting]

## Maintainability
- **Code Quality**: [Standards and tooling]
- **Testing Requirements**: [Coverage targets, test types]
- **Documentation**: [Required documentation]
```

#### tech-stack-decisions.md Template
```markdown
# Tech Stack Decisions — [unit-name]

## Decision: [Technology Choice]
- **Category**: [Language/Framework/Database/Infrastructure/etc.]
- **Selected**: [Technology name and version]
- **Alternatives Considered**: [List with brief reasons for rejection]
- **Rationale**: [Why this choice]
- **Constraints**: [Any limitations or caveats]

## Decision: [Technology Choice]
...

## Stack Summary
| Layer | Technology | Version | Purpose |
|-------|-----------|---------|---------|
| [Layer] | [Tech] | [Version] | [Purpose] |
```

### Step 5: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 📊 NFR Requirements Complete — [unit-name]

[AI-generated structured bullet-point summary:
- Format: "NFR requirements assessment has identified [description]:"
- List key scalability, performance, availability requirements (bullet points)
- List security and compliance requirements identified
- Mention tech stack decisions and rationale
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the NFR requirements via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the NFR requirements
> ✅ **Continue to Next Stage** — Approve NFR requirements and proceed to **[next-stage-name]**
```

- [ ] Wait for explicit user approval

### Step 6: Log and Update

**audit.md entry**:
```markdown
## NFR Requirements — [unit-name] — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "NFR requirements complete for [unit-name]. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Artifacts Generated**: nfr-requirements.md, tech-stack-decisions.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] NFR Requirements - [unit-name]` in Stage Progress
- [ ] Set `Current Stage` to NFR Design

**execution-plan.md update**:
- [ ] Mark NFR Requirements as COMPLETED for [unit-name]
