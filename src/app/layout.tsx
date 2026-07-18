import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { spaceGrotesk, inter } from "../app/fonts/fonts";
import Grain from "@/components/ui/grain";

const cfAnalyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

const siteUrl = "https://arnab-personal.tech";
const description =
  "I design distributed systems and AI-powered backends — multi-tenant SaaS, event-driven architecture, and LLM pipelines, shipped end-to-end.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Arnab Kumar Pal — Backend & Systems / AI Engineer",
  description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Arnab Kumar Pal — Backend & Systems / AI Engineer",
    description,
    url: siteUrl,
    siteName: "Arnab Kumar Pal",
    type: "website",
    images: [`${siteUrl}/assets/profile2.jpeg`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arnab Kumar Pal — Backend & Systems / AI Engineer",
    description,
    images: [`${siteUrl}/assets/profile2.jpeg`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Arnab Kumar Pal",
  url: siteUrl,
  jobTitle: "Full Stack Developer",
  worksFor: { "@type": "Organization", name: "Bot2Do Technologies" },
  sameAs: ["https://github.com/Arnab2002Pal", "https://linkedin.com/in/arnabpal02/"],
  description,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Grain />
        {children}
        {cfAnalyticsToken && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={`{"token": "${cfAnalyticsToken}"}`}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
