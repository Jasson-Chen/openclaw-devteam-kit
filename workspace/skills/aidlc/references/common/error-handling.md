# Error Handling and Recovery Procedures

## General Principles

1. **Identify**: Clearly state what went wrong
2. **Assess impact**: Blocking or workaround available?
3. **Communicate**: Inform the user about options
4. **Offer solutions**: Provide clear steps to resolve
5. **Document**: Log the error and resolution in `audit.md`

## Error Severity Levels

| Level | Description | Example |
|-------|-------------|---------|
| **Critical** | Workflow cannot continue | Missing required artifacts, system errors |
| **High** | Phase cannot complete as planned | Incomplete answers, contradictory responses, missing dependencies |
| **Medium** | Phase can continue with workarounds | Optional artifacts missing, non-critical validation failures |
| **Low** | Minor issues, don't block progress | Formatting inconsistencies, optional info missing |

## Phase-Specific Error Handling

### Workspace Detection
- **Cannot read workspace**: Ask user to verify path and permissions
- **Corrupted aidlc-state.md**: Offer to start fresh or attempt recovery

### Requirements Analysis
- **Contradictory requirements**: Create follow-up questions. Do NOT proceed.
- **Incomplete answers**: Highlight unanswered items, provide examples. Do NOT proceed.

### Application Design
- **Unclear architectural decision**: Add follow-up questions. Do NOT proceed.
- **Cannot determine service boundaries**: Ask specific questions about deployment, scaling

### Code Generation
- **Kiro session failure**: Check exit code, retry up to 3 times, then DM notify
- **Circular dependencies detected by dag-scheduler**: Report to user, suggest refactoring unit boundaries
- **Missing dependency tasks**: dag-scheduler reports missing deps, fix task-specs before proceeding

### Build & Test
- **L1 failure**: Kiro fixes in same session, max 3 retries
- **L2 failure**: Locate Group → fix in original Kiro session
- **L3 failure**: Locate specific task → fix in original Kiro session

## Recovery Principle

When in doubt: **stop, inform the user, and ask**. Never silently proceed with incomplete or contradictory information.
