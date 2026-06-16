window.siteContent = {
  site: {
    name: "知行记录",
    title: "知行记录 | 学习笔记、项目博客与个人文章",
    description: "一个聚焦学习笔记、项目复盘与长期写作的个人内容站。",
    url: "https://example.com",
    author: "你的名字",
    email: "hello@example.com"
  },
  nav: [
    { href: "index.html", label: "首页" },
    { href: "blog.html", label: "博客" },
    { href: "notes.html", label: "笔记" },
    { href: "projects.html", label: "项目" },
    { href: "archive.html", label: "归档" },
    { href: "about.html", label: "关于我" }
  ],
  posts: [
    {
      slug: "build-personal-site-mvp",
      title: "从 0 到 1 搭建个人内容站 MVP",
      type: "blog",
      category: "博客",
      date: "2026-06-15",
      tags: ["前端", "架构", "内容系统"],
      featured: true,
      readingTime: "8 分钟",
      excerpt: "把需求收束成一个可持续迭代的内容站，而不是一次性做成复杂平台。",
      cover: "把网站做成内容中枢，而不是功能堆砌。",
      body: `
## 为什么先做 MVP

个人网站最容易失控的地方，是把内容平台当成产品平台来做。真正重要的是先把写作、归档、搜索、浏览这条路径走通。

## 这次的范围

- 首页承接定位与精选内容
- 博客、笔记、项目三类内容列表
- 详情页支持标题、目录、代码块、引用
- 归档、标签和基础搜索

## 页面骨架

\`\`\`html
<main>
  <section class="hero"></section>
  <section class="latest-posts"></section>
  <section class="featured-projects"></section>
</main>
\`\`\`

> 先让内容能够被稳定生产和阅读，再决定是否扩展评论、订阅或后台。

## 下一步

如果后续要接 Markdown 内容源，可以把当前数据层替换成静态生成脚本，页面结构不需要大改。`
    },
    {
      slug: "frontend-weekly-note-layout-system",
      title: "笔记系统的页面布局拆分",
      type: "note",
      category: "笔记",
      date: "2026-06-12",
      tags: ["CSS", "设计系统"],
      featured: true,
      readingTime: "6 分钟",
      excerpt: "记录我是如何把首页、列表页和详情页抽成统一视觉语言的。",
      cover: "同一套设计语言，适配不同内容密度。",
      body: `
## 统一布局的目标

笔记页的信息密度通常比博客更高，所以布局必须在“易扫读”和“承载结构化信息”之间取得平衡。

## 我的拆分方式

### 顶部

统一使用品牌、导航、主题切换和搜索入口。

### 中部

列表页采用卡片与筛选并存，详情页改为正文加目录。

### 底部

页脚保留 RSS、站点地图和一句简短说明。`
    },
    {
      slug: "shipping-search-without-backend",
      title: "没有后端时，如何先把站内搜索做起来",
      type: "blog",
      category: "博客",
      date: "2026-06-10",
      tags: ["JavaScript", "搜索"],
      featured: false,
      readingTime: "7 分钟",
      excerpt: "先用前端数据索引覆盖标题、摘要、正文和标签，足够支撑 MVP。",
      cover: "轻量搜索也可以很实用。",
      body: `
## 基础思路

在内容数量不大时，完全可以在前端构建一份简单索引。

## 覆盖范围

- 标题
- 摘要
- 标签
- 正文

## 体验细节

搜索结果最好允许继续按内容类型筛选，这样用户不会在笔记和项目之间跳来跳去。`
    },
    {
      slug: "building-showcase-dashboard",
      title: "项目展示页应该如何讲清楚一个作品",
      type: "project",
      category: "项目",
      date: "2026-06-08",
      tags: ["项目展示", "案例研究"],
      featured: true,
      readingTime: "5 分钟",
      excerpt: "项目页不只是截图墙，更应该说明问题、方案和结果。",
      cover: "让作品页从陈列走向叙事。",
      body: `
## 项目页的三段式

一个有说服力的项目展示页，通常需要问题背景、解决方案和复盘结果三部分。

## 推荐信息结构

### 背景

项目要解决什么问题，服务谁。

### 方案

技术选型、设计决策、交付方式。

### 结果

上线表现、迭代方向、遗留问题。`
    },
    {
      slug: "markdown-content-pipeline-notes",
      title: "给 Markdown 内容流预留的结构设计",
      type: "note",
      category: "笔记",
      date: "2026-06-05",
      tags: ["Markdown", "静态站点"],
      featured: false,
      readingTime: "4 分钟",
      excerpt: "虽然当前内容是内置数据，但我已经按未来 Markdown 化的方式组织字段。",
      cover: "为后续内容迁移埋好接口。",
      body: `
## 预留字段

- slug
- title
- date
- tags
- excerpt
- body

## 这样做的好处

后续即使接入真正的 Markdown 文件，也只需要替换数据来源而不是重写页面。`
    },
    {
      slug: "about-learning-and-building",
      title: "我为什么把学习笔记、项目复盘和写作放在同一个站点",
      type: "blog",
      category: "博客",
      date: "2026-06-01",
      tags: ["写作", "知识管理"],
      featured: false,
      readingTime: "6 分钟",
      excerpt: "因为真正有价值的个人网站，不是信息仓库，而是持续表达的轨迹。",
      cover: "把零散积累变成可回顾、可引用的公开资产。",
      body: `
## 一个站点，三种内容

学习笔记记录输入，项目复盘记录实践，个人文章记录思考。

## 为什么放在一起

当它们在同一个信息架构里，读者更容易理解你是如何学习、行动和总结的。`
    }
  ]
};
