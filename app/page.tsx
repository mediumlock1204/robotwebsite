import Hero from "@/components/hero";
import IndustryChallenges from "@/components/partners";
import Products from "@/components/products";
import UseCases from "@/components/use-cases";
import Technology from "@/components/technology";
import PlatformSpecs from "@/components/stats";
import About from "@/components/about";
import WhyOrizon from "@/components/testimonials";
import EarlyAdopterProgram from "@/components/pricing";
import HowItWorks from "@/components/how-it-works";
import Faq from "@/components/faq";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="flex flex-col min-h-dvh">
      <Hero />
      <IndustryChallenges />
      <Products />
      <UseCases />
      <Technology />
      <PlatformSpecs />
      <About />
      <WhyOrizon />
      <EarlyAdopterProgram />
      <HowItWorks />
      <Faq />
      <CtaSection />
      <Footer />
    </main>
  );
}
