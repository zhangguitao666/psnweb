import express from "express";
import cors from "cors";
import { nav, posts, site } from "./content.js";
import { buildSearchIndex, getSortedPosts, serializePost } from "./utils.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, date: new Date().toISOString() });
});

app.get("/api/site", (_req, res) => {
  res.json({ site, nav });
});

app.get("/api/posts", (req, res) => {
  const { type = "all", q = "", featured } = req.query;
  const keyword = String(q).trim().toLowerCase();
  const sorted = getSortedPosts();
  const result = sorted.filter((post) => {
    const matchType = type === "all" || post.type === type;
    const matchFeatured = featured === undefined || String(post.featured) === String(featured);
    const matchKeyword = !keyword || buildSearchIndex(post).includes(keyword);
    return matchType && matchFeatured && matchKeyword;
  });

  res.json({
    items: result.map(serializePost),
    total: result.length
  });
});

app.get("/api/posts/:slug", (req, res) => {
  const sorted = getSortedPosts();
  const currentIndex = sorted.findIndex((post) => post.slug === req.params.slug);
  if (currentIndex === -1) {
    res.status(404).json({ message: "Post not found" });
    return;
  }

  const post = sorted[currentIndex];
  res.json({
    item: serializePost(post),
    prev: sorted[currentIndex + 1] ? serializePost(sorted[currentIndex + 1]) : null,
    next: sorted[currentIndex - 1] ? serializePost(sorted[currentIndex - 1]) : null
  });
});

app.get("/api/archive", (_req, res) => {
  const groups = getSortedPosts().reduce((acc, post) => {
    const year = post.date.slice(0, 4);
    acc[year] = acc[year] || [];
    acc[year].push(serializePost(post));
    return acc;
  }, {});
  res.json(groups);
});

app.get("/api/tags", (_req, res) => {
  const tagMap = getSortedPosts().reduce((acc, post) => {
    post.tags.forEach((tag) => {
      acc[tag] = acc[tag] || [];
      acc[tag].push(serializePost(post));
    });
    return acc;
  }, {});
  res.json(tagMap);
});

app.get("/api/rss", (_req, res) => {
  res.type("application/xml");
  const latest = getSortedPosts().slice(0, 3);
  const items = latest
    .map(
      (post) => `
    <item>
      <title>${post.title}</title>
      <link>${site.url}/article/${post.slug}</link>
      <description>${post.excerpt}</description>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
    </item>`
    )
    .join("");

  res.send(`<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>${site.name}</title>
    <link>${site.url}</link>
    <description>${site.description}</description>
    <language>zh-cn</language>${items}
  </channel>
</rss>`);
});

app.get("/api/sitemap", (_req, res) => {
  res.type("application/xml");
  const pages = ["/", "/blog", "/notes", "/projects", "/about", "/archive", "/tags"];
  const entries = [
    ...pages.map((path) => `${site.url}${path}`),
    ...posts.map((post) => `${site.url}/article/${post.slug}`)
  ]
    .map((url) => `<url><loc>${url}</loc></url>`)
    .join("");
  res.send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`);
});

app.listen(port, () => {
  console.log(`backend listening on http://127.0.0.1:${port}`);
});
