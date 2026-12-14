import type { Metadata } from "next";
import Link from "next/link";

import Container from "@/components/Container";
import { insights } from "@/data/insights";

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
