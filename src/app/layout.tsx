import { Chrome } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { profile, seo, socialLinks } from "@/data/portfolio";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
  themeColor: "#07070a",
  colorScheme: "dark",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Chrome />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
