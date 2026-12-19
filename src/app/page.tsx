import SampleRibbon from "@/components/SampleRibbon";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import PricingGuide from "@/components/PricingGuide";
import Faq from "@/components/Faq";
import ProposalFooter from "@/components/NewsletterFooter";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import {
  SITE_URL,
  CITY_PLACEHOLDER,
  DESIGNER_PHONE,
  WORKING_HOURS_PLACEHOLDER,
} from "@/lib/siteConfig";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "[Your Business Name]",
  description:
    "Interior design, decoration, space planning, and full furnishing for homes, offices, and commercial spaces.",
  url: SITE_URL,
  telephone: DESIGNER_PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: "[Street Address]",
    addressLocality: CITY_PLACEHOLDER,
    addressCountry: "NG",
  },
  openingHours: WORKING_HOURS_PLACEHOLDER,
  priceRange: "₦₦",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <SampleRibbon />
      <Header />
      <main className="min-h-screen bg-aura-taupe text-aura-charcoal">
        <Hero />
        <ProjectsCarousel />
        <Services />
        <Process />
        <Testimonials />
        <PricingGuide />
        <Faq />
        <ProposalFooter />
      </main>
      <StickyWhatsApp />
    </>
  );
}
