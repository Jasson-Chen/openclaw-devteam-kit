# Adaptive Depth Levels

## Core Principle

When a stage executes, ALL its defined artifacts are created.
"Depth" refers to the level of detail within those artifacts, which adapts to problem complexity.

## Stage Selection vs Detail Level

### Stage Selection (Binary)
- Workflow Planning decides: EXECUTE or SKIP for each stage
- If EXECUTE: stage runs and creates ALL its defined artifacts
- If SKIP: stage doesn't run at all

### Detail Level (Adaptive)
- Simple problems: concise artifacts with essential detail
- Complex problems: comprehensive artifacts with extensive detail
- Determined by problem characteristics, not prescriptive rules

## Factors Influencing Depth

1. **Request clarity**: How clear and complete is the request?
2. **Problem complexity**: How intricate is the solution space?
3. **Scope**: Single file, component, multiple components, or system-wide?
4. **Risk level**: What's the impact of errors or omissions?
5. **Available context**: Greenfield vs brownfield, existing documentation?
6. **User preferences**: Has the user expressed preference for brevity or detail?

## Examples

### Requirements Analysis

All scenarios create: `requirement-verification-questions.md` + `requirements.md`

| Depth | Questions | Requirements |
|-------|-----------|-------------|
| **Minimal** (bug fix) | Few targeted questions | Concise functional requirement |
| **Standard** (feature) | 5-10 questions across categories | Functional + non-functional requirements |
| **Comprehensive** (migration) | 10+ questions, multiple rounds | Detailed requirements + traceability + acceptance criteria |

### Application Design

All scenarios create: `components.md` + `component-methods.md` + `component-dependency.md`

| Depth | Detail Level |
|-------|-------------|
| **Minimal** | Basic component descriptions, key methods |
| **Standard** | Component responsibilities, method signatures, main dependencies |
| **Comprehensive** | All methods with full signatures, design patterns, alternatives considered, data flow diagrams |

## Guiding Principle

**"Create exactly the detail needed for the problem at hand — no more, no less."**
