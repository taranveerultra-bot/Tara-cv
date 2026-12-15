import CTA from "@/components/CTA";
import Container from "@/components/Container";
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
        <div id="ai-and-data-analysis" className="border-t border-black/10 py-12 sm:py-16">
            <Container>
                <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-foreground-accent">
                    <p>AI can already do much of the heavy lifting in data analysis. The key is knowing what questions to ask, how to interpret results, and how to identify errors. With the right knowledge, you can confidently guide AI, verify its outputs, and make better business decisions.</p>
                    <p>AI can sound confident and still be wrong. That&apos;s why it&apos;s important to understand enough about data to challenge assumptions, spot mistakes, and ensure AI-generated insights actually make sense.</p>
                </div>
            </Container>
        </div>
    </>
);

export default HomePage;
