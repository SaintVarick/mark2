import { Navbar } from "./components/Navbar";
import {
  Benefits,
  BrandComm,
  BrandMarquee,
  CaseStudy,
  Elevate,
  Footer,
  Hero,
  LoveAffair,
  Portfolio,
  StoryChapters,
  ValueProps,
  Waitlist,
} from "./components/sections";
import { useScrollProgress } from "./hooks/useScrollReveal";

export default function App() {
  useScrollProgress();

  return (
    <div className="min-h-screen bg-lavender text-ink">
      <div id="scroll-progress" className="scroll-progress" style={{ width: "0%" }} />
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <StoryChapters />
        <ValueProps />
        <BrandComm />
        <Portfolio />
        <Benefits />
        <LoveAffair />
        <Elevate />
        <CaseStudy />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
