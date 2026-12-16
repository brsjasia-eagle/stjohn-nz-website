import type { MetadataRoute } from "next";
import { previewNoIndex, siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (previewNoIndex) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
