import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("make-your-ai-built-app-screens-easy-to-use")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Name the one job of the screen", text: "Before asking for a redesign, write one sentence about what the person using this screen needs to find or do, for example \"see which order is stuck and who owns it.\" AI agents default to decoration (cards, gradients, big numbers) when they don't know the job, so the job is the most useful thing you can tell them." },
  { name: "Install a design skill", text: "Give your agent standing design rules instead of repeating the same fixes. No Slop UI is a free, open-source (MIT) skill for Claude Code, Codex, Cursor and OpenClaw that installs with one npx command and teaches the agent to reuse your existing components, make the smallest change that puts the answer in view, and avoid common AI tells like glassy floating panels, pill buttons everywhere and fake charts." },
  { name: "Ask for a review before any changes", text: "Have the agent review the current screen first: what's the main task, what's clipped or hidden at phone, tablet and desktop widths, which states (loading, empty, error) are missing, and what decoration competes with the task. Ask for a PASS, REVISE or ESCALATE verdict and the smallest useful fix." },
  { name: "Compare before and after fairly", text: "Ask for both versions with the same sample data at the same sizes (for example 1280 x 800 on desktop and 390 x 820 on a phone), starting from the same state. Then try the task yourself on each: can you find the answer without scrolling or clicking around?" },
  { name: "Save what you decided", text: "Put your design decisions in AGENTS.md (or CLAUDE.md) so the next session and the next agent follow them, and recheck one earlier decision on a second screen after each change. If a model keeps producing weak layouts, try a stronger one for design work, such as GPT-6.3 Astra in Codex." },
];
const faq = [
  { q: "What does \"AI slop\" mean for app design?", a: "It's the generic look many AI-built apps share: glassy floating panels, decorative gradients, oversized rounded corners, a grid of big metric cards with fake charts, a marketing-style hero section inside an internal dashboard, and pill buttons everywhere. It looks busy and polished in a screenshot but makes the thing people actually came for, like a stuck order or the right customer, harder to find." },
  { q: "What is a skill, and is No Slop UI safe to install?", a: "A skill is a folder of written instructions (a SKILL.md file plus references) that your coding agent loads when a task matches, like a design handbook it reads before working on UI. No Slop UI is instruction-only, open source under the MIT license and only meant for the UI task you asked for; it doesn't grant the agent permission to deploy or change unrelated code. As with any repo, you can read the SKILL.md on GitHub before you install it." },
  { q: "Do I need to install anything to try this?", a: "No. You can paste the review prompt from this guide into Claude Code, Codex or Cursor as-is and get most of the benefit for one screen. Installing the skill is what makes the rules stick for every future UI task, so you don't have to repeat them." },
  { q: "Which AI model is best at designing app screens?", a: "It changes every few weeks. OpenAI says its December 10, 2026 model, GPT-6.3 Astra, made websites reviewers preferred over GPT-6.2 Astra's in nearly four out of five of 855 comparisons, and it's in Codex on paid ChatGPT plans. But a clear job sentence and a design skill usually matter more than the model, and they work with any of them. See our guide to picking an AI model for your coding agent for current options." },
  { q: "Will this change my brand colours or design?", a: "It shouldn't. No Slop UI tells the agent to follow your existing theme, tokens and components first, and to use its fallback defaults (spacing, type sizes, subtle borders) only where your app doesn't already decide. If you have no design system yet, it suggests starting from shadcn/ui and picking colours from its palette list instead of inventing random combinations." },
  { q: "Does this help with landing pages too?", a: "Partly. The skill is aimed at working screens: dashboards, forms, tables and admin pages. The same habits (name the job, review first, compare fairly) help on a landing page, but a marketing page is allowed more personality; see our guide to adding an animated background to your landing page for that side." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const jobPrompt = `Before changing anything: in one sentence, what does
the person using this screen need to find or do here?
Look at the code, the data and similar screens in the
project. If you're not sure, ask me ONE question.
Don't edit any files yet.`;
const installCmd = `# Claude Code, Codex, Cursor and other skills.sh agents
# (needs Node.js 22.20 or newer; run it in your project folder)
npx skills@1.10.1 add https://github.com/LeoStehlik/no-slop-ui --skill no-slop-ui

# OpenClaw
openclaw skills install @leostehlik/no-slop-ui`;
const reviewPrompt = `Review this screen before changing it. What is the user's main task?
Check it at phone, tablet and desktop widths. Flag anything clipped,
any missing state and any decoration that competes with the task.
Use the no-slop-ui checklist. Show the smallest useful fix and give
a PASS, REVISE or ESCALATE verdict with evidence.`;
const comparePrompt = `Make the smallest change that puts the answer in view
on desktop. Keep what works, including the filters.
On a phone, keep the key details together and let me
tap a row for more. Show me the old and new versions
with the SAME sample data at 1280 x 800 and 390 x 820,
starting from the same state (nothing pre-selected).`;
const agentsRule = `## Design decisions (keep these)
- Orders screen: the stuck orders and their owner must be
  visible without scrolling on a laptop.
- Use our existing Button, Table and Card components.
- Lists need different messages for "nothing here yet"
  and "couldn't load". Never show a blank screen.
- No decorative gradients, fake charts or hero sections
  inside the app.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to make your AI-built app screens easy to use", description: g.description, totalTime: "PT20M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["No Slop UI", "Claude Code", "OpenAI Codex", "Cursor"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["no-slop-ui", "gpt-6-3-astra", "claude-code", "openai-codex", "cursor", "magic-patterns"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 14, 2026.</p>
      <p>You asked your AI agent for a dashboard and got something that looks impressive: glowing cards, gradients, big numbers. Then you try to use it and can&apos;t find the one order that&apos;s stuck. That&apos;s &quot;AI slop&quot; design, and it&apos;s fixable without learning design. This guide walks you through a 20-minute, 5-step routine using <T s="no-slop-ui">No Slop UI</T>, a free design skill that got 205 points on Hacker News this month, with <T s="claude-code">Claude Code</T>, <T s="openai-codex">Codex</T> or <T s="cursor">Cursor</T>.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="job">Step 1: Name the one job of the screen</H2>
      <p>Every screen exists so someone can decide or do something. A release list helps a manager spot the blocked release and its owner; an invite form helps you add the right person with the right role. When the agent doesn&apos;t know that job, it fills space with decoration. Write the job yourself in one sentence, or let the agent work it out from your code:</p>
      <Code>{jobPrompt}</Code>

      <H2 id="install">Step 2: Install a design skill</H2>
      <p>A <i>skill</i> is a set of written instructions your agent reads whenever a task matches, like a design handbook. <T s="no-slop-ui">No Slop UI</T> by Leo Stehlik is free and open source (MIT). Open a terminal in your project folder and run one of these:</p>
      <Code>{installCmd}</Code>
      <p>From then on, when you ask for UI work, the agent looks at your existing screens and components first, keeps what already works, and checks its result against a list of common AI tells:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">AI slop habit</th><th className="py-2">What the skill does instead</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">A grid of big metric cards with fake charts</td><td className="py-2">Shows the records people need to act on, often as a scannable table</td></tr>
        <tr><td className="py-2 pr-4">Glassy floating panels, gradients, glow</td><td className="py-2">Solid backgrounds, 1px subtle borders, small shadows</td></tr>
        <tr><td className="py-2 pr-4">Pill buttons and 20px+ rounded corners everywhere</td><td className="py-2">Simple buttons with a 6 to 10px radius, cards up to 12px</td></tr>
        <tr><td className="py-2 pr-4">A marketing hero and slogans inside the app</td><td className="py-2">A heading that names the task, no decorative copy</td></tr>
        <tr><td className="py-2 pr-4">Random new colours and fonts</td><td className="py-2">Your existing theme first, then a tested palette and one sans-serif font</td></tr>
      </tbody></table></div>

      <H2 id="review">Step 3: Ask for a review before any changes</H2>
      <p>Don&apos;t let the agent jump straight into a redesign. A review first shows you what&apos;s actually wrong, and keeps the fix small. This prompt comes from the No Slop UI project, and you can use it even without installing the skill:</p>
      <Code>{reviewPrompt}</Code>
      <p>Look for three things in the answer: anything cut off on a phone, missing states (what you see while loading, when a list is empty, and when something fails, which should be different messages), and decoration that pulls your eye away from the main task.</p>

      <H2 id="compare">Step 4: Compare before and after fairly</H2>
      <p>A redesign screenshot with the answer already highlighted proves nothing. Ask for both versions under the same conditions:</p>
      <Code>{comparePrompt}</Code>
      <p>Then do the job yourself on each version. If you can find the answer faster on the new one, on both laptop and phone, keep it. If not, tell the agent exactly where you got stuck.</p>
      <p className="text-sm text-gray-500">Want the agent to check the screens in a real browser? See <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">how to let your AI agent test your app in your browser</Link>.</p>

      <H2 id="save">Step 5: Save what you decided</H2>
      <p>Agents forget between sessions. Write the decisions that matter into <code>AGENTS.md</code> (or <code>CLAUDE.md</code> for Claude Code) so the next session, or a different agent, keeps them:</p>
      <Code>{agentsRule}</Code>
      <p>After each new change, ask the agent to recheck one earlier decision on a second screen or state. Model choice matters too: <T s="gpt-6-3-astra">GPT-6.3 Astra</T>, released December 10 and available in Codex on paid ChatGPT plans, is the model OpenAI says builds noticeably better-looking sites than its predecessor. For mockups before any code, a design tool like <T s="magic-patterns">Magic Patterns</T> works well too.</p>

      <H2>Which option fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>One messy screen, no setup:</b> paste the Step 3 review prompt into the agent you already use.</li>
        <li><b>Building a whole app with dashboards and forms:</b> install <T s="no-slop-ui">No Slop UI</T> once and add your decisions to AGENTS.md.</li>
        <li><b>Want stronger first drafts:</b> try <T s="gpt-6-3-astra">GPT-6.3 Astra</T> in <T s="openai-codex">Codex</T>, or see <Link className="underline" href="/guides/pick-an-ai-model-for-your-coding-agent">how to pick an AI model for your coding agent</Link>.</li>
        <li><b>Code itself looks dated?</b> Read <Link className="underline" href="/guides/make-ai-coding-agent-write-modern-web-code">how to make your AI agent write modern web code</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>AI agents decorate when they don&apos;t know a screen&apos;s job, so tell them the job in one sentence.</li><li>Install the free No Slop UI skill, and always ask for a review and the smallest fix before a redesign.</li><li>Compare old and new with the same data at laptop and phone sizes, then save your decisions in AGENTS.md.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/test-your-website-with-ai-users">test your website with AI users</Link>, <Link className="underline" href="/guides/add-an-animated-background-to-your-landing-page">add an animated background to your landing page</Link>, <Link className="underline" href="/use-case/ui-design">the best AI UI and design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Want to choose how a screen looks before your agent builds it? See <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">how to design your app screens with AI before you build them</Link>.</p>
      <p className="text-sm text-gray-500">Prefer to choose between sketches before anything is built? See <Link className="underline" href="/guides/pick-ui-sketches-before-your-coding-agent-builds">how to pick UI sketches before your coding agent builds them</Link>.</p>
      <p className="text-sm text-gray-500">Want your agent to remember what you like from one session to the next? See <Link className="underline" href="/guides/teach-your-ai-coding-agent-your-design-taste">how to teach your AI coding agent your design taste</Link>.</p>
    </article>
  );
}
