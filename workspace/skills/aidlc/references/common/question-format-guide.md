# Question Format Guide

## Conversational Q&A (Not File-Based)

Unlike the community AI-DLC which uses file-based `[Answer]:` tags, our workflow uses
**conversational Q&A via chat**. ClawdDev asks questions directly; the user answers in chat.

## Question Structure

All questions must use structured multiple-choice format:

```
**Question 1**: What is the primary user authentication method?

A) Username and password
B) Social media login (Google, Facebook)
C) Single Sign-On (SSO)
D) Multi-factor authentication
E) Other (please describe)
```

### Rules

- **Always include "Other"** as the last option
- Only include meaningful options — don't make up options to fill slots
- Minimum: 2 meaningful options + Other
- Maximum: 5 meaningful options + Other
- Options must be mutually exclusive
- Be specific and clear

## Batching Questions

- Group related questions by category (e.g., "Authentication", "Data Storage")
- Present 3-5 questions at a time (not 15 at once)
- Wait for answers before presenting next batch
- Label batches clearly: "Questions about [category] (1/3)"

## Contradiction and Ambiguity Detection

**MANDATORY**: After receiving answers, check for:

- **Contradictions**: "Bug fix" but "entire codebase affected"
- **Vagueness**: "depends", "maybe", "not sure", "mix of"
- **Undefined terms**: References to concepts without clear definitions
- **Incomplete answers**: Answers that lack specific guidance

### Follow-Up Flow

1. Detect contradictions/ambiguities in answers
2. Present specific follow-up questions referencing the original answers
3. Do NOT proceed until all ambiguities are resolved
4. Better to over-clarify than under-clarify

### Example Follow-Up

```
I noticed a potential contradiction in your answers:

- Q1: You said "simple bug fix" (scope)
- Q3: You said "multiple subsystems affected" (impact)

**Follow-up**: Which is more accurate?

A) It's a simple fix in one place that happens to affect multiple subsystems through a shared dependency
B) It requires changes in multiple subsystems — closer to a feature change than a bug fix
C) Other (please describe)
```

## Recording Answers

All questions and answers are logged in `aidlc-docs/audit.md` with ISO 8601 timestamps.
The conversation itself serves as the Q&A record.
