export function formatDate(dateString) {
  return new Date(`${dateString}T00:00:00`).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
