import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PromotionsSection } from "@/components/home/PromotionsSection";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { TrustSection } from "@/components/home/TrustSection";
import { WorkshopsSection } from "@/components/home/WorkshopsSection";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { localBusinessJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main>
        <Hero />
        <TrustSection />
        <ServicesGrid />
        <HowItWorks />
        <WorkshopsSection />
        <PromotionsSection />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
