import type { Metadata } from "next";

export const SITE_URL = "https://kobbysintertechservices.online";
export const SITE_NAME = "Kobby's Intertech Services";
export const DEFAULT_OG_IMAGE = "/og-share.jpg";

/**
 * Returns the WhatsApp-optimized 1200x630 Open Graph preview image path for a service slug.
 */
export function getServiceOgImage(slug: string): string {
  return `/og/services/${slug}.jpg`;
}

/**
 * Builds Open Graph and Twitter/X card metadata for universal link previews
 * across WhatsApp, Facebook, Instagram, TikTok, LinkedIn, Telegram, X, and iMessage.
 */
export function buildSocialMetadata({
  title,
  description,
  url,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  imageAlt: string;
  type?: "website" | "article";
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      locale: "en_GH",
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
