# Modal 业务皮肤映射（skins）

> 作用：在统一弹窗骨架下，按业务域切换图像与品牌语义色。

## 1. new-products 皮肤

- 场景图像：新品首发/试用/送礼插图
- 主按钮语义：`brand-new-products-primary`
- 次按钮语义：`text-secondary`
- 典型场景：上新提醒、试用报名、礼赠推荐

## 2. plus-membership 皮肤

- 场景图像：会员权益/续费价值插图
- 主按钮语义：`brand-plus-primary`
- 次按钮语义：`text-secondary`
- 典型场景：开卡引导、续费提醒、权益领取

## 3. ranking 皮肤

- 场景图像：榜单权威/冲榜活动插图
- 主按钮语义：`brand-ranking-primary`
- 次按钮语义：`text-secondary`
- 典型场景：榜单规则提示、活动冲榜引导

## 4. 约束

- 不改 `base.md` 的结构与交互规则
- 色值只引用 token 语义，不写裸色值
- 图像资源命名遵循 `modal-{domain}-{scene}.ext`

## 5. 落地方式

页面 `design.md` 只声明：

- 使用哪一套皮肤
- 图像资源标识
- 主/次按钮语义 token