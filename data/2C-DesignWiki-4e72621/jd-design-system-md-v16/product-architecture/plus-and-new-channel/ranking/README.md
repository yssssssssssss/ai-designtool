# ranking（榜单业务域）

> 目标：沉淀榜单频道规范，支持金榜/频道/矩阵/真榜等场景快速复用。

## 页面范围（pages）

- `pages/jd-gold-list/`：京东金榜
- `pages/ranking-channel/`：榜单频道
- `pages/ranking-matrix/`：榜单矩阵页
- `pages/jd-real-list/`：京东真榜

## 本域必读文件

1. `domain.md`
2. `spec-index.md`
3. `scene-to-layout-map.md`
4. `_frame.md`

## 结构约定

- `components/`：榜单域内复用组件（榜单商卡、榜单楼层等）
- `pages/`：页面实例层
- 回写前先读 `spec-index.md`，再进入具体页面目录