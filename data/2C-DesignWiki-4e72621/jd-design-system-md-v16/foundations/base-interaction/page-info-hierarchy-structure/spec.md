---
file: spec
bundle_part_of: design.md       # 反向指回 index；relay_source 单点存储在 design.md
slug: page-info-hierarchy-structure
last_synced: "2026-06-04"

# v0.5 page-doc bundle: 视觉规范
# 来源：Relay 节点 1340:4290 章节 01-02（设计原则 + 通用框架设计属性）
# v0.5.1 起 relay_source 单点存储在 design.md，本文件不重复

uses_tokens:
  colors:
    - color_primary            # ⚠️ token 候选 ← #FF0F23 京东品牌红
    - color_text_primary       # ⚠️ token 候选 ← #11141A 主文本
    - color_text_secondary     # ⚠️ token 候选 ← #8D9199 次要文本 / 占位
    - color_background_white    # ⚠️ token 候选 ← #FFFFFF 容器 / 卡片底
    - color_background_grey     # ⚠️ token 候选 ← #F2F3F7 / #F0F2F7 / #F7F8FC 页面背景灰
    - color_link               # ⚠️ token 候选 ← #0073FF 链接（查看详情）
  typography:
    - PingFang-SC / Semibold / 16    # 章节标题
    - PingFang-SC / Regular / 12     # 正文说明 / 标注
  radius:
    - radius_base   # ⚠️ token 候选 ← 6 / 8
    - radius_l      # ⚠️ token 候选 ← 12
    - radius_xl     # ⚠️ token 候选 ← 16 / 20
  spacing:
    - spacing_8     # ⚠️ token 候选 ← 8DP 左右安全距离 / 通栏边距
  materials:
    - material/liquid-glass-small    # 悬浮按钮容器（Liquid Glass - Small）
---

# 页面信息层级和结构规范 · 视觉规范

> design.md → [主文档](./design.md) · 同 bundle: [variants](./variants.md) · [behaviors](./behaviors.md)

## 预览

整稿为长页 page-doc（1782 × 11354）。各分区结构示意图见 [`assets/`](./assets/) 目录（15 张），并按章节嵌入 [variants.md](./variants.md) 与发布页 `spec-page.html`。

## 系统框架（基础栅格）

> 来源：章节 02 通用框架规范引言 a）系统框架说明（以逻辑尺寸 375×812DP 为例）

| 区域 | 数值 | 说明 |
|---|---|---|
| 顶部状态栏 | 44 DP | 系统状态栏高度（示意，具体按机型适配） |
| 屏幕左右安全距离 | 8 DP | 红色区，仅可放置沉浸式氛围 |
| 起始指示器 | 34 DP | 蓝色区，可放置浏览内容，**禁放操作** |
| 设计区域 | 余量 | 绿色区，核心内容承载区 |

> 注：原文「数值仅为示意，具体数值以视觉为准」。

## 关键尺寸（跨章节汇总）

| 元素 | 尺寸 | 来源章节 |
|---|---|---|
| 底部导航栏（坑位区） | 固定高度 **52** | A-3 底部导航 |
| 灵动岛坑位 | **131 × 44** | A-3 底部导航（图6/图7） |
| 悬浮挂件 icon | **40 × 40**（点击热区） | A-2 / 内容浏览型 |
| 悬浮挂件竖向间距 | 40 / 60 / 80（示意） | A-2 悬浮图标 |
| 运营型悬浮图标 - Icon 点击热区 | **40 × 40** | A-2 运营型 |
| 运营型悬浮图标 - 关闭点击热区 | **27 × 36** | A-2 运营型 |
| 功能型悬浮图标 - icon 点击热区 | **40 × 40** | A-2 功能型 |
| 悬浮底导 | 高度 **52** | 内容浏览型 / 个人中心型 |
| 效率型工具栏 | 高度固定 **52** | 效率型页面结构 |
| 内容浏览型 - 通栏内容边距 | 左右 **8** | 内容浏览型（通栏布局） |
| 内容浏览型 - 卡片布局边距 | **7 / 8** | 内容浏览型（卡片布局） |
| 效率型导航栏标注 | 16 / 8.0 / 28 / 20 | 效率型导航栏 |
| 内容浏览型导航栏标注 | 11 / 22 | 内容浏览型 |
| 个人中心型导航栏标注 | 16 / 17 | 个人中心型 |
| 底部安全区 / 系统安全区 | 根据不同机型适配 | A-3 / 三大页面型 |

## 色彩

> ⚠️ 本工作区无 V16 `tokens.json`，token 名为按 hex 语义推断的**候选**，请以设计系统 token 库二次校对。

| 用途 | Token（候选） | 实际 hex |
|---|---|---|
| 京东品牌红 / 主操作 | `color_primary` | `#FF0F23` |
| 品牌红淡底 | `color_primary_alpha` | `#FF0F23@10%` · `#FF0F23@12%` |
| 主文本 | `color_text_primary` | `#11141A` |
| 次要文本 / 占位 | `color_text_secondary` | `#8D9199` · `#828794` · `#888B94` |
| 容器 / 卡片底 | `color_background_white` | `#FFFFFF` |
| 页面背景灰 | `color_background_grey` | `#F2F3F7` · `#F0F2F7` · `#F7F8FC` · `#F2F2F2` |
| 分隔线 / 描边灰 | `color_border` | `#EAEAEA` · `#DADADA` · `#DDDDDD` · `#ECECED` |
| 蒙层 / 阴影 | `color_mask` | `#000000@8%` · `#000000@40%` · `#000000@70%` · `#000000@82%` |
| 链接（查看详情） | `color_link` | `#0073FF` |
| 成功 / ✅ 标记底 | `color_success_bg` | `#EDFFE5` |
| 标注辅助（红虚线区） | — ⚠️ token-miss | `#FFADBE` · `#F3DCE2` · `#FEFBFB` |

> 暗色：检测到少量暗色值（`#1A1A1A` · `#262626` · `#171A26` · `#2E0015`），来源为「友好性设计 / 暗黑模式」的**示意卡片**，非完整暗色变体；本规范主体为浅色文档，暗色规范请见暗黑模式专项（章节内 🔗查看详情）。

## 文字

| 用途 | 字体 | 字号 | 字重 |
|---|---|---|---|
| 章节标题（组件定义 / 行为准则 / 通用框架规范等） | PingFang-SC | 16 | Semibold |
| 正文说明 / 元素构成 / 标注文案 | PingFang-SC | 12 | Regular |
| 大号章节序号（01 / 03） | PingFang-SC | ≥32 | — |

## 圆角

| px | Token（候选） |
|---|---|
| 6 / 8 | `radius_base` |
| 10 / 12 | `radius_l` |
| 15 / 16 / 20 | `radius_xl` |
| 1 / 2 / 3 / 4 | 标注 / 细节小角（多为指示线、电池等系统元素） |

## 间距 / 布局

| 场景 | 间距 | 说明 |
|---|---|---|
| 屏幕左右安全距离 | 8 DP | 通用 |
| 通栏内容布局 | 左右 8 | 内容浏览型 |
| 卡片布局 | 7 / 8 | 内容浏览型（卡片列间距） |
| 悬浮挂件竖向 | 40 / 60 / 80 | 多个悬浮按钮纵向排列示意 |

## 材质

| 用途 | 材质引用 |
|---|---|
| 悬浮按钮容器（悬浮图标底） | `material/liquid-glass-small`（Liquid Glass - Small，40×40） |

---

## 章节原文（来源 Relay 章节 01-02）

### 01 组件定义

> 针对京东APP内的全部页面结构进行梳理设定，保证一致的页面布局和信息结构，方便用户快速理解适应页面内容。

**内容总览**

- Part.1 通用框架规范：页面基础框架 / 通用组件 / 页面加载 / 头部换肤 / 友好性设计
- Part.2 核心页面框架规范：内容浏览型页面结构 / 效率型页面结构 / 个人中心型页面结构

### 02 通用框架规范 - 元素构成

> 1. 状态栏（必有）
> 2. 顶部导航栏（必有）
> 3. 核心内容（必有）
> 4. 底部导航（可选）
> 5. 悬浮挂件（可选）
