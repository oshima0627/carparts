import type { MetadataRoute } from "next";
import { categories, recordsOfCategory, site, vehiclesWithData } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = "2026-12-23";
  const urls: MetadataRoute.Sitemap = [
    { url: site.origin + "/", lastModified, changeFrequency: "weekly", priority: 1 },
  ];
  for (const c of categories) {
    // データ0件のカテゴリは noindex なので sitemap に入れない
    if (recordsOfCategory(c.slug).length === 0) continue;
    urls.push({ url: site.origin + "/categories/" + c.slug + "/", lastModified, changeFrequency: "weekly", priority: 0.8 });
  }
  for (const v of vehiclesWithData()) {
    urls.push({ url: site.origin + "/vehicles/" + v.slug + "/", lastModified, changeFrequency: "weekly", priority: 0.8 });
  }
  for (const p of ["/guide/shaken/", "/about/", "/privacy/"]) {
    urls.push({ url: site.origin + p, lastModified, changeFrequency: "monthly", priority: 0.4 });
  }
  return urls;
}
