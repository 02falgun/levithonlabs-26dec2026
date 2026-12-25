import { NextResponse, type NextRequest } from "next/server";

const MAX_QUERY_LENGTH = 2048;

// Common automated vulnerability scanner & exploit probe paths blocked at the edge
const BLOCKED_PATH_PATTERNS: RegExp[] = [
  /(?:^|\/)\.(?:env|git|svn|hg|aws|ssh|htaccess|htpasswd|ds_store)(?:\/|$)/i,
  /^\/(?:wp-admin|wp-login\.php|wp-content|wp-includes|xmlrpc\.php|phpmyadmin|pma|cgi-bin|server-status|server-info)(?:\/|$)/i,
  /\.(?:php|asp|aspx|jsp|cgi|sql|bak|old|swp)$/i,
  /(?:\.\.%2f|%2e%2e|\.\.\/)/i,
];

function isLocalhost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") ?? "";

  // 1. Force HTTPS in production behind reverse proxies (skip localhost dev/start)
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (
    process.env.NODE_ENV === "production" &&
    forwardedProto === "http" &&
    host &&
    !isLocalhost(host)
  ) {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = "https:";
    return NextResponse.redirect(httpsUrl, 308);
  }

  // 2. Reject excessively long query strings (basic DoS/log-flood guard)
  if (search.length > MAX_QUERY_LENGTH) {
    return new NextResponse("URI Too Long", {
      status: 414,
      headers: { "Cache-Control": "no-store" },
    });
  }

  // 3. Block common scanner / exploit probe paths before invoking SSR
  let decodedPath = pathname;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return new NextResponse("Bad Request", {
      status: 400,
      headers: { "Cache-Control": "no-store" },
    });
  }

  if (
    BLOCKED_PATH_PATTERNS.some(
      (pattern) => pattern.test(pathname) || pattern.test(decodedPath),
    )
  ) {
    return new NextResponse("Forbidden", {
      status: 403,
      headers: { "Cache-Control": "no-store" },
    });
  }

  // 4. Restrict HTTP methods on /api/contact
  if (pathname === "/api/contact" && request.method !== "POST") {
    return NextResponse.json(
      { success: false, error: "Method Not Allowed" },
      {
        status: 405,
        headers: {
          Allow: "POST",
          "Cache-Control": "no-store",
        },
      },
    );
  }

  return NextResponse.next();
}

export const config = {
  // Run on page and API routes, skipping immutable static build/media assets
  matcher: ["/((?!_next/static|_next/image|images/|favicon\\.svg).*)"],
};
