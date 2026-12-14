import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { HiArrowLeft } from "react-icons/hi2";

import Container from "@/components/Container";
import { generativeAiInsight } from "@/data/insights";

const { slug, eyebrow, title, summary } = generativeAiInsight;

export const metadata: Metadata = {
    title,
    description: summary,
    alternates: { canonical: `/insights/${slug}` },
};

const topics = [
    { id: "models", title: "How generative AI works" },
    { id: "prompts", title: "Writing better prompts" },
    { id: "research", title: "Research, reliable sources and agents" },
    { id: "case-studies", title: "Six business case studies" },
    { id: "getting-started", title: "How to put it to work" },
] as const;

type Step = { label: string; detail: string };

function Workflow({ caption, steps }: { caption: string; steps: Step[] }) {
    return (
        <figure className="rounded-2xl border border-secondary/20 bg-primary/25 p-4 sm:p-6">
            <figcaption className="font-bold text-secondary">{caption}</figcaption>
            <ol className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
                {steps.map(({ label, detail }, index) => (
                    <li key={label} className="rounded-xl border border-secondary/20 bg-white/85 p-4">
                        <span aria-hidden="true" className="mr-2 font-mono text-sm text-secondary">{index === 0 ? "1." : `→ ${index + 1}.`}</span>
                        <strong className="text-secondary">{label}</strong>
                        <p className="mt-2 text-sm leading-relaxed">{detail}</p>
                    </li>
                ))}
            </ol>
        </figure>
    );
}

function ArticleSection({ topic, children }: { topic: (typeof topics)[number]; children: ReactNode }) {
    return (
        <section id={topic.id} aria-labelledby={`${topic.id}-heading`} className="scroll-mt-24 border-t border-secondary/20 pt-9">
            <h2 id={`${topic.id}-heading`} className="text-3xl font-extrabold leading-tight sm:text-4xl">{topic.title}</h2>
            <div className="mt-5 space-y-5 text-lg leading-relaxed text-foreground-accent">{children}</div>
        </section>
    );
}

const caseStudies = [
    {
        title: "Digital marketing and content production",
        text: "Emma Thompson, a content specialist in Sydney, could start by choosing recurring tasks such as article outlines, campaign drafts and social media copy. A brief with the audience, brand guidelines and campaign goal gives the model a starting point. Her team would verify claims, edit for voice, approve the content and compare production time and engagement with previous campaigns.",
    },
    {
        title: "Project management and resource planning",
        text: "Rohit Patel, a project specialist in Melbourne, could give an approved tool a project schedule, deadlines, team availability and dependencies. The tool could flag overlapping assignments and suggest alternatives. The project manager would confirm constraints with the team and decide whether a new schedule or a quick software prototype is worth testing.",
    },
    {
        title: "Editing and proofreading",
        text: "Sofia Andersen, an editor in Newcastle, could ask AI to flag spelling, grammar and repeated ideas using Australian English and a house style guide. A good instruction is to preserve the author's meaning and flag uncertain changes separately. The editor would review suggestions in context and keep responsibility for the final wording.",
    },
    {
        title: "Sales automation and CRM",
        text: "Wei Chen, a sales specialist in Sydney, could use AI to summarise enquiries, draft personalised replies and suggest follow-up priorities. A staff member would review draft responses and routing decisions, with CRM access limited to the fields the workflow needs. The team could track time to first response, lead progression and routing errors.",
    },
    {
        title: "Nutrition and fitness support",
        text: "Federica Bianchi, a nutrition specialist in Byron Bay, could use an approved tool to draft general educational material or meal-plan ideas using non-identifying preferences such as budget and cooking time. A qualified professional would check suitability before use. Client health information, allergies and medical requirements need appropriate privacy controls and professional oversight.",
    },
    {
        title: "User experience and digital product design",
        text: "James Anderson, a UX designer in Canberra, could ask AI to propose shorter checkout flows from anonymised customer feedback. His team could compare options such as guest checkout and fewer repeated fields, then prototype and test the flow with real users. Completion rates and usability feedback would show whether the changes helped.",
    },
];

export default function GenerativeAiForBusinessPage() {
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
                <div className="mx-auto max-w-4xl space-y-12">
                    <p className="text-xl leading-relaxed text-foreground-accent">
                        A useful place to start with generative AI is a task you already understand. Think about the time spent turning a customer enquiry into a useful reply, writing the first draft of a campaign or finding the right clause in a contract. Pick one task, decide what a good result looks like and measure how much review the output needs. That is the approach I took away from studying generative AI at TAFE NSW.
                    </p>
                    <nav aria-label="In this article" className="rounded-2xl border border-secondary/20 p-5 sm:p-6">
                        <h2 className="font-bold">In this article</h2>
                        <ul className="mt-3 space-y-2">
                            {topics.map((topic) => <li key={topic.id}><a href={`#${topic.id}`} className="underline underline-offset-4">{topic.title}</a></li>)}
                        </ul>
                    </nav>

                    <ArticleSection topic={topics[0]}>
                        <p>Generative AI learns patterns from examples and uses them to produce new text, images, audio, video, code and design concepts. Transformer-based language models can draft and translate documents, summarise information and help write code. Diffusion models are common in image and video generation. Generative adversarial networks (GANs) can create or enhance images, while variational autoencoders (VAEs) learn compressed representations useful in generation and some anomaly-detection tasks.</p>
                        <p>Many language models first learn broad patterns through pretraining, often by predicting the next piece of text. Some then learn to follow instructions from curated examples. Techniques such as reinforcement learning from human feedback (RLHF) can use comparisons between answers to encourage more helpful responses. Evaluation and further development help teams identify failure modes and improve later versions. The exact sequence varies by model.</p>
                        <Workflow caption="A typical language model training process" steps={[
                            { label: "Pretrain", detail: "Learn broad patterns from training data." },
                            { label: "Fine-tune", detail: "Use selected examples to improve instruction following." },
                            { label: "Align", detail: "Use feedback or preferences to improve responses." },
                            { label: "Evaluate", detail: "Test results, find weaknesses and improve the model." },
                        ]} />
                        <p>Large language models (LLMs) tend to handle a wider variety of tasks, including complex documents and open-ended analysis. Small language models (SLMs) usually need fewer computing resources and can suit focused tasks such as sorting enquiries or extracting fields from a standard form. In financial services, one workflow might use a small model to categorise incoming requests and a larger one to help review complex documents. Test both against real examples and compare accuracy, speed, cost and where the data can be processed.</p>
                    </ArticleSection>

                    <ArticleSection topic={topics[1]}>
                        <p>Prompt engineering is the practice of writing and refining instructions until the output serves a clear purpose. Give the model the audience and goal, a useful role, specific instructions, the desired format and a good example. Then review the answer and say exactly what needs to change.</p>
                        <Workflow caption="Six parts of a useful prompt" steps={[
                            { label: "Context", detail: "Explain the goal and who the result is for." },
                            { label: "Role", detail: "Name a useful perspective, such as a copy editor." },
                            { label: "Instructions", detail: "Set requirements, constraints and what to preserve." },
                            { label: "Format", detail: "Specify length and structure." },
                            { label: "Examples", detail: "Show one or more inputs and the answers you expect." },
                            { label: "Revision", detail: "Review and give specific feedback." },
                        ]} />
                        <p>“Write 10 recipe blogs” leaves the audience and format open. “Suggest 10 quick dinner ideas for busy parents. Give each a title and a one-sentence description in a list” is easier to act on. For a reusable water bottle launch, add the confirmed product details, the tone you want and which environmental claims your team can substantiate. If the draft feels too promotional, ask the model to make it more conversational and focus on the benefits people can verify.</p>
                        <p>For repeatable work, show sample inputs and outputs. A team can give three product names with approved taglines and ask for new options using the same format. One example is called one-shot prompting, and several examples are called few-shot prompting. You can also ask AI to draft the prompt itself, or invite it to ask clarifying questions before it starts.</p>
                        <p>For decisions with several options, ask for a comparison against stated criteria, a short rationale and the evidence behind it. Have the model check the result against the brief, flag gaps and suggest revisions. Comparing independent drafts can uncover disagreement worth investigating. Shared conclusions still need an evidence check.</p>
                    </ArticleSection>

                    <ArticleSection topic={topics[2]}>
                        <h3 className="text-2xl font-bold text-secondary">Retrieve, Transform, Rank and Iterate</h3>
                        <p>RTRI is a way to make a broad research question manageable. A retailer exploring sustainable fashion could gather credible material on circular fashion, supply chains, textiles and resale. It could turn that material into a short brief, rank findings by relevance and business impact, then refine the research around Australian consumer demand or local suppliers.</p>
                        <Workflow caption="The RTRI research cycle" steps={[
                            { label: "Retrieve", detail: "Gather relevant information from credible sources." },
                            { label: "Transform", detail: "Summarise it in a format the team can use." },
                            { label: "Rank", detail: "Prioritise the findings that matter to the decision." },
                            { label: "Iterate", detail: "Narrow the question and repeat with the gaps in mind." },
                        ]} />
                        <p>The same process works for support, marketing and translation. Retrieve approved support documents and rank the most relevant solutions, or gather campaign examples and refine the messaging after feedback. For translation, collect the source text and approved terminology, then review accuracy and tone.</p>
                        <h3 className="text-2xl font-bold text-secondary">Retrieval-augmented generation</h3>
                        <p>Retrieval-augmented generation (RAG) gives a model relevant material at the point it answers. An internal accounting assistant could look up approved policy and guidance, supply the relevant passages to the model and draft an answer with references. A reviewer can then check the original material. Outdated, incomplete or irrelevant sources can still produce a confident wrong answer.</p>
                        <Workflow caption="From an employee question to a grounded answer" steps={[
                            { label: "Retrieve", detail: "Find relevant passages in approved documents." },
                            { label: "Add context", detail: "Give those passages to the model with the question." },
                            { label: "Generate", detail: "Draft an answer that points back to its sources." },
                            { label: "Verify", detail: "Check the answer against current guidance before using it." },
                        ]} />
                        <h3 className="text-2xl font-bold text-secondary">AI agents and automation</h3>
                        <p>An agent can use approved tools to take steps in a workflow. In retail support, it could look up an order and delivery status, draft an explanation and refer refund decisions to an employee. Frameworks such as LangGraph, CrewAI and AutoGen can help build these systems. Limit each tool to the information and actions it needs, and give staff a clear way to review mistakes and handle exceptions.</p>
                    </ArticleSection>

                    <ArticleSection topic={topics[3]}>
                        <p>These examples use educational personas from my TAFE NSW course notes. The workflows show how each idea could work in practice. They describe hypothetical implementations and outcomes.</p>
                        <div className="grid gap-4 md:grid-cols-2">
                            {caseStudies.map(({ title, text }) => (
                                <section key={title} className="rounded-2xl border border-secondary/20 p-5 sm:p-6">
                                    <h3 className="text-xl font-bold leading-tight text-secondary">{title}</h3>
                                    <p className="mt-3 text-base leading-relaxed">{text}</p>
                                </section>
                            ))}
                        </div>
                        <Workflow caption="A CRM workflow with human review" steps={[
                            { label: "Capture", detail: "A customer enquiry enters the CRM." },
                            { label: "Prepare", detail: "AI summarises the request and drafts a reply." },
                            { label: "Approve", detail: "A person checks the reply, priority and owner." },
                            { label: "Follow up", detail: "The team schedules follow-up and reviews performance." },
                        ]} />
                    </ArticleSection>

                    <ArticleSection topic={topics[4]}>
                        <p>Other starting points include extracting renewal dates from supplier contracts, drafting a reporting prototype or helping a manager prioritise a busy week. GitHub Copilot can help draft and document a prototype that turns approved customer data into a monthly report. For sales forecasts, use appropriate statistical or analytical tools and test forecasts against historical results. For work with people, AI can help draft interview questions or rehearse a difficult customer conversation, with humans responsible for fair assessment and hiring decisions.</p>
                        <h3 className="text-2xl font-bold text-secondary">Use AI as a co-pilot</h3>
                        <p>AI can organise source material, suggest options and prepare a first draft. People set the goal, check the facts and make the final decision. The 80/20 split sometimes used to describe this is an illustration of delegating routine work. Actual effort depends on the task and how much checking it needs. For a client proposal, AI could structure the draft while the person responsible checks pricing, adds industry context and approves what goes out.</p>
                        <h3 className="text-2xl font-bold text-secondary">What to check before expanding</h3>
                        <p>Check facts against source material and look for bias, unsupported claims and overconfident language. Protect customer and commercial data with approved tools and limited access. Review generated code and automation before production. Check rights and permissions before publishing generated content. Plan for software costs, staff training and maintenance, and make ownership clear when something goes wrong.</p>
                        <p>Start with one workflow that happens often enough to measure. Compare the time spent, quality and number of revisions before and after the trial. Use those results to decide where AI is worth keeping and where people need a different process.</p>
                    </ArticleSection>

                    <footer className="border-t border-secondary/20 pt-6 text-sm leading-relaxed text-foreground-accent">
                        Based on my notes from TAFE NSW’s Generative AI and its Business Applications course, including Fundamental Concepts of Generative AI and Text-based Generative AI for Business.
                    </footer>
                </div>
            </Container>
        </article>
    );
}
