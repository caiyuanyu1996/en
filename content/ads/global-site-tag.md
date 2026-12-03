---
title: 全局站点标签（Google tag）
publish: true
aliases:
  - Google Tags
  - 全局标签
  - gtag
tags:
  - ads
  - tracking
---
先装全局站点标签（global site tag），这是一切的前提。

## 装法

1. 把标签代码放在网站**每一页**的 `<head>` 之间
2. 每个账户只装一次，不管你要跟踪几个转化动作
3. 装好后会在你的域名下写一个 cookie，用来记录"是哪个广告点击把人带来的"
4. 别忘了向用户说明数据收集，合规是必须的

## 验证

用 Google Tag Assistant（Chrome 扩展）检查是否触发。

## 注意

全局标签每页都放，事件标签只放在要跟踪的那几页。不管账户里有多少个转化，全局标签只有一个。

具体怎么加事件，见 [[event-tag]]。

## 官方链接

- gtag.js 文档：https://developers.google.com/tag-platform/gtagjs?hl=zh-cn
- Tag Manager：https://marketingplatform.google.com/about/tag-manager/
- Floodlight（Campaign Manager）：https://support.google.com/campaignmanager/answer/3027419?hl=en
- 找 Google tag ID：https://www.youtube.com/watch?v=pmENn6rrDPs
- 官方播放列表：https://www.youtube.com/playlist?list=PLI5YfMzCfRtZs_2SypnheSkr8PMi4ZhbI

回到 [[google-ads-moc]]。
