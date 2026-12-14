import type { Metadata } from "next";
import Image from "next/image";

import Container from "@/components/Container";
import { responsibleAiInsight } from "@/data/insights";

const { slug, title, summary } = responsibleAiInsight;

export const metadata: Metadata = {
    title,
    description: summary,
    alternates: { canonical: `/insights/${slug}` },
};

const sections = [
    ["creative-work", "AI as a creative partner"],
    ["music-and-rights", "Music, copyright and creative credit"],
    ["privacy-and-checks", "Five checks before using AI at work"],
    ["deepfakes", "Deepfakes and impersonation"],
    ["bias-and-errors", "Hiring bias and invented facts"],
    ["rules-and-practice", "Risk, regulation and human approval"],
];

const reviewFlow = [
    { label: "Before you share", detail: "Remove data the tool doesn’t need. Check permission to use what remains." },
    { label: "Before you trust", detail: "Compare important claims with the original evidence. Test for unfair results." },
    { label: "Before you act", detail: "Name who checks the output and who can approve, edit or stop it." },
];

const checks = [
    { label: "Privacy and ownership", detail: "Only share what the task needs. Use an approved tool and check who can see the data, how long it stays and whether it can be used for training. Permission to upload material and permission to publish the result are separate questions." },
    { label: "Uncertainty", detail: "Treat a confident answer as a draft until you check it. If the model can’t find the right policy, customer record or source, give it a way to flag the gap." },
    { label: "Explainability", detail: "Ask for the source, date and evidence behind a recommendation. A reviewer needs something they can check and use to correct the result." },
    { label: "Bias", detail: "Test comparable cases and ask whose needs are missing. A pattern in old decisions can become a pattern in new ones when a model learns to repeat it." },
    { label: "Sustainability", detail: "Match the amount of computing work to the task. A simple summary may need one short pass. Generating many full videos to agree on a storyboard uses more resources than testing a few still images first." },
];

const risks = [
    { label: "Prohibited practices", detail: "Some uses are banned, such as certain forms of social scoring." },
    { label: "High-risk systems", detail: "Certain tools used for hiring and other sensitive decisions face stricter requirements." },
    { label: "Transparency risks", detail: "Some systems, such as chatbots, have disclosure duties. The details depend on how the system is used." },
    { label: "Minimal risk", detail: "Uses such as spam filters generally face few specific additional duties under the AI Act." },
];

const experiments = [
    { label: "Music", detail: "Describe the mood, genre and instruments to get a draft soundtrack. Tools such as Soundraw, AIVA, Udio and MakeBestMusic are examples to explore. MusicFX DJ, powered by Google DeepMind’s Lyria, lets you change the mix of sounds as the track plays. Music AI Sandbox lets you experiment with ideas such as loops. Soundverse can separate an existing recording into parts such as vocals, drums and bass." },
    { label: "Games, video and film", detail: "A team can sketch game environments, storyboard scenes or explore camera moves before shooting. The team decides which direction to develop and checks the final video for continuity, accuracy and rights to the material." },
    { label: "Fashion", detail: "A designer can try several fabric patterns before making a sample. Cap_able’s clothing also raises a different design question: how should people’s privacy be protected when camera systems try to identify them?" },
    { label: "Architecture and industrial design", detail: "A team can compare layouts and test early ideas before committing to materials. Autodesk’s Project Dreamcatcher shows how generative design in computer-aided design can explore alternatives against specific requirements. An engineer still has to check whether the result is safe and practical to build." },
];

const sectionClass = "space-y-5 border-t border-secondary/20 pt-8";
const headingClass = "scroll-mt-24 text-3xl font-extrabold leading-tight text-secondary sm:text-4xl";
const subheadingClass = "text-2xl font-bold text-secondary";

export default function ResponsibleAiForBusinessPage() {
    return (
        <article>
            <header className="bg-primary pb-12 pt-28 sm:pb-16 sm:pt-36">
                <Container>
                    <h1 className="max-w-5xl text-balance text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">{title}</h1>
                    <p className="mt-4 font-semibold">By Taran</p>
                </Container>
            </header>

            <Container className="py-12 sm:py-20">
                <div className="mx-auto max-w-4xl space-y-9 text-lg leading-relaxed text-foreground-accent">
                    <p className="text-xl">A business can use AI to sketch a campaign, make a soundtrack or summarise customer feedback. Before that work goes out, someone still needs to check whether the claims are accurate, whether people gave permission for their material to be used and whether the result could mislead someone. I start with those questions before choosing a tool.</p>

                    <nav aria-label="In this article" className="border-y border-secondary/20 py-5">
                        <h2 className="font-bold text-secondary">In this article</h2>
                        <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                            {sections.map(([id, label]) => <li key={id}><a href={`#${id}`} className="underline underline-offset-4">{label}</a></li>)}
                        </ul>
                    </nav>

                    <section aria-labelledby="creative-work" className={sectionClass}>
                        <h2 id="creative-work" className={headingClass}>AI as a creative partner</h2>
                        <p>A retailer can ask AI for several versions of a product ad, then choose the one that fits the audience and check it against the actual product. The same idea works in other fields. Give the tool a clear brief, compare the options and develop the ones worth keeping.</p>
                        <figure>
                            <Image src="/images/responsible-ai-review.webp" alt="Two people compare printed product-ad concepts at a worktable" width={1200} height={800} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" className="w-full rounded-2xl" />
                            <figcaption className="mt-2 text-sm">Comparing creative options before approving a final design. AI-generated illustration.</figcaption>
                        </figure>
                        <dl className="divide-y divide-secondary/15 border-y border-secondary/20">
                            {experiments.map(({ label, detail }) => (
                                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                                    <dt className="font-bold text-secondary">{label}</dt>
                                    <dd>{detail}</dd>
                                </div>
                            ))}
                        </dl>
                        <p className="text-sm">
                            <a className="underline underline-offset-4" href="https://deepmind.google/blog/new-generative-ai-tools-open-the-doors-of-music-creation/">Google DeepMind’s interactive music tools</a>{" · "}
                            <a className="underline underline-offset-4" href="https://dnamod.soundverse.ai/features/stem-separator">Soundverse stem separation</a>{" · "}
                            <a className="underline underline-offset-4" href="https://www.research.autodesk.com/projects/project-dreamcatcher/">Autodesk Project Dreamcatcher</a>{" · "}
                            <a className="underline underline-offset-4" href="https://www.capable.design/">Cap_able</a>
                        </p>
                    </section>

                    <section aria-labelledby="music-and-rights" className={sectionClass}>
                        <h2 id="music-and-rights" className={headingClass}>Music, copyright and creative credit</h2>
                        <h3 className={subheadingClass}>The Beatles and the difference between restoring and generating</h3>
                        <p>John Lennon wrote and sang <em>Now And Then</em> on a home demo. The team used audio separation to lift his recorded vocal away from the piano. Paul McCartney and Ringo Starr helped finish the track, and it won Best Rock Performance in 2025. It was Lennon’s original voice. A voice clone would generate a new performance that sounds like the singer. The Recording Academy allows AI-assisted works where the relevant human contribution meets its requirements.</p>
                        <figure>
                            <Image src="/images/responsible-ai-audio.webp" alt="Analog tape equipment and a laptop displaying separate audio waveform tracks" width={1200} height={800} sizes="(min-width: 940px) 896px, calc(100vw - 40px)" className="w-full rounded-2xl" />
                            <figcaption className="mt-2 text-sm">Separating parts of an existing recording is a different task from creating a new track. AI-generated illustration.</figcaption>
                        </figure>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.thebeatles.com/announcement">The Beatles’ account of the recording</a>{" · "}<a className="underline underline-offset-4" href="https://www.grammy.com/awards/categories/best-rock-performance/2025/">2025 Grammy result</a>{" · "}<a className="underline underline-offset-4" href="https://www.grammy.com/awards/rules-guidelines/">Recording Academy rules</a></p>
                        <p>Music labels sued Suno and Udio in 2024 over the use of recordings for training. Universal and Warner later announced separate licensing deals with Udio. That shows one way to address permission and payment. Streaming fraud is a different question. Spotify reported removing more than 75 million spam tracks in the year leading up to September 2025. That total covers a range of spam. It doesn’t tell us how many of the tracks were AI-generated, or whether any particular virtual act’s listeners were genuine.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.universalmusic.com/news/universal-music-group-and-udio-announce-udios-first-strategic-agreements-for-new-licensed-ai-music-creation-platform">Universal–Udio agreement</a>{" · "}<a className="underline underline-offset-4" href="https://investors.wmg.com/news-events/news-releases/news-details/2025/WARNER-MUSIC-GROUP-AND-UDIO-COLLABORATE-TO-BUILD-A-NEW-LICENSED-MUSIC-CREATION-SERVICE/default.aspx">Warner–Udio agreement</a>{" · "}<a className="underline underline-offset-4" href="https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/">Spotify’s spam figures</a></p>

                        <h3 className={subheadingClass}>An auction price doesn’t settle who owns the work</h3>
                        <p>Christie’s sold <em>Portrait of Edmond Belamy</em> for US$432,500 in 2018. The collective Obvious presented the piece, and its reported use of Robbie Barrat’s open-source code raised questions about credit. The buyer paid for the artwork. Who deserved credit for making it, who could claim copyright, and what permissions were needed for the material behind it were different questions.</p>
                        <p>In the U.S., the Copyright Office recognises original human contributions to a work made with AI. For <em>A Single Piece of American Cheese</em>, the 2025 registration covered the human selection and arrangement of generated material. Think of a designer who writes original copy, edits several generated images and arranges them into a poster. Those human contributions may qualify for protection. A prompt by itself generally does not.</p>
                        <p>Training introduces another question: where did the data come from? The US$1.5 billion Anthropic settlement, granted final court approval in July 2026, concerned claims over books downloaded from pirate libraries. The court separately considered the use of books for training on the facts of that case. A decision on one set of facts doesn’t settle every dispute about training on copyrighted material.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.christies.com/about-us/features/A-collaboration-between-two-artists-one-human-one-machine-9332-7.aspx">Christie’s auction account</a>{" · "}<a className="underline underline-offset-4" href="https://www.aiaaic.org/aiaaic-repository/ai-algorithmic-and-automation-incidents/christies-portrait-of-edmond-belami-sale-prompts-authenticity-controversy">Portrait attribution dispute</a>{" · "}<a className="underline underline-offset-4" href="https://copyright.gov/newsnet/2025/1060.html">U.S. Copyright Office guidance</a>{" · "}<a className="underline underline-offset-4" href="https://www.anthropiccopyrightsettlement.com/faq">Anthropic settlement details</a></p>
                        <p>Visual artists have also brought claims against companies including Stability AI and Midjourney over material allegedly used in training. Proposed U.S. legislation, including the CLEAR Act, would require developers to report more about the copyrighted material used to build models. The proposal addresses transparency. Which training uses require a licence is a separate legal question.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.govinfo.gov/app/details/USCOURTS-cand-3_23-cv-00201/USCOURTS-cand-3_23-cv-00201-35">Andersen v. Stability AI court record</a>{" · "}<a className="underline underline-offset-4" href="https://www.schiff.senate.gov/news/press-releases/news-sens-schiff-curtis-introduce-bipartisan-bill-to-protect-creators-work-implement-transparency-safeguards-in-ai-model-development/">CLEAR Act proposal</a></p>
                    </section>

                    <section aria-labelledby="privacy-and-checks" className={sectionClass}>
                        <h2 id="privacy-and-checks" className={headingClass}>Five checks before using AI at work</h2>
                        <p>If an accountant wants to group invoices by expense category, the tool may only need categories and amounts. Sending names, addresses and account numbers adds privacy risk without improving the summary. A provider may keep prompts out of training and still store them for a period. Check training and storage separately. Material that’s visible online can still be protected by copyright.</p>
                        <dl className="divide-y divide-secondary/15 border-y border-secondary/20">
                            {checks.map(({ label, detail }) => (
                                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-4">
                                    <dt className="font-bold text-secondary">{label}</dt>
                                    <dd>{detail}</dd>
                                </div>
                            ))}
                        </dl>
                        <p>Also consider what happens when an AI tool reads an email or attached document. Text inside that material can try to steer an agent away from its assigned task. Treat what the agent reads as information, and limit the actions its tools can perform. For example, let an invoice assistant prepare a draft entry and leave payment approval with the finance team.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/guidance-on-privacy-and-the-use-of-commercially-available-ai-products">Australian privacy guidance for AI tools</a>{" · "}<a className="underline underline-offset-4" href="https://www.wipo.int/en/web/copyright/faq-copyright">WIPO copyright FAQ</a></p>
                    </section>

                    <section aria-labelledby="deepfakes" className={sectionClass}>
                        <h2 id="deepfakes" className={headingClass}>Deepfakes and impersonation</h2>
                        <p>Jordan Peele’s Obama public-awareness video showed how footage can make a public figure appear to say something they never said. The Morgan Freeman demonstration credited a human voice actor who imitated him. Both illustrate why a familiar face, a familiar voice and convincing lip-sync are insufficient evidence that someone actually made a statement.</p>
                        <p>Meta’s early deepfake policy focused on certain AI-manipulated videos. A slowed clip of Nancy Pelosi is an example of a <em>cheap fake</em>: a simple edit that changes how real footage is perceived. Meta reported that AI content accounted for less than 1% of misinformation its partners fact-checked in the election periods it studied. That describes those fact checks, rather than all misinformation people saw. A separate watchdog report identified roughly US$49 million in ad spending by 63 advertisers across about 150,000 political ads, many of which involved fabricated videos. Ad spending is different from confirmed profit or a count of deepfakes.</p>
                        <p>In Hong Kong, an employee at engineering firm Arup was tricked into authorising transfers after a video meeting that appeared to include colleagues. The reported loss was about US$25 million. For a payment or account change, call a known number or use the normal approval process. For a public claim, check the original announcement and credible reporting before sharing it.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://abcnews.com/video/54550809/">Obama public-awareness example</a>{" · "}<a className="underline underline-offset-4" href="https://www.youtube.com/watch?v=oxXpB9pSETo">Morgan Freeman demonstration credits</a>{" · "}<a className="underline underline-offset-4" href="https://politifact.com/article/2024/dec/19/not-the-ai-election-why-artificial-intelligence-di/">Election misinformation analysis</a>{" · "}<a className="underline underline-offset-4" href="https://debbiedingell.house.gov/news/documentsingle.aspx?DocumentID=6226">Congressional letter on scam ads</a>{" · "}<a className="underline underline-offset-4" href="https://airisk.mit.edu/ai-incidents/634-alleged-deepfake-cfo-scam-reportedly-costs-multinational">Hong Kong payment fraud</a></p>
                        <p>Tools such as Sora 2, announced in September 2025, made it easier to create convincing video and sound together. Content Credentials, which TikTok announced it would use to label some uploads, can show how a file was made or edited. Meta also announced labels for some AI-generated content, and tools such as NewsGuard track false claims. Labels help readers understand where media came from. Reporting and original records help them check whether the claim is true.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://newsroom.tiktok.com/partnering-with-our-industry-to-advance-ai-transparency-and-literacy?lang=en">TikTok’s Content Credentials announcement</a>{" · "}<a className="underline underline-offset-4" href="https://www.newsguardtech.com/ai-false-claims-monitor-method/">NewsGuard’s false-claims monitor</a></p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/">Meta’s labelling approach</a>{" · "}<a className="underline underline-offset-4" href="https://openai.com/index/sora-2/">Sora 2 announcement</a></p>
                    </section>

                    <section aria-labelledby="bias-and-errors" className={sectionClass}>
                        <h2 id="bias-and-errors" className={headingClass}>Hiring bias and invented facts</h2>
                        <h3 className={subheadingClass}>When a ranking changes but the qualifications don’t</h3>
                        <p>In <em>Mobley v. Workday</em>, Derek Mobley alleged discrimination in automated screening. The court preliminarily approved a collective action for the age-discrimination claim in May 2025. That allowed eligible applicants to join. It was a procedural decision, with no finding that Workday had discriminated.</p>
                        <p>University of Washington researchers tested three models on résumé comparisons and found that they favoured white-associated names in about 85% of the cases studied. These were experimental rankings. A business can test its own system by comparing matched applications, checking whether rankings shift for reasons unrelated to the job, and giving reviewers the power to change a decision. Similar checks matter in housing and healthcare. Studies using medical test questions found that some models repeat discredited racial assumptions, which is a reason to validate tools across patient groups before clinical use.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.govinfo.gov/content/pkg/USCOURTS-cand-3_23-cv-00770/pdf/USCOURTS-cand-3_23-cv-00770-1.pdf">Workday court order</a>{" · "}<a className="underline underline-offset-4" href="https://www.washington.edu/news/2024/10/31/ai-bias-resume-screening-race-gender/">University of Washington résumé study</a>{" · "}<a className="underline underline-offset-4" href="https://www.nature.com/articles/s41746-023-00939-z">Study on race-based medical assumptions</a></p>
                        <h3 className={subheadingClass}>When a citation looks right but is wrong</h3>
                        <p>Two lawyers representing Mike Lindell were sanctioned US$3,000 each in 2025 after submitting a filing with nonexistent cases and other errors. A legal case tracker collects similar incidents, but it counts reported cases and its total changes over time. A clinician survey reported that 91.8% of respondents had encountered medical AI hallucinations and 84.7% thought such errors could harm patients. Those figures describe what respondents reported, rather than actual patient outcomes.</p>
                        <p>For a legal draft, open each case or statute and check whether it says what the draft claims. For a clinical summary, check the facts against the patient record and have a qualified professional review any recommendation. A second AI answer agreeing with the first is still a reason to check the original evidence. Assign a reviewer before the work goes out. Who is legally liable depends on the facts and the rules that apply.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://app.midpage.ai/document/coomer-v-lindell-1000444854301">Lindell sanctions order</a>{" · "}<a className="underline underline-offset-4" href="https://www.damiencharlotin.com/hallucinations/">Legal hallucination tracker</a>{" · "}<a className="underline underline-offset-4" href="https://www.medrxiv.org/content/10.1101/2025.02.28.25323115v3">Clinician survey preprint</a>{" · "}<a className="underline underline-offset-4" href="https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-october/aba-ethics-opinion-generative-ai-offers-useful-framework/">American Bar Association guidance</a></p>
                    </section>

                    <section aria-labelledby="rules-and-practice" className={sectionClass}>
                        <h2 id="rules-and-practice" className={headingClass}>Risk, regulation and human approval</h2>
                        <p>The EU AI Act takes a risk-based approach. An app suggesting a song doesn’t carry the same risk as software assessing a job applicant. The rules can also apply to some businesses based outside the EU, including where an AI system’s outputs are used in the EU. General-purpose AI model providers have separate obligations. The EU’s revised timetable sets December 2027 for specified high-risk use cases and August 2028 for high-risk AI embedded in regulated products.</p>
                        <figure className="border-y border-secondary/20 py-5">
                            <figcaption className="font-bold text-secondary">How the EU groups different uses</figcaption>
                            <dl className="mt-3 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                                {risks.map(({ label, detail }) => <div key={label}><dt className="font-bold text-secondary">{label}</dt><dd className="text-base">{detail}</dd></div>)}
                            </dl>
                        </figure>
                        <p>Different places use different rules. For example, Colorado updated its framework for automated decisions in 2026. In the U.S., the TAKE IT DOWN Act requires covered platforms to remove qualifying non-consensual intimate images within 48 hours of a valid request. California’s election deepfake rules faced separate court challenges about free speech and platform liability.</p>
                        <p>The UK’s AI policy has relied on existing regulators, such as the regulator for medical products in healthcare. China has introduced specific rules for generative AI services offered to the public, including information security and personal data protection. If a business serves several countries, it should check which rules apply to its product and customers.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper">UK approach to AI regulation</a>{" · "}<a className="underline underline-offset-4" href="https://english.www.gov.cn/news/202307/13/content_WS64aff5b3c6d0868f4e8ddc01.html">China’s public-facing AI service rules</a></p>
                        <p>In Australia, my view is that businesses can put basic safeguards in place now while learning from the EU rollout. Use existing privacy and consumer protections as a starting point. Ask for stronger testing, oversight and a way to challenge decisions when the stakes are higher. Clear templates can help small businesses do that work.</p>
                        <p className="text-sm"><a className="underline underline-offset-4" href="https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force">EU timetable</a>{" · "}<a className="underline underline-offset-4" href="https://eur-lex.europa.eu/eli/reg/2024/1689">EU AI Act</a>{" · "}<a className="underline underline-offset-4" href="https://coag.gov/ai/">Colorado AI rules</a>{" · "}<a className="underline underline-offset-4" href="https://www.ftc.gov/news-events/news/press-releases/2026/05/ftc-begins-enforcing-take-it-down-act">FTC removal requirements</a>{" · "}<a className="underline underline-offset-4" href="https://law.washu.edu/ai-policy-and-regulation-resources/political-advertising/">Election rules and court challenges</a>{" · "}<a className="underline underline-offset-4" href="https://www.industry.gov.au/publications/guidance-for-ai-adoption">Australia’s Guidance for AI Adoption</a></p>
                        <h3 className={subheadingClass}>What this looks like in one workflow</h3>
                        <p>A streaming app suggests a song, someone skips it and that feedback can shape what the app suggests later. In a business, managers can check a forecast against events the system missed, and support teams can correct a draft reply before it goes out. The people, data and tools affect each other. If the AI can only draft a reply, its job stops there. If it can also send the reply, the business needs a rule for when that action has to wait for approval.</p>
                        <figure className="border-y border-secondary/20 py-5">
                            <figcaption className="font-bold text-secondary">Three checkpoints in a business workflow</figcaption>
                            <ol className="mt-3 list-none space-y-2 text-base">
                                {reviewFlow.map(({ label, detail }) => <li key={label}><strong className="text-secondary">{label}.</strong>{" "}{detail}</li>)}
                            </ol>
                        </figure>
                        <p>Pick one task you already understand and try it on sample material. Compare the time it takes with the errors and edits it creates. A draft that saves time and can be checked quickly is a good place to start. For important decisions, keep a person in charge of the outcome.</p>
                    </section>
                </div>
            </Container>
        </article>
    );
}
