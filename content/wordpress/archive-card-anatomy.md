---
title: 归档卡片解剖：动态文章卡与静态入口卡
publish: true
date: 2026-12-07
tags:
  - wordpress
  - fse
  - cbb
  - mfb
---

布局练习最容易先混两种卡片：**动态文章卡片**由 Query Loop 逐篇渲染，**静态入口卡片**是手写的分类入口。两者外观可以一样，但数据来源完全不同。

## 两种卡片对照

| | 动态文章卡片 | 静态 CPT 入口卡片 |
| --- | --- | --- |
| 出现位置 | CPT Archive、Taxonomy Archive、相关推荐 | 首页、导航式分类入口 |
| 数据来源 | Query Loop 当前递入的 Post | 手写文案、图片、链接 |
| 要不要 MFB | 要，读当前文章的 ACF 字段 | 不要，这里没有文章上下文 |
| 数量 | 随文章自动增减 | 手动维护固定数量 |
| 推荐容器 | 一张卡片零件，放进 Post Template | CBB Repeater 的 item |

## 动态卡片结构

```text
Query Loop（inherit: true）
└─ Post Template
   └─ 一张卡片
      ├─ 图片 / 标题 / 分类 / 日期（核心块）
      ├─ MFB：attribute
      ├─ MFB：description
      └─ MFB：data_link
```

Query Loop 拿到几篇文章，就把这张卡片渲染几次。只设计一张，不要用 Repeater 手动复制 N 份文章卡；Repeater 不会随新文章发布自动增加。

## 工具分工

- **CBB**：卡片外壳、间距、边框、圆角、图片比例、桌面 / 手机断点。
- **核心块**：标题、特色图、分类、日期、正文等 WP 原生数据。
- **MFB**：读取当前 Post 或 Term 的 ACF 字段。
- **Query Loop**：在列表页把“当前文章”递给卡片。

Taxonomy Archive 里要分清两种上下文：

```text
Term 头部：MFB 读当前 Term
文章卡片：MFB 读当前 Post
```

## MFB 绑定的是字段名，不是 CPT

动态 Post 卡片里的 MFB 配置是“读取当前 Post 的某个 Field Name”，没有写死某篇文章，也没有写死 CPT。放到另一个 CPT 的 Archive 里，它仍然读当前文章的同名字段。

跨模板能不能整卡共用，只看字段结构：

- **字段相同**：标题、图片、`description`、`data_link` 等一致，整张卡片可以共用。
- **字段不同**：English 的 `ipa / breakdown / meaning_cn` 与 Google Ads 的 `attribute / description / data_link` 不同，不要硬共用 MFB 配置；可以共用 CBB 外壳，替换字段区。

找不到对应字段时，MFB 会显示空，不会自动切换成另一个字段名。

## Repeater 与 Variation 别混

- **Repeater item**：同一个块内部的重复项，适合 6 个结构相同的静态入口。
- **Variation**：同一个块的预设变体，比如深色版、浅色版；不是“把同一卡片复制成 6 个入口”。

## 首页入口为什么不放 MFB

6 个 CPT 入口显示类别名、简介、图标、链接。ACF Location Rule 不能把字段挂到 Post Type 本身；入口卡片背后也没有 Post 或 Term 上下文，所以没有字段可读。标题、简介、图标、链接静态填即可。

## 复用零件

一张已经调好的卡片，可以做成 Synced Pattern 或 CBB Custom Block，再插入其他模板的 Post Template。放入后必须先验证：**MFB 是否仍然正确继承 Query Loop 的当前文章上下文**，字段相同再批量推广。

## 最小练习顺序

1. 先在一个 Archive 里把动态卡片字段读对：不同卡片显示各自值。
2. 再做桌面 3 列、手机 1 列的响应式。
3. 最后才考虑手机 Carousel 或跨模板复用。

不要第一把同时挑战动态上下文、响应式和轮播。

## 相关笔记

- [[mfb-cbb-layering|ACF / MFB / CBB 的三层分工]]
- [[archive-swap-loop-item|归档模板：把循环项换成自己的卡片]]
- [[query-loop-native-vs-cbb|原生 Query Loop 与 CBB 版]]
