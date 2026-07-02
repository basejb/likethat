import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { PlatformStrip } from "@/components/platform-strip";
import { HowItWorks } from "@/components/how-it-works";
import { FeatureShowcase } from "@/components/feature-showcase";
import { Statement } from "@/components/statement";
import { Faq } from "@/components/faq";
import { FooterCta } from "@/components/footer-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <PlatformStrip />
        <HowItWorks />
        <Statement />
        <FeatureShowcase />
        <Faq />
        <FooterCta />
      </main>
      <Footer />
    </>
  );
}
