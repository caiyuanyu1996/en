---
title: 跟踪模板与 ValueTrack
publish: true
aliases:
  - Tracking Template
  - 跟踪模板
  - ValueTrack
tags:
  - ads
  - tracking
  - utm
---
```
{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}
```

## 三段拆开看

1. `{lpurl}` 是 ValueTrack 参数，代表最终到达网址
2. `utm_source=google` / `utm_medium=cpc` 是静态参数，告诉 GA 这是 Google 的 CPC 流量
3. `utm_campaign={campaignid}` / `utm_term={keyword}` 是 ValueTrack，点击瞬间被替换成真实值

## Tag 和跟踪模板的分工

| 对比项 | Tag（转化标签） | 跟踪模板 + URL 参数 |
|---|---|---|
| 核心职责 | 记录转化事件 | 传递点击来源信息 |
| 回答的问题 | 转化了几次 | 从哪个关键词、哪个广告来的 |
| 实现位置 | 网站页面或 GTM 容器 | Google Ads 的跟踪模板字段 |

一句话：**Tag 是门口的计数器，Tracking Template 是贴在点击上的身份码。**

## `{lpurl}` 到底指什么

它指的是你为某个广告或关键词设置的**最终到达网址（Final URL）**，也就是用户点广告后真正落地的那一页，不是首页。

## 完整链路

[[global-site-tag]] 管代码触发 → [[event-tag]] 记转化 → 跟踪模板把点击信息注入网址 → 分析工具读取。

回到 [[google-ads-moc]]。
