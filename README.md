# HeChiHuang 的博客

个人博客，纯静态，发布在 <https://hechihuang.github.io/>。

- 框架：Astro 5（内容用 Markdown 写，构建成静态 HTML）
- 部署：推 `main` → GitHub Actions 构建 → 产物推到 `gh-pages` 分支 → Pages 从该分支发布
- 没有后端、没有数据库，也没有评论 / 统计 / 搜索

## 怎么写一篇新文章

在 `src/content/posts/` 下新建一个 `.md` 文件，**文件名就是网址**：

```text
src/content/posts/hello-world.md  →  https://hechihuang.github.io/hello-world/
```

文件名用小写英文和短横线，例如 `spring-transaction-trap.md`。中文标题写在 front-matter 里，不要写进文件名。

文件开头必须有 front-matter：

```markdown
---
title: 文章标题
date: 2026-12-08
summary: 一句话摘要，显示在首页列表里，可以不写。
---

正文从这里开始。
```

`summary` 不写也能构建，只是首页那张卡片上没有摘要那一行。

### 草稿

加上 `draft: true`，这篇文章就不会参与构建：

```markdown
---
title: 还没写完的东西
date: 2026-12-08
draft: true
---
```

它不会出现在首页、不会生成页面、也不计入侧边栏文章数。写完了删掉这一行（或改成 `false`）再推一次就上线。

`src/content/posts/draft-example.md` 就是这样一个例子，不需要了可以直接删。

### 图片

把图片放进 `public/images/`，正文里用根路径引用：

```markdown
![说明文字](/images/xxx.png)
```

要控制宽高（避免加载时页面跳动），可以直接写 HTML：

```html
<img src="/images/xxx.png" width="1200" height="675" alt="说明文字" loading="lazy" />
```

## 本地预览

第一次：

```powershell
npm install
```

之后每次：

```powershell
npm run dev
```

打开 <http://localhost:4321>。改文件会自动刷新，草稿在本地也**看不到**（和线上行为一致）。

只构建不启动服务：

```powershell
npm run build
```

产物在 `dist/`。

## 怎么发布

一次 push 就够：

```powershell
git add .
git commit -m "新增文章：文章标题"
git push
```

推送后 GitHub Actions 会自动构建并更新 `gh-pages` 分支，一般 1–2 分钟后线上就能打开。
在仓库的 Actions 页面可以看到进度。

## 需要手动做一次的设置

代码推上去之后，到仓库 `Settings → Pages`：

- **Source** 选 `Deploy from a branch`
- **Branch** 选 `gh-pages`，目录选 `/ (root)`
- 保存

`gh-pages` 分支由 Actions 自动创建，第一次推送并跑完 workflow 之后才会出现。
仓库必须是 **public**，免费版 Pages 只对公开仓库开放。

## 目录结构

```text
├─ src/
│  ├─ content/posts/     文章，一个 .md 一篇
│  ├─ pages/             路由
│  │  ├─ index.astro       首页（文章列表）
│  │  ├─ [...slug].astro   文章详情，slug 就是文件名
│  │  ├─ about.astro       关于
│  │  └─ 404.astro         404
│  ├─ layouts/           页面骨架
│  ├─ components/        顶栏、侧栏、卡片、页脚
│  ├─ styles/global.css  全站样式（改样子主要改这里）
│  ├─ consts.ts          站名、简介、导航
│  └─ content.config.ts  文章字段定义
├─ public/               原样复制的静态文件（图片、favicon）
├─ scripts/postbuild.mjs  构建收尾，处理 GitHub Pages 的两个坑
└─ .github/workflows/deploy.yml  自动部署
```

## 想改点什么

| 想改 | 改哪里 |
| --- | --- |
| 站名、简介、GitHub 链接 | `src/consts.ts` |
| 顶栏导航项 | `src/consts.ts` 的 `NAV`，加页面时在 `src/pages/` 建同名 `.astro` |
| 颜色、圆角、字号、间距 | `src/styles/global.css` 顶部的 `:root` 变量 |
| 首页文章卡片的样子 | `src/components/PostCard.astro` + `.post-card` 相关样式 |
| 关于页文字 | `src/pages/about.astro` |

## 踩过的坑（已处理，别再改回去）

1. **`.nojekyll`**：`gh-pages` 分支发布时 GitHub 会跑一遍 Jekyll，而 Jekyll 跳过 `_` 开头的目录。Astro 的样式在 `_astro/` 里，没有 `.nojekyll` 就全站没样式。`scripts/postbuild.mjs` 会自动生成这个文件。
2. **`404.html` 必须在根目录**：GitHub Pages 只认根目录的 `404.html`。构建脚本会确保它是扁平的一份。
3. **不要加 `base`**：`HeChiHuang.github.io` 是用户站点，直接占根路径 `/`。只有项目站点（`/仓库名/`）才需要 `base`。
