---
file: design
bundle: page-doc
level: page
bg: horizontal
slug: typography
name_zh: "品牌与营销设计部 · 字体规范"
name_en: "Brand & Marketing · Typography Guideline"

owner: "@xushui2018"
contributors: []
status: draft
version: "0.1"
last_synced: "2026-05-28"

# skill 自动推断的字段。如不对,请改 frontmatter + mv 文件夹后告知。
# ⚠️ page-doc 模式:本文件是 index,详细规范拆到 spec.md / variants.md / behaviors.md。
# ⚠️ 本规范跨版本生效:同时录入 V15 与 V16 两套 product-architecture
auto_detected:
  level: page                # ⚠️ fallback: 节点名「字体」未含"页面/流程",由 page-doc 阈值 + 文档自报 GUIDELINE 推断
  bg: horizontal             # ⚠️ fallback: file_id 2059875217240489986 不在 profiles/jd-v16/bg-mapping.json,业务线规范跨多 BG 取 horizontal
  slug: "typography"
  page_doc: true             # h=10265 > 3000 ✓ / 子 FRAME 章节 3 项 ≥2 ✓ / nodeCount=456 > 300 ✓

# 同一份业务线规范同时录入 V15 与 V16 两套 product-architecture
# V15 ↔ V16 互链(相对路径)
sibling_version: ../../../../jd-design-system-md-v16/product-architecture/brand-and-marketing/campaign-system/typography/design.md

relay_source:
  file_id: "2059875217240489986"
  page_id: "0:2"
  node_id: "6:18"            # canvas 唯一子 frame,1960×10265
  node_name: "字体"
  node_type: FRAME
  bounds: { w: 1960, h: 10265 }
  url: "https://relay.jd.com/file/design?id=2059875217240489986&page_id=0:2&node_id=6:18"
  doc_self_id: "JD APP 15.0 GUIDELINE / Campaign-System"
  owner_team: "设计与用研 - 品牌营销与营销设计部"

bundle_files:
  - design.md       # 本文件,index + frontmatter (含 relay_source 单点存储) + 章节链接
  - spec.md         # 视觉规范:字族清单 / 字阶梯度 / 行高规则
  - variants.md     # 字族 × 字阶 × 字重 × 应用场景 各维度变体
  - behaviors.md    # 应用原则 / 价格规则 / 倒计时规则 / 多端适配
  - ai-schema.yaml  # 机器可读 schema(字族 / 字阶 / 价格缩放规则 / 行高规则)
  - CHANGELOG.md    # 跨 bundle 变更记录

references:
  uses_components: []

used_by: []
---

# 品牌与营销设计部 · 字体规范 · Brand & Marketing · Typography Guideline

> 本规范同时录入 V15 / V16 两套 product-architecture(业务线 GUIDELINE 跨版本生效)
>
> 自动同步 2026-05-28 · skill v1.0.1 (page-doc bundle) · Relay [`6:18`](https://relay.jd.com/file/design?id=2059875217240489986&page_id=0:2&node_id=6:18)

## 这是 page-doc bundle

本组件来自 Relay page-doc 节点(高 10265px,3 大章节),内容超出单 md 承载量,已按 v0.5.1 multi-md bundle 模板拆分为 **6 份**:

| 文件 | 内容 | Relay 章节来源 | spec-page 7 章节(`sec-N`) |
|---|---|---|---|
| **[spec.md](./spec.md)** | 视觉规范:字族 / 字阶梯度 / 行高规则 | 章节 01 字体类型 / 章节 02 字体属性 | 4 结构 / 5 布局 |
| **[variants.md](./variants.md)** | 字族 × 字阶 × 字重 × 应用场景 各维度变体 | 章节 02 字体属性 | 3 类型 |
| **[behaviors.md](./behaviors.md)** | 应用原则 / 价格规则 / 倒计时规则 / 多端适配 | 章节 01 字体类型 / 章节 02 价格倒计时 / 章节 03 行高间距 | 2 行为准则 / 6 正反案例 / 7 典型场景 |
| **[ai-schema.yaml](./ai-schema.yaml)** | 机器可读 schema(字族枚举 / 字阶梯度 / 价格缩放规则 / 行高规则) | 章节 01-03 抽取 | — (跨章节) |
| **[CHANGELOG.md](./CHANGELOG.md)** | 跨 bundle 变更记录 | — | — |
| **design.md**(本文件) | frontmatter(含 relay_source 单点存储)/ Relay 章节大纲 / 链接索引 / `## 一句话定义` | — | 1 定义 |

## 一句话定义

品牌与营销设计部「大促 / Campaign-System」场景下的字体使用规范:把字体分为 **系统实现** 与 **视觉切图配置** 两类,定义 4 个字族(PingFang SC / 方正兰亭黑简体 / 京东朗正体 / 京东正黑 V2.3)在大促场景的字阶梯度、字重选择、价格符号缩放与行高换算规则。

## Relay 原稿章节大纲

| # | 标题(frame name)| 节点 ID(frame name)| 高度 | 内容要点 | bundle 落点 | 对应 spec-page 章节 # |
|---|---|---|---|---|---|---|
| 0 | 设计系统文档头部 | `6:446`(INSTANCE)| 260 | panda 装饰图,V15 已有头部资产复用 | (不录入,头部装饰) | — |
| 1 | 字体类型 | `6:20`(frame name 「字体类型」)| 1124 | 系统实现字体 vs 视觉切图配置字体 二分;4 字族介绍 + 京东版权中心链接 | spec.md §字体类型 / variants.md §概览 | sec-3 类型 |
| 2 | 字阶字重 | `6:30`(frame name 「字阶字重」,渲染标题「字体属性」)| 7512 | PingFang SC 10 阶字阶梯度;方正兰亭黑简体应用说明;京东朗正体 logo / 品牌识别场景;京东正黑 V2.3 价格 5 阶 + 倒计时 2 类 | spec.md §字阶梯度 / variants.md §详细 / behaviors.md §价格 + §倒计时 / ai-schema.yaml §sizes_* | sec-3 类型 / sec-5 布局 |
| 3 | 字体类型 ⚠️ 与章节 1 同名(frame name 「字体类型」,内容实为行高间距)| `6:384`(frame name 「字体类型」)| 851 | 单行文本用字体行高,多行文本用 字体×1.5 倍行高,遇奇数 −3;通天塔换算附说明(渲染文本「行高间距」,frame ID 落锚区分)| spec.md §行高规则 / behaviors.md §行高规则 | sec-5 布局 |

## 关联

- 此组件归属:`level: page`(page-doc bundle),`bg: horizontal`(业务线规范跨多 BG)
- V16 Foundation 引用:见 [spec.md](./spec.md) 的 `references.uses_tokens`
- 父级页面:(业务线 GUIDELINE,无父级)
- 跨版本镜像:[V16 sibling](../../../../jd-design-system-md-v16/product-architecture/brand-and-marketing/campaign-system/typography/design.md)

## 变更记录

见 [CHANGELOG.md](./CHANGELOG.md)(v0.5.1:跨 bundle 变更记录搬到独立文件,design.md 保持薄 index 形态)。

---

## 本次自动同步发现的待办

- ⚠️ **`6:384` frame name 与渲染文本不符**:Relay frame name 写「字体类型」(与章节 1 重名),实际章节标题渲染显示「行高间距」。bundle 内章节 ID 以 frame ID 落锚(`6:384`),章节标题以渲染文本为准
- ⚠️ **Relay 原稿 Semibold 与 Medium 同标 500**:稿件内部存在矛盾,如实复刻(spec.md 字阶表 / variants.md 字重列 / ai-schema.yaml `default_weight: semibold_500`),不做"待澄清"催办
- ⚠️ **100+ 文本 node `name` 全叫「推流地址」**:历史草稿残留,所有文本内容以 `get_screenshot` 渲染为准,`text-pattern-rules.md` 5 类 bucket 启发式失效;behaviors.md `## Donts` 段保留 TODO,等设计师补
- ⚠️ **章节归属用几何 y 坐标判定**,不信 `text.chapter` 字段(name 漂移导致 classifier 失效)
- ⚠️ **preview.png SCALE=0.25**:节点 1960×10265,SCALE=1 / 0.5 base64 超 MCP 单 call token 上限,只能降 0.25 出 490×2567;高清原图回 Relay 看
- ℹ️ **bg = horizontal 走 fallback**:`profiles/jd-v16/bg-mapping.json` 未收 file_id 2059875217240489986,业务线规范跨多 BG 取通用
- ℹ️ **`design_dept` slug = brand-and-marketing**:V15 product-architecture/README.md authoritative;V16 `profiles/jd-v16/controlled-vocab.json` 当前漏收(列的是 `intelligent-marketing`),已记 follow-up issue 不阻塞本次
- ℹ️ **owner = @xushui2018**:skill 跑稿者占位,品牌营销线接手后改
- ℹ️ **切图复用**:1 处切图(panda 头部 `6:446;6:9`,548×240)是 V15 已有 instance 资产,不重复登记 `_assets-cdn.md`
