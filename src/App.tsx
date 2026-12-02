import { Navbar } from "./components/Navbar";
import { DoorsIntro } from "./components/DoorsIntro";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { WhySection } from "./sections/WhySection";
import { LosingSection } from "./sections/LosingSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { AiEraSection } from "./sections/AiEraSection";
import { NichesSection } from "./sections/NichesSection";
import { IncludedSection } from "./sections/IncludedSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { ProjectsSection } from "./sections/ProjectsSection";
import { FeedbacksSection } from "./sections/FeedbacksSection";
import { AboutLanaSection } from "./sections/AboutLanaSection";
import { FaqSection } from "./sections/FaqSection";
import { FinalCtaFooter } from "./sections/FinalCtaFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--ink)]">
      <Navbar />

      <main>
        <DoorsIntro />

        <div className="divider-gold" aria-hidden="true" />
        <WhySection />

        <div className="divider-gold" aria-hidden="true" />
        <LosingSection />

        <div className="divider-gold" aria-hidden="true" />
        <ComparisonSection />

        <div className="divider-gold" aria-hidden="true" />
        <AiEraSection />

        <div className="divider-gold" aria-hidden="true" />
        <NichesSection />

        <div className="divider-gold" aria-hidden="true" />
        <IncludedSection />

        <div className="divider-gold" aria-hidden="true" />
        <HowItWorksSection />

        <div className="divider-gold" aria-hidden="true" />
        <ProjectsSection />

        <div className="divider-gold" aria-hidden="true" />
        <FeedbacksSection />

        <div className="divider-gold" aria-hidden="true" />
        <AboutLanaSection />

        <div className="divider-gold" aria-hidden="true" />
        <FaqSection />

        <div className="divider-gold" aria-hidden="true" />
        <FinalCtaFooter />
      </main>

      <WhatsAppFloat />
    </div>
  );
}
