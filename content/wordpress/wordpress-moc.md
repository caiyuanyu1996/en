---
title: WordPress 知识地图
publish: true
date: 2026-12-04
tags:
  - wordpress
  - moc
---

caiyuanyu.cc 这个站从手搓 Gutenberg 区块搭首页，到现在能稳定维护，中间踩的坑基本都收在这里。**建议按"先数据、后模板、再首页"的顺序读**，顺序错了会重复踩我踩过的坑。

## 内容模型

- [[acf-cpt-taxonomy|ACF、CPT 与分类法]] —— 谁定义结构，哪些能改、哪个必须回后台点
- [[post-type-taxonomy-url|CPT、Taxonomy 与 URL / Rewrite]] —— 两套独立网址、Slug、撞名怎么解

## 渲染链路

- [[mfb-cbb-layering|ACF / MFB / CBB 的三层分工]] —— 一个字段怎么变成一张卡片
- [[query-loop-native-vs-cbb|原生 Query Loop 与 CBB 版]] —— 归档页为什么必须 inherit
- [[archive-card-anatomy|归档卡片解剖：动态文章卡与静态入口卡]] —— Repeater、Variation、MFB 上下文怎么选

## 模板与排版

- [[fse-block-json-pitfalls|手写区块 JSON 的四个坑]] —— 背景色、属性顺序、contentSize
- [[template-hierarchy|模板层级与 Add Template 行为]] —— 兜底链、专用模板、覆盖与 Reset
- [[archive-swap-loop-item|归档模板换卡片]] —— 只动循环项，别动 inherit
- [[max-mega-menu-ops|Max Mega Menu 的维护与急救]] —— 样式丢失、菜单排序改层级

## 实例

- [[word-root-card|词根卡：一套字段做三种尺寸]] —— 从字段到 CBB 母体的完整例子
- [[pattern-practice|Pattern 练习册：23 个版式怎么练]] —— 卡壳时先练手，别先想架构

## 方法

- [[build-order|先把数据模型定下来]] —— 为什么首页先行必然反复推翻
