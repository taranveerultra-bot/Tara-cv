import Image from "next/image";
import Link from "next/link";
import { HiChevronDown } from "react-icons/hi2";
import { SiFacebook, SiInstagram, SiMeta, SiX } from "react-icons/si";

import AiVideoSample, { featuredAiVideoId } from "./AiVideoSample";
import Container from "./Container";
import Icon from "./Icon";
import Section from "./Section";
import { services } from "@/data/services";
import ProjectsCarousel from "./ProjectsCarousel";

type Certification = {
    title: string;
    badge?: string;
    badgeAlt?: string;
    credentialUrl?: string;
};

const certifications: Certification[] = [
    {
        title: "Google Ads Search Certification",
        badge: "/images/google-ads-search-certified.png",
        badgeAlt: "Google Ads Search Certified badge",
        credentialUrl: "https://skillshop.credential.net/e5e90a98-3c4b-4a10-b481-b19713b00d52",
    },
    {
        title: "Google Analytics Certification",
        badge: "/images/google-analytics-certified.png",
        badgeAlt: "Google Analytics Certified badge",
        credentialUrl: "https://skillshop.credential.net/807c8ed7-4da4-4960-aac6-e001e9344d5c",
    },
    {
        title: "SEO Essentials with Semrush",
        badge: "/images/semrush-logo.png",
        badgeAlt: "Semrush logo",
        credentialUrl: "https://static.semrush.com/academy/certificates/cc07759122/taran-veer_25.pdf",
    },
    {
        title: "Local SEO Essentials with Semrush",
        badge: "/images/semrush-logo.png",
        badgeAlt: "Semrush logo",
        credentialUrl: "https://static.semrush.com/academy/certificates/7ee9f9d0da/taran-veer_25.pdf",
    },
    {
        title: "AI Search Operating System",
        badge: "/images/semrush-logo.png",
        badgeAlt: "Semrush logo",
        credentialUrl: "https://static.semrush.com/academy/certificates/c768189311/taran-veer_37.pdf",
    },
    {
        title: "Content Marketing Certified",
        badge: "/images/hubspot-logo.png",
        badgeAlt: "HubSpot logo",
        credentialUrl: "https://app-ap1.hubspot.com/academy/achievements/v8g50dsz/en/1/taran-veer/content-marketing-certified",
    },
];

export const ProjectsSection = () => (
    <div className="bg-white">
        <Container>
            <Section
                id="projects"
                title="I build platforms for a national audience and help businesses grow through search and paid ads"
                centered
                compactTitle
            >
                <ProjectsCarousel />
                <article id="local-business-growth" aria-labelledby="local-business-growth-heading" className="mt-12 max-w-4xl border-t border-black/15 pt-8 text-left sm:mt-16 sm:pt-10">
                    <h3 id="local-business-growth-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
                        From a Local Service Business to an Established Brand
                    </h3>
                    <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-foreground-accent">
                        <p>Over three years, I helped transform a local service company into an established brand with a strong online presence across multiple New Zealand markets.</p>
                        <p>Starting from the ground up, I developed a long-term growth strategy combining SEO, Google Ads, content marketing, local search visibility and community partnerships. Rather than relying entirely on paid advertising, I focused on building sustainable organic visibility, generating consistent customer enquiries and strengthening the company&apos;s reputation.</p>
                        <p>As the business grew, I introduced automation, internal systems and standard operating procedures to improve operational efficiency and support expansion into new markets.</p>
                        <p>The achievement was not simply building a website or running advertising campaigns. It was creating a connected business ecosystem that supported customer acquisition, revenue growth, operational efficiency and long-term brand recognition.</p>
                        <p className="font-semibold text-foreground">Measurable results can be provided upon request.</p>
                    </div>
                </article>
            </Section>
        </Container>
    </div>
);

export const AICreativeSection = () => (
    <div className="bg-foreground text-white">
        <Container>
            <section
                id="ai-creative"
                className="grid gap-12 py-20 lg:grid-cols-[.75fr_1.25fr] lg:items-center lg:gap-16 lg:py-28"
                aria-labelledby="ai-creative-heading"
            >
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
                        AI creative work
                    </p>
                    <h2
                        id="ai-creative-heading"
                        className="mt-5 max-w-3xl text-4xl font-extrabold leading-[.95] sm:text-6xl"
                    >
                        100% AI video and image production.
                    </h2>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl">
                        <AiVideoSample videoId={featuredAiVideoId} title="100% AI-generated video production work sample one" />
                    </div>
                    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl">
                        <AiVideoSample videoId="938mezzkcqw" title="100% AI-generated video production work sample two" />
                    </div>
                    <div className="space-y-5 border-t border-white/20 pt-6 sm:col-span-2">
                        <div className="flex items-start gap-3">
                            <SiMeta className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                            <p className="text-base leading-relaxed text-white/75">
                                <span className="font-semibold text-white">Meta Ads</span> for targeted paid
                                distribution across Facebook and Instagram when it supports the goal.
                            </p>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="mt-1 flex shrink-0 gap-2 text-primary" aria-hidden="true">
                                <SiX className="h-4 w-4" />
                                <SiFacebook className="h-4 w-4" />
                                <SiInstagram className="h-4 w-4" />
                            </div>
                            <p className="text-base leading-relaxed text-white/75">
                                I also adapt and distribute content across X, Facebook and Instagram when an existing
                                audience can give the work greater reach and a longer life.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </Container>
    </div>
);

export const WhatIThinkSection = () => (
    <div className="bg-white">
        <Container>
            <section
                className="grid items-center gap-8 border-y border-black/15 py-14 sm:py-16 md:grid-cols-[.75fr_1.25fr] md:gap-12"
                aria-labelledby="what-i-think-heading"
            >
                <h2
                    id="what-i-think-heading"
                    className="text-4xl font-extrabold leading-none tracking-tight sm:text-5xl"
                >
                    What I think.
                </h2>
                <Link
                    href="/insights"
                    aria-label="Read Taran's articles and thoughts"
                    className="group relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-black outline-none ring-primary transition focus-visible:ring-4"
                >
                    <Image
                        src="/images/what-i-think-brain.png"
                        alt="A connected wireframe brain representing ideas and thought"
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                </Link>
            </section>
        </Container>
    </div>
);

export const ServicesSection = () => (
    <div className="bg-hero-background">
        <Container>
            <Section
                id="services"
                title="The work I do every day—and my expertise."
                centered
            >
                <div className="border-t border-black/20">
                    {services.map((service, index) => (
                        <article key={service.title} className="group grid gap-4 border-b border-black/20 py-7 md:grid-cols-[4rem_.8fr_1.2fr] md:items-start md:gap-8">
                            <span className="font-mono text-sm text-foreground-accent">0{index + 1}</span>
                            <div className="flex items-center gap-4">
                                <Icon name={service.icon} className="h-6 w-6 text-secondary" />
                                <h3 className="text-2xl font-bold">{service.title}</h3>
                            </div>
                            <div>
                                <p className="leading-relaxed text-foreground-accent">{service.description}</p>
                                <p className="mt-3 text-sm font-semibold">{service.deliverables.join(" · ")}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>
        </Container>
    </div>
);

export const AboutSection = () => (
    <div id="about" className="bg-primary py-20 lg:py-32">
        <Container>
            <div className="grid items-start gap-12 lg:grid-cols-[.7fr_1.3fr]">
                <div>
                    <h3 className="max-w-md text-2xl font-extrabold leading-tight text-secondary">At a glance</h3>
                    <dl className="mt-5 max-w-md divide-y divide-black/20 border-y border-black/20">
                        <div className="py-4">
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary/70">Based in</dt>
                            <dd className="mt-1 font-semibold text-secondary">Auckland, New Zealand</dd>
                        </div>
                        <div className="py-4">
                            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary/70">Local experience</dt>
                            <dd className="mt-1 font-semibold leading-relaxed text-secondary">
                                More than a decade across New Zealand
                            </dd>
                        </div>
                    </dl>
                    <section id="qualifications" aria-labelledby="qualifications-heading" className="mt-6 max-w-md space-y-4 text-secondary">
                        <h3 id="qualifications-heading" className="text-2xl font-extrabold leading-tight">
                            Qualifications and studies
                        </h3>
                        <div className="rounded-[2rem] border border-black/20 bg-white/70 p-5">
                            <div className="flex items-start gap-3">
                                <Link
                                    href="https://www.ara.ac.nz/"
                                    className="shrink-0 rounded-lg bg-[#00565c] p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    <Image
                                        src="/images/ara-logo.png"
                                        alt="Ara Institute of Canterbury website"
                                        width={432}
                                        height={174}
                                        sizes="88px"
                                        className="h-auto w-[88px]"
                                    />
                                </Link>
                                <div>
                                    <h4 className="text-xl font-bold leading-tight">Management studies (Level 7)</h4>
                                    <p className="mt-1 text-sm font-semibold">Ara Institute of Canterbury, Christchurch</p>
                                </div>
                            </div>
                            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                                <li>Operations Management</li>
                                <li>Production Management</li>
                                <li>Project Management</li>
                                <li>Product Development</li>
                                <li>Resource Integration Management</li>
                                <li>Preparation for Work Placement</li>
                                <li>Industry Project</li>
                            </ul>
                        </div>
                        <details className="group rounded-[2rem] border border-black/20 bg-white/70">
                            <summary className="cursor-pointer list-none rounded-[2rem] p-5 hover:bg-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
                                <h4 className="flex items-center justify-between gap-3 text-xl font-bold leading-tight">
                                    <span>Bachelor of Mechanical Engineering (Level 7)</span>
                                    <HiChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 group-open:rotate-180" />
                                </h4>
                            </summary>
                            <div className="space-y-3 px-5 pb-5 text-sm leading-relaxed">
                                <p>I studied mechanical engineering at Level 7 and spent about seven years in the field before changing careers. I started on the shop floor, packing orders and working in warehouses, then moved into welding, fabrication and machining.</p>
                                <p>At Vulcan Stainless in New Zealand, I worked with a range of machines and took on quality control. Starting on the floor taught me how a job comes together and what it takes to get it right.</p>
                            </div>
                        </details>
                        <div className="rounded-[2rem] border border-black/20 bg-white/70 p-5">
                            <h4 className="text-xl font-bold leading-tight">CAD Design</h4>
                        </div>
                        <div className="rounded-[2rem] border border-black/20 bg-white/70 p-5">
                            <div className="flex items-center gap-3 sm:gap-4">
                                <Link
                                    href="https://training.tafensw.edu.au/badges/badge.php?hash=f0d5961cb18f3cbe972d5f404c22d8557e350c7e"
                                    aria-label="Verify the Generative AI and its Business Applications badge"
                                    className="shrink-0 rounded-lg transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                                >
                                    <Image
                                        src="/images/iatd-generative-ai-microskill.webp"
                                        alt="Institute of Applied Technology Digital Microskill badge"
                                        width={512}
                                        height={512}
                                        sizes="(min-width: 640px) 104px, 72px"
                                        className="h-auto w-[72px] sm:w-[104px]"
                                    />
                                </Link>
                                <div className="min-w-0">
                                    <h4 className="text-xl font-bold leading-tight">Generative AI and its Business Applications</h4>
                                    <p className="mt-1 text-lg font-semibold">TAFE NSW, Australia</p>
                                </div>
                            </div>
                            <Link
                                href="/insights/generative-ai-for-business"
                                className="mt-3 inline-block text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                                Read my insight on generative AI for business
                            </Link>
                        </div>
                    </section>
                    <div className="mt-6 max-w-md space-y-4">
                        {certifications.map((certification) => (
                            <article
                                key={certification.title}
                                className="rounded-[2rem] border border-black/20 bg-white/70 p-5"
                            >
                                <div className="flex items-center gap-4">
                                    {certification.badge && certification.badgeAlt ? (
                                        <Image
                                            src={certification.badge}
                                            alt={certification.badgeAlt}
                                            width={104}
                                            height={104}
                                            className="h-24 w-24 shrink-0 rounded-full"
                                        />
                                    ) : (
                                        <div
                                            className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#ff642d] text-4xl font-extrabold text-white"
                                            aria-hidden="true"
                                        >
                                            S
                                        </div>
                                    )}
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary/65">
                                            Certification
                                        </p>
                                        <h3 className="mt-1 text-xl font-bold leading-tight text-secondary">
                                            {certification.title}
                                        </h3>
                                    </div>
                                </div>
                                {certification.credentialUrl ? (
                                    <Link
                                        href={certification.credentialUrl}
                                        target="_blank"
                                        rel="nofollow noopener noreferrer"
                                        className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-secondary px-5 py-2.5 text-sm font-semibold text-secondary transition hover:bg-secondary hover:text-white"
                                    >
                                        View certificate
                                    </Link>
                                ) : null}
                            </article>
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="max-w-5xl text-4xl font-extrabold leading-[.95] sm:text-6xl lg:text-7xl">
                        Practical by background. Curious by nature.
                    </h2>
                    <p className="mt-8 max-w-3xl text-xl leading-relaxed text-secondary">
                        I&apos;m Taran, and I&apos;m 35. I started with a mechanical engineering background, which
                        taught me to be practical, work from the ground up and understand how things fit together.
                        Since then, I&apos;ve studied and worked across engineering, design, business and marketing.
                    </p>
                    <p className="mt-6 max-w-3xl text-xl leading-relaxed text-secondary">
                        Marketing has been a major part of my work for years, but I&apos;m always willing to learn
                        something new and take on an unfamiliar problem. Whatever I work on, I care about doing it
                        properly. I treat every project like my name is on it—because it is.
                    </p>

                    <div className="mt-8 max-w-3xl border-l-4 border-secondary pl-6">
                        <h3 className="text-2xl font-bold text-secondary">
                            A normal workday goes beyond marketing.
                        </h3>
                        <p className="mt-3 leading-relaxed text-secondary/80">
                            I spend a lot of my day talking with people, understanding what they need and helping teams
                            move things forward. I work across sales conversations, process improvements and everyday
                            operational challenges—staying close to customers and the practical side of how things run.
                        </p>
                    </div>

                    <p className="mt-6 max-w-3xl leading-relaxed text-secondary/80">
                        New Zealand has been home for more than a decade. I studied in Christchurch and have spent most
                        of my time here in Auckland and Christchurch. Working closely with people and teams in New
                        Zealand has taught me that trust, reputation and keeping your word matter as much as the
                        marketing itself.
                    </p>

                    <p className="mt-6 max-w-3xl leading-relaxed text-secondary/80">
                        Outside work, I like to stay active through running and the gym. I enjoy dancing, discovering
                        new food and travelling when I get the chance.
                    </p>

                    <div className="mt-10 max-w-3xl border-y border-black/25 py-7">
                        <h3 className="text-2xl font-bold text-secondary">Clear systems make good work easier.</h3>
                        <p className="mt-3 leading-relaxed text-secondary/80">
                            I&apos;m a strong believer in standard operating procedures. Often, the best automation
                            starts with a clear document that a new person can understand. Coordinating work with
                            overseas virtual assistants has reinforced that lesson, while I remain hands-on and
                            accountable for the result.
                        </p>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t border-black/25 pt-6 text-sm font-semibold">
                        <span>Auckland, New Zealand</span>
                        <span>Independent & hands-on</span>
                        <span>Always learning</span>
                    </div>

                    <section id="video-introduction" aria-labelledby="video-introduction-heading" className="mt-12 rounded-[2rem] border border-black/20 bg-white/70 p-5 sm:p-7">
                        <h3 id="video-introduction-heading" className="text-2xl font-bold text-secondary">
                            Video introduction
                        </h3>
                        <video
                            aria-labelledby="video-introduction-heading"
                            className="mx-auto mt-5 aspect-[478/850] w-full max-w-[17rem] rounded-2xl bg-black object-contain"
                            controls
                            playsInline
                            poster="/videos/taran-introduction.jpg"
                            preload="none"
                        >
                            <source src="/videos/taran-introduction.mp4" type="video/mp4" />
                            <a href="/videos/taran-introduction.mp4">Open the video introduction</a>
                        </video>
                    </section>
                </div>
            </div>
            <div className="mt-12 flex flex-col gap-5 border-t border-black/25 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-2xl text-lg font-semibold text-secondary">
                    Common questions you might have.
                </p>
                <Link
                    href="/insights/10-questions-before-we-speak"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3 font-semibold text-white transition hover:bg-secondary"
                >
                    Read my answers
                </Link>
            </div>
        </Container>
    </div>
);

