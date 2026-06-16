export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\u4e00-\u9fa5a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function buildToc(body) {
  const matches = [...body.matchAll(/^##\s+(.+)$/gm), ...body.matchAll(/^###\s+(.+)$/gm)];
  return matches.map((match) => ({
    text: match[1],
    id: slugify(match[1])
  }));
}

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function inlineFormat(text) {
  return text
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

export function renderMarkdown(body) {
  return body
    .trim()
    .split(/\n\s*\n/)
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
