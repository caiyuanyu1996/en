---
title: 记笔记和发布的流程
publish: true
date: 2026-12-03
tags:
  - meta
---

这篇既是正式的第 10 篇笔记，也是"下一篇该怎么写"的说明书。以后忘了流程，回到这一页就行。

## 三件事，各管一段

1. **Obsidian 负责写**。库就是 `E:\notes-site\content`，每篇笔记都是普通 Markdown 文件，双链直接写 `[[笔记名]]`。
2. **GitHub 负责存和建站**。Obsidian Git 插件每 10 分钟做一次 commit + pull + push；推送一进仓库，GitHub Actions 就跑 Quartz 构建。
3. **域名负责对外**。构建产物发到 GitHub Pages，`notes.caiyuanyu.cc` 一到两分钟后就是新的。

## 发布开关只有一行

文件顶部 frontmatter 里有 `publish: true` 才发布出去；不写、或写 `false`，就只留在本地，网站上搜不到。所以草稿可以放心扔在库里，不需要另开文件夹藏。

```yaml
---
title: 标题
publish: true
date: 2026-12-03
---
```

## 双链是这样长出网的

正文里写 `[[seo-how-it-works]]`，Quartz 会渲染成一条可点的链接；被指向的那一页底部会自动多出「反向链接」，指回这一篇。右上角的关系图也会跟着长出一条新边。**不需要手动维护目录**，链接写多了，结构自己就浮出来。

## 日常动作其实只有一个

打开 Obsidian 写，写完关掉。剩下的同步和构建是后台在跑。要立刻生效，就在 Obsidian 里执行 `Ctrl+P` → `Git: Commit-and-sync`，然后等一两分钟刷新网页。

## 结构上的约定

- 一个主题一个文件夹：`ads/`、`tech/`、`meta/`，别把所有笔记堆在根目录。
- 主题入口写成 MOC（Map of Content），比如 [[google-ads-moc|Google Ads 知识地图]]，把散篇串成一条线。
- 文件名用英文短横线，标题写在 frontmatter 里，中文标题不影响 URL 稳定性。
