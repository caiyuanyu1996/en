---
title: YouTube 网格布局 CSS
publish: true
aliases:
  - reputon youtube widget
  - 油管网格
tags:
  - css
---
客服给的新网格规则，用于 reputon YouTube 组件的自适应布局：

```css
.reputon-youtube-widget .reputon-grid-wrapper {
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)) !important;
}
```

## 之前的写法（已弃用）

```css
.reputon-youtube-widget .reputon-grid .reputon-header .reputon-title { color: Green; }
.reputon-youtube-widget .reputon-grid .reputon-header .reputon-counters { color: green; }
.reputon-youtube-widget .reputon-grid .reputon-bt-subscribe { display: none; }
.reputon-youtube-widget .reputon-grid {
  margin-left: auto !important;
  margin-right: auto !important;
  width: 1000px !important;
  max-width: 100% !important;
}
```

回到 [[index|总入口]]。
