# PLUS 与新品频道设计部（plus-and-new-channel）

> 目标：建设“人可读、AI可用、组织可管”的部门级规范子域。

## 目录导航

- `_shared/`：跨业务共享规则与组件基类
- `_skills/`：部门级 AI 生成与审核能力
- `new-products/`：新品业务域
- `plus-membership/`：PLUS 会员业务域
- `ranking/`：榜单业务域

## 建设优先级

1. 先稳 `_shared/`（token、骨架、AI规则）
2. 再建 `_skills/`（生成与审核能力）
3. 并行推进三大业务域四件套
4. 最后补齐 `pages/` 下页面规范包

## 域内标准层次

每个业务域建议统一为：

- `README.md` / `domain.md` / `spec-index.md` / `scene-to-layout-map.md`
- `components/`（域内复用组件）
- `pages/`（页面实例层）

## Owner 约定

- 结构治理：部门 owner
- 域内容维护：各业务域 owner
- 回写执行：遵循 `_shared/ai-rules.md`