import type { Metadata, Viewport } from "next";
import { Arimo, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { CursorGlow } from "@/components/CursorGlow";
import { ConceptPill } from "@/components/ConceptPill";
import { Header } from "@/components/Header";
import { ScrollChoreography } from "@/components/ScrollChoreography";
import { getSite } from "@/lib/content";
import { INTRO_INIT_SCRIPT } from "@/lib/intro";
import { Splash } from "@/components/Splash";

// Helvetica (client request) via the system stack, which every Apple device has. Arimo, a metric-compatible
// Helvetica/Arial look-alike, is only downloaded on devices (Android, Linux) that have neither Helvetica nor Arial.
// The original serif, kept only for the landing-page headline (client request).
const heroFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hero",
  display: "swap",
});

// The landing page keeps the original body font (client request).
const homeTextFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const textFont = Arimo({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-arimo",
  preload: false,
  display: "swap",
});

const siteContent = getSite();

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://valconair.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    siteName: siteContent.name,
    title: siteContent.metaTitle,
    description: siteContent.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Valcon Air" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  title: {
    default: siteContent.metaTitle,
    template: `%s | ${siteContent.name}`,
  },
  description: siteContent.description,
  alternates: { canonical: "./" },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Keep in sync with --color-brand in styles/tokens.css.
  themeColor: "#3F0082",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const site = getSite();

  return (
    <html lang="en" className={`${heroFont.variable} ${homeTextFont.variable} ${textFont.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INTRO_INIT_SCRIPT }} />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Airline",
              name: "Valcon Air Solutions",
              alternateName: "Valcon Air",
              url: SITE_URL,
              logo: `${SITE_URL}/images/brand/valcon-icon.png`,
              image: `${SITE_URL}/og.png`,
              email: site.email,
              telephone: site.phoneTel,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Skyward Express Building, 4th Floor, Wilson Airport",
                addressLocality: "Nairobi",
                addressCountry: "KE",
              },
            }),
          }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Splash />
        <Header site={site} />
        <main id="main" className="site-main" tabIndex={-1}>
          {children}
        </main>
        <CursorGlow />
        <ConceptPill message={site.notices.conceptPill} />
        <ScrollChoreography />
      </body>
    </html>
  );
}
