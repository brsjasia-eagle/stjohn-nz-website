import type { Metadata } from "next";
import { previewNoIndex, siteConfig, siteUrl } from "@/config/site";

type MetadataOptions = {
  title: string;
  description: string;
  path: string;
  reviewGated?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  reviewGated = false,
}: MetadataOptions): Metadata {
  const noIndex = previewNoIndex || reviewGated;
  const canonical = previewNoIndex ? undefined : new URL(path, siteUrl).toString();

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      siteName: siteConfig.name,
      type: "website",
      url: canonical,
      images: [{
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Community of St. John New Zealand",
      }],
      locale: "en_NZ",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}
