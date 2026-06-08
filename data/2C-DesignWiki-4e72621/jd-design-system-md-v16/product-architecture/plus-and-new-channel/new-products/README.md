# new-products（新品业务域）

> 目标：沉淀新品频道规范，支持“场景检索 → 页面回写 → 结构复用”。

## 页面范围（pages）

- `pages/main-channel/`：新品主频道（核心）
- `pages/novelty-market/`：新奇集市
- `pages/trial/`：试用领取
- `pages/super-star/`：超级明星
- `pages/gift-new/`：送礼新品

## 本域必读文件

1. `domain.md`：业务目标与边界
2. `spec-index.md`：检索入口与读取顺序
3. `scene-to-layout-map.md`：场景到布局映射
4. `_frame.md`：新品域共用页面母版

## 结构约定

- `components/`：新品域内复用组件（商卡、楼层、Tab、Feeds）
- `pages/`：页面实例层
- 回写前先读 `spec-index.md`，再进入页面目录