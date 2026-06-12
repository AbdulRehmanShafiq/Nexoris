// Resolves a runtime asset path against Vite's configured base URL.
//
// String literals like "/images/foo.jpg" are NOT rewritten by Vite's `base`
// option (only module imports and index.html are). When the app is hosted on a
// subpath (e.g. GitHub Pages project sites at "/nexoris/"), those absolute
// paths would break. Wrap every runtime image/background src with `asset()` so
// it resolves correctly at the root and on a subpath.
export function asset(path: string | null | undefined): string {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return path.startsWith("/") ? base + path : path;
}
