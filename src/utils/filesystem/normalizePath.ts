export function normalizePath(path: string): string {
  if (!path) return '';

  // Trim whitespace
  let normalized = path.trim();

  // Preserve root
  if (normalized === '/') return '/';

  // Remove duplicate slashes
  normalized = normalized.replace(/\/+/g, '/');

  // Remove trailing slash (except root)
  normalized = normalized.replace(/\/$/, '');

  return normalized;
}
