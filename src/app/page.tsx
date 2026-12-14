import CTA from "@/components/CTA";
import Hero from "@/components/Hero";
import RecentInsights from "@/components/RecentInsights";
import TigerInterlude from "@/components/TigerInterlude";
import ToolsMarquee from "@/components/ToolsMarquee";
import {
    AICreativeSection,
    AboutSection,
    ProjectsSection,
    ServicesSection,
    WhatIThinkSection,
} from "@/components/PortfolioSections";

const HomePage = () => (
    <>
        <Hero />
        <AboutSection />
        <ToolsMarquee />
        <ProjectsSection />
        <ServicesSection />
        <AICreativeSection />
        <WhatIThinkSection />
        <TigerInterlude />
        <CTA />
        <RecentInsights />
    </>
);

export default HomePage;
