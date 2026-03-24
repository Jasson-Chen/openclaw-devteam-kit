# Infrastructure Design

**Purpose**: Map logical software components to actual infrastructure choices

**Conditional**: Execute when infrastructure mapping needed.

**CRITICAL**: This stage can ONLY be skipped with explicit user approval during Workflow Planning. The agent must NOT skip this stage based on its own judgment.

## Prerequisites
- Functional Design complete
- NFR Design recommended (provides logical components)

## Steps

### Step 1: Analyze Design Artifacts
- [ ] Read functional design from `construction/{unit-name}/functional-design/`
- [ ] Read NFR design from `construction/{unit-name}/nfr-design/` (if exists)
- [ ] Identify logical components needing infrastructure

### Step 2: Generate Infrastructure Questions
- [ ] Generate context-appropriate questions via chat
- [ ] Focus on: deployment environment, compute services, storage, messaging, networking, monitoring, shared infrastructure

**Example question categories** (adapt as needed — skip entire categories if not applicable):
- **Deployment Environment** — Only if cloud provider or environment setup is unclear
- **Compute Infrastructure** — Only if compute service choice needs clarification
- **Storage Infrastructure** — Only if database or storage selection is ambiguous
- **Messaging Infrastructure** — Only if messaging/queuing services need specification
- **Networking Infrastructure** — Only if load balancing or API gateway approach is unclear
- **Monitoring Infrastructure** — Only if observability tooling needs clarification
- **Shared Infrastructure** — Only if infrastructure sharing strategy is ambiguous

### Step 3: Collect and Analyze Answers
- [ ] Receive user answers via chat
- [ ] Check for ambiguities, follow up as needed

### Step 4: Generate Infrastructure Design Artifacts

Create in `aidlc-docs/construction/{unit-name}/infrastructure-design/`:

#### infrastructure-design.md Template
```markdown
# Infrastructure Design — [unit-name]

## Cloud Provider
- **Provider**: [AWS/Azure/GCP/On-Premise/Hybrid]
- **Region(s)**: [Primary and secondary regions]
- **Account Strategy**: [Single/Multi-account]

## Compute
### [Service Name]
- **Type**: [Lambda/ECS/EKS/EC2/Fargate/etc.]
- **Purpose**: [What workload this runs]
- **Configuration**: [Key settings — memory, CPU, timeout, etc.]
- **Scaling**: [Scaling policy]

## Storage
### [Service Name]
- **Type**: [DynamoDB/RDS/S3/ElastiCache/etc.]
- **Purpose**: [What data this stores]
- **Configuration**: [Key settings — capacity, replication, etc.]
- **Backup**: [Backup strategy]

## Messaging
### [Service Name]
- **Type**: [SQS/SNS/EventBridge/Kafka/etc.]
- **Purpose**: [What messages this handles]
- **Configuration**: [Key settings — retention, DLQ, etc.]

## Networking
- **VPC**: [VPC configuration]
- **Security Groups**: [Inbound/outbound rules]
- **Load Balancer**: [ALB/NLB/API Gateway]
- **DNS**: [Route53/CloudFront configuration]

## Monitoring & Observability
- **Metrics**: [CloudWatch/Datadog/Prometheus]
- **Logging**: [CloudWatch Logs/ELK/etc.]
- **Tracing**: [X-Ray/Jaeger/etc.]
- **Alerting**: [Alarm definitions and notification channels]
```

#### deployment-architecture.md Template
```markdown
# Deployment Architecture — [unit-name]

## Deployment Model
- **Strategy**: [Blue-Green/Canary/Rolling/Immutable]
- **Pipeline**: [CI/CD tool and stages]
- **Environments**: [Dev/Staging/Production]

## Architecture Diagram
[Mermaid diagram showing deployment architecture]

## Deployment Steps
1. [Step description]
2. [Step description]
...

## Rollback Strategy
- **Trigger**: [When to rollback]
- **Method**: [How to rollback]
- **Recovery Time**: [Expected recovery duration]

## Infrastructure as Code
- **Tool**: [CDK/Terraform/CloudFormation]
- **Location**: [Where IaC files live]
- **Key Stacks**: [List of IaC stacks and purposes]
```

If shared infrastructure: Also create `aidlc-docs/construction/shared-infrastructure.md`

### Step 5: Present for Review

- [ ] Upload to CloudFront
- [ ] Present completion message:

```markdown
# 🏢 Infrastructure Design Complete — [unit-name]

[AI-generated structured bullet-point summary:
- Format: "Infrastructure design has mapped [description]:"
- List key infrastructure services and components (bullet points)
- List deployment architecture decisions and rationale
- Mention cloud provider choices and service mappings
- Keep factual and content-focused]

> **📋 REVIEW REQUIRED:**
> Please review the infrastructure design via the CloudFront link above.

> **🚀 WHAT'S NEXT?**
>
> **You may:**
>
> 🔧 **Request Changes** — Ask for modifications to the infrastructure design
> ✅ **Continue to Next Stage** — Approve infrastructure design and proceed to **Code Generation**
```

- [ ] Wait for explicit user approval

### Step 6: Log and Update

**audit.md entry**:
```markdown
## Infrastructure Design — [unit-name] — Approval
**Timestamp**: [ISO 8601]
**AI Prompt**: "Infrastructure design complete for [unit-name]. Please review."
**User Response**: "[exact user response]"
**Status**: [Approved/Changes Requested]
**Artifacts Generated**: infrastructure-design.md, deployment-architecture.md
**CloudFront Links**: [list of links presented]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Infrastructure Design - [unit-name]` in Stage Progress
- [ ] Set `Current Stage` to Code Generation

**execution-plan.md update**:
- [ ] Mark Infrastructure Design as COMPLETED for [unit-name]
