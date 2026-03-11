# OpenClaw DevTeam Starter Kit

一套预配置的 OpenClaw workspace 模板，让新的 OpenClaw instance 自动具备：

- **AIDLC 开发流程**（AI-Driven Development Life Cycle）
- **Kiro CLI 协作**（Lead + Coder 分工模式）
- **S3 + CloudFront 文档分发**（Markdown 在线渲染）
- **完整的 Bootstrap 引导流程**（AI 通过 webchat 交互完成所有配置）

## 前置条件

新 instance 的环境需要满足：

1. **EC2 (Ubuntu, ARM64)** — 已启动，可 SSH
2. **Node.js** — 已通过 nvm 安装（推荐 v22.x）
3. **OpenClaw** — 已全局安装并运行（`npm install -g openclaw`），webchat 可访问
4. **AWS CLI** — 已配置，EC2 IAM Role 有以下权限：
   - S3: CreateBucket, PutObject, GetObject, PutBucketPolicy, PutPublicAccessBlock
   - CloudFront: CreateDistribution, CreateFunction, PublishFunction, CreateOriginAccessControl, CreateInvalidation
   - Bedrock: 模型访问已开通

## 使用方式

用户打开 OpenClaw webchat，输入一句话：

```
拉取 https://github.com/<org>/openclaw-devteam-kit ，读取其中的 workspace/BOOTSTRAP.md 进行配置
```

AI 会自动：

1. `git clone` 这个 repo
2. 读取 `BOOTSTRAP.md`
3. 部署 workspace 文件到 `~/.openclaw/workspace/`
4. 通过对话引导完成所有配置：
   - 收集用户信息（名字、时区、语言）
   - 安装 + 登录 kiro-cli
   - 配置 Kiro agent + acpx
   - 验证 ACP 通信
   - 创建 S3 bucket（命名：`clawdev-{username}`）
   - 创建 CloudFront distribution + Function
   - 上传 viewer.html + 验证
   - 写入基础设施配置到 DEV-PROCESS.md
5. 清理 clone 的 repo 目录
6. 删除 BOOTSTRAP.md
7. Instance 就绪

## 文件清单

```
openclaw-devteam-kit/
├── README.md                    # 本文件
├── openclaw.json.template       # OpenClaw ACP 配置参考
├── assets/
│   ├── cf-function.js           # CloudFront Function 代码（md-renderer-redirect）
│   └── viewer.html              # GitHub 风格 Markdown 在线渲染器
└── workspace/
    ├── BOOTSTRAP.md             # 首次启动引导流程（完成后自动删除）
    ├── AGENTS.md                # AI 行为规范
    ├── SOUL.md                  # AI 人格定义
    ├── IDENTITY.md              # AI 身份信息
    ├── USER.md                  # 用户信息（模板，Bootstrap 时填充）
    ├── TOOLS.md                 # 工具备忘录（模板）
    ├── HEARTBEAT.md             # 心跳任务配置
    ├── MEMORY.md                # 长期记忆（空，从零积累）
    └── DEV-PROCESS.md           # AIDLC 开发流程规范（含占位符，Bootstrap 时填充）
```

## DEV-PROCESS.md 占位符

Bootstrap 完成后，以下占位符会被替换为实际值：

| 占位符 | 说明 |
|--------|------|
| `{{CLOUDFRONT_DISTRIBUTION_ID}}` | CloudFront Distribution ID |
| `{{CLOUDFRONT_DOMAIN}}` | CloudFront 域名（`https://xxx.cloudfront.net`） |
| `{{S3_BUCKET_NAME}}` | S3 Bucket 名称 |
| `{{OAC_ID}}` | Origin Access Control ID |

## 命名规范

- S3 Bucket: `clawdev-{username}`（username 小写英文/拼音，特殊字符替换为连字符）

## 基于

- [AI-DLC 方法论](https://github.com/colorzhang/coding-agent-skills)
- [OpenClaw](https://github.com/openclaw/openclaw)
- [Kiro CLI](https://kiro.dev)
