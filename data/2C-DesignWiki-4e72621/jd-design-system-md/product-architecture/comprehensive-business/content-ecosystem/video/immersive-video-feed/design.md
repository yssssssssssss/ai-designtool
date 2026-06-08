---
file: design
level: page
zone: product-architecture
design_dept: comprehensive-business
business: content-ecosystem
sub_business: video
owner_team: 综合业务组
bg: dark-mode
slug: immersive-video-feed
name_zh: 沉浸式视频消费流
status: draft
version: 1.0
relay_source:
  file_id: "1958051135088508929"
  framework: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=1268%3A1994"
  scene_match: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=2019%3A1"
  layout: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=2019%3A2"
  tag: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=584%3A283"
  typography: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=513%3A2089"
  card: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=513%3A2464"
  base_style: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=291%3A5329&node_id=1127%3A392"
  interaction_bar: "https://relay.jd.com/file/design?id=1958051135088508929&page_id=0%3A13090&node_id=0%3A13091"
---

<!--
━━ 状态说明 ━━
归属:综合业务设计部 / 内容生态 / 视频,owner 综合业务组(零售设计团队下属分支)。
体系内首个视频场景 page-doc。来源:上游 JDSP-Design-System 的 design.md,Relay 1958。

· status: draft —— 内含大量沉浸态 / scene 值（immersive 色、icon 36px、文字阴影、
  rgba 安全边距 11pt 等），主稿 tokens.json 当前不册封，待 B4 场景层正式抽取登记后才收口。
· （原 design-md-to-react skill 已于 2026-05-25 删除,见 issue #80;本文件仅作为
  设计规范源,不再作为 react 代码生成的输入。）
━━━━━━━━━━━━
-->

# 沉浸式视频消费流

## Overview（背景 / 目标）
- 这个页面用于承载全屏短视频连续消费，核心目标是提升观看时长、互动率和内容内转化率。
- 重点解决沉浸态下的信息并行问题：在不打断视频主体的前提下，完成互动、关系链触达和商品引流。
- 面向人群为高频刷视频用户、作者粉丝用户和内容场景电商用户。

## Layout（页面结构）
- 首屏 (Top Nav)：必须使用绝对/固定定位（`position: absolute` 或 `position: fixed`），悬浮在视频层上方，背景全透明；结构固定为左侧菜单 Icon、中部 Tab（短剧/关注/好礼/直播/视频，且“视频”为 Active 下划线态）、右侧搜索 Icon。
- 中段 (Video & Info)：视频层必须为底层全屏背景（`width: 100vw; height: 100vh;`）；左下信息区与商品卡必须绝对定位，并始终位于底部输入栏上方，禁止进入普通文档流导致布局下沉。
- 结尾 (Bottom Action)：底部输入栏必须固定在屏幕最底端（`position: fixed; bottom: 0; left: 0; right: 0;`），横跨全宽、深色背景；输入栏上方必须紧贴“合集/剧集”链接条后再进入内容区。

## Components（组件说明）
- `Tag`：挂载标签 `size=md (28px)`，小标签 `size=xs/sm`；`variant` 使用 `neutral/service/light-red`。
- `Button`：商品 CTA 使用 `size=3xs (24px)` 或 `size=2xs (28px)`；主行动 `variant=primary`。
- `Icon`：图标主尺寸 `36px`（⚠️ scene 层尺寸，待 B4），底部功能图标 `16px/20px`。
- `InteractionBar`（右侧互动栏）：组件宽 `50pt`，头像模块总高 `83pt`，动作模块高 `62pt`，音乐按钮模块高 `50pt`。
- `InteractionBar` 头像：头像本体 `42*42px`，`border-radius:100%`，`border: 2px white`；关注按钮 `20*20px`，`#FF0F23`。
- `InteractionBar` 功能图标（4 项）：点赞 / 评论 / 种草 / 转发；底部附音乐/更多按钮（白色圆 `30*30px`）。图标无圆形背景底板，单动作热区 `50*50pt`，可见图标 `36*36px`。
- `InteractionBar` 数据文本：`11pt`、`500 Medium`、`PingFang SC`、`#FFFFFF`。
- `InteractionBar` 阴影：图标与文本统一 `0px 1px 1px rgba(0,0,0,0.2)`。
- `ProductCard`（带货商品卡）：单卡高度固定 `52px`；左图中文右按钮，左侧商品图约 `36*36px`（圆角），右侧按钮紧凑高度（约 `24px`）。
- `ProductCard` 变体：常规 / 到手价+原价 / 历史低价 / 无货 / 多卡引流态，同一紧凑高度体系。
- `BottomInput`（底部输入区）：深灰背景底栏，圆角输入框（placeholder“善语评论，文明发言...”），左 `icon-comment-check`、右 `icon-happy`；上方承载合集链接条。
- `ProductCard` 与 `InteractionBar` 为复合组件，内部仅允许组合原子组件，不允许硬编码样式块。

## Interaction（交互逻辑）
- 主路径：上滑切视频 → 右侧点赞/评论/分享 → 头像关注 → 商品卡购买或查看。
- 关键交互：文案折叠/展开、话题点击、商品卡状态切换、评论输入触发。
- 状态：loading 用暗色骨架；error 用 `Toast` 或阻断 `Modal`；success（点赞/关注/加购）用 `Toast`。

## Visual（视觉规范）
> ⚠️ 下列 immersive / overlay / 阴影 / 11pt 安全边距等多为 **scene 层值**，主稿 tokens.json 未册封，待 B4。

- 主行动色 `#FF0F23` → `{color.brand.primary}`。
- 深色挂载底 `rgba(23,26,38,0.34)` → `{scene.immersive.bg-deep}`（待 B4）。
- 小标签底 `rgba(255,255,255,0.10)` → `{scene.immersive.bg-tag}`（待 B4）。
- 半透黑蒙层 `rgba(0,0,0,0.40)` / `rgba(0,0,0,0.70)` → `{color.neutral.mask.medium}` / `{color.neutral.mask.strong}`。
- 次级说明色 `#828794` → `{color.neutral.text.tertiary}`。
- 字体层级：昵称 `16/20`（⚠️字阶待决）；主文案 `14/18` → `{typography.size.14}`；互动计数 `11/15`（⚠️字阶待决）；输入提示 `12` → `{typography.size.12}`。
- 间距：全局左右安全边距 `11pt`（⚠️ scene 层，主稿无 11；最近 `screen-edge`=8px）；标签/卡片间距 `8pt`/`12pt` → `{spacing.8}`/`{spacing.12}`。
- 商品卡圆角 `6px` → `{radius.base}`，商品图圆角 `4px` → `{radius.s}`。
- 互动区图标与文字阴影 `0px 1px 1px rgba(0,0,0,0.2)`（⚠️ shadow 主稿 TODO）。
- 层级：全屏视频底层；`Top Nav` / `Right Interaction` / `Bottom Action` 绝对/固定定位脱离文档流，`z-index` 高于视频层。

## Notes（补充说明）
- 严禁以 `div + 魔法值` 还原，必须用 `Tag/Button/Icon` 及 token 体系表达。
- 图标资源只允许来自主稿 icon foundation（视频场景图标待 B4 录入），不引其他文档图标规范。
- 后端依赖：互动数据实时接口；商品数据（库存/价格/利益点/按钮文案）接口驱动；文案折叠阈值与话题跳转由服务端字段控制。
