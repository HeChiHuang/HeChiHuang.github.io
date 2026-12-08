// 站点级常量：改站名、简介、链接只改这个文件。
export const SITE = {
  title: 'HeChiHuang',
  // 用在首页 <title> 和 meta description
  description: '写代码，也写代码之外的事。',
  bio: 'Java 后端 / React / TypeScript。这里放一些笔记和折腾记录。',
  author: 'HeChiHuang',
  github: 'https://github.com/HeChiHuang',
} as const;

// 顶部导航；新增页面时在这里加一行，同时改 Header 里的高亮判断即可。
export const NAV = [
  { label: '首页', href: '/' },
  { label: '关于', href: '/about/' },
] as const;
