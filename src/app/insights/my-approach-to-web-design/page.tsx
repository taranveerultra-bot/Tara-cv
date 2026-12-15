import type { Metadata } from "next";
import Image from "next/image";

import Container from "@/components/Container";
import { websiteDesignInsight } from "@/data/insights";

const { slug, title, summary } = websiteDesignInsight;

export const metadata: Metadata = {
    title,
    description: summary,
    alternates: { canonical: `/insights/${slug}` },
};

const headingClass = "text-2xl font-extrabold leading-tight text-secondary sm:text-3xl";

export default function WebsiteDesignInsightPage() {
    return (
        <article>
            <header className="bg-primary pb-12 pt-28 sm:pb-16 sm:pt-36">
                <Container>
                    <h1 className="max-w-5xl text-balance text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">{title}</h1>
                    <p className="mt-4 font-semibold">By Taran</p>
                </Container>
            </header>

            <Container>
                <div className="mx-auto max-w-4xl space-y-12 pt-12 text-lg leading-relaxed text-foreground-accent sm:pt-20">
                    <section className="space-y-4">
                        <h2 className={headingClass}>What I think about before I design</h2>
                        <p>When I start designing a website, I ask three things. Who is coming to this site? What should they feel when they land? What do they need to do next?</p>
                        <p>That’s where visual hierarchy comes in. It’s the order in which your eye sees things. For <strong>Harmony Clean</strong>, the first thing I want a commercial customer to feel is trust. Start with a clear message about what the team does, show the people behind the business in a short team video, and make the enquiry button easy to find.</p>
                        <p>The earlier <strong>Harmony Clean</strong> site looked more traditional. It was a young business, and I wanted it to feel familiar and established. It brought in enquiries. When the focus shifted to commercial customers, I changed the site to show more of the team and give those customers a reason to trust us.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className={headingClass}>The psychology of website design</h2>
                        <p>In a lower-priced market, a site that looks too expensive can make people think the quote will be too high. For a luxury audience, I like a calmer design with fewer images, subtle colours and a few carefully chosen words.</p>
                        <div className="space-y-2">
                            <h3 className="text-xl font-bold text-secondary">External design example</h3>
                            <p className="text-xl leading-relaxed sm:text-2xl">I appreciate simple, well-considered design. Subtle colours, clean layouts, and strong visual hierarchy can have a powerful impact. I’m interested in how design shapes first impressions and influences the way people interact with content.</p>
                        </div>
                        <p>I take a similar approach with <strong>The Matchmaking Bureau</strong>. I use fewer images and faces. The design is subtle, and the feeling matters.</p>
                        <p>With <strong>TaxPop</strong>, people come with a tax issue they want to sort out. The design is minimal so they can get to the right information or tool quickly.</p>
                        <p>I’m building <strong>Aotearoa Club</strong> now. My goal is to make it one of New Zealand’s biggest platforms for art, culture, dance and mindful activities like yoga.</p>
                    </section>

                    <section className="space-y-4">
                        <h2 className={headingClass}>The technical side of a website</h2>
                        <ul className="list-disc space-y-2 pl-6">
                            <li>Website speed, from the landing page to the pages people visit next</li>
                            <li>Website architecture, including folder structure, page structure and slugs</li>
                            <li>Technical SEO, including schema data, canonical tags and <code>robots.txt</code></li>
                            <li>Internal and external links, including follow and nofollow links and where backlinks come from</li>
                            <li>Analytics and Google tools</li>
                        </ul>
                    </section>

                    <section className="space-y-4">
                        <h2 className={headingClass}>Website technology</h2>
                        <p>I start with what people need to do on the site and what the team needs to manage. That tells me which tools the site needs.</p>
                        <ul className="list-disc space-y-2 pl-6">
                            <li><strong>Content and filters.</strong> A CMS such as Sanity, a clear blog structure and filters that help people narrow down what they see.</li>
                            <li><strong>Bookings and forms.</strong> Booking systems for customers or businesses, calendars, form submissions and file storage.</li>
                            <li><strong>Accounts and payments.</strong> Clerk or Supabase for sign-in, memberships and subscriptions, and Stripe or Airwallex for payments.</li>
                            <li><strong>Data.</strong> Neon or Supabase for website data, and Firebolt for analytics workloads.</li>
                            <li><strong>Hosting and development.</strong> Vercel or Netlify for cloud hosting, Cloudflare for handling traffic, and GitHub and Codex for development.</li>
                            <li><strong>Email and automation.</strong> Email systems, push notifications, n8n workflows and lead discovery with Hunter.io, Apollo or Google Maps APIs.</li>
                            <li><strong>AI and internal tools.</strong> Chatbots, knowledge bases and LangChain, plus internal boards, website SOPs and <code>AGENTS.md</code> for project instructions.</li>
                        </ul>
                    </section>

                </div>

                <section aria-labelledby="improving-after-launch" className="mx-auto my-12 grid max-w-6xl items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)_minmax(0,1fr)] lg:gap-10 sm:mb-20">
                    <Image
                        src="/images/website-design-painter.webp"
                        alt="A painter working on a canvas at an easel"
                        width={720}
                        height={960}
                        sizes="(min-width: 1024px) 300px, 256px"
                        className="mx-auto h-auto w-full max-w-64 rounded-2xl lg:max-w-none"
                    />
                    <div className="mx-auto max-w-2xl space-y-4 text-lg leading-relaxed text-foreground-accent">
                        <h2 id="improving-after-launch" className={headingClass}>Keep improving after launch</h2>
                        <p>The first version is the base. I look at a website after launch the way a painter looks at a painting. Does this belong here? Would that work better somewhere else? With a website, I can move things around and use enquiry data to see whether the change helped. That’s how I keep improving it.</p>
                        <p>I chose the painter for the left and the sculptor for the right to show two ways to improve the work. A painter can add a detail. A sculptor can take one away. On a website, even where you put an image has a reason.</p>
                    </div>
                    <Image
                        src="/images/website-design-stone-carver.webp"
                        alt="A stone carver concentrating as he works a block of stone by hand"
                        width={420}
                        height={755}
                        sizes="(min-width: 1024px) 225px, 256px"
                        className="mx-auto h-auto w-full max-w-64 rounded-2xl lg:ml-auto lg:mr-0 lg:w-3/4"
                    />
                </section>
            </Container>
        </article>
    );
}
