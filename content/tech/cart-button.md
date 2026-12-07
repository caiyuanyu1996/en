---
title: Shopify 购物车按钮配色
publish: true
aliases:
  - View Cart button CSS
  - 购物车按钮
tags:
  - shopify
  - css
---
让 View Cart 按钮和 Checkout 按钮外观一致。

```css
a.cart-page-link.secondary-button {
  background-color: #000000 !important;
  color: #ffffff !important;
  border: 2px solid #000000 !important;
  opacity: 1 !important;
  visibility: visible !important;
  transition: background-color 0.3s ease, color 0.3s ease !important;
}

a.cart-page-link.secondary-button:hover {
  background-color: #ffffff !important;
  color: #000000 !important;
  border-color: #000000 !important;
}
```

悬停反色：黑底白字 → 白底黑字。

回到 [[index|总入口]]。
