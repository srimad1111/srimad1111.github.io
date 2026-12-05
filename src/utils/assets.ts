/**
 * Resolves public asset paths cleanly for both root domains (e.g. username.github.io)
 * and project subpaths on GitHub Pages (e.g. username.github.io/repo-name/).
 */
export function resolveAssetUrl(path?: string): string {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}
