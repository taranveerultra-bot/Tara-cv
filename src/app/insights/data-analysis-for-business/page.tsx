import type { Metadata } from "next";

import Container from "@/components/Container";
import { dataAnalysisPreview } from "@/data/insights";

const { eyebrow, slug, summary, title } = dataAnalysisPreview;

export const metadata: Metadata = {
    title,
    description: summary,
    alternates: { canonical: `/insights/${slug}` },
};

export default function DataAnalysisPreviewPage() {
    return (
        <article>
            <header className="bg-primary pb-12 pt-28 sm:pb-16 sm:pt-36">
                <Container>
                    <p className="mb-3 font-semibold">{eyebrow}</p>
                    <h1 className="max-w-5xl text-balance text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">{title}</h1>
                    <p className="mt-4 font-semibold">By Taran</p>
                </Container>
            </header>
            <Container>
                <p className="mx-auto max-w-4xl py-12 text-lg leading-relaxed text-foreground-accent sm:py-20">{summary}</p>
            </Container>
        </article>
    );
}
