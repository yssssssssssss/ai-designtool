# 新品域母版（_frame）

> 目标：统一 `new-products/pages/*` 的页面母版，降低重复搭建。

## 母版结构

1. 频道头部（主题、活动、身份入口）
2. 导航与切换区（Tab / 二级分类）
3. 主楼层区（核心商品楼层、运营楼层）
4. 商品流区（Feeds / 瀑布流）
5. 补充承接区（规则说明、相关频道导流）

## 结构约束

- Tab 切换规则由页面 `interaction.md` 承接
- 楼层顺序差异在页面 `design.md` 声明
- 视觉差异不改母版，仅在页面 `visual.md` 标注

## 适用范围

- `pages/main-channel/`
- `pages/novelty-market/`
- `pages/trial/`
- `pages/super-star/`
- `pages/gift-new/`