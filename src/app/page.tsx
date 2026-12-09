import { Faq } from "@/components/Faq";
import { Pricing } from "@/components/Pricing";
import {
  Calculator,
  Different,
  FinalCta,
  Footer,
  Header,
  Hero,
  Marquee,
  Modules,
  Steps,
  Story,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Modules />
        <Different />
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
