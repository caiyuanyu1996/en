---
title: 模板层级与 Add Template 行为
publish: true
date: 2026-12-07
tags:
  - wordpress
  - fse
  - template
---

FSE 里选模板的规则只有一条：**从范围最具体的模板开始找，找到第一个存在的就用，找不到再退到下一层。** 模板没有开关，存在并保存就接管自己负责的范围；删除或 Reset 后，页面自动退回下一层。

## 三条模板链

### CPT 单篇文章

```text
single-{cpt}-{post-slug}
→ single-{cpt}
→ single
→ index
```

### CPT 总归档

```text
archive-{cpt}
→ archive
→ index
```

### Taxonomy / Term 归档

```text
taxonomy-{tax}-{term}
→ taxonomy-{tax}
→ taxonomy
→ archive
→ index
```

“通用”和“专用”是相对说法：`single-{cpt}` 对这个 CPT 是专用，对具体文章又是通用层；更小范围是某一篇文章的专用模板。

## 哪些模板默认有，哪些要自己建

主题通常只预置基础兜底：`index`、`single`、`archive`、`page` 等。针对某个 CPT、Taxonomy、term 或单篇文章的模板，默认不自动生成；不建也不会坏，页面由下一层兜底显示。

## Add Template 三种结果

| 情况 | 系统行为 |
| --- | --- |
| 通用模板不存在 | 直接创建这一级通用模板，可能给起始 Pattern，也可能进入空白编辑器 |
| 通用模板已存在，但还能细分（Single / Taxonomy） | 列出文章或 term，让你选一个具体对象，创建更小范围的专用模板 |
| 通用模板已存在，且不能再细分（CPT Archive） | 这个入口不再显示 |

CPT Archive 只有一个层级，建好后入口消失；`Single item` 还能落到某一篇文章，`X Archives` 还能落到某一个 term，所以入口会保留。候选数量由当前 CPT / Taxonomy / 插件结构决定，不会随模板总数膨胀成无限清单。

## 覆盖、另存为与恢复

- 编辑保存不是“另存为”，而是把数据库里的自定义版盖在主题文件底版上；主题文件本身不被改写。
- 想恢复出厂：模板卡片菜单里的 **Clear customizations / Reset**。
- 模板没有草稿状态，**保存即上线**。空白模板尤其不要随手 Save，否则对应范围的页面可能直接白页。
- 大改前先在编辑器里全选复制一份内容到本地，再动手。

## 怎么判断模板类型：看 slug，不看冒号

标题里的冒号只是默认命名习惯，不是技术标识。`Archive: English` 是 CPT Archive，`Grammar: Subject Clause` 虽然带冒号，但它是具体 term 的 Taxonomy 模板。最可靠的判断：

```text
archive-*      → CPT Archive
single-*       → CPT 单篇文章
taxonomy-*     → Taxonomy / Term 归档
```

编辑器地址栏里的 `wp_template/twentytwentyfive/...` slug 最准确。

## 相关笔记

- [[archive-swap-loop-item|归档模板：把循环项换成自己的卡片]]
- [[query-loop-native-vs-cbb|原生 Query Loop 与 CBB 版]]
- [[post-type-taxonomy-url|CPT、Taxonomy 与 URL / Rewrite]]
