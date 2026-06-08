---
zone: product-architecture
last_updated: 2026-05-22
---

# 🏗 组织架构 · Organizational Architecture

> **业务线设计师的主战场**。本 Zone 按**设计部门**组织:设计部门 → 业务 → 页面 / 场景,层层往下,与京东设计组织架构对齐。
>
> 重要:**业务组件不在本 Zone**。ProductCard / CartItem 等业务组件跨业务复用,无单一业务能认领,属横向专项 —— 见 [[../horizontal/components-business/README.md]]。foundations(原子组件 / Token)在 Zone 2。

---

## 为什么按设计部门组织

本 wiki 的贡献者是设计师,导航口径应是"我在哪个设计部门",而不是产品 BG。每个设计部门是组织单元;一个业务页面 / 场景由某设计部门下的业务团队认领。这一层就是组织,不再混入"页面"这种内容维度。

```mermaid
flowchart TB
    A[Zone 2 Foundations<br>原子组件 / Token 全公司共用] --> B[Zone 5 Horizontal<br>components-business 业务组件专项]
    B --> C[Zone 4 组织架构<br>设计部门 → 业务 → 页面 / 场景<br>引用业务组件]
```

---

## 设计部门目录(13)

| 设计部门 | slug | 文档 |
|---|---|---|
| 搜推与基础产品设计部 | `search-recommend-foundation` | (待录入) |
| 黄流导购设计部 | `mainstream-shopping` | (待录入) |
| 平台交易设计部 | `platform-transaction` | (待录入) |
| AI 核心产品设计部 | `ai-core` | (待录入) |
| 综合业务设计部 | `comprehensive-business` | [[comprehensive-business/README.md]] |
| PLUS 与新品频道设计部 | `plus-and-new-channels` | (待录入) |
| 低价频道设计部 | `value-channel` | (待录入) |
| 本地生活服务设计部 | `local-life` | (待录入) |
| 品牌与营销设计部 | `brand-and-marketing` | (待录入) |
| 平台产品设计部 | `platform-product` | (待录入) |
| 商家产品设计部 | `merchant-product` | (待录入) |
| 营销与数据设计部 | `marketing-and-data` | (待录入) |
| 用户研究部 | `user-research` | (待录入) |

> 13 部门英文 slug 全部已定(见 issue #79 / 2026-05-25 落定)。当前仅 `comprehensive-business`(综合业务设计部)已开始录入业务,其余部门首次录入时按上表 slug 创建目录。设计组若对某个 slug 命名有不同意见,改一次到位。

### Slug 命名风格约定

后续新部门 / 子目录 slug 按以下 4 条:

1. **kebab-case** — 与 `comprehensive-business` 一致
2. **不带 design / dept / department suffix** — 已知是部门目录,suffix 冗余
3. **复合词用 `and` 连接**(如 `plus-and-new-channels`)— 不用 `-with-` 也不用驼峰
4. **避免英文歧义词** — value 替 low-price(后者带贬义)/ mainstream 替 huangliu(对外可读)

---

## 标准目录(设计部门 → 业务 → 页面)

```
{设计部门}/                        # 设计部门(如 comprehensive-business)
├── README.md                     # 部门介绍 + 业务清单
└── {业务}/                        # 业务(如 content-ecosystem 内容生态)
    └── {子业务}/                   # 子业务(如 video 视频),可按需多层
        └── {页面}/                 # 页面 / 场景
            ├── README.md          # 页面定位 + 模块清单
            └── design.md          # 设计规范(如有 Relay 抽取稿)
```

示例:`comprehensive-business/content-ecosystem/video/immersive-video-feed/`

> **纯按组织 + 业务层层往下**,层数按业务实际深度而定,不设 `pages/` 这类内容维度的平行目录。
> 业务组件不在本 Zone —— 收口为横向专项 [[../horizontal/components-business/README.md]],业务只引用。

---

## 跨部门协作

| 场景 | 处理方式 |
|---|---|
| 业务组件多部门复用(ProductCard 等) | 进 [[../horizontal/components-business/README.md]],各部门变体在其下分小节 |
| 跨部门体验冲突 | 上 [[../horizontal/governance/README.md]] 评审 |
| 一个部门的规则被另一部门借用 | 引用,不复制 |

---

## 维护责任

- **页面 / 场景 owner**:该设计部门下负责该业务的设计师 + PM
- **部门目录 owner**:该设计部门
- **跨部门引用 review**:DS 维护组 + 双方业务方
