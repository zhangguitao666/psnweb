const site = window.siteContent;

function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function renderHeader(activeHref = "") {
  const nav = site.nav
    .map(
      (item) =>
        `<a href="${item.href}" class="${activeHref === item.href ? "active" : ""}">${item.label}</a>`
    )
    .join("");

  return `
    <header class="site-header">
      <div class="shell header-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark">${site.site.name}</span>
          <span class="brand-note">学习笔记 / 项目博客 / 个人文章</span>
        </a>
        <nav class="nav" aria-label="主导航">${nav}</nav>
        <button class="theme-toggle" type="button" data-theme-toggle>切换主题</button>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="shell footer-inner">
        <div>
          <div class="brand-mark">${site.site.name}</div>
          <p class="small">内容先行，系统渐进。这个站点围绕写作、学习和项目实践持续迭代。</p>
        </div>
        <div class="footer-links">
          <a href="archive.html">归档</a>
          <a href="tags.html">标签</a>
          <a href="rss.xml">RSS</a>
          <a href="sitemap.xml">Sitemap</a>
        </div>
      </div>
    </footer>
  `;
}

function applyTheme() {
  const current = localStorage.getItem("theme");
  if (current === "dark") {
    document.body.classList.add("dark");
  }
}

function bindThemeToggle() {
  const button = document.querySelector("[data-theme-toggle]");
  if (!button) return;
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}

function readingStats() {
  const posts = site.posts;
  return {
    total: posts.length,
    featured: posts.filter((item) => item.featured).length,
    notes: posts.filter((item) => item.type === "note").length,
    projects: posts.filter((item) => item.type === "project").length
  };
}

function getPostsByType(type) {
  return site.posts
    .filter((item) => item.type === type)
    .sort((a, b) => b.date.localeCompare(a.date));
}

function getAllPosts() {
  return [...site.posts].sort((a, b) => b.date.localeCompare(a.date));
}

function getPost(slug) {
  return site.posts.find((item) => item.slug === slug);
}

function plainTextFromBody(body) {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^#+\s+/gm, "")
    .replace(/[>*`-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function renderMarkdown(body) {
  const blocks = body.trim().split(/\n\s*\n/);
  return blocks
    .map((block) => {
      if (block.startsWith("```")) {
        return `<pre><code>${escapeHtml(block.replace(/```[a-z]*\n?/gi, "").replace(/```$/, ""))}</code></pre>`;
      }
      if (block.startsWith(">")) {
        return `<blockquote>${block.replace(/^>\s?/gm, "")}</blockquote>`;
      }
      if (block.startsWith("### ")) {
        const text = block.replace(/^### /, "");
        return `<h3 id="${slugify(text)}">${text}</h3>`;
      }
      if (block.startsWith("## ")) {
        const text = block.replace(/^## /, "");
        return `<h2 id="${slugify(text)}">${text}</h2>`;
      }
      if (/^- /m.test(block)) {
        const items = block
          .split("\n")
          .filter((line) => line.startsWith("- "))
          .map((line) => `<li>${line.slice(2)}</li>`)
          .join("");
        return `<ul>${items}</ul>`;
      }
      return `<p>${inlineFormat(block)}</p>`;
    })
    .join("");
}

function inlineFormat(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function buildToc(body) {
  const matches = [...body.matchAll(/^##\s+(.+)$/gm), ...body.matchAll(/^###\s+(.+)$/gm)];
  return matches.map((match) => ({
    text: match[1],
    id: slugify(match[1])
  }));
}

function cardTemplate(item) {
  return `
    <article class="content-card">
      <div class="meta-row">
        <span>${item.category}</span>
        <span>${formatDate(item.date)}</span>
        <span>${item.readingTime}</span>
      </div>
      <h3><a href="article.html?slug=${item.slug}">${item.title}</a></h3>
      <p>${item.excerpt}</p>
      <div class="tag-row">${item.tags.map((tag) => `<span class="tag">#${tag}</span>`).join("")}</div>
    </article>
  `;
}

window.siteHelpers = {
  site,
  renderHeader,
  renderFooter,
  applyTheme,
  bindThemeToggle,
  getPostsByType,
  getAllPosts,
  getPost,
  renderMarkdown,
  buildToc,
  cardTemplate,
  readingStats,
  plainTextFromBody,
  formatDate
};
