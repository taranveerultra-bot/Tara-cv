"use client";

import Link from "next/link";
import { useRef } from "react";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";

import { insights } from "@/data/insights";
import Container from "./Container";

const buttonClass = "inline-flex size-11 items-center justify-center rounded-full border border-foreground/25 text-xl transition-colors hover:bg-foreground hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export default function RecentInsights() {
    const track = useRef<HTMLUListElement>(null);

    const move = (direction: -1 | 1) => {
        const list = track.current;
        if (list) list.scrollBy({ left: direction * list.clientWidth });
    };

    return (
        <section id="recent-insights" aria-labelledby="recent-insights-heading" className="border-t border-black/10 bg-hero-background py-14 sm:py-20">
            <Container>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <h2 id="recent-insights-heading" className="text-4xl font-extrabold tracking-tight sm:text-5xl">Recent posts</h2>
                    <div className="flex items-center gap-3">
                        <Link href="/insights" className="mr-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">All insights</Link>
                        <button type="button" aria-label="Previous post" aria-controls="recent-insights-track" className={buttonClass} onClick={() => move(-1)}>
                            <HiArrowLeft aria-hidden="true" />
                        </button>
                        <button type="button" aria-label="Next post" aria-controls="recent-insights-track" className={buttonClass} onClick={() => move(1)}>
                            <HiArrowRight aria-hidden="true" />
                        </button>
                    </div>
                </div>

                <ul
                    id="recent-insights-track"
                    ref={track}
                    aria-label="Recent Insights posts"
                    className="grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-4 overflow-x-auto pb-3 motion-safe:scroll-smooth"
                >
                    {insights.map((insight) => (
                        <li key={insight.slug} className="min-w-0 snap-start rounded-[2rem] border border-black/15 bg-white/70">
                            <article className="p-6 sm:px-10 sm:py-8">
                                <p className="text-sm font-semibold text-secondary">{insight.eyebrow}</p>
                                <h3 className="mt-2 max-w-4xl text-balance text-2xl font-bold leading-tight sm:text-4xl">
                                    <Link href={`/insights/${insight.slug}`} className="inline-flex items-start gap-3 hover:underline hover:underline-offset-4">
                                        {insight.title}
                                        <HiArrowUpRight aria-hidden="true" className="mt-1.5 size-5 shrink-0" />
                                    </Link>
                                </h3>
                                <p className="mt-3 max-w-2xl leading-relaxed text-foreground-accent">{insight.summary}</p>
                            </article>
                        </li>
                    ))}
                </ul>
            </Container>
        </section>
    );
}
