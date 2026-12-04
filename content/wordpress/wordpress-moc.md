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

## 渲染链路

- [[mfb-cbb-layering|ACF / MFB / CBB 的三层分工]] —— 一个字段怎么变成一张卡片
- [[query-loop-native-vs-cbb|原生 Query Loop 与 CBB 版]] —— 归档页为什么必须 inherit

## 模板与排版

- [[fse-block-json-pitfalls|手写区块 JSON 的四个坑]] —— 背景色、属性顺序、contentSize
- [[max-mega-menu-ops|Max Mega Menu 的维护与急救]] —— 样式丢失、菜单排序改层级

## 方法

- [[build-order|先把数据模型定下来]] —— 为什么首页先行必然反复推翻
