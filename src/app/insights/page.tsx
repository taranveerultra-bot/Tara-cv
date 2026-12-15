import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/Container";
import { dataAnalysisPreview, insights } from "@/data/insights";

export const metadata: Metadata = {
    title: "Insights",
    description: "Notes, answers and practical observations from Taran.",
    alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
    return (
        <>
            <section className="bg-primary pb-12 pt-28 sm:pb-16 sm:pt-36">
                <Container>
                    <h1 className="text-5xl font-extrabold leading-tight sm:text-7xl">
                        Insights
                    </h1>
                </Container>
            </section>

            <section className="py-20 sm:py-28">
                <Container>
                    <article className="mb-10 max-w-3xl">
                        <p className="mb-2 text-sm font-semibold text-foreground-accent">{dataAnalysisPreview.eyebrow}</p>
                        <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">
                            <Link href={`/insights/${dataAnalysisPreview.slug}`} className="underline-offset-4 hover:underline focus-visible:underline">
                                {dataAnalysisPreview.title}
                            </Link>
                        </h2>
                        <p className="mt-4 leading-relaxed text-foreground-accent">{dataAnalysisPreview.summary}</p>
                    </article>

                    <article id="generative-ai-and-automation-for-business" className="mb-10 max-w-3xl scroll-mt-28">
                        <p className="mb-2 text-sm font-semibold text-foreground-accent">Upcoming post</p>
                        <h2 className="text-2xl font-extrabold leading-tight sm:text-4xl">
                            Generative AI and Automation for Business
                        </h2>
                        <div className="mt-4 space-y-3 leading-relaxed text-foreground-accent">
                            <p>How businesses can use AI to automate everyday work, from following up on enquiries to preparing weekly reports.</p>
                            <p>The power of AI in data analysis. Use tools like Power BI and Google Sheets to spot trends, check results and make better decisions.</p>
                            <p>How bots can answer common questions, collect details and hand off to a person when needed.</p>
                        </div>
                    </article>

                    <div className="border-t border-black/20">
                        {insights.map((insight) => (
                            <article key={insight.slug} className="border-b border-black/20">
                                <Link
                                    href={`/insights/${insight.slug}`}
                                    className="group grid gap-3 py-7 sm:py-9 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8"
                                >
                                    <h2 className="max-w-4xl text-2xl font-extrabold leading-tight sm:text-4xl">
                                        {insight.title}
                                    </h2>
                                    <span className="font-semibold underline-offset-4 group-hover:underline group-focus-visible:underline">
                                        Read insight
                                    </span>
                                </Link>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>
        </>
    );
}
