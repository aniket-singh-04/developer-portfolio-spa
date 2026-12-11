/**
 * Validates URLs before binding them to anchor elements to prevent
 * unsafe protocols (e.g., javascript:, data:), protocol-relative URLs,
 * and path traversal segments.
 */
export function getSafeUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('//')) {
    return undefined;
  }

  if (trimmed.startsWith('/')) {
    try {
      const normalized = new URL(trimmed, 'http://localhost');
      const hasTraversal = decodeURIComponent(normalized.pathname)
        .split('/')
        .includes('..');
      return hasTraversal ? undefined : trimmed;
    } catch {
      return undefined;
    }
  }

  try {
    const parsed = new URL(trimmed);
    const allowedProtocols = new Set(['https:', 'http:', 'mailto:', 'tel:']);
    if (!allowedProtocols.has(parsed.protocol)) {
      return undefined;
    }

    const hasTraversal = decodeURIComponent(parsed.pathname)
      .split('/')
      .includes('..');
    return hasTraversal ? undefined : parsed.toString();
  } catch {
    return undefined;
  }
}
