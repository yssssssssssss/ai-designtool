# Token 绑定（plus-and-new-channel）

> 目标：定义业务语义与平台 Token 的映射关系。这里只做“绑定”，不重复定义 Token。

## 使用原则

1. 优先引用 foundations / horizontal 中已存在 Token
2. 新增语义时，先评估是否可复用现有语义
3. 页面规范中仅写语义 Token，不写裸值

## 业务语义 → Token 映射（示例）

| 业务语义 | 推荐 Token | 来源 |
|---|---|---|
| 核心强调色（会员权益） | `color.brand-primary` | foundations/color |
| 主标题文本 | `color.text-primary` | foundations/color |
| 次级说明文本 | `color.text-secondary` | foundations/color |
| 页面背景 | `color.bg-page` | foundations/color |
| 卡片背景 | `color.bg-card` | foundations/color |
| 一级按钮 | `button.primary.*` | horizontal/components-base/button |

## 维护约定

- 变更映射时同步更新相关 `design.md` 或 `visual.md`
- 不允许在业务域内新增同名 Token
- 发现缺失 Token，提到 foundations 侧补齐后再回链

## 待补充

- 新品频道专属语义（如“首发/尝鲜/试用”）
- 榜单频道专属语义（如“榜单权威标识”）