import { siteConfig } from "../content/site.config";
import { CompanyRegisterPlate } from "../sections/CompanyRegisterPlate";
import { ContactSection } from "../sections/ContactSection";
import { EngagementModels } from "../sections/EngagementModels";
import { FaqAccordion } from "../sections/FaqAccordion";
import { HeroSection } from "../sections/HeroSection";
import { ProcessSteps } from "../sections/ProcessSteps";
import { SelectedWork } from "../sections/SelectedWork";
import { ServicesGrid } from "../sections/ServicesGrid";
import { StatsStrip } from "../sections/StatsStrip";
import { TeamGrid } from "../sections/TeamGrid";
import { Testimonial } from "../sections/Testimonial";
import { WhyTheName } from "../sections/WhyTheName";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function App() {
  return (
    <>
      <SiteHeader />
      <div id="top" className="container">
        <HeroSection />
        <StatsStrip />
        <CompanyRegisterPlate />
        <ServicesGrid />
        <ProcessSteps />
        <WhyTheName />
        <SelectedWork />
        {siteConfig.showEngagements && <EngagementModels />}
        <Testimonial />
        {siteConfig.showTeam && <TeamGrid />}
        {siteConfig.showFaq && <FaqAccordion />}
        <ContactSection />
      </div>
      <SiteFooter />
    </>
  );
}
