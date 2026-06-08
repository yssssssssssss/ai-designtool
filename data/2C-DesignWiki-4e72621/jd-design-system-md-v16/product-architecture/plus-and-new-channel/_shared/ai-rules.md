# AI 调用规则（plus-and-new-channel）

> 目标：让 AI 在本部门子域内稳定检索、稳定回写、避免越权改动。

## 默认读取顺序

1. 业务域 `spec-index.md`
2. 业务域 `scene-to-layout-map.md`
3. 页面目录 `README.md`
4. 页面目录 `design.md`
5. 需要时再读 `visual.md` / `interaction.md` / `ai-schema.md`

## 生成顺序

1. 先确定页面场景与目标
2. 套用 `_shared/frame-channel.md` 或 `_shared/frame-list.md`
3. 回写页面结构（模块、状态、差异）
4. 绑定 `_shared/tokens-binding.md` 中的语义 Token

## 回写约束

- 仅修改当前业务域和页面目录
- 不在业务域内新增基础 Token 定义
- 不复制外部规范内容，只保留链接引用
- 无法定位规范时，先补 `spec-index.md` 再生成

## 质量检查清单

- 是否按读取顺序取数
- 是否存在重复定义
- 是否标记页面差异点
- 是否保留来源链接（Token/基础规范/AI机制）