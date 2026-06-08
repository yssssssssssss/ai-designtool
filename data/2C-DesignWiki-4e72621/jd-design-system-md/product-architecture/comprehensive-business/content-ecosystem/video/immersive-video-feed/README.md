---
zone: product-architecture
design_dept: comprehensive-business
business: content-ecosystem
sub_business: video
page: immersive-video-feed
owner_team: 综合业务组
last_updated: 2026-05-22
---

# 沉浸式视频消费流 · Immersive Video Feed

> 全屏短视频连续消费场景。**核心矛盾是"沉浸观看 vs 信息并行"**——视频独占屏幕，互动 / 关系链 / 商品引流必须在不打断主体的前提下叠加完成。归属:综合业务设计部 / 内容生态 / 视频,owner 综合业务组。

---

## 模块清单（按层级，自底向上）

```
沉浸式视频消费流
├── [Layer] 视频层（全屏底层背景，100vw × 100vh）
├── [Module] 顶部导航 Top Nav（悬浮透明：菜单 / Tab / 搜索）
├── [Module] 左下信息区 Bottom-Left Info（昵称 / 文案 / 话题）
├── [Module] 右侧互动栏 InteractionBar（头像关注 / 点赞 / 评论 / 种草 / 转发 / 音乐）
├── [Module] 带货商品卡 ProductCard（紧凑卡，固定 52px）
└── [Module] 底部输入区 BottomInput（合集链接条 + 评论输入栏）
```

---

## 各模块核心要点

### 顶部导航 Top Nav
- 绝对 / 固定定位，悬浮视频层之上，背景全透明
- 左菜单 Icon · 中部 Tab（短剧/关注/好礼/直播/视频）· 右搜索 Icon

### 右侧互动栏 InteractionBar
- 复合组件，组件宽 50pt；图标无圆形底板，直接渲染于视频层上
- 头像关注 / 点赞 / 评论 / 种草 / 转发 + 音乐按钮，单动作热区 50×50pt
- 图标与计数文本统一文字阴影 `0 1px 1px rgba(0,0,0,.2)`

### 带货商品卡 ProductCard
- 复合组件，单卡固定高 52px（左图 · 中标题价格 · 右按钮）
- 变体：常规 / 到手价+原价 / 历史低价 / 无货 / 多卡引流，同一紧凑高度体系

### 底部输入区 BottomInput
- 固定屏幕最底，深色背景；上方紧贴合集 / 剧集链接条

---

## 关键约束

| 约束 | 说明 |
|---|---|
| 层级 | 视频层为底层；Top Nav / InteractionBar / BottomInput 绝对定位脱文档流，z-index 高于视频 |
| 组件化 | 严禁 `div + 魔法值` 还原，必须用 `Tag / Button / Icon` + token 表达 |
| 图标来源 | 仅主稿 icon foundation；视频场景专属图标待 B4 录入 |

---

## 状态完整性

- ✅ 默认（视频与商品数据加载完成）
- ✅ 加载中（暗色骨架）
- ✅ 错误（接口失败用 `Toast` 或阻断 `Modal`）
- ✅ 即时反馈（点赞 / 关注 / 加购用 `Toast`）

---

## 引用

- 设计规范来源：[[design.md]]（Relay 1958 抽取的 page-doc，含完整 Layout / Components / Visual / Interaction）
- ~~代码生成：`design-md-to-react` skill~~ — 2026-05-25 删除(暂不需要,见 issue #80)

---

## 收口状态

`status: draft` —— design.md 内含沉浸态 / scene 值（immersive 色、icon 36px、文字阴影、11pt 安全边距），主稿 `tokens.json` 当前不册封，待 **B4 场景层**正式抽取登记后收口。

## 维护

- **主 owner**：综合业务组（零售设计团队下属分支）
- **review**：DS 维护组
