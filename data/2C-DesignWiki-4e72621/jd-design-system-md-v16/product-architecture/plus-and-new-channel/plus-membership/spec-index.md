# plus-membership 规范索引（spec-index）

> 用途：统一 PLUS 会员业务域检索入口与回写顺序。

## 1. 推荐读取顺序

1. `domain.md`（理解会员业务与边界）
2. `scene-to-layout-map.md`（按会员状态选布局）
3. 页面目录 `pages/*/README.md`
4. 页面目录 `pages/*/design.md`
5. 需要时再读 `visual.md` / `interaction.md` / `ai-schema.md`

## 2. 页面索引

- `pages/plus-home/`：会员主页面（优先建设）
- `pages/plus-life-service/`：会员生活服务页
- `pages/plus-benefits/`：会员权益页

## 3. 共用规则引用

- 频道骨架：`../_shared/frame-channel.md`
- Token 绑定：`../_shared/tokens-binding.md`
- AI 规则：`../_shared/ai-rules.md`

## 4. 回写落点约定

- 会员状态差异优先写入页面 `pages/*/design.md`
- 权益视觉分层写入 `pages/*/visual.md`（无则后补）
- 状态切换规则写入 `pages/*/interaction.md`

## 5. 当前状态

- 域级四件套：已建立
- 页面规范包：从 `pages/plus-home/` 启动
- 会员状态映射：已在 `scene-to-layout-map.md` 建立基础版