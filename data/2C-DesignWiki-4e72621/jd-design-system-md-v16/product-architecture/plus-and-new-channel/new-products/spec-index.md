# new-products 规范索引（spec-index）

> 用途：提供“人+AI”统一检索入口，明确先读什么、后读什么。

## 1. 推荐读取顺序

1. `domain.md`（理解业务目标与边界）
2. `scene-to-layout-map.md`（按场景选结构）
3. `_frame.md`（读取新品域共用母版）
4. 页面目录 `pages/*/README.md`（确认页面定位）
5. 页面目录 `pages/*/design.md`（读取模块与差异）
6. 需要时再读 `visual.md` / `interaction.md` / `ai-schema.md`

## 2. 页面索引

- `pages/main-channel/`：新品主频道（核心入口）
- `pages/novelty-market/`：新奇集市
- `pages/trial/`：试用领取
- `pages/super-star/`：超级明星
- `pages/gift-new/`：送礼新品

## 3. 共用规则引用

- 频道骨架：`../_shared/frame-channel.md`
- Token 绑定：`../_shared/tokens-binding.md`
- AI 规则：`../_shared/ai-rules.md`

## 4. 回写落点约定

- 结构变更优先写入页面 `pages/*/design.md`
- 视觉策略写入页面 `pages/*/visual.md`（若无则后补）
- 场景路由规则变更需同步更新 `scene-to-layout-map.md`

## 5. 当前状态

- 域级四件套：已建立
- 页面规范包：从 `pages/main-channel/` 启动
- 组件共性抽取：沉淀到 `components/` 与 `_frame.md`