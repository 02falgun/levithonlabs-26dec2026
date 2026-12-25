import type { MetadataRoute } from "next";
import config from "@/config/config.json";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = config.site.base_url.replace(/\/$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
