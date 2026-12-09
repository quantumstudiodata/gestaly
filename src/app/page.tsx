import { Faq } from "@/components/Faq";
import { Pricing } from "@/components/Pricing";
import { Calculator, Features, FinalCta, Footer, Header, Hero, Marquee, Steps, Story } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Features />
        <Calculator />
        <Steps />
        <Story />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
