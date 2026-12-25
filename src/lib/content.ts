import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

// In-memory cache so Markdown files are read & parsed once per server instance
// instead of blocking disk I/O under high concurrent traffic.
const entryCache = new Map<
  string,
  { data: unknown; content: string; html: string }
>();

export function readMarkdownEntry<T = Record<string, unknown>>(
  relativePath: string,
): { data: T; content: string; html: string } {
  const cached = entryCache.get(relativePath);
  if (cached && process.env.NODE_ENV === "production") {
    return cached as { data: T; content: string; html: string };
  }

  const fullPath = path.join(CONTENT_ROOT, relativePath);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const html = marked.parse(content, { async: false }) as string;
  const parsed = { data: data as T, content, html };

  if (process.env.NODE_ENV === "production") {
    entryCache.set(relativePath, parsed);
  }

  return parsed;
}

export function mdInline(input?: string | null): string {
  if (!input) return "";
  return marked.parseInline(input, { async: false }) as string;
}

export function mdBlock(input?: string | null): string {
  if (!input) return "";
  return marked.parse(input, { async: false }) as string;
}

export function plainText(input?: string | null): string {
  if (!input) return "";
  return input.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}
