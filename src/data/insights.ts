export interface Insight {
    slug: string;
    eyebrow: string;
    title: string;
    summary: string;
}

export const generativeAiInsight: Insight = {
    slug: "generative-ai-for-business",
    eyebrow: "AI and business operations",
    title: "Generative AI for Business: Practical Applications",
    summary: "How to write better prompts, ground answers in reliable sources and apply AI to everyday business workflows.",
};

export const multimodalAiInsight: Insight = {
    slug: "multimodal-and-agentic-ai-for-business",
    eyebrow: "AI and business operations",
    title: "Multimodal and Agentic AI for Business",
    summary: "See how AI creates images, video and voice, how agents get work done, and when a person should step in.",
};

export const responsibleAiInsight: Insight = {
    slug: "using-generative-ai-responsibly-in-business",
    eyebrow: "AI and business operations",
    title: "Using Generative AI Responsibly in Business",
    summary: "How businesses can use generative AI creatively while protecting private data, respecting copyright, and checking for bias, errors and misleading content.",
};

export const websiteDesignInsight: Insight = {
    slug: "how-i-design-a-website-for-a-business",
    eyebrow: "Website design",
    title: "How I Design a Website for a Business",
    summary: "How I design for different markets, take care of the technical side and keep improving after launch.",
};

export const dataAnalysisPreview: Insight = {
    slug: "data-analysis-for-business",
    eyebrow: "Upcoming post · Before New Year 2027",
    title: "Data Analysis for Business with Power BI, Google Sheets and AI Bots",
    summary: "I will be talking about new ways to analyse business data using familiar tools like Power BI and Google Sheets. I’ll also show how AI bots can help spot patterns, explain changes in simple words and suggest what to check next.",
};

export const insights: Insight[] = [
    websiteDesignInsight,
    responsibleAiInsight,
    multimodalAiInsight,
    generativeAiInsight,
    {
        slug: "10-questions-before-we-speak",
        eyebrow: "Work and availability",
        title: "10 questions you might have before we speak",
        summary:
            "Straight answers about my experience, work rights, availability and the way I approach work.",
    },
];
