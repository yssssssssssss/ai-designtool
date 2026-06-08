# 榜单/列表页通用骨架（frame-list）

> 目标：统一 ranking 场景下的结构表达，提升 AI 生成一致性。

## 标准结构

1. 头部信息区（榜单名称 / 时间维度 / 规则入口）
2. 筛选与切换区（类目、区域、排序）
3. 主列表区（榜单卡片 / 排名标识 / 核心指标）
4. 补充说明区（榜单口径 / 数据来源）
5. 底部承接区（相关榜单推荐）

## 结构约束

- 排名信息必须与卡片信息同层展示
- 规则说明需可追溯到口径文档
- 页面差异仅在页面目录文件描述，不改通用骨架

## 适用范围

- `ranking/pages/jd-gold-list/`
- `ranking/pages/ranking-channel/`
- `ranking/pages/ranking-matrix/`
- `ranking/pages/jd-real-list/`

## 待补充

- 榜单矩阵页与单榜页的差异骨架