export interface Insight {
    slug: string;
    eyebrow: string;
    title: string;
    summary: string;
}

export const generativeAiInsight: Insight = {
    slug: "generative-ai-for-business",
    eyebrow: "AI and business operations",
    title: "Generative AI for Business: Practical Applications, Prompt Engineering and Case Studies",
    summary: "How to write better prompts, ground answers in reliable sources and apply AI to everyday business workflows.",
};

export const multimodalAiInsight: Insight = {
    slug: "multimodal-and-agentic-ai-for-business",
    eyebrow: "AI and business operations",
    title: "Multimodal and Agentic AI for Business, in Plain English",
    summary: "See how AI creates images, video and voice, how agents get work done, and when a person should step in.",
};

export const insights: Insight[] = [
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
