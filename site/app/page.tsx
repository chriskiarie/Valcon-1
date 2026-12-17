import { About } from "@/components/About";
import { ClosingCTA } from "@/components/ClosingCTA";
import { ContactBand } from "@/components/ContactBand";
import { Container } from "@/components/Container";
import { FleetWindow } from "@/components/FleetWindow";
import { FlybySystem } from "@/components/FlybySystem";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { EastAfricaMap } from "@/components/EastAfricaMap";
import { HowItWorks } from "@/components/HowItWorks";
import { IntroFeature } from "@/components/IntroFeature";
import { ServicesSection } from "@/components/ServicesSection";
import { SocialsBand } from "@/components/SocialsBand";
import { VideoGallery } from "@/components/VideoGallery";
import { getHome, getServices, getSite } from "@/lib/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://valconair.co.ke";

export default function Home() {
  const site = getSite();
  const home = getHome();
  const services = getServices();

  return (
    <div className="page page--home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: "Valcon Air",
                alternateName: ["Valcon Air Solutions", "Valcon Air Solutions Limited"],
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              {
                "@type": "Airline",
                "@id": `${SITE_URL}/#org`,
                name: "Valcon Air Solutions",
                alternateName: "Valcon Air",
                url: `${SITE_URL}/`,
                logo: `${SITE_URL}/icon.png`,
                image: `${SITE_URL}/og.png`,
                description: site.description,
                email: site.email,
                telephone: site.phoneTel,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Skyward Express Building, 4th Floor, Wilson Airport",
                  addressLocality: "Nairobi",
                  addressCountry: "KE",
                },
              },
            ],
          }),
        }}
      />
      <Hero />
      <FlybySystem />
      <IntroFeature />
      <FleetWindow copy={home.fleet} />
      <VideoGallery copy={home.gallery} />
      <ServicesSection services={services} copy={home.services} />
      <HowItWorks />
      <EastAfricaMap />
      <About />
      <ContactBand site={site} copy={home.visit} />
      <div className="final-screen">
        <div className="final-screen__main">
          <Container>
            <ClosingCTA />
            <SocialsBand />
          </Container>
        </div>
        <Footer compact />
      </div>
    </div>
  );
}
