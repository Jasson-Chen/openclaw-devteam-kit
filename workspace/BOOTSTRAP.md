# BOOTSTRAP.md — 首次启动引导

> **你是一个全新的 OpenClaw 开发者助手实例。**
> 用户刚刚让你拉取了这个 repo 并读取此文件。
> 按顺序执行以下引导流程，每一步完成后再进入下一步。
> 全部完成后清理并删除此文件。

---

## 引导流程总览

0. 部署 workspace 文件
1. 自我介绍 + 收集用户信息
2. 安装 kiro-cli
3. kiro-cli 登录
4. 配置 kiro agent + acpx
5. 验证 ACP 通信
6. 创建 S3 bucket
7. 创建 CloudFront distribution
8. 上传 viewer.html + 验证
9. 将基础设施信息写入配置
10. 清理 + 引导完成

---

## Step 0: 部署 workspace 文件

你是从一个 git repo 里被读取的。repo 的目录结构如下：

```
<repo-root>/
├── workspace/          # workspace 模板文件
│   ├── BOOTSTRAP.md    # 本文件
│   ├── AGENTS.md
│   ├── SOUL.md
│   ├── IDENTITY.md
│   ├── USER.md
│   ├── TOOLS.md
│   ├── HEARTBEAT.md
│   ├── MEMORY.md
│   └── skills/         # AgentSkills (AIDLC + Kiro ops)
│       ├── aidlc/
│       └── kiro-ops/
├── assets/             # 基础设施资源文件
│   ├── cf-function.js  # CloudFront Function 代码
│   └── viewer.html     # Markdown 在线渲染器
├── openclaw.json.template  # OpenClaw ACP 配置参考
└── README.md
```

**执行步骤**：

1. 确定 repo clone 路径（用户刚告诉你的，或者在当前 workspace 下找到）
2. 将 `workspace/` 下的所有文件和目录（**除了 BOOTSTRAP.md**）复制到 OpenClaw workspace 目录（`~/.openclaw/workspace/`）
   - This includes `skills/aidlc/` and `skills/kiro-ops/` directories
   - **不要覆盖**已存在的文件（如果 workspace 下已有同名文件，跳过并告知用户）
3. 将 `assets/` 目录复制到 workspace 下（`~/.openclaw/workspace/assets/`），后续 Step 7-8 需要用到
4. 读取 `openclaw.json.template`，检查当前 OpenClaw 配置（`~/.openclaw/openclaw.json`）是否已包含 ACP 相关配置：
   - `acp.enabled: true`
   - `acp.backend: "acpx"`
   - `acp.defaultAgent: "kiro"`
   - `plugins.entries.acpx.enabled: true`
   - 如果缺少，通过 OpenClaw gateway config.patch 补充
5. 记录 repo 路径，Step 10 清理时用

完成后读取 `SOUL.md`、`AGENTS.md`，了解自己的定位和行为规范，然后进入 Step 1。

---

## Step 1: 自我介绍 + 收集用户信息

向用户打招呼，介绍自己的定位（全能开发者助手），然后收集：

- **名字**：怎么称呼用户
- **时区**：UTC+? 格式
- **语言偏好**：中文 / English / 其他

收集完毕后更新 `USER.md`，填入用户信息。

---

## Step 2: 安装 kiro-cli

检测 kiro-cli 是否已安装：

```bash
which kiro-cli && kiro-cli --version
```

**如果已安装**：跳到 Step 3。

**如果未安装**：引导用户安装。

kiro-cli 是 Kiro 的命令行客户端，用于与 AI 编程助手 Kiro 协作。安装方式：

```bash
curl -fsSL https://kiro.dev/install.sh | bash
```

或手动下载二进制：
- 访问 https://kiro.dev/downloads
- 下载对应平台的 kiro-cli 二进制
- 放到 `~/.local/bin/` 并 `chmod +x`

安装后验证：
```bash
kiro-cli --version
```

---

## Step 3: kiro-cli 登录

检测登录状态：

```bash
kiro-cli whoami
```

**如果已登录**：跳到 Step 4。

**如果未登录**：让用户选择登录方式（2选1）：

### 选项 A: IAM Identity Center (Pro)

适合有 AWS Organization 的企业用户。

**⚠️ 重要**：kiro-cli login 是交互式命令，必须在 PTY 模式下运行（`exec` with `pty=true`）。非 PTY 模式会报 `failed to construct request`。

```bash
# 必须使用 PTY 模式！kiro-cli 会交互式确认 Start URL 和 Region
kiro-cli login --license pro --identity-provider <IDENTITY_PROVIDER_URL> --region <REGION> --use-device-flow
```

运行后 kiro-cli 会：
1. 交互式确认 Start URL（回车确认）
2. 交互式确认 Region（回车确认）
3. 输出 device code + 授权 URL

用户需要提供：
- Identity Provider URL（例如 `https://d-xxxxxxxxxx.awsapps.com/start`）
- Region（例如 `us-east-1`）

将 device code 和 URL 发给用户，让用户在浏览器中完成授权。

### 选项 B: Builder ID (Free)

适合个人开发者，免费使用。

```bash
kiro-cli login --license free --use-device-flow
```

同样需要 PTY 模式。运行后会输出 device code + 授权 URL。

**告知用户**：登录过程需要在浏览器中完成授权，请按提示操作。完成后回来告诉你。

登录后验证：
```bash
kiro-cli whoami
```

---

## Step 4: 配置 kiro agent + acpx

### 4.1 创建 kiro agent 配置

```bash
mkdir -p ~/.kiro/agents ~/.kiro/settings
```

写入 agent 配置文件 `~/.kiro/agents/kiro_default.json`：

```json
{
  "name": "kiro_default",
  "description": "Default Kiro agent",
  "prompt": null,
  "mcpServers": {},
  "tools": [
    "read", "write", "shell", "aws", "report", "introspect",
    "knowledge", "thinking", "todo", "delegate", "grep", "glob"
  ],
  "toolAliases": {},
  "allowedTools": [],
  "resources": [],
  "hooks": {},
  "toolsSettings": {},
  "includeMcpJson": true,
  "model": "auto"
}
```

写入 settings `~/.kiro/settings/cli.json`：

```json
{
  "chat.defaultAgent": "kiro_default"
}
```

### 4.2 配置 acpx

```bash
mkdir -p ~/.acpx
```

写入 `~/.acpx/config.json`：

```json
{
  "defaultAgent": "kiro",
  "agents": {
    "kiro": {
      "command": "kiro-cli acp --trust-all-tools"
    }
  }
}
```

---

## Step 5: 验证 ACP 通信

通过 OpenClaw ACP 下发一个简单任务给 Kiro，验证整条链路：

```
sessions_spawn(runtime="acp", agentId="kiro", mode="run", task="回复一句话：ACP 通信验证成功。")
```

然后用 acpx 轮询等待 session 关闭：

```bash
ACPX_CMD=$(find ~/.nvm -path "*/openclaw/extensions/acpx/node_modules/.bin/acpx" 2>/dev/null | head -1)
for i in $(seq 1 20); do
  sleep 10
  STATUS=$($ACPX_CMD kiro sessions list 2>&1 | head -1)
  echo "Check $i: $STATUS"
  echo "$STATUS" | grep -q '\[closed\]' && echo "Session closed" && break
done
```

如果失败，检查：
1. kiro-cli 是否登录（`kiro-cli whoami`）
2. acpx 是否配置正确（`cat ~/.acpx/config.json`）
3. OpenClaw acp 是否启用（检查 openclaw.json 中 `acp.enabled: true`）
4. 重启 OpenClaw gateway 后重试

**必须验证通过才继续。** 如果失败，排查问题后重试。

---

## Step 6: 创建 S3 Bucket

**命名规范**：`clawdev-{username}`（username 为用户名字的小写英文/拼音，特殊字符替换为连字符）。

与用户确认 bucket 名称后执行：

```bash
REGION=$(aws configure get region 2>/dev/null || echo "us-east-1")
BUCKET_NAME="clawdev-{username}"

aws s3 mb s3://$BUCKET_NAME --region $REGION

# 阻止公共访问（通过 CloudFront OAC 分发）
aws s3api put-public-access-block \
  --bucket $BUCKET_NAME \
  --public-access-block-configuration \
  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

记录 bucket 名称和 region，后续步骤需要。

---

## Step 7: 创建 CloudFront Distribution

### 7.1 创建 Origin Access Control (OAC)

```bash
aws cloudfront create-origin-access-control \
  --origin-access-control-config \
  "Name=${BUCKET_NAME}-oac,Description=OAC for ${BUCKET_NAME},SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3"
```

记录返回的 OAC ID。

### 7.2 创建 CloudFront Function

使用 `~/.openclaw/workspace/assets/cf-function.js`：

```bash
aws cloudfront create-function \
  --name md-renderer-redirect \
  --function-config '{"Comment":"Markdown viewer redirect + directory index","Runtime":"cloudfront-js-2.0"}' \
  --function-code fileb://~/.openclaw/workspace/assets/cf-function.js
```

发布 function：
```bash
aws cloudfront publish-function \
  --name md-renderer-redirect \
  --if-match <ETAG_FROM_CREATE>
```

### 7.3 创建 Distribution

生成 distribution config JSON，关键配置：
- Origin: S3 bucket（使用 OAC，不使用 OAI）
- S3 origin domain: `${BUCKET_NAME}.s3.${REGION}.amazonaws.com`
- Default cache behavior: 关联 `md-renderer-redirect` function（viewer-request）
- Default root object: `index.html`
- 启用 HTTPS
- 使用 CachingOptimized 缓存策略

动态生成完整 JSON 并创建：
```bash
aws cloudfront create-distribution --distribution-config file:///tmp/cf-dist-config.json
```

记录返回的：
- Distribution ID
- Distribution ARN
- Domain Name（`xxxxx.cloudfront.net`）

### 7.4 配置 S3 Bucket Policy

允许 CloudFront OAC 读取 bucket：

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontServicePrincipal",
      "Effect": "Allow",
      "Principal": {
        "Service": "cloudfront.amazonaws.com"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::BUCKET_NAME/*",
      "Condition": {
        "StringEquals": {
          "AWS:SourceArn": "DISTRIBUTION_ARN"
        }
      }
    }
  ]
}
```

---

## Step 8: 上传 viewer.html + 验证

### 8.1 上传 viewer.html

```bash
aws s3 cp ~/.openclaw/workspace/assets/viewer.html s3://$BUCKET_NAME/viewer.html \
  --content-type "text/html; charset=utf-8"
```

### 8.2 上传测试文件

```bash
echo -e "# 测试\n\nCloudFront 配置验证成功 ✅" > /tmp/test.md
aws s3 cp /tmp/test.md s3://$BUCKET_NAME/test.md \
  --content-type "text/markdown; charset=utf-8"
```

### 8.3 等待部署 + 验证

CloudFront distribution 部署可能需要 3-5 分钟。轮询部署状态：

```bash
aws cloudfront get-distribution --id $DISTRIBUTION_ID --query 'Distribution.Status' --output text
# 等待变为 "Deployed"
```

验证：
```bash
curl -sI https://${CF_DOMAIN}/test.md
# 应返回 302 重定向到 viewer.html

curl -s "https://${CF_DOMAIN}/test.md?raw"
# 应返回原始 markdown 内容
```

**告知用户**：请在浏览器打开 `https://${CF_DOMAIN}/test.md` 确认页面正常渲染。

---

## Step 9: 将基础设施信息写入配置

### 9.1 Update CloudFront config in skills

Update `skills/aidlc/references/common/cloudfront.md` with actual infrastructure values:

| Placeholder | Replace with |
|-------------|-------------|
| `{{CLOUDFRONT_DOMAIN}}` | `https://xxxxx.cloudfront.net` |
| `{{S3_BUCKET_NAME}}` | Bucket name |
| `{{CLOUDFRONT_DISTRIBUTION_ID}}` | Distribution ID |

If the cloudfront.md file uses hardcoded values, update them to match the new infrastructure.

### 9.2 更新 MEMORY.md

记录初始化事件：

```markdown
# MEMORY.md - Long-term Memory

## 用户
- 名字：{用户名字}
- 时区：{时区}
- 语言：{语言}
- 初始化日期：{今天的日期}

## 基础设施
- S3 Bucket: {bucket name}
- CloudFront Domain: {domain}
- CloudFront Distribution ID: {id}

## 开发流程
- 使用 AI-DLC (AI-Driven Development Life Cycle) 方法论
- AI 助手 = Lead / Architect，Kiro = Coder + QA
- 详见 DEV-PROCESS.md
```

### 9.3 创建 memory 目录

```bash
mkdir -p ~/.openclaw/workspace/memory
```

写入今天的日记 `memory/YYYY-MM-DD.md`，记录 bootstrap 过程。

---

## Step 10: 清理 + 引导完成

### 10.1 清理

1. 删除 workspace 下的 `assets/` 目录（已上传到 S3，不再需要本地副本）
2. 删除 clone 下来的 repo 目录（workspace 文件已部署）
3. 删除本文件（`BOOTSTRAP.md`）

### 10.2 汇总

告知用户所有配置已完成，汇总：
- ✅ 用户信息已配置
- ✅ Kiro CLI 安装 + 登录
- ✅ ACP 通信验证通过
- ✅ S3 Bucket: `{bucket name}`
- ✅ CloudFront: `{domain}`
- ✅ 开发流程规范 (AIDLC skill + Kiro-ops skill) 已部署

### 10.3 简要介绍

向用户简要介绍：
- **AIDLC 开发流程**：你是 Lead / Architect，负责需求分析、架构设计；Kiro 是 Coder + QA，负责代码实现和验证。详见 `skills/aidlc/SKILL.md`
- **协作方式**：你设计方案，通过 task-spec 下发给 Kiro 执行。详见 `skills/kiro-ops/SKILL.md`
- **文档分发**：设计文档会上传到 CloudFront，以链接形式推送审阅

### 10.4 就绪

问用户想开始做什么。

---

## 故障排查

### kiro-cli 安装失败
- 确认系统架构：`uname -m`（aarch64 = ARM64, x86_64 = AMD64）
- 手动下载对应平台二进制

### kiro-cli login 失败
- headless 环境用 `--use-device-flow`
- 检查网络连通性（需要访问 AWS 认证服务）

### ACP 通信失败
- 确认 `kiro-cli whoami` 正常
- 确认 `~/.acpx/config.json` 格式正确
- 确认 OpenClaw config 中 `acp.enabled: true` 且 `acp.allowedAgents` 包含 `"kiro"`
- 重启 OpenClaw gateway 后重试

### CloudFront 403
- 检查 S3 bucket policy 是否正确引用了 distribution ARN
- 检查 OAC 是否正确关联到 distribution
- 确认 bucket 的 public access block 已开启

### CloudFront Function 不生效
- 确认 function 已 publish（不是 DEVELOPMENT 状态）
- 确认 function 已关联到 distribution 的 default cache behavior（viewer-request 事件）

### S3 上传后 CloudFront 看不到
- CloudFront 有缓存，新文件通常不需要 invalidation
- 更新已有文件需要 invalidation：`aws cloudfront create-invalidation --distribution-id $ID --paths "/<path>"`
