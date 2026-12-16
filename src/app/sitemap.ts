import type { MetadataRoute } from "next";
import { previewNoIndex, siteUrl } from "@/config/site";

const publicRoutes = [
  "",
  "/our-life",
  "/vocations",
  "/in-new-zealand",
  "/contact",
  "/in-new-zealand/meet-the-brothers",
  "/in-new-zealand/pray-with-us",
  "/vocations/come-and-see",
  "/donate",
  "/privacy",
  "/safeguarding",
];

export default function sitemap(): MetadataRoute.Sitemap {
  if (previewNoIndex) return [];
  return publicRoutes.map((path) => ({ url: `${siteUrl}${path}`, changeFrequency: "monthly" }));
}
