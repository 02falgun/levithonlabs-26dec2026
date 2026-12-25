import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const IGNORED_DIRS = new Set([
  ".git",
  ".next",
  ".astro",
  "node_modules",
  "out",
  "dist",
  ".vercel",
]);
const IGNORED_FILES = new Set([
  ".env",
  ".env.local",
  "pnpm-lock.yaml",
  "package-lock.json",
  "yarn.lock",
  "tsconfig.tsbuildinfo",
]);
const TEXT_EXTENSIONS = new Set([
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".mjs",
  ".cjs",
  ".json",
  ".md",
  ".yml",
  ".yaml",
  ".css",
  ".sql",
  ".example",
  ".txt",
]);

const SECRET_PATTERNS = [
  { name: "Private key block", regex: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/ },
  { name: "AWS access key", regex: /\bAKIA[0-9A-Z]{16}\b/ },
  { name: "GitHub token", regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/ },
  { name: "Stripe live/test secret", regex: /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/ },
  { name: "Resend API key", regex: /\bre_[A-Za-z0-9]{20,}\b/ },
  { name: "Google API key", regex: /\bAIza[0-9A-Za-z_-]{35}\b/ },
  { name: "JWT / Supabase service key", regex: /\beyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{10,}\b/ },
  { name: "Slack webhook URL", regex: /https:\/\/hooks\.slack\.com\/services\/T[A-Z0-9]+\/B[A-Z0-9]+\/[A-Za-z0-9]+/ },
  {
    name: "NEXT_PUBLIC_ privileged key",
    regex: /NEXT_PUBLIC_(?:SUPABASE_SERVICE_ROLE_KEY|RESEND_API_KEY|TURNSTILE_SECRET_KEY|UPSTASH_REDIS_REST_TOKEN)/,
  },
];

const findings = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORED_DIRS.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    if (IGNORED_FILES.has(entry.name)) continue;

    const ext = path.extname(entry.name).toLowerCase();
    const isEnvExample = entry.name === ".env.example";
    if (!isEnvExample && !TEXT_EXTENSIONS.has(ext)) continue;

    const content = fs.readFileSync(fullPath, "utf8");
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      for (const pattern of SECRET_PATTERNS) {
        if (pattern.regex.test(line)) {
          findings.push({
            file: path.relative(ROOT, fullPath),
            line: i + 1,
            rule: pattern.name,
          });
        }
      }
    }
  }
}

walk(ROOT);

if (findings.length > 0) {
  console.error("❌ Potential exposed secret(s) detected:");
  for (const f of findings) {
    console.error(`  - ${f.file}:${f.line} (${f.rule})`);
  }
  process.exit(1);
}

console.log("✅ Secret scan passed: no exposed credentials or privileged NEXT_PUBLIC_ keys found.");
