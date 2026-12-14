import type { Metadata } from "next";
import "./globals.css";
import { LayoutShell } from "@/components/layout/layout-shell";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hanva.in"),
  title: {
    default: "Hanva Technologies Pvt. Ltd. — Website Development, Software, SEO & SaaS Partner",
    template: "%s | Hanva Technologies Pvt. Ltd.",
  },
  description:
    "Hanva Technologies Pvt. Ltd. is a technology, custom software development, website design, SEO, digital marketing, SaaS, and cloud telephony partner for businesses in India.",
  keywords: [
    "website development company India",
    "custom software development company India",
    "SEO services India",
    "digital marketing company India",
    "cloud telephony provider India",
    "Hanva CRM",
    "Hanva Salon Software",
    "Hanva Restaurant POS",
  ],
  authors: [{ name: "Hanva Technologies Private Limited" }],
  creator: "Hanva Technologies Pvt. Ltd.",
  publisher: "Hanva Technologies Pvt. Ltd.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "48x48" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.hanva.in",
    siteName: "Hanva Technologies Pvt. Ltd.",
    title: "Hanva Technologies Pvt. Ltd. — Technology, Software & Digital Growth Partner",
    description:
      "Websites, custom software & SaaS, e-commerce, SEO, digital marketing, CRM automation, and cloud telephony built for growing businesses.",
    images: [
      {
        url: "https://www.hanva.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hanva Technologies Logo and Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hanva Technologies Pvt. Ltd. — Technology, Software & Digital Growth Partner",
    description:
      "Websites, custom software, SEO, digital marketing, SaaS platforms, and cloud telephony.",
    images: ["https://www.hanva.in/og-image.png"],
  },
  other: {
    "business-profile-verification": "mDs5T-V1GSLwLB2xq1wPE-BOw0X515mL6mJr6zNSItY",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Pre-Hydration Client Script for Legacy Hash Navigation Migration */}
        <script
          id="legacy-hash-migration"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (typeof window !== 'undefined' && window.location.pathname === '/' && window.location.hash) {
                    var hash = window.location.hash.toLowerCase();
                    var mapping = {
                      '#pricing': '/pricing/',
                      '#billing': '/pricing/',
                      '#contact': '/company/contact/',
                      '#services': '/products/',
                      '#products': '/products/',
                      '#portfolio': '/portfolio/',
                      '#features': '/products/cloud-telephony/',
                      '#about': '/company/about/',
                      '#ivr': '/products/ivr-system/',
                      '#crm': '/products/crm/',
                      '#ai-sandbox': '/software-development/api-integration-automation/'
                    };
                    if (mapping[hash]) {
                      window.location.replace(mapping[hash]);
                    }
                  }
                } catch (e) {
                  // Fail open to standard render
                }
              })();
            `,
          }}
        />
      </head>
      <body>
        <LayoutShell footer={<Footer />}>{children}</LayoutShell>
      </body>
    </html>
  );
}
