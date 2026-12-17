/** Join class names, skipping empty ones: cn("a", false && "b", "c") → "a c" */
export const cn = (...classes) => classes.filter(Boolean).join(" ");

/**
 * Turn a path from the public/ folder ("/resume.pdf") into a URL that
 * still works if the site is hosted in a sub-folder (GitHub Pages).
 * Full links (https://…) are returned unchanged.
 */
export function withBase(path) {
  if (!path) return "";
  if (/^(https?:|mailto:|data:|#)/.test(path) || path.startsWith("//")) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, "") + "/" + path.replace(/^\//, "");
}

/** "https://www.linkedin.com/in/someone/" → "in/someone" (for display) */
export function prettyUrl(url) {
  return url
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/^[^/]+\//, "")
    .replace(/\/$/, "");
}

export const easeOut = [0.22, 1, 0.36, 1];
