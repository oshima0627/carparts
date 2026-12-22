import type { MetadataRoute } from "next";
import site from "@/content/site.json";

export const dynamic = "force-static";

// AI学習クローラは既定で拒否。許可するクローラは content/site.json の robots.allowAI。
export default function robots(): MetadataRoute.Robots {
  const allow = new Set<string>(site.robots.allowAI);
  return {
    rules: [
      ...site.robots.denyAI.filter((ua: string) => !allow.has(ua)).map((userAgent) => ({ userAgent, disallow: "/" })),
      ...site.robots.allowAI.map((userAgent: string) => ({ userAgent, allow: "/" })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: site.origin + "/sitemap.xml",
  };
}
