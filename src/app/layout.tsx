import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://www.causalnexussystems.com";
const TITLE = "Causal Nexus Systems — Deterministic, machine-checked AI assurance";
const DESCRIPTION =
  "Deterministic kernels in Rust, proved in Lean 4 on the code itself, run on silicon, with every claim sealed and published. NINURTA, UCAE and AETRA.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s · Causal Nexus Systems" },
  description: DESCRIPTION,
  applicationName: "Causal Nexus Systems",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Causal Nexus Systems",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Causal Nexus Systems" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": SITE + "/#org",
      name: "Causal Nexus Systems LLC",
      alternateName: "CNS",
      url: SITE,
      logo: SITE + "/icon.png",
      founder: { "@type": "Person", name: "Anthony Moreno" },
      address: { "@type": "PostalAddress", addressLocality: "Orlando", addressRegion: "FL", addressCountry: "US" },
      sameAs: [
        "https://www.linkedin.com/company/causal-nexus-systems/",
        "https://www.instagram.com/causalnexussystems/",
        "https://github.com/CausalNexusSystems",
        "https://zenodo.org/search?q=%22Causal%20Nexus%20Systems%22&sort=newest",
      ],
    },
    {
      "@type": "WebSite",
      "@id": SITE + "/#website",
      name: "Causal Nexus Systems",
      alternateName: "CNS",
      url: SITE,
      publisher: { "@id": SITE + "/#org" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
