# Workspace Detection

**Purpose**: Determine project type and initialize AI-DLC tracking

**Always Execute**: This is always the first stage.

## Steps

### Step 1: Check for Existing AI-DLC Project

Check if `aidlc-docs/aidlc-state.md` exists:
- **If exists**: Resume from last phase (load context from previous phases, follow session-continuity.md)
- **If not exists**: Continue with new project assessment

### Step 2: Scan Workspace for Existing Code

**Determine if workspace has existing code:**
- Scan workspace for source code files (.java, .py, .js, .ts, .jsx, .tsx, .kt, .kts, .scala, .groovy, .go, .rs, .rb, .php, .c, .h, .cpp, .hpp, .cc, .cs, .fs, etc.)
- Check for build files (pom.xml, package.json, build.gradle, etc.)
- Look for project structure indicators
- Identify workspace root directory (NOT aidlc-docs/)

**Record findings:**
```markdown
## Workspace State
- **Existing Code**: [Yes/No]
- **Programming Languages**: [List if found]
- **Build System**: [Maven/Gradle/npm/etc. if found]
- **Project Structure**: [Monolith/Microservices/Library/Empty]
- **Workspace Root**: [Absolute path]
```

### Step 3: Classify Project Type
- [ ] **Greenfield**: No existing codebase → skip Reverse Engineering
- [ ] **Brownfield**: Existing codebase → Reverse Engineering required

### Step 4: Initialize AI-DLC Structure
- [ ] Create `aidlc-docs/` directory structure
- [ ] Create `aidlc-docs/audit.md` with initial entry

### Step 5: Create Initial State File

Create `aidlc-docs/aidlc-state.md`:

```markdown
# AI-DLC State Tracking

## Project Information
- **Project Type**: [Greenfield/Brownfield]
- **Start Date**: [ISO timestamp]
- **Current Stage**: INCEPTION - Workspace Detection

## Workspace State
- **Existing Code**: [Yes/No]
- **Reverse Engineering Needed**: [Yes/No]
- **Workspace Root**: [Absolute path]

## Code Location Rules
- **Application Code**: Workspace root (NEVER in aidlc-docs/)
- **Documentation**: aidlc-docs/ only
- **Structure patterns**: See code-generation.md Critical Rules

## Stage Progress
[Will be populated as workflow progresses]
```

### Step 6: Present Completion Message

**For Brownfield Projects:**
```markdown
# 🔍 Workspace Detection Complete

Workspace analysis findings:
• **Project Type**: Brownfield project
• [AI-generated summary of workspace findings in bullet points]
• **Next Step**: Proceeding to **Reverse Engineering** to analyze existing codebase...
```

**For Greenfield Projects:**
```markdown
# 🔍 Workspace Detection Complete

Workspace analysis findings:
• **Project Type**: Greenfield project
• **Next Step**: Proceeding to **Requirements Analysis**...
```

### Step 7: Automatically Proceed

- **No user approval required** — this is informational only
- Automatically proceed to next phase:
  - **Brownfield**: Reverse Engineering (if no existing artifacts) or Requirements Analysis (if artifacts exist)
  - **Greenfield**: Requirements Analysis

### Step 8: Log and Update

**audit.md entry**:
```markdown
## Workspace Detection
**Timestamp**: [ISO 8601]
**Project Type**: [Greenfield/Brownfield]
**Workspace Root**: [absolute path]
**Existing Code**: [Yes/No]
**Languages Found**: [list or N/A]
**Decision**: Proceed to [Reverse Engineering/Requirements Analysis]
---
```

**aidlc-state.md update**:
- [ ] Mark `[x] Workspace Detection` in Stage Progress
- [ ] Set `Current Stage` to next stage
- [ ] Record workspace root path
