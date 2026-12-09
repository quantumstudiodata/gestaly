import { Faq } from "@/components/Faq";
import { Pricing } from "@/components/Pricing";
import { Audience, Features, FinalCta, Footer, Header, Hero, Steps, Story } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Audience />
        <Features />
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
