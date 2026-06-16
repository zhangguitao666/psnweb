const API_BASE = import.meta.env.VITE_API_BASE || "/api";

async function request(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return response.json();
  }
  return response.text();
}

export function getSite() {
  return request("/site");
}

export function getPosts(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, value);
    }
  });
  return request(`/posts?${search.toString()}`);
}

export function getPost(slug) {
  return request(`/posts/${slug}`);
}

export function getArchive() {
  return request("/archive");
}

export function getTags() {
  return request("/tags");
}
