import type { Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@/components/google-analytics";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PageTransition } from "@/components/page-transition";
import { SITE_URL, buildSocialMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kobby's Intertech Services | Technology, Security & Connectivity in Ghana",
    template: "%s | Kobby's Intertech Services",
  },
  description: "CCTV, fibre & satellite internet, networking, satellite TV, electrical works, and GPS tracking across Greater Accra and Ghana.",
  alternates: {
    canonical: "/",
  },
  ...buildSocialMetadata({
    title: "Kobby's Intertech Services | Technology, Security & Connectivity in Ghana",
    description:
      "CCTV, fibre & satellite internet, networking, satellite TV, electrical works, and GPS tracking for properties and businesses across Greater Accra and Ghana.",
    url: "/",
    imageAlt: "Kobby's Intertech Services - Technology, Security and Connectivity in Ghana",
  }),
  icons: {
    icon: [
      { url: "/brand/footer_logo.png", type: "image/png" },
    ],
    shortcut: "/brand/footer_logo.png",
    apple: "/brand/footer_logo.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <GoogleAnalytics />
        <SiteHeader />
        <PageTransition>{children}</PageTransition>
        <SiteFooter />
      </body>
    </html>
  );
}
