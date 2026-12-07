---
title: CPT、Taxonomy 与 URL / Rewrite
publish: true
date: 2026-12-07
tags:
  - wordpress
  - acf
  - url
---

最容易绕进去的一组概念：CPT 是文章容器，Taxonomy 是分类体系；**文章 URL 默认不包含 taxonomy 或 term**，两套 URL 规则是分开的。

## CPT 和 Taxonomy 各自是什么

| | CPT | Taxonomy |
| --- | --- | --- |
| 代表 | 一种文章类型 | 一套分类体系，下面是 term |
| 列表页 | CPT Archive：这个类型的全部文章 | Term Archive：某个 term 下的文章 |
| 详情页 | 每篇文章的 Single | 没有自己的详情页 |
| 例子 | `google-ads`、`english` | `demo-topic`、`root-and-affix` |

一篇文章只能有一个 Post Type，但可以挂多个 taxonomy 和多个 term。

## 默认 URL 结构

```text
CPT 归档：
/{cpt-rewrite-slug}/

CPT 单篇：
/{cpt-rewrite-slug}/{post-slug}/

Term 归档：
/{taxonomy-rewrite-slug}/{term-slug}/
```

示例：

```text
/grammar/                       → Grammar Points CPT 全部文章
/grammar/learn-object-clause/   → 一篇 Grammar Points 文章
/grammar-cat/subject-clause/    → Grammar taxonomy 里 subject-clause 这个 term 的列表
```

从 term 列表点击文章，链接仍由文章所属 CPT 生成，不会变成 `grammar-cat/文章slug/`。Term 列表只决定“这里显示哪些文章”，不决定文章自己的 permalink。

## 三个名字别混

| 字段 | 作用 | 影响 URL 吗 |
| --- | --- | --- |
| Label（Plural / Singular） | 后台显示名 | 不会 |
| Post Type Key / Taxonomy Key | 系统内部身份 | 默认会被 rewrite 使用 |
| Rewrite Slug | 前台网址前缀 | 直接影响 |

Label 改成 “Grammar Points”，Key 仍是 `grammar`，Permalink Rewrite 又默认使用 Key，网址就仍然是 `/grammar/...`。

## Slug 是什么

Slug 是 URL 里识别对象的短字符，不是标题。标题可以是中文、空格、大写和标点；slug 小写、无空格，空格通常变成 `-`。

- 只改 Name：slug 默认不变，URL 不变。
- 手动改 Slug：URL 最后一段改变，旧地址可能 404。
- 改 Taxonomy Rewrite：只改前缀，term 自己的 slug 不变。

## Rewrite 不是 Redirect

**Rewrite** 是 WP 内部把 URL 翻译成查询规则：这个地址找的是某篇文章、CPT 归档，还是某个 term 归档；地址栏不变。

**Redirect** 是把访客送到另一个 URL，地址栏会变。关闭 CPT archive 后，系统猜一个相近文章并 301 过去，那是 Redirect；CPT 与 Taxonomy 前缀抢规则造成 404，那是 Rewrite 冲突。

## URL 冲突怎么解

CPT 和 Taxonomy 都用 `/grammar/` 前缀时：

```text
/grammar/某篇文章/        ← CPT 想要
/grammar/subject-clause/ ← Taxonomy 也想要
```

WP 按规则顺序匹配，可能把 term slug 误当成 CPT 文章，结果 404。

通常选一边改 Rewrite Slug，不改内部 Key：

- 改 Taxonomy 前缀为 `grammar-cat`：只影响 term 列表地址，CPT 文章和归档不动。
- 改 CPT 前缀：会影响这个 CPT 所有单篇地址和旧链接，影响面更大。

## Taxonomy 没有根目录归档

WP 默认给 public term 生成 term 归档 URL，但不自动生成“整个 taxonomy 下所有文章”的根目录列表。想要 `/grammar/` 这类导航页，需要自己做 Page 或自定义查询；它不是默认的 Taxonomy Archive。

## 相关笔记

- [[acf-cpt-taxonomy|ACF、CPT 与分类法：谁定义结构]]
- [[template-hierarchy|模板层级与 Add Template 行为]]
