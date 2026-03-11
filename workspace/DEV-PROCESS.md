# DEV-PROCESS.md — AI-DLC 开发流程规范

> 基于 [colorzhang/coding-agent-skills](https://github.com/colorzhang/coding-agent-skills) 的 AI-DLC (AI-Driven Development Life Cycle) 方法论。
> 所有由我 lead 的项目，均按此流程执行。

---

## 总览

三阶段生命周期：**INCEPTION → CONSTRUCTION → OPERATIONS**

- **INCEPTION**：搞清楚做什么、为什么做
- **CONSTRUCTION**：搞清楚怎么做，然后写代码、测试
- **OPERATIONS**：部署运维（当前占位，后续扩展）

### 自适应原则

流程适应项目，而非项目适应流程：
- **必执行阶段**：Workspace Detection、Requirements Analysis、Workflow Planning、Code Generation、Build & Test
- **条件阶段**：根据项目类型和复杂度智能决定是否执行
- **深度自适应**：minimal / standard / comprehensive 三档，按复杂度自动调整

---

## 目录结构

```
<项目根目录>/                          # ⚠️ 应用代码放这里
├── [项目自身结构]                      # 因项目而异
│
├── aidlc-docs/                        # 📄 文档专区（只放文档，不放代码）
│   ├── inception/                     # 🔵 INCEPTION 阶段产出
│   │   ├── plans/                     # 各阶段执行计划
│   │   │   ├── execution-plan.md
│   │   │   ├── story-generation-plan.md
│   │   │   ├── application-design-plan.md
│   │   │   └── unit-of-work-plan.md
│   │   ├── reverse-engineering/       # 逆向工程（仅 brownfield）
│   │   │   ├── business-overview.md
│   │   │   ├── architecture.md
│   │   │   ├── code-structure.md
│   │   │   ├── api-documentation.md
│   │   │   ├── component-inventory.md
│   │   │   ├── technology-stack.md
│   │   │   ├── dependencies.md
│   │   │   ├── code-quality-assessment.md
│   │   │   └── reverse-engineering-timestamp.md
│   │   ├── requirements/
│   │   │   ├── requirements.md
│   │   │   └── requirement-verification-questions.md
│   │   ├── user-stories/
│   │   │   ├── stories.md
│   │   │   └── personas.md
│   │   └── application-design/
│   │       ├── components.md
│   │       ├── component-methods.md
│   │       ├── services.md
│   │       ├── component-dependency.md
│   │       ├── unit-of-work.md
│   │       ├── unit-of-work-dependency.md
│   │       └── unit-of-work-story-map.md
│   ├── construction/                  # 🟢 CONSTRUCTION 阶段产出
│   │   ├── plans/
│   │   │   └── {unit-name}-code-generation-plan.md
│   │   ├── tasks/                     # task-spec 文件（Kiro 施工规格书）
│   │   │   └── task-{NNN}-{name}.md
│   │   ├── {unit-name}/
│   │   │   ├── functional-design/
│   │   │   │   ├── business-logic-model.md
│   │   │   │   ├── business-rules.md
│   │   │   │   └── domain-entities.md
│   │   │   ├── nfr-requirements/
│   │   │   ├── nfr-design/
│   │   │   ├── infrastructure-design/
│   │   │   └── code/                  # Markdown 摘要，非实际代码
│   │   └── build-and-test/
│   │       ├── build-instructions.md
│   │       ├── unit-test-instructions.md
│   │       ├── integration-test-instructions.md
│   │       ├── performance-test-instructions.md
│   │       └── build-and-test-summary.md
│   ├── operations/                    # 🟡 OPERATIONS（占位，后续扩展）
│   ├── aidlc-state.md                 # 状态跟踪
│   └── audit.md                       # 审计日志
```

**铁律**：应用代码 → 项目根目录；文档 → `aidlc-docs/`，永远不混。

---

## 🔵 INCEPTION 阶段

### 1. Workspace Detection（必执行）

**目的**：判断 greenfield 还是 brownfield，初始化状态

**产出文件**：
- `aidlc-docs/aidlc-state.md` — 项目状态跟踪文件

**内容**：
```markdown
# AI-DLC State Tracking
## Project Information
- **Project Type**: [Greenfield/Brownfield]
- **Start Date**: [ISO 时间戳]
- **Current Stage**: INCEPTION - Workspace Detection
## Workspace State
- **Existing Code**: [Yes/No]
- **Programming Languages**: [列表]
- **Build System**: [Maven/Gradle/npm/etc.]
- **Project Structure**: [Monolith/Microservices/Library/Empty]
```

**流转**：
- Greenfield → 跳到 Requirements Analysis
- Brownfield → 先 Reverse Engineering

---

### 2. Reverse Engineering（条件：仅 brownfield）

**目的**：全面分析现有代码库

**产出文件**（全部在 `aidlc-docs/inception/reverse-engineering/`）：

| 文件 | 内容 |
|------|------|
| `business-overview.md` | 业务上下文、业务交易、业务字典 |
| `architecture.md` | 系统架构图（Mermaid）、组件描述、数据流、集成点 |
| `code-structure.md` | 代码结构、关键类/模块、设计模式、核心依赖 |
| `api-documentation.md` | REST API、内部 API、数据模型 |
| `component-inventory.md` | 组件清单（应用/基础设施/共享/测试包） |
| `technology-stack.md` | 技术栈（语言、框架、基础设施、构建工具、测试工具） |
| `dependencies.md` | 内部依赖图（Mermaid）+ 外部依赖 |
| `code-quality-assessment.md` | 测试覆盖率、代码质量、技术债务、模式/反模式 |
| `reverse-engineering-timestamp.md` | 分析元数据和时间戳 |

**审批**：等用户确认后才进入下一阶段。

---

### 3. Requirements Analysis（必执行，深度自适应）

**目的**：收集和验证需求

**深度判定**：
- **Minimal**：需求清晰简单 → 只记录意图分析
- **Standard**：需要澄清 → 收集功能/非功能需求
- **Comprehensive**：复杂高风险 → 详细需求 + 可追溯性

**产出文件**（在 `aidlc-docs/inception/requirements/`）：

| 文件 | 内容 |
|------|------|
| `requirements.md` | 需求文档（含意图分析、功能需求、非功能需求） |
| `requirement-verification-questions.md` | 澄清问题（用 `[Answer]:` 标签收集答案） |

**关键动作**：
1. 分析用户请求（清晰度、类型、范围、复杂度）
2. 确定需求深度
3. 生成澄清问题，等用户回答
4. 分析答案，有歧义就追问
5. 生成需求文档
6. 等用户审批

---

### 4. User Stories（条件执行）

**执行条件**：用户面向功能、多角色、复杂业务逻辑、跨团队
**跳过条件**：纯重构、简单 bug fix、基础设施变更、工具链改进

**产出文件**（在 `aidlc-docs/inception/user-stories/`）：

| 文件 | 内容 |
|------|------|
| `stories.md` | 用户故事（遵循 INVEST 准则 + 验收标准） |
| `personas.md` | 用户角色画像 |

**执行计划**存于 `aidlc-docs/inception/plans/story-generation-plan.md`

**两段式**：Part 1 Planning（定计划+问问题） → Part 2 Generation（执行计划生成故事）

---

### 5. Workflow Planning（必执行）

**目的**：综合所有上下文，决定后续执行哪些阶段

**产出文件**：
- `aidlc-docs/inception/plans/execution-plan.md` — 完整执行计划

**内容**：
- 详细范围和影响分析
- 每个阶段的 EXECUTE/SKIP 决定 + 理由
- Mermaid 工作流可视化
- 风险评估（Low/Medium/High/Critical）
- 包更新顺序（brownfield）
- 成功标准

**审批**：用户可以覆盖推荐（强制包含/排除阶段）

---

### 6. Application Design（条件执行）

**执行条件**：需要新组件/服务、服务层设计、组件依赖需澄清
**跳过条件**：在现有组件边界内变更

**产出文件**（在 `aidlc-docs/inception/application-design/`）：

| 文件 | 内容 |
|------|------|
| `components.md` | 组件定义、职责、接口 |
| `component-methods.md` | 方法签名、高层用途、输入/输出类型 |
| `services.md` | 服务定义、职责、编排模式 |
| `component-dependency.md` | 依赖矩阵、通信模式、数据流图 |

---

### 7. Units Generation（条件执行）

**执行条件**：系统需要拆分为多个工作单元
**跳过条件**：单一简单单元，无需拆分

**产出文件**（在 `aidlc-docs/inception/application-design/`）：

| 文件 | 内容 |
|------|------|
| `unit-of-work.md` | 工作单元定义和职责 |
| `unit-of-work-dependency.md` | 依赖矩阵 |
| `unit-of-work-story-map.md` | 故事 → 单元映射 |

---

## 🟢 CONSTRUCTION 阶段

### Per-Unit 循环（每个工作单元依次完整执行）

#### 8. Functional Design（条件，per-unit）

**执行条件**：新数据模型、复杂业务逻辑、业务规则需要详细设计
**跳过条件**：简单逻辑变更

**产出文件**（在 `aidlc-docs/construction/{unit-name}/functional-design/`）：

| 文件 | 内容 |
|------|------|
| `business-logic-model.md` | 算法选择、约束和接口级规格（不含伪代码） |
| `business-rules.md` | 业务规则、验证逻辑、约束 |
| `domain-entities.md` | 领域模型（实体和关系） |

#### 9. NFR Requirements（条件，per-unit）

**执行条件**：有性能/安全/可扩展性需求
**产出**：NFR 评估文档在 `aidlc-docs/construction/{unit-name}/nfr-requirements/`

#### 10. NFR Design（条件，per-unit）

**执行条件**：NFR Requirements 执行了
**产出**：NFR 设计文档在 `aidlc-docs/construction/{unit-name}/nfr-design/`

#### 11. Infrastructure Design（条件，per-unit）

**执行条件**：需要基础设施映射、部署架构
**产出**：基础设施设计在 `aidlc-docs/construction/{unit-name}/infrastructure-design/`

#### 12. Code Generation（必执行，per-unit）

**两段式**：
- **Part 1 Planning**：创建代码生成计划 → `aidlc-docs/construction/plans/{unit-name}-code-generation-plan.md`，确定文件生成顺序（依赖拓扑排序）和 task-spec 拆分方案
- **Part 2 Generation**：按计划为每个组件生成 task-spec（见铁律 4），逐个下发给 Kiro 执行

**代码位置规则**：
- Brownfield：使用现有结构，修改而非复制
- Greenfield 单 unit：`src/`、`tests/`、`config/` 在项目根目录
- Greenfield 多 unit（微服务）：`{unit-name}/src/`、`{unit-name}/tests/`
- Greenfield 多 unit（单体）：`src/{unit-name}/`、`tests/{unit-name}/`

**铁律**：Brownfield 修改已有文件，绝不创建 `XXX_modified.java` 之类的副本。

---

### 13. Build and Test（必执行，所有 unit 完成后）

**执行者**：Kiro（通过 task-spec 下发）

Build & Test 是 Kiro 的职责。我下发一份 build-and-test task-spec，Kiro 执行构建、运行测试、定位并修复发现的 bug，最终交付通过验证的代码和测试报告。

**产出文件**（在 `aidlc-docs/construction/build-and-test/`）：

| 文件 | 内容 |
|------|------|
| `build-instructions.md` | 构建指南（依赖安装、环境配置、构建命令） |
| `unit-test-instructions.md` | 单元测试执行指南 |
| `integration-test-instructions.md` | 集成测试指南（跨 unit 交互） |
| `performance-test-instructions.md` | 性能测试（如需要） |
| `build-and-test-summary.md` | 测试汇总（构建状态、各类测试结果、整体状态） |

可选额外文件：`contract-test-instructions.md`、`security-test-instructions.md`、`e2e-test-instructions.md`

---

## 🟡 OPERATIONS 阶段（占位）

未来扩展：部署规划、CI/CD、监控告警、运维手册、版本发布。当前流程止步于 Build & Test。

---

## 贯穿全流程的规则

### 审计日志（`aidlc-docs/audit.md`）

**所有**用户输入和 AI 响应必须带 ISO 8601 时间戳记录：

```markdown
## [阶段名]
**Timestamp**: 2026-03-10T05:52:00Z
**User Input**: "[完整原始输入，不做摘要]"
**AI Response**: "[AI 的响应或采取的行动]"
**Context**: [阶段、动作、决策]
---
```

**铁律**：只追加，不覆盖。

### 状态跟踪（`aidlc-docs/aidlc-state.md`）

每个阶段完成后更新 checkbox：
```markdown
### 🔵 INCEPTION PHASE
- [x] Workspace Detection
- [x] Requirements Analysis
- [ ] User Stories - SKIP
- [x] Workflow Planning
...
```

### Checkbox 追踪

- 每完成一步立即标记 `[x]`
- 在同一交互内更新，不拖到后面
- 两级追踪：计划级（详细步骤）+ 阶段级（`aidlc-state.md`）

### 审批门控

每个阶段完成后，必须等用户明确批准才继续。格式固定为 2 选项：
- 🔧 **Request Changes**
- ✅ **Approve & Continue**

---

## 快速判断表

| 场景 | 执行阶段 |
|------|----------|
| 简单 bug fix | WD → RA(minimal) → WP → CG → BT |
| 新 feature（中等） | WD → RA → US → WP → FD → CG → BT |
| 复杂新项目 | WD → RA(comprehensive) → US → WP → AD → UG → FD → NFR-R → NFR-D → ID → CG → BT |
| Brownfield 改造 | WD → RE → RA → US → WP → AD → UG → FD → NFR → CG → BT |

---

## 四条铁律（2026-03-10/11 实战后总结）

### 铁律 1：文档审阅必须推送可访问链接

当需要用户审阅 aidlc-docs 中的文档时，**不能只说文件路径**。必须通过 CloudFront URL 推送。

**CloudFront 分发**（由 Bootstrap 流程配置）：
- Distribution ID: `{{CLOUDFRONT_DISTRIBUTION_ID}}`
- Domain: `{{CLOUDFRONT_DOMAIN}}`
- 源 S3 bucket: `{{S3_BUCKET_NAME}}`
- OAC ID: `{{OAC_ID}}`
- CloudFront Function: `md-renderer-redirect`（viewer-request，自动将 .md redirect 到 viewer.html 渲染）

**流程**：
1. 将待审阅文档上传到 S3（`s3://{{S3_BUCKET_NAME}}/<project>/aidlc-docs/...`）
   - 上传时必须指定 `--content-type "text/markdown; charset=utf-8"`，否则中文乱码
2. 如果更新了已有文件，执行 CloudFront invalidation：`aws cloudfront create-invalidation --distribution-id {{CLOUDFRONT_DISTRIBUTION_ID}} --paths "/<path>"`
3. 直接给 CloudFront URL：`{{CLOUDFRONT_DOMAIN}}/<project>/aidlc-docs/...`
   - .md 文件会自动 redirect 到 viewer.html 渲染为 GitHub 风格页面
   - 加 `?raw` 可查看原始 markdown
4. 在审批消息中附上链接

### 铁律 2：所有代码工作必须通过 Kiro CLI

**代码生成、代码审核、代码修改、单元测试**——一切代码相关工作**必须调用 Kiro CLI (ACP)**，不能手写。

**角色分工**：
- **AI 助手 = Lead / Architect**：需求分析、架构设计、组件划分、接口定义、任务分解、部署上线、与用户沟通
- **Kiro = Coder + QA**：根据 task-spec 自主实现代码（算法选择、内部逻辑、代码组织），并负责集成验证、bug 定位与修复

**边界原则**：
- 我定义"做什么"（接口、约束、规则），Kiro 决定"怎么写"（实现细节）
- Application Design（组件、接口、依赖）是我的边界
- Functional Design 只写约束和接口级规格，**不写伪代码**
- 组件内部的算法实现、数据结构选择交给 Kiro

**下发方式**：
- 通过 `sessions_spawn(runtime="acp", agentId="kiro")` 下发任务
- 每次任务附带一份 task-spec 文件（见铁律 4）
- 任务描述尽量简短，具体规格全部写在 task-spec 里

### 铁律 3：必须主动轮询 Kiro CLI 运行状态

下发任务给 Kiro 后，**必须主动轮询 session 是否完成**，不能盲目假设完成。

**⚠️ 关键事实：**
- **Kiro 不会推送 completion event！没有 push 机制！只能主动查！**
- **Kiro 任务可能跑很久（最长 60 分钟），轮询必须有足够的耐心**

**检查方式**：
```bash
ACPX_CMD="~/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin/acpx"
$ACPX_CMD kiro sessions list        # 查看所有 session 状态 [running/closed]
```

**正确流程**：
1. `sessions_spawn` 下发任务
2. 启动后台轮询脚本（覆盖 60 分钟）
3. 等 `[closed]` 出现
4. 确认 `[closed]` 后检查文件产出

**禁止事项**：
- ❌ 不要说"等 Kiro 推送 completion event"——**不存在这个机制**
- ❌ 不要把轮询总时长限制在 5 分钟内——**Kiro 任务最长可达 60 分钟**
- ❌ 不要假设 `sessions_spawn` 返回后 Kiro 会自动通知你

**轮询模板**（推荐，覆盖 60 分钟）：
```bash
ACPX_CMD="~/.nvm/versions/node/v22.22.1/lib/node_modules/openclaw/extensions/acpx/node_modules/.bin/acpx"

for i in $(seq 1 120); do  # 120 × 30s = 60 分钟
  sleep 30
  STATUS=$($ACPX_CMD kiro sessions list 2>&1 | head -1)
  echo "Check $i: $STATUS"
  echo "$STATUS" | grep -q '\[closed\]' && echo "Session closed" && break
done
```

**给用户的交互**：
- 下发任务后告知用户预计等待时间
- 如果轮询超过 10 分钟，主动通知用户当前状态
- 如果用户主动问进度，立即检查并报告

### 铁律 4：通过 task-spec 与 Kiro 协作（无 session 持久化模式）

**背景**：Kiro 每次调用都是全新 session，没有上下文保持。所有上下文必须在单次任务里给全。

**核心机制**：`aidlc-docs` 是 AI 助手和 Kiro 之间的**共享持久化上下文**。通过 task-spec 文件，将 Kiro 需要的上下文精炼为一份简短文档，避免每次传递大量重复信息。

---

#### 4.1 task-spec 是什么

task-spec 是一份精炼的施工规格书，包含 Kiro 完成**单个具体任务**所需的全部上下文。

**存放位置**：`aidlc-docs/construction/tasks/`

```
aidlc-docs/construction/tasks/
├── task-001-types.md
├── task-002-pathfinder.md
├── task-003-dungeon.md
├── task-004-renderer-sprites.md
└── ...
```

---

#### 4.2 task-spec 结构模板

```markdown
# Task: [任务标题]

## 项目背景（1-2 句话）
[项目是什么，用什么技术栈]

## 目标
[这次任务要生成/修改什么文件]

## 组件规格
- 组件 ID：[从 components.md 抽取]
- 职责：[一句话]
- 公开接口：
  - `methodName(param: Type): ReturnType` — 用途说明
  - ...

## 依赖上下文

### 需要 import 的类型（来自 src/types.ts）
```typescript
// 只列出本任务需要的类型定义
interface Vec2 { x: number; y: number }
enum Tile { Wall = 0, Floor = 1 }
// ...
```

### 需要交互的其他组件接口
```typescript
// 只列出本任务需要调用或被调用的接口
// 例如：Pathfinder 需要知道 isWalkable 的签名
(x: number, y: number) => boolean
```

### 已有文件清单
[列出 src/ 下已存在的文件，让 Kiro 知道哪些可以 import]

## 业务规则和约束
- [从 business-rules.md 抽取与本组件相关的规则]
- [数值约束、边界条件、特殊行为]
- [例如：地图尺寸 80×60，玩家速度 4.0 tiles/s]

## 技术约束
- TypeScript strict mode，零 any
- ES module (import/export)
- 零运行时依赖
- [其他项目级技术要求]

## 验收标准（Kiro 自验收）
- [ ] tsc --noEmit 零错误
- [ ] 构建成功（vite build / npm run build）
- [ ] [功能性验收条件]
- [ ] 集成验证通过（运行测试 / 浏览器功能检查）
- [ ] 发现 bug 自行修复，交付时所有验收项为 ✅
```

---

#### 4.3 task-spec 编写原则

**精炼但完整**——目标是 500-1000 token，但不能遗漏关键上下文。

| 原则 | 说明 |
|------|------|
| **只抽取相关片段** | 不要复制整个 requirements.md，只抽取与当前组件相关的需求 |
| **类型定义要精确** | 直接贴 TypeScript 代码，不要自然语言描述类型 |
| **接口约束要明确** | 函数签名、参数类型、返回类型一个不能少 |
| **业务规则要具体** | 给数值，不给模糊描述（"速度快" → "4.0 tiles/s"） |
| **说约束不说实现** | "用 A* 算法，4 方向，Manhattan 启发" ✅ / A* 的伪代码 ❌ |
| **依赖要双向说清** | 本组件 import 什么 + 谁会 import 本组件、怎么调用 |
| **调用方式要说清** | 如果方法会被当回调传递，必须说明（防止 this 丢失等问题） |

**常见遗漏导致的 bug（实战教训）：**

| 遗漏的上下文 | 导致的 bug |
|-------------|-----------|
| 没说地图尺寸 80×60 | A* 加了 100 步限制，远距离寻路失败 |
| 没说 isWalkable 会被当回调传递 | this 绑定丢失，运行时 crash |
| 没说路径包含起始节点 | 敌人每次 repath 退回 tile 中心，抖动 |
| 没说 Vite base path 配置 | 构建产物引用路径错误，JS 加载 404 |
| 让 Kiro "看图确认坐标" | Kiro 无法看图，sprite 坐标全错 |
| 没给 viewport 尺寸范围 | renderer 数组越界 crash |

---

#### 4.4 task-spec 生成流程

task-spec 由 AI 助手在 Code Generation 阶段自动生成，不需要用户参与。

**步骤**：
1. 确定本次任务的目标文件和对应组件 ID
2. 从 `components.md` 抽取该组件的职责和接口
3. 从 `component-dependency.md` 抽取依赖关系
4. 从 `component-methods.md` 抽取方法签名
5. 从 `business-rules.md` 抽取相关规则和数值
6. 从 `domain-entities.md` 抽取需要的类型定义
7. 检查 `src/` 下已有文件，抽取需要交互的接口
8. 拼装为 task-spec，写入 `aidlc-docs/construction/tasks/`

---

#### 4.5 下发任务

task-spec 写好后，下发给 Kiro 的任务描述**极其简短**：

```
项目目录：/home/ubuntu/.openclaw/workspace/the-abyss-v2/
读 aidlc-docs/construction/tasks/task-002-pathfinder.md，按规格实现。
```

**就这两行。** Kiro 读 task-spec 文件获取全部上下文，自主实现代码。

如果 Kiro 还需要参考已有代码（比如要与其他文件兼容），在 task-spec 的"已有文件清单"里列出，Kiro 自己会去读。

---

#### 4.6 任务粒度

**一个 task-spec = 一个组件 = 一个或少数几个文件。**

不要把多个不相关的组件塞进一个 task-spec。如果一个组件涉及多个文件（比如组件 + 测试），可以放在一个 task-spec 里。

**反面教材**：一次给 Kiro 8 个文件 → 上下文太长，出错概率高
**正面做法**：每次 1-2 个文件 → task-spec 短，Kiro 聚焦，出错概率低

但如果多个文件之间高度耦合（比如 types.ts + config.ts），放在一个 task-spec 里也可以。判断标准是：**这些文件能否独立验证（tsc 通过）？** 能独立验证的就拆开。

---

#### 4.7 验收和迭代

**Kiro 自验收**（任务内完成，不需要我介入）：

1. **文件检查**：目标文件是否全部生成/修改
2. **类型检查**：`tsc --noEmit` 零错误
3. **构建验证**：`vite build` / `npm run build` 成功
4. **集成验证**：运行测试、检查功能是否正常
5. **Bug 修复**：发现问题自行定位和修复，不用回传给我

**我的验收**（Kiro `[closed]` 后）：

1. 检查 Kiro 自验收结果（构建日志、测试输出）
2. 架构级审查：接口是否符合 task-spec、组件边界是否正确
3. 如有架构级问题，写新的 task-spec 让 Kiro 修复

**原则**：Kiro 负责代码质量（能跑、能编译、逻辑正确），我负责架构质量（接口对不对、设计合不合理）。

---

#### 4.8 Functional Design 在新模式下的变化

**旧模式**：Functional Design 写到伪代码级别 → Kiro 翻译成代码
**新模式**：Functional Design 只写**约束和接口级规格** → Kiro 自主实现

**Functional Design 该写什么**：
- 算法选择和约束（"用 A*，4 方向，Manhattan 启发"）
- 数值参数（"视野半径 8 tiles"、"敌人速度 2.5 tiles/s"）
- 行为规则（"敌人仅在 Visible 区域渲染"）
- 状态机定义（"Playing → GameOver → Playing"）
- 接口契约（输入/输出类型和语义）

**Functional Design 不该写什么**：
- 具体的 while 循环和 if 判断
- 数据结构的内部实现（BinaryHeap 的 siftUp/siftDown）
- 变量名和局部变量
- 一步步的伪代码流程

**判断标准**：如果你写的内容可以直接翻译成代码，那就写多了。

---

_此文件为我的开发流程行为规范。后续可根据实践经验持续更新。_
