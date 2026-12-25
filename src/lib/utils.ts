/**
 * Only allow safe web URLs (`http:`, `https:`) or root-relative paths (`/images/...`).
 * Rejects `javascript:`, `data:`, `vbscript:`, protocol-relative `//`, etc.
 */
export function sanitizeUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function splitParagraphs(input?: string | null): string[] {
  if (!input) return [];
  return input
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);
}
