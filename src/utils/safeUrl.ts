const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:']);
const SAFE_HASH_REGEX = /^#[a-zA-Z0-9_-]+$/;

function hasControlChars(value: string): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      return true;
    }
  }
  return false;
}

function hasPathTraversal(pathname: string): boolean {
  let current = pathname;
  for (let i = 0; i < 2; i += 1) {
    if (current.split('/').includes('..')) {
      return true;
    }
    try {
      const decoded = decodeURIComponent(current);
      if (decoded === current) break;
      current = decoded;
    } catch {
      return true;
    }
  }
  return current.split('/').includes('..');
}

/**
 * Validates URLs before binding them to anchor elements to prevent
 * unsafe protocols (e.g., javascript:, data:, vbscript:), control-char
 * obfuscation, protocol-relative/backslash redirects, and path traversal.
 */
export function getSafeUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;

  const trimmed = rawUrl.trim();
  if (!trimmed || hasControlChars(trimmed)) {
    return undefined;
  }

  if (SAFE_HASH_REGEX.test(trimmed)) {
    return trimmed;
  }

  // Reject protocol-relative URLs (//, /\, \/) and backslashes used in redirect bypasses
  if (trimmed.includes('\\') || /^[/\\]{2}/.test(trimmed)) {
    return undefined;
  }

  if (trimmed.startsWith('/')) {
    try {
      const normalized = new URL(trimmed, 'http://localhost');
      return hasPathTraversal(normalized.pathname) ? undefined : trimmed;
    } catch {
      return undefined;
    }
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return undefined;
    }

    return hasPathTraversal(parsed.pathname) ? undefined : parsed.toString();
  } catch {
    return undefined;
  }
}

export function getSafeTelUrl(phone?: string): string | undefined {
  if (!phone) return undefined;
  const sanitized = phone.replace(/[^\d+]/g, '');
  return sanitized ? getSafeUrl(`tel:${sanitized}`) : undefined;
}
