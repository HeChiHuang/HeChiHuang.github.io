---
title: 这是一篇草稿
date: 2026-12-01
summary: 用来演示草稿机制：draft 为 true 时，这篇文章不会出现在首页，也不会生成页面。
draft: true
---

这篇文件存在，但 `draft: true`，所以：

- 首页文章列表里没有它
- 不会生成 `/draft-example/` 这个页面
- 侧边栏的文章数也不统计它

写完了把 `draft: true` 删掉或者改成 `false`，再推一次就上线了。

这个文件可以随时删掉，它只是用来演示机制的。
