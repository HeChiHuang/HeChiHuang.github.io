---
title: Markdown 语法速查
date: 2026-11-30
summary: 一篇把标题、列表、表格、代码块、引用、图片都用一遍的文章，用来检查排版有没有问题。
---

这篇不是 Markdown 的完整规范，只是把写文章时最常用的几样东西都摆一遍，
顺便检查博客的排版在这些元素上撑不撑得住。

## 标题层级

行文里最多用到三级标题。再往下分，通常说明这段内容该拆成独立文章了。

### 三级标题长这样

三级标题的字号比正文大一档，靠字重和上边距区分，不靠颜色。

## 列表

无序列表用来罗列并列的东西：

- 支持嵌套
  - 第二层会缩进
  - 缩进幅度刻意做得比较小，避免中文小屏上太挤
- 列表项之间有空隙，但不是段间距

有序列表用来写步骤：

1. 在 `src/content/posts/` 下新建一个 `.md` 文件
2. 写 front-matter：`title`、`date`、`summary`
3. `git push`
4. 等一分多钟

## 表格

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `title` | string | 是 | 文章标题 |
| `date` | date | 是 | 发布日，决定首页顺序 |
| `summary` | string | 否 | 首页列表里的一句话摘要 |
| `draft` | boolean | 否 | 为 `true` 时不参与构建 |

窄屏上表格可以横向滚动，不会把页面撑宽。

## 代码块

行内代码像这样：`npm run dev`。

多行代码块会保留缩进，超出宽度时自己横向滚动：

```java
public final class Retry {

    private static final int MAX_ATTEMPTS = 3;

    public static <T> T call(Supplier<T> task, Duration backoff) {
        RuntimeException last = null;
        for (int i = 0; i < MAX_ATTEMPTS; i++) {
            try {
                return task.get();
            } catch (RuntimeException e) {
                last = e;
                sleep(backoff.multipliedBy(i + 1L));
            }
        }
        throw new IllegalStateException("重试 " + MAX_ATTEMPTS + " 次仍然失败，最后一次异常：" + last.getMessage(), last);
    }
}
```

不带语言标记的代码块也不会报错：

```text
src/content/posts/hello-world.md  ->  https://hechihuang.github.io/hello-world/
```

## 引用

> 排版不是装饰。把行宽、行距和标点定下来，剩下的颜色就不太需要了。

引用块用左侧一条竖线区分，不换背景色，避免和代码块撞在一起。

## 图片

<figure>
  <img src="/images/markdown-demo.svg" width="1200" height="675" alt="从 Markdown 文件到线上页面的三步流程示意图" loading="lazy" />
  <figcaption>从写文件到线上可访问，中间只有一次 git push</figcaption>
</figure>

图片宽度不超过正文，宽高写在标签里，避免加载时页面跳动。

## 其它

**粗体**、*斜体*、[链接](https://docs.astro.build)、分割线：

---

就这些。够用了。
