import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HiArrowLeft } from "react-icons/hi2";

import Container from "@/components/Container";
import { generativeAiInsight, multimodalAiInsight } from "@/data/insights";

const { slug, title, summary, eyebrow } = multimodalAiInsight;

export const metadata: Metadata = {
    title,
    description: summary,
    alternates: { canonical: `/insights/${slug}` },
};

const agentSteps = [
    { name: "Observe", detail: "Read the guest’s request and check what rooms are open." },
    { name: "Orient", detail: "Compare what’s available with the guest’s dates and needs." },
    { name: "Decide", detail: "Offer a verified option or ask reception to help." },
    { name: "Act", detail: "Share the option or send the request to reception." },
];

const tools = [
    { type: "Images", names: "Midjourney, Nano Banana, Stable Diffusion and FLUX", example: "Try two looks for a product photo or draft a concept for a poster." },
    { type: "Video", names: "Runway, Synthesia and Pictory", example: "Create a short clip, put a presenter on screen or turn written material into video." },
    { type: "Voice and music", names: "ElevenLabs, Murf AI, Resemble AI and Suno", example: "Record a voiceover from a script, match narration to slides, check audio for signs of manipulation or generate music." },
    { type: "Interactive scenes", names: "Google DeepMind’s Genie", example: "Explore a virtual space that shows a new view as you move around." },
    { type: "Agent workflows", names: "Zapier Agents, Make and Microsoft Copilot Studio", example: "Connect an inbox, a spreadsheet or a calendar so a task can move forward." },
];

const pilotTimes = [
    { label: "Write and check a reply yourself", minutes: 12, color: "bg-secondary" },
    { label: "Review and fix an AI draft", minutes: 7, color: "bg-[#59844d]" },
];

export default function MultimodalAiForBusinessPage() {
    return (
        <article>
            <header className="bg-primary pb-14 pt-32 sm:pb-20 sm:pt-40">
                <Container>
                    <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] hover:underline">
                        <HiArrowLeft aria-hidden="true" /> All insights
                    </Link>
                    <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em]">{eyebrow}</p>
                    <h1 className="mt-4 max-w-5xl text-balance text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">{title}</h1>
                    <p className="mt-6 max-w-3xl text-lg leading-relaxed sm:text-xl">{summary}</p>
                    <p className="mt-5 font-semibold">By Taran Veer</p>
                </Container>
            </header>

            <Container className="py-12 sm:py-20">
                <div className="mx-auto max-w-4xl space-y-8 text-lg leading-relaxed text-foreground-accent">
                    <p className="text-xl">
                        A hotel wants to show people what a stay looks like and help them book it. AI can help make a short video about the hotel. It can also answer a guest’s question, check the booking system and find an available room. The first job is making content. The second is doing work in the booking system.
                    </p>

                    <figure className="grid gap-4 sm:grid-cols-2" aria-labelledby="ai-types-caption">
                        <figcaption id="ai-types-caption" className="font-bold text-secondary sm:col-span-2">Two ideas that can work together</figcaption>
                        <div className="rounded-2xl border border-secondary/20 bg-primary/25 p-5">
                            <p className="font-extrabold text-secondary">Multimodal AI works across formats</p>
                            <p className="mt-2">It can take text, images or audio as input, or create content in those formats. A written brief can become a picture, a video or a voiceover.</p>
                        </div>
                        <div className="rounded-2xl border border-secondary/20 bg-primary/25 p-5">
                            <p className="font-extrabold text-secondary">Agentic AI can use tools to act</p>
                            <p className="mt-2">It uses instructions and tools to choose a next step. A voice concierge can listen to a guest, check a calendar and offer an available room.</p>
                        </div>
                    </figure>

                    <section aria-labelledby="creative-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="creative-heading" className="text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">How AI helps make pictures, video and voice</h2>
                        <p>Say a retailer wants to advertise a green mug. It can show the mug against yellow to make it stand out, or against dark green for a quieter look. AI lets the retailer try both before paying for a photoshoot. Before using either image in a listing, check that the shape, size and colour match what the customer will receive.</p>
                        <figure>
                            <Image className="w-full rounded-2xl" src="/images/ai-creative-brief.webp" alt="Two campaign concepts for the same green mug, with a yellow background on the left and a green background on the right" width={1200} height={800} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" />
                            <figcaption className="mt-2 text-sm">Two ways to show the same product. AI-generated illustration.</figcaption>
                        </figure>
                        <p>Voice generation turns a script into speech. Voice cloning uses a recording to make the voice sound like a particular person. Use your own voice or get the speaker’s permission. If someone who sounds familiar asks for a payment, verify it through a number or channel you already trust. For generated music, check the rights before using it in an ad.</p>
                        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                            <a className="underline underline-offset-4" href="https://consumer.ftc.gov/consumer-alerts/2024/04/fighting-back-against-harmful-voice-cloning">FTC guidance on voice cloning</a>
                            <a className="underline underline-offset-4" href="https://help.suno.com/en/articles/2410177">Suno commercial-use guidance</a>
                        </p>
                        <h3 className="text-2xl font-bold text-secondary">Tools from the module</h3>
                        <dl className="divide-y divide-secondary/15 rounded-2xl border border-secondary/20 px-5">
                            {tools.map(({ type, names, example }) => (
                                <div key={type} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                                    <dt className="font-bold text-secondary">{type}</dt>
                                    <dd><strong>{names}</strong><br />{example}</dd>
                                </div>
                            ))}
                        </dl>
                        <p>An <strong>open-weight model</strong> makes its learned settings available so you can run a suitable version on your own systems, subject to its licence. You get more control over where files are processed and take on the work of running it.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://github.com/black-forest-labs/flux">FLUX model and licence examples</a></p>
                    </section>

                    <section aria-labelledby="agent-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="agent-heading" className="text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">What an agent does after you ask</h2>
                        <p>A guest asks for a room on Friday. A basic chatbot can explain check-in times. An agent can look up live availability, offer a room and, if its rules allow, confirm a booking. If the guest needs an accessibility feature it can’t verify, it can pass the request to reception.</p>
                        <figure>
                            <Image className="w-full rounded-2xl" src="/images/ai-hotel-reception.webp" alt="A hotel receptionist checking a request on a laptop beside the front desk phone" width={1200} height={800} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" />
                            <figcaption className="mt-2 text-sm">A person can take over when a guest’s request needs a closer look. AI-generated illustration.</figcaption>
                        </figure>
                        <figure className="rounded-2xl border border-secondary/20 bg-primary/25 p-5">
                            <figcaption className="font-bold text-secondary">The OODA loop in a booking enquiry</figcaption>
                            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                {agentSteps.map(({ name, detail }, index) => (
                                    <li key={name} className="rounded-xl border border-secondary/20 bg-white p-4">
                                        <strong className="text-secondary">{index + 1}. {name}</strong>
                                        <p className="mt-1 text-sm">{detail}</p>
                                    </li>
                                ))}
                            </ol>
                            <p className="mt-3 text-sm">If the guest changes the date, the agent checks again and starts a new pass.</p>
                        </figure>
                        <p>Give the agent a clear <strong>goal</strong>, the <strong>tools</strong> it needs, instructions for how to <strong>choose a next step</strong>, <strong>memory</strong> for useful context and <strong>guardrails</strong> that limit what it can do. For example, keep track of who already replied so it doesn’t send two follow-ups. Let it check availability, but make it wait for a person to approve a refund.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/">OpenAI’s guide to building agents</a></p>
                    </section>

                    <section aria-labelledby="test-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="test-heading" className="text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">Test one small job first</h2>
                        <p>Try an enquiry agent with fictional messages in a spreadsheet. Give it an approved service guide and ask it to draft replies. Include one ordinary question, one custom quote and one enquiry already waiting for a response. Check whether it answers the first, sends the quote to a person for review and avoids preparing a duplicate for the last.</p>
                        <figure className="rounded-2xl border border-secondary/20 bg-white/80 p-5 sm:p-6">
                            <figcaption className="font-bold text-secondary">Example of how to measure time saved</figcaption>
                            <p className="mt-1 text-sm">Illustrative numbers only. Use your own times when you run a test.</p>
                            <dl className="mt-5 space-y-4">
                                {pilotTimes.map(({ label, minutes, color }) => (
                                    <div key={label}>
                                        <div className="flex justify-between gap-4 text-sm font-semibold text-secondary">
                                            <dt>{label}</dt>
                                            <dd className="shrink-0">{minutes} min</dd>
                                        </div>
                                        <div aria-hidden="true" className="mt-2 h-3 rounded-full bg-secondary/10">
                                            <div className={`h-full rounded-full ${color}`} style={{ width: `${(minutes / 12) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </dl>
                        </figure>
                        <p>Count mistakes and missed handoffs alongside time saved. If the agent promises a price you never approved, the workflow needs a better check before it gets permission to send anything. A reviewer should see the facts the draft used and be able to approve, change or stop the next action.</p>
                    </section>

                    <footer className="space-y-3 border-t border-secondary/20 pt-6 text-sm">
                        <p>Based on my notes from the multimodal and agentic AI module of TAFE NSW’s Generative AI and its Business Applications course. The scenarios and timings are illustrative.</p>
                        <Link href={`/insights/${generativeAiInsight.slug}`} className="font-semibold underline underline-offset-4">Read the first article on generative AI for business</Link>
                    </footer>
                </div>
            </Container>
        </article>
    );
}
