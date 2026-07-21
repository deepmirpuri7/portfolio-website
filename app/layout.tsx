import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/lib/metadata";
import Navbar from "@/components/nav/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import PageLoader from "@/components/ui/PageLoader";
import MobileGlowHandler from "@/components/ui/MobileGlowHandler";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.author}`,
  },
  description: siteMetadata.description,
  keywords: siteMetadata.keywords,
  authors: [{ name: siteMetadata.author }],
  creator: siteMetadata.author,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteMetadata.siteUrl,
    siteName: siteMetadata.author,
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [
      {
        url: siteMetadata.ogImage,
        width: 1200,
        height: 630,
        alt: siteMetadata.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.title,
    description: siteMetadata.description,
    images: [siteMetadata.ogImage],
    creator: "@deepeshmirpuri",
  },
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
    icon: "/favicon.svg",
  },
  alternates: {
    canonical: siteMetadata.siteUrl,
  },
};

function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteMetadata.author,
        url: siteMetadata.siteUrl,
        description: siteMetadata.description,
      },
      {
        "@type": "Person",
        name: siteMetadata.author,
        url: siteMetadata.siteUrl,
        email: siteMetadata.email,
        jobTitle: "AI/ML Engineer",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Loyola College",
        },
        sameAs: [siteMetadata.linkedin, siteMetadata.github],
        knowsAbout: [
          "Artificial Intelligence",
          "Machine Learning",
          "Python",
          "Backend Engineering",
          "Computer Vision",
          "Natural Language Processing",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <head>
        <JsonLd />
      </head>
      <body>
        <PageLoader />
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <BackToTop />
        <MobileGlowHandler />
      </body>
    </html>
  );
}
