# OpenClaw DevTeam Starter Kit

A pre-configured OpenClaw workspace template that gives a new OpenClaw instance:

- **AIDLC Development Workflow** (AI-Driven Development Life Cycle) — via AgentSkills
- **Kiro CLI Collaboration** (Lead + Coder dual-agent model) — via AgentSkills
- **S3 + CloudFront Document Distribution** (Markdown online rendering)
- **Complete Bootstrap Flow** (AI-guided interactive setup via webchat)

## Prerequisites

1. **OpenClaw** — installed and running, webchat accessible
2. **AWS CLI** — configured, IAM Role with permissions for:
   - S3: CreateBucket, PutObject, GetObject, PutBucketPolicy, PutPublicAccessBlock
   - CloudFront: CreateDistribution, CreateFunction, PublishFunction, CreateOriginAccessControl, CreateInvalidation
   - Bedrock: Model access enabled

## Usage

Open OpenClaw webchat and type:

```
拉取 https://github.com/Jasson-Chen/openclaw-devteam-kit ，读取其中的 workspace/BOOTSTRAP.md 进行配置
```

The AI will automatically:

1. `git clone` this repo
2. Read `BOOTSTRAP.md`
3. Deploy workspace files to `~/.openclaw/workspace/`
4. Guide you through interactive setup (user info, Kiro CLI, AWS infra)
5. Verify all components work end-to-end

## What's Included

### Skills (AgentSkills format)

```
workspace/skills/
├── aidlc/                          # AI-DLC methodology skill
│   ├── SKILL.md                    # Main skill file (~360 lines)
│   ├── scripts/
│   │   └── dag-scheduler.mjs       # DAG parallel scheduling calculator
│   └── references/
│       ├── common/                 # Shared rules (validation, questions, anti-skip)
│       ├── inception/              # INCEPTION phase (requirements → planning)
│       ├── construction/           # CONSTRUCTION phase (design → code → test)
│       └── operations/             # OPERATIONS phase (vibe coding, deployment)
└── kiro-ops/                       # Kiro CLI operations manual
    ├── SKILL.md                    # Main skill file
    └── references/
        └── dispatch-modes.md       # tmux dispatch patterns
```

### Workspace Files

| File | Purpose |
|------|---------|
| `AGENTS.md` | Agent behavior rules and conventions |
| `SOUL.md` | Agent persona and tone (customize this!) |
| `IDENTITY.md` | Agent name and identity |
| `USER.md` | User info (filled during bootstrap) |
| `TOOLS.md` | Local tool notes (cameras, SSH, etc.) |
| `MEMORY.md` | Long-term memory (agent-maintained) |
| `HEARTBEAT.md` | Periodic task checklist |
| `BOOTSTRAP.md` | First-run setup guide (auto-deleted after setup) |

### Assets

| File | Purpose |
|------|---------|
| `assets/cf-function.js` | CloudFront Function for .md → viewer redirect |
| `assets/viewer.html` | GitHub-style Markdown renderer |

## Architecture

```
User ←→ OpenClaw (ClawdDev) ←→ Kiro (via ACP/acpx)
                ↓
        S3 + CloudFront
        (document review)
```

- **ClawdDev** (OpenClaw agent): Lead / Architect — requirements, design, task-specs, quality review
- **Kiro** (coding agent): Coder + QA — implements code per task-spec, runs tests, fixes bugs
- **Human**: Decision maker — requirements input, approval gates, final acceptance

## AIDLC Workflow Overview

```
INCEPTION                    CONSTRUCTION                 OPERATIONS
─────────                    ────────────                 ──────────
Workspace Detection    →     Functional Design      →     Vibe Coding
Reverse Engineering    →     NFR Requirements       →     (future: deploy)
Requirements Analysis  →     NFR Design
User Stories           →     Infrastructure Design
Workflow Planning      →     Task-Spec Writing
Application Design     →     DAG Scheduling
Units Generation       →     Code Execution (Kiro)
                       →     Build and Test (L3)
```

## Customization

- Edit `SOUL.md` to change agent persona and tone
- Edit `IDENTITY.md` to change agent name
- Skills in `workspace/skills/` are fully customizable
- Add more skills to `workspace/skills/` as needed

## License

MIT
