---
title: 事件标签（event tag）
publish: true
aliases:
  - event tag
  - 事件代码
tags:
  - ads
  - tracking
---
老的 conversion tag 要逐个换成 event tag。换的时候有三条硬要求：

1. 每个 legacy conversion tag 都要被对应的 event tag **替换掉**
2. 替换完成后**必须移除老标签**，否则会重复计数
3. event tag 放在要跟踪的页面的 `<head>` 之间，紧跟在全局站点标签后面

装完用 Google Tag Assistant 验证。

## 和全局标签的关系

- 全局标签：每个账户一个，见 [[global-site-tag]]
- 事件标签：每个转化动作一个
- 想分清是哪个关键词带来的，还要靠 [[tracking-template]]

回到 [[google-ads-moc]]。
