# ranking 规范索引（spec-index）

> 用途：统一榜单业务域的检索入口与回写顺序。

## 1. 推荐读取顺序

1. `domain.md`（理解榜单目标与边界）
2. `scene-to-layout-map.md`（按场景选布局）
3. `_frame.md`（读取榜单共用骨架）
4. 页面目录 `pages/*/README.md`
5. 页面目录 `pages/*/design.md`

## 2. 页面索引

- `pages/jd-gold-list/`：京东金榜（优先建设）
- `pages/ranking-channel/`：榜单频道
- `pages/ranking-matrix/`：榜单矩阵页
- `pages/jd-real-list/`：京东真榜

## 3. 共用规则引用

- 榜单骨架：`../_shared/frame-list.md`
- Token 绑定：`../_shared/tokens-binding.md`
- AI 规则：`../_shared/ai-rules.md`

## 4. 回写落点约定

- 结构规则写入页面 `pages/*/design.md`
- 榜单口径说明写入页面 `pages/*/README.md` 或 `pages/*/content.md`
- 多榜单轻差异场景，后收敛到 `components/` 或 `instances.md`

## 5. 当前状态

- 域级四件套：已建立
- 页面规范包：从 `pages/jd-gold-list/` 启动