import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const totalItems =
  siteConfig.safePlatforms.length +
  siteConfig.riskyPlatforms.length +
  siteConfig.freeModels.length +
  siteConfig.videos.length;

export const metadata: Metadata = {
  metadataBase: new URL("https://unbound.example.com"),
  title: `${siteConfig.brandName} | ${siteConfig.brandTagline}`,
  description: `${siteConfig.brandName} is an independent guide to AI platforms — safe, risky, free models, and tutorial videos. ${totalItems}+ curated AI tools, all in one place.`,
  keywords: [
    "AI platforms",
    "AI tools",
    "ChatGPT",
    "Claude",
    "Gemini",
    "safe AI tools",
    "AI scams",
    "free AI models",
    "AI tutorials",
    "Unbound",
    "artificial intelligence",
    "AI directory",
  ],
  authors: [{ name: siteConfig.brandName }],
  alternates: {
    canonical: "https://unbound.example.com",
  },
  openGraph: {
    title: `${siteConfig.brandName} | ${siteConfig.brandTagline}`,
    description: `An independent guide to AI platforms — safe, risky, free models, and tutorial videos.`,
    url: "https://unbound.example.com",
    siteName: siteConfig.brandName,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.brandName} | ${siteConfig.brandTagline}`,
    description: `Independent guide to AI platforms — safe, risky, free, and videos.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: siteConfig.brandName,
              url: "https://unbound.example.com",
              description: `${siteConfig.brandName} — ${siteConfig.brandTagline}`,
              inLanguage: "en-US",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://unbound.example.com?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
