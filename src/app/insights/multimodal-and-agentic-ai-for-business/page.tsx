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
    { type: "Images", names: "Midjourney, Nano Banana, ChatGPT Images, Stable Diffusion and FLUX", example: "Try two looks for a product photo or draft a concept for a poster." },
    { type: "Video", names: "Runway, Synthesia, Pictory and Grok Imagine", example: "Create a short clip, put a presenter on screen or turn written material into video." },
    { type: "Design", names: "Canva, Microsoft Designer, Adobe Firefly and Figma", example: "Lay out a client handout, edit an illustration or prototype a booking page." },
    { type: "Voice and music", names: "ElevenLabs, Murf AI, Resemble AI and Suno", example: "Record a voiceover from a script, match narration to slides, check audio for signs of manipulation or generate music." },
    { type: "Interactive scenes", names: "Google DeepMind’s Genie", example: "Explore a virtual space that shows a new view as you move around." },
    { type: "Agent workflows", names: "Zapier Agents, Make and Microsoft Copilot Studio", example: "Connect an inbox, a spreadsheet or a calendar so a task can move forward." },
    { type: "Live voice agents", names: "Cartesia Sonic, Retell AI and Dialora AI", example: "Generate speech quickly, manage a phone conversation or connect the call to a customer record." },
];

const modelScreenshots = [
    {
        title: "Stable Diffusion 3.5",
        image: "/images/course-stable-diffusion.webp",
        width: 1255,
        height: 622,
        alt: "Stability AI’s Stable Diffusion 3.5 page showing a blue coffee mug on a yellow background",
        description: "An image model from Stability AI. Give it a description and it can create a still picture, such as a blue mug on a yellow background. Stability AI also offers ways to run the model on your own infrastructure, subject to its licence.",
        source: "https://stability.ai/stable-image",
        sourceLabel: "Stability AI model page",
    },
    {
        title: "FLUX and Flux1 AI",
        image: "/images/course-flux1-ai.webp",
        width: 736,
        height: 632,
        alt: "The Flux1 AI browser interface listing FLUX image creation and editing options",
        description: "FLUX is a family of image models developed by Black Forest Labs. Flux1 AI is the browser service shown here. You can type a prompt or upload an image, and the service runs the model for you. If you want to run a version yourself, check the licence for that version.",
        source: "https://flux1.ai/",
        sourceLabel: "Flux1 AI browser service",
    },
    {
        title: "Google DeepMind’s Genie 4",
        image: "/images/course-genie-4.webp",
        width: 1332,
        height: 677,
        alt: "Google DeepMind’s Genie 4 page showing a scene framed from inside a car",
        description: "Genie 4 is a world model. Project Genie is the browser experience for using it. If you describe a café and move toward the window, the model generates the next view as you move. That is different from replaying a fixed clip.",
        source: "https://deepmind.google/models/genie/",
        sourceLabel: "Google DeepMind model page",
    },
];

const videoTools = [
    {
        name: "Higgsfield Cinema Studio",
        use: "Control the camera move",
        example: "Start with a product photo and try a slow camera push toward it, or an orbit around it. This is useful when you already have a clear idea of how the shot should move.",
        source: "https://higgsfield.ai/cinematic-video-generator",
    },
    {
        name: "Google DeepMind’s Veo",
        use: "Make a scene with sound",
        example: "Describe a busy café and the sounds you want, such as low conversation and cups clinking. Veo can generate the video and its audio together.",
        source: "https://deepmind.google/models/veo/",
    },
    {
        name: "ByteDance Seedance 2.5",
        use: "Guide a clip with several references",
        example: "Use a product photo to show what should appear, a short video to show the movement, and an audio reference to set the pace. The model can work with these different inputs in one video brief.",
        source: "https://seed.bytedance.com/en/blog/one-take-creation-flexible-referencing-introducing-seedance-2-5",
    },
    {
        name: "Kling Motion Control",
        use: "Use movement from a reference video",
        example: "Start with an illustrated mascot and a short video of a wave you’ve recorded. Use the clip as a guide for how the mascot should move.",
        source: "https://fal.ai/models/fal-ai/kling-video/v3/pro/motion-control",
    },
    {
        name: "Luma Dream Machine’s Ray3 Modify",
        use: "Change footage you already have",
        example: "Start with a clip you’ve filmed and try different lighting or a new setting while using the original footage to guide the movement and timing.",
        source: "https://lumalabs.ai/news/ray3-modify",
    },
];

const businessCases = [
    {
        title: "Art gallery — Mia at ArtVista Gallery",
        application: "Mia’s Sydney gallery uses generative AI to explore digital artwork for exhibitions and online sales. A curation agent can use past sales, visitor feedback and artist themes to suggest pieces that work well together. A promotion agent can draft and schedule posts for Instagram, Threads and TikTok, then track engagement.",
        judgment: "Mia can check artist credits and decide whether a suggested pairing tells the right story. A new artist may have no sales history, so past sales can inform a decision alongside her curatorial judgment. If the goal is attendance, track visits or ticket bookings alongside likes.",
    },
    {
        title: "Fashion retail — Alex at Aussie Threads",
        application: "Alex uses image generation to explore patterns and clothing ideas. An agent can summarise trends from fashion shows, lookbooks and social posts. A virtual stylist can check stock and suggest an outfit based on preferences the customer chooses to share. Another agent can track fabric orders, compare quotes and raise delays with the purchasing team.",
        judgment: "Before making the garment, test the print on fabric and check that the pattern repeats cleanly. For the stylist, test whether recommended sizes are actually in stock and use customer feedback to fix problems. A person should approve supplier prices and commitments.",
    },
    {
        title: "Tourism and hospitality — Olivia at Great Barrier Resorts",
        application: "The resort uses generated visuals and virtual tours to show prospective guests what a stay might look like. Its voice and text concierge handles routine guest questions, checks bookings, helps plan outings and passes complex requests to staff. A separate pricing adviser compares occupancy, local events and competitors’ rates.",
        judgment: "Check that promotional images show amenities guests can actually book. The course describes positive results from the concierge after testing and refinements. The pricing adviser is still a trial in the case study, with Olivia checking the evidence before changing rates.",
    },
    {
        title: "Catering — Ethan at Gourmet Delights",
        application: "Ethan generates plating ideas for events. A weekly agent suggests menu ideas using seasonal ingredients, recipe sales, customer feedback and the catering company’s style. A second agent asks patrons for feedback and sends thank-you notes or eligible loyalty offers.",
        judgment: "A sample plate helps Ethan check that the team can serve it consistently at scale. He can confirm ingredient costs, availability and allergen information before adopting a menu idea. A serious complaint should go to a person who can respond to the circumstances.",
    },
    {
        title: "Real estate — Raj at Harbour Homes Realty",
        application: "Raj uses AI to create virtual tours and architectural visualisations. An agent follows up with buyers and sellers, remembers preferences and schedules inspections. Another agent combines listings, sales records, suburb trends and relevant news into a weekly market summary.",
        judgment: "Label virtual staging and proposed renovations so buyers know what they’ll actually see at the inspection. In the market report, check dates and sources, and distinguish what sellers are asking from what buyers actually paid.",
    },
];

const riskChecks = [
    { risk: "Wrong goal or unexpected actions", safeguard: "Test that the agent actually solves the problem. A fast reply is only useful if it is accurate and reaches the right person." },
    { risk: "Unclear accountability", safeguard: "Name the person who owns the workflow. Keep a record of what the agent checked, did and handed off." },
    { risk: "Bias", safeguard: "Test comparable cases for uneven outcomes. Keep people responsible for sensitive judgments, such as hiring decisions." },
    { risk: "Loss of oversight", safeguard: "Make it possible to pause, edit or reject a proposal. Show the sources and missing information before approval." },
    { risk: "Data leaks or manipulation", safeguard: "Limit access, treat text from customers and documents as information, and test the workflow in a safe environment before going live." },
    { risk: "Loss of staff skills", safeguard: "Keep people involved in manual checks and rehearse what to do if the tool is unavailable." },
    { risk: "One mistake spreading", safeguard: "Check the handoff between systems. A refund should only update stock after the warehouse confirms the item was returned." },
    { risk: "Changes to jobs", safeguard: "Plan training and role changes alongside the rollout so staff can take on review, exceptions and improvement work." },
    { risk: "Dependence on one provider", safeguard: "Check whether you can export your data and move the workflow if pricing or features change." },
];

const contents = [
    ["creative-heading", "Images, video and voice"],
    ["video-tools-heading", "Higgsfield and newer video tools"],
    ["models-heading", "Model screenshots and examples"],
    ["agent-heading", "How agents work"],
    ["cases-heading", "Five industry case studies"],
    ["risks-heading", "Risks and human review"],
    ["test-heading", "Design and test your own agent"],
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
                    <nav aria-label="In this article" className="rounded-2xl border border-secondary/20 p-5">
                        <h2 className="font-bold text-secondary">In this article</h2>
                        <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                            {contents.map(([id, label]) => (
                                <li key={id}><a href={`#${id}`} className="underline underline-offset-4">{label}</a></li>
                            ))}
                        </ul>
                    </nav>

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
                        <h2 id="creative-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">How AI helps make pictures, video and voice</h2>
                        <p>Say a retailer wants to advertise a green mug. It can show the mug against yellow to make it stand out, or against dark green for a quieter look. AI lets the retailer try both before paying for a photoshoot. Before using either image in a listing, check that the shape, size and colour match what the customer will receive.</p>
                        <figure>
                            <Image className="w-full rounded-2xl" src="/images/ai-creative-brief.webp" alt="Two campaign concepts for the same green mug, with a yellow background on the left and a green background on the right" width={1200} height={800} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" />
                            <figcaption className="mt-2 text-sm">Two ways to show the same product. AI-generated illustration.</figcaption>
                        </figure>
                        <h3 className="text-2xl font-bold text-secondary">What changes when you use the same prompt?</h3>
                        <ul className="list-disc space-y-3 pl-6">
                            <li><strong>The running cheetah.</strong> In the course examples, Midjourney showed a sharp spotted coat on a dirt path, Stable Diffusion softened the background to suggest speed, ChatGPT showed a low sprint and rising dust, and Nano Banana gave more space to the savanna. Pick the picture that draws attention to the part your audience needs to see.</li>
                            <li><strong>Milk poured into coffee.</strong> Midjourney added foam and warm studio light, Stable Diffusion included a jug and beans, and ChatGPT kept the scene simpler. If the swirl is the subject, extra props can compete with it.</li>
                            <li><strong>Quilted red leather.</strong> The prompt asked for both flat vector art and realistic photography. The examples leaned toward texture and realistic detail. If you need a seamless print, check that the edges join when the image is tiled.</li>
                            <li><strong>A view of the ocean.</strong> The course prompt describes a person at a distance and sunlight on the water. Add a wide shot and place the person small in the frame if you want the reflection to stand out.</li>
                        </ul>
                        <figure className="grid items-center gap-4 rounded-2xl border border-secondary/20 bg-white/70 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] sm:p-6">
                            <Image className="w-full rounded-xl" src="/images/course-labradoodle-prompt.webp" alt="A sharp labradoodle against an orange background with flying dog treats and softer treats in the foreground" width={1024} height={1024} sizes="(min-width: 940px) 360px, (min-width: 640px) 40vw, calc(100vw - 72px)" />
                            <figcaption>
                                <strong className="text-secondary">Where should the viewer look?</strong>
                                <p className="mt-2">In this course example, the prompt asks for a sharp dog and softer treats near the camera. The sharp fur draws your eye to the dog, and the softer treats make the scene feel deeper. Some treats also have motion blur. If you want them to look more frozen, change that part of the prompt and keep the rest the same.</p>
                            </figcaption>
                        </figure>
                        <p>To try the course activity, give two image tools the same brief for a fictional restaurant logo. Compare spelling, whether it fits the brief and whether it stays readable at a small size. Repeat with another sample before deciding which tool fits the job.</p>
                        <p>Voice generation turns a script into speech. Voice cloning uses a recording to make the voice sound like a particular person. Use your own voice or get the speaker’s permission. If someone who sounds familiar asks for a payment, verify it through a number or channel you already trust. For generated music, check the rights before using it in an ad.</p>
                        <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                            <a className="underline underline-offset-4" href="https://consumer.ftc.gov/consumer-alerts/2024/04/fighting-back-against-harmful-voice-cloning">FTC guidance on voice cloning</a>
                            <a className="underline underline-offset-4" href="https://help.suno.com/en/articles/2410177">Suno commercial-use guidance</a>
                        </p>
                        <p>A watermark is a hidden mark some tools add to audio so it can be checked later. A detection tool looks for that mark or signs that the recording was generated. Use those results as clues. To verify an unusual payment request, still contact the person through a known channel.</p>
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
                        <p>A <strong>world model</strong> responds as someone moves through a scene. Imagine practising how to read food labels in a virtual supermarket. Rather than following a fixed video, you choose an aisle and the view changes. Tools such as Genie are still experimental, so check how reliably the layout and details stay in place if you use one for a lesson.</p>
                        <p>These ideas also apply to education, product design and gaming. A teacher can illustrate a hard-to-picture idea, a designer can show an early concept before making a prototype, and a game team can explore characters and settings. In health education, generated images can illustrate example scenarios. Clinical decisions need validated tools and qualified oversight.</p>
                        <p>One unusual course example used images to work with numbers. Researchers represented tabular data as an image, then used image processing to estimate missing values. That’s called <strong>imputation</strong>. Think of estimating a blank in a worksheet from the cells around it. The result is still an estimate and should be marked as such.</p>
                    </section>

                    <section aria-labelledby="video-tools-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="video-tools-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">Higgsfield and newer AI video tools</h2>
                        <p>Start with what you already have. A written idea can become a short scene. A still photo can be animated. A clip you’ve already filmed can be edited. These tools overlap, so pick the one that gives you control over the part you care about most.</p>
                        <div className="grid gap-4 sm:grid-cols-2">
                            {videoTools.map(({ name, use, example, source }) => (
                                <div key={name} className="space-y-2 rounded-2xl border border-secondary/20 p-5">
                                    <h3 className="text-xl font-bold text-secondary">{name}</h3>
                                    <p className="font-semibold text-secondary">{use}</p>
                                    <p>{example}</p>
                                    <a href={source} className="inline-block text-sm font-semibold underline underline-offset-4">{name} documentation</a>
                                </div>
                            ))}
                        </div>
                        <h3 className="text-2xl font-bold text-secondary">Try the same short brief in two tools</h3>
                        <p>Use the green mug from the examples above. Start with one product photo and ask for a slow push in, soft daylight and a steady mug. Keep the brief and frame shape the same in both tools. When you compare the clips, check whether the handle and colour stay the same, whether the camera move feels smooth, and how much editing you’d need before publishing.</p>
                        <p>If you’re testing a storyboard, a rough clip may be enough. If you’re publishing a product ad, review the result against the real product, including any label, shape or colour that changes between frames.</p>
                    </section>

                    <section aria-labelledby="models-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="models-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">What the tools look like</h2>
                        <p>A model is the system that makes the result. An app is where you use it. These screenshots show an image model, a website that runs image models and a model that makes an interactive scene.</p>
                        {modelScreenshots.map(({ title: modelTitle, image, width, height, alt, description, source, sourceLabel }) => (
                            <figure key={image} className="overflow-hidden rounded-2xl border border-secondary/20 bg-white/80">
                                <Image className="mx-auto block h-auto max-w-full border-b border-secondary/15" src={image} alt={alt} width={width} height={height} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" />
                                <figcaption className="space-y-2 p-5 sm:p-6">
                                    <h3 className="text-2xl font-bold text-secondary">{modelTitle}</h3>
                                    <p>{description}</p>
                                    <a href={source} className="inline-block text-sm font-semibold underline underline-offset-4">{sourceLabel}</a>
                                </figcaption>
                            </figure>
                        ))}
                        <p>People can use world models to explore game levels or prototype training environments. Researchers also study whether simulated worlds can help train robots. Test the scene before relying on it. An environment can look convincing even if its layout or behaviour changes unexpectedly.</p>
                    </section>

                    <section aria-labelledby="agent-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="agent-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">What an agent does after you ask</h2>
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
                        <p>A <strong>copilot</strong> helps a staff member draft a response. A <strong>fixed automation</strong> follows a set rule, such as sending a tracking link when an order ships. An <strong>agent</strong> can choose a different step when tracking goes missing or an order is delayed. It checks what happened before deciding whether to continue.</p>
                        <p>For a live voice agent, <strong>latency</strong> is the pause before the reply starts. The voice may render quickly, but the customer still waits if the system takes time to recognise their words or check the calendar. If the caller interrupts to change the date, the agent needs to stop speaking and use the new request.</p>
                        <p>The business value depends on the work. Support teams can measure time to a correct reply. Sales teams can track how promptly qualified enquiries are followed up. Operations teams can count stock or scheduling problems spotted early. HR can use agents to coordinate interviews and onboarding, and finance can use them to flag mismatched expenses for review.</p>
                        <p>Think about where the work already happens. Canva AI can help draft campaign layouts. Shopify’s tools support store conversations and work in the shop admin. Microsoft Copilot Studio can make a support agent available in Teams. In each case, decide what staff will review and what the tool is allowed to do directly.</p>
                    </section>

                    <section aria-labelledby="cases-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="cases-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">Five industry case studies</h2>
                        <p>These are teaching examples from the course. Across the five, the creative tool makes something people can see or hear, while the agent uses business information to move a task forward.</p>
                        {businessCases.map(({ title: caseTitle, application, judgment }) => (
                            <div key={caseTitle} className="space-y-3 rounded-2xl border border-secondary/20 p-5 sm:p-6">
                                <h3 className="text-2xl font-bold text-secondary">{caseTitle}</h3>
                                <p>{application}</p>
                                <p>{judgment}</p>
                            </div>
                        ))}
                    </section>

                    <section aria-labelledby="risks-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="risks-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">What can go wrong and where people step in</h2>
                        <p>Human review is most useful before an action that affects a customer or moves money. For a refund, the agent can find the order and show the policy, amount and any missing details. Then it pauses while the reviewer approves, changes or declines the request. A log keeps a record of what happened afterwards.</p>
                        <dl className="divide-y divide-secondary/15 rounded-2xl border border-secondary/20 px-5">
                            {riskChecks.map(({ risk, safeguard }) => (
                                <div key={risk} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-4">
                                    <dt className="font-bold text-secondary">{risk}</dt>
                                    <dd>{safeguard}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section aria-labelledby="test-heading" className="space-y-5 border-t border-secondary/20 pt-8">
                        <h2 id="test-heading" className="scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl">Design and test one small job first</h2>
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
                        <h3 className="text-2xl font-bold text-secondary">Two more designs from the course</h3>
                        <p><strong>Weekly learning report.</strong> Collect learner activity every Friday, organise it by course and chart completion, time spent and quiz results in Excel or Power BI. Compare with earlier weeks and flag unusual changes. A person reviews the report before sending it, with access to individual learner data limited.</p>
                        <p><strong>Project progress report.</strong> Read project boards such as Jira, Trello or Asana. Highlight blocked work, upcoming deadlines and completed tasks so a project manager can prepare for a stakeholder meeting. Use past risk notes for context. The agent can suggest who to follow up with, while changes to task status require approval.</p>
                        <p>Both examples keep a weekly routine. The enquiry agent starts when a customer writes in. Pick a workflow you perform often enough to measure, then use a few test cases in Zapier, Make or Copilot Studio before giving it access to live work.</p>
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
