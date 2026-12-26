import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Sky } from "@/components/scene/Sky";
import { profile, seo, socialLinks } from "@/data/portfolio";
import type { Metadata, Viewport } from "next";
import { Anybody, Instrument_Sans } from "next/font/google";
import "./globals.css";

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: {
    default: seo.title,
    template: `%s | ${profile.name}`,
  },
  description: seo.description,
  keywords: [
    "Ibrahim Javed Abbasi",
    "AI Developer",
    "Full-Stack Developer",
    "RAG Systems",
    "LLM Applications",
    "Python Developer",
    "React Developer",
    "Islamabad",
    "SZABIST",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: seo.siteUrl,
    title: seo.title,
    description: seo.description,
    siteName: profile.name,
    images: [{ url: "/images/profile/ibrahim-portrait.jpg", width: 1200, height: 1500, alt: profile.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/images/profile/ibrahim-portrait.jpg"],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  themeColor: "#0a47b5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const sameAs = socialLinks.filter((l) => l.url && l.icon !== "email").map((l) => l.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.positioning,
    description: seo.description,
    email: profile.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressCountry: "PK",
    },
    url: seo.siteUrl,
    ...(sameAs.length > 0 && { sameAs }),
    knowsAbout: [
      "Artificial Intelligence",
      "Retrieval-Augmented Generation",
      "LLM Applications",
      "Full-Stack Development",
      "Python",
      "React",
      "Workflow Automation",
      "E-commerce",
      "Digital Marketing",
    ],
  };

  return (
    <html
      lang="en"
      className={`${anybody.variable} ${instrument.variable}`}
    >
      <body className="site">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Sky />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
