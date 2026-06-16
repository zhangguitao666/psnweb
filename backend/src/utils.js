import { posts } from "./content.js";

export function serializePost(post) {
  return {
    ...post
  };
}

export function buildSearchIndex(post) {
  return [post.title, post.excerpt, post.tags.join(" "), post.body].join(" ").toLowerCase();
}

export function getSortedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}
