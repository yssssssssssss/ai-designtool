# plus-and-new-channel 治理约定

## 1. 规范优先级

1. 平台基础规范（foundations / horizontal）
2. 部门共享层（`_shared/`）
3. 业务域规范（`new-products/`、`plus-membership/`、`ranking/`）
4. 页面实例规范

## 2. 单一真相源

- Token 仅引用基础规范，不在本目录重复定义
- 跨业务复用组件优先沉淀到 `horizontal/`
- 页面规范中的外部规则统一使用链接引用

## 3. 变更流程

1. 提需求：补业务背景与目标
2. 定位域级文件：先更新 `spec-index.md`
3. 更新页面规范包：按字段补齐
4. 自检：链接可用、命名一致、无重复定义

## 4. 命名与目录约束

- 目录统一使用 kebab-case
- 页面目录名应与业务对象一致
- 每个业务域必须维护 `README.md` 和 `spec-index.md`

## 5. AI 消费约束

- AI 默认先读 `spec-index.md`，再读对应页面目录
- AI 回写时不得覆盖外部规范源，只能补本域文件
- 发现规则冲突时，按“规范优先级”执行