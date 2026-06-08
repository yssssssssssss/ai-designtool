---
file: design
bundle: page-doc
level: page
bg: horizontal              # ⚠️ fallback: 本规范是跨业务通用页面框架规范，非单一 BG 页面；level=page 与 bg=horizontal 组合属有意而非漏填
slug: page-info-hierarchy-structure
name_zh: "页面信息层级和结构规范"
name_en: "Page Information Hierarchy & Structure Spec"

owner: "TODO: 设计师补充"
owner_team: "设计与用研部-黄流导购设计部"
contributors: []
status: draft
version: "0.1"
last_synced: "2026-06-04"
guideline_version: "16.0"

# skill 自动推断的字段。如不对，请改 frontmatter + mv 文件夹后告知。
# v1.2：本文件是 bundle 的「完整主文档」（不再是薄 index）——一句话定义 / 边界 / 结构总览 /
#        形态总览 / 设计原则 / 典型场景都在这；细规拆到 spec.md / variants.md / behaviors.md。
auto_detected:
  level: page                          # ✅ page name 含「[p]」+「页面…规范」
  bg: horizontal ⚠️                    # ⚠️ fallback：跨业务通用规范，无单一 BG 归属
  slug: "page-info-hierarchy-structure" ⚠️  # ⚠️ 节点名全中文，按语义英译 + kebab-case
  design_dept: mainstream-shopping ⚠️  # ⚠️ fallback：owner_team「黄流导购设计部」无精确 13 部门 slug，暂映射到 mainstream-shopping，待设计师确认

relay_source:
  file_id: "2029484645871009793"
  page_id: "1340:3"
  node_id: "1340:4290"
  node_name: "页面信息层级和结构规范"
  node_type: FRAME
  bounds: { w: 1782, h: 11354 }
  url: "https://relay.jd.com/file/design?id=2029484645871009793&page_id=1340%3A3&node_id=1340%3A4290"

bundle_files:
  - design.md       # 本文件：完整主文档（定义 / 边界 / 结构总览 / 形态总览 / 原则 / 场景 / 关联）
  - spec.md         # 视觉与结构规格：token / 容器尺寸 / 间距 / 安全区规则
  - variants.md     # 形态与变体：顶栏 / 悬浮图标 / 底导坑位 / 加载 / 换肤 / 三大页面型
  - behaviors.md    # 行为规范：交互 / 点击区 / 滑动 / 拖动 / 友好性设计 / Donts
  - CHANGELOG.md    # 变更记录（append-only，每个 PR 一条）

references:
  uses_components:
    - foundations/components-base/tabbar          # 底部导航（含灵动岛坑位）
    - foundations/components-base/navbar           # 顶部导航栏（常规 / 沉浸式 / 效率型）
    - TODO/float-icon                              # 悬浮图标（运营型 / 功能型）尚未单独录入 design.md
    - TODO/status-bar                              # iOS 系统状态栏
  uses_tokens:
    materials:
      - material/liquid-glass-small                # 悬浮按钮容器材质（Liquid Glass - Small）

used_by: []
---

# 页面信息层级和结构规范 · Page Information Hierarchy & Structure Spec

> 自动同步 2026-06-04 · skill v1.4（bundle）· Relay [`1340:4290`](https://relay.jd.com/file/design?id=2029484645871009793&page_id=1340%3A3&node_id=1340%3A4290)
>
> JD APP 16.0 GUIDELINE · 设计与用研部-黄流导购设计部

## bundle 文件索引

本规范按 v1.2 标准拆为 **4 md + CHANGELOG**（+ `assets/` 图片资产 + 发布页 `spec-page.html`）：

| 文件 | 内容 |
|---|---|
| **design.md**（本文件） | 完整主文档：定义 / 边界 / 结构总览 / 形态总览 / 设计原则 / 典型场景 / 关联 |
| **[spec.md](./spec.md)** | 视觉与结构规格：色彩 / 文字 / 圆角 / 间距 / 关键尺寸 / 安全区 / 材质 |
| **[variants.md](./variants.md)** | 形态与变体：顶栏 2 型 / 悬浮图标 2 型 / 底导 6 坑位 / 加载 4 型 / 换肤 2 型 / 页面 3 型 |
| **[behaviors.md](./behaviors.md)** | 行为规范：交互 / 点击区 / 滑动隐藏 / 拖动 / 友好性设计 / Donts |
| **[CHANGELOG.md](./CHANGELOG.md)** | 变更记录（每个 PR 一条，最新在上） |
| spec-page.html | 对外发布页（由 `design-md-to-spec-page` 生成，非本 skill） |

## 一句话定义

针对京东 APP 内的全部页面结构进行梳理设定，保证一致的页面布局和信息结构，方便用户快速理解、适应页面内容。

## 边界（与相邻组件的关系）

- **不是**单个组件规范，而是**页面级框架规范**：约定页面由哪些层级构成、各层级的归属与高度、以及在不同页面类型下的组合方式。
- **向下引用**通用组件：顶栏（NavBar）、底部导航（TabBar）、悬浮图标、状态栏等元素的**详细组件规范**在各自的 design.md，本规范只约定它们在页面框架中的**位置 / 层级 / 必选性**。
- **向上服务**核心页面：内容浏览型 / 个人中心型 / 效率型三大页面框架，是本规范在具体业务页面上的落地。
- 规范分两大部分：**Part.1 通用框架规范**（页面基础框架 / 通用组件 / 页面加载 / 头部换肤 / 友好性设计）与 **Part.2 核心页面框架规范**（内容浏览型 / 效率型 / 个人中心型）。

## 结构总览

页面基础框架自上而下由 5 个层级构成（标注「必有 / 可选」为通用框架下的默认约定，具体页面型见 [variants.md](./variants.md)）：

| # | 层级 | 必选性 | 说明 |
|---|---|---|---|
| 1 | 状态栏 | 必有 | iOS 系统状态栏，高度根据机型适配（示意 44DP） |
| 2 | 顶部导航栏 | 必有 | 提供与当前页面相关的信息与操作指示 |
| 3 | 核心内容 | 必有 | 页面主体浏览 / 操作区域 |
| 4 | 底部导航 | 可选 | 对 APP 内容及功能整体划分，高度固定 52，需按机型适配安全区 |
| 5 | 悬浮挂件 | 可选 | 承载辅助性操作（返回顶部 / 活动入口 / 客服 / 弹幕 / 足迹等） |

> 元素级规格（尺寸 / token / 间距 / 安全区）见 [spec.md](./spec.md)。

## 形态总览

本规范覆盖以下形态族，每族详规见 [variants.md](./variants.md)：

- **A 通用组件**
  - A-1 顶栏：`常规顶栏` / `沉浸式顶栏`
  - A-2 悬浮图标：`运营型悬浮图标` / `功能型悬浮图标`
  - A-3 底部导航：`5 坑位` / `4 坑位` / `3 坑位` / `2 坑位` / `日常·运营灵动岛坑位` / `大促灵动岛坑位`
- **B 页面加载**：`整页常规加载` / `骨架屏加载` / `下拉刷新` / `上滑加载更多`
- **C 头部换肤**：`顶栏（延伸至内容区域）` / `顶栏氛围皮肤（仅顶栏换肤）`
- **核心页面框架**：`内容浏览型` / `个人中心型` / `效率型`

## 设计原则

> 来源：章节「行为准则」

- **a. 信赖**：保持一致的页面布局和导航模式，帮助用户快速适应操作并建立信任。
- **b. 有效**：使用明确的层次结构来组织信息，帮助用户快速找到所需内容。

此外，规范要求在保证常规版本体验的基础上兼顾特殊使用场景与特殊群体需求，进行**友好性设计**（暗黑模式 / 长辈版 / 大字版 / 无障碍），详见 [behaviors.md](./behaviors.md)。

## 典型场景

核心页面框架按内容浏览类型分为 3 种：

| 页面型 | 适用 | 主要场景 | 必有层级 |
|---|---|---|---|
| 内容浏览型 | 用户进行内容浏览 | 首页 / 逛 / 消息 | 状态栏·导航栏·核心内容·底部导航 |
| 个人中心型 | 用户信息查询 / 设置 | 我京 | 状态栏·导航栏·核心内容·底部导航 |
| 效率型 | 辅助完成明确目标任务、提升操作效率 | 购物车 | 状态栏·导航栏·核心内容·操作栏·底部导航 |

> 交互 / 滑动 / 拖动 / 降级 / Donts 见 [behaviors.md](./behaviors.md)；各场景结构图见 [variants.md](./variants.md)。

## 关联

- 此组件归属：`level: page`，`bg: horizontal`（⚠️ 跨业务通用框架规范），`owner_team: 黄流导购设计部`
- V16 Foundation 引用：见 [spec.md](./spec.md) 的 `uses_tokens`
- 引用通用组件：底部导航 TabBar / 顶部导航 NavBar / 悬浮图标 / 状态栏（部分尚未单独录入 design.md，见 frontmatter `uses_components`）
- 图片资产清单：见 [`assets/`](./assets/)（15 张结构示意图，命名 `pNN-*.png`）

## 变更记录

见 [CHANGELOG.md](./CHANGELOG.md)。

---

## 本次自动同步发现的待办

- ⚠️ **owner / design_dept 待确认**：节点无 git owner；`owner_team` 为「黄流导购设计部」，13 部门 slug 暂映射 `mainstream-shopping`，请设计师确认。
- ⚠️ **bg=horizontal 为有意取值**：本规范跨业务通用，非单一 BG 页面；`level=page + bg=horizontal` 组合不视为漏填。
- ⚠️ **token 反查未接 tokens.json**：本工作区无 V16 `tokens.json`，spec.md 中的 token 名为按 hex 语义推断的候选，标 `⚠️ token 候选`，请以设计系统 token 库二次校对。
- ⚠️ **稿件笔误**：章节 B-4「上滑加载更多」描述文案写为「适用于下拉触发内容加载」，疑为「上滑触发」笔误；章节「友好性设计」引言「暗黑没事」疑为「暗黑模式」笔误，已在正文按语义保留原文并标注。
- ℹ️ **悬浮图标 / 状态栏**：作为子组件引用但尚未单独录入 design.md，frontmatter 以 `TODO/` 前缀占位。
