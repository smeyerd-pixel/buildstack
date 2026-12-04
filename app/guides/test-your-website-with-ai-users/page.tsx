import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("test-your-website-with-ai-users")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Pick one job your site must do", text: "Write down the single task a new visitor has to manage, in plain words: find the price, sign up, book a call, or buy one product. One clear task gives you a clear answer; \"look around\" gives you vague notes." },
  { name: "Paste your URL into Phanera", text: "Sign up at phanera.com (the first 5 tests are free, no card) and paste your live URL. Phanera reads your pages and suggests tasks; pick yours or type your own. Test the live site, not a Figma mockup, because prototypes only cover the happy path." },
  { name: "Choose three different visitors", text: "On the free plan you get up to 3 AI personas per test. Pick people who behave differently: an impatient first-time visitor who skims, a skeptical buyer who reads the fine print, and someone close to your real customer. Edit their goal and patience to match who actually visits." },
  { name: "Watch the replays, then read the findings", text: "Each persona tries the task in a real browser. Step through the screenshots and their reasoning to see where they hesitated, then read the report: problems that block the task are marked critical, workarounds medium, polish low, and each finding says whether a screenshot proves it." },
  { name: "Fix the top problem with your agent and test again", text: "Paste the top finding into Claude Code, Cursor or Lovable with the fix prompt below, check the change yourself, then run the same task with the same personas again. Once you have real traffic, let real visitors decide between versions with an A/B test." },
];
const faq = [
  { q: "Are AI personas as good as real users?", a: "No, and Phanera's maker says so: it is a first pass that catches obvious friction in minutes, not a replacement for talking to real people. The personas are also more patient than real visitors; a test runs like a moderated session, so they keep trying until they finish or hit the step limit instead of leaving after five seconds. If a persona struggles, a real visitor probably left." },
  { q: "How much does it cost?", a: "On phanera.com your first 5 usability tests are free (up to 3 personas each, no card). The Startup plan is £25 a month for 10 tests and up to 10 personas per test. The code is open source (MIT), so you can also run it yourself for free and pay only for your Claude API usage and hosting (its docs list a $5/month Railway worker plus free tiers of Supabase and Vercel)." },
  { q: "Can it test my site in another language?", a: "Yes. Point the test at the translated version and set up a persona who speaks that language; it browses and thinks as that visitor would. It's a cheap way to catch missing or awkward translations nobody on your team reads." },
  { q: "Do I need an A/B test too?", a: "Not at first. AI personas tell you why people might get stuck; an A/B test tells you which version real visitors prefer, and it needs traffic. pagent's makers say roughly 15,000+ monthly visitors is where it can detect bigger wins. Below that, fix what the personas find, measure an early step like clicks on your main button, and just ship changes that are clearly better." },
  { q: "Is it safe to point it at my live site?", a: "The personas click and type like a visitor, so stick to tasks a visitor would do: finding pricing, starting signup, reaching checkout. Don't ask them to complete a real payment, and use a test account if the task needs a login. If your signup sends emails, expect a few test signups in your database." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const taskIdeas = `Can a new visitor find out how much this costs, in under a minute?
Can a first-time visitor sign up for the free plan?
Can someone who has never heard of us explain what we sell after reading the homepage?
Can a visitor book a call for next week?`;
const fixPrompt = `An AI usability test of my site found this problem:
[paste the finding, the persona's reasoning and the page URL]
Explain in one sentence why a visitor gets stuck here. Then propose the smallest
change that fixes it (copy, layout or a button), show me the diff before you apply it,
and don't touch pricing, payments or login code without asking me first.
After the change, list exactly what I should check on desktop and on my phone.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to usability-test your website with AI personas before real users", description: g.description, totalTime: "PT20M",
      tool: ["Phanera", "Claude Code", "Cursor", "Lovable", "pagent"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["phanera", "pagent", "amazon-ergo", "hrun", "opencode-browse", "claude-code"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 3, 2026.</p>
      <p>You built the site, so you know where the pricing link is. A stranger doesn&apos;t. Watching real people use your product is the most useful test there is, and the one most small teams skip because recruiting and scheduling takes weeks. This guide uses <T s="phanera">Phanera</T>, an open-source tool on Product Hunt on December 2, 2026, that sends AI &quot;visitors&quot; to your live site in real browsers, records every click with their reasoning, and hands you a list of fixes. It takes about 20 minutes, and your first tests are free.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="task">Step 1: Pick one job your site must do</H2>
      <p>A usability test answers one question: can a visitor do <i>this</i>? Choose the job that makes you money or gets you a lead. Some ready-made tasks you can copy:</p>
      <Code>{taskIdeas}</Code>
      <p>Not sure which one matters most? Start with pricing. People who can&apos;t find a price usually close the tab, and a page that only says &quot;contact us&quot; is a common place for testers to give up.</p>

      <H2 id="start">Step 2: Paste your URL into Phanera</H2>
      <p>Go to <a className="underline" href="https://www.phanera.com" rel="noopener">phanera.com</a>, sign in and paste your website address. Phanera reads your pages, sitemap and navigation, works out what you sell and suggests tasks like &quot;Can a new visitor find pricing?&quot;. Pick the task from Step 1 or type it in. The free plan analyses up to 10 pages of your site.</p>
      <p>Test the real, published site. If you only have a design, ask your agent to build a quick version and publish it first (Lovable, v0 or Claude Code plus a free Vercel deploy all work); the personas need actual pages to click. Prefer to keep everything on your own servers? Phanera is MIT-licensed and the GitHub README walks through self-hosting with your own Claude API key in about an hour.</p>

      <H2 id="personas">Step 3: Choose three different visitors</H2>
      <p>Each persona has its own goal, motivation, patience and browsing habits, and that&apos;s the point: the same page can work for a careful reader and fail a skimmer. A good starting trio:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Persona</th><th className="py-2 pr-4">How they browse</th><th className="py-2">What they catch</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Impatient first-time visitor</td><td className="py-2 pr-4">Skims headings, avoids anything that looks complicated</td><td className="py-2">A vague headline, buttons that don&apos;t say what they do, too many steps</td></tr>
        <tr><td className="py-2 pr-4">Skeptical budget owner</td><td className="py-2 pr-4">Reads the fine print, looks for hidden costs</td><td className="py-2">Unclear pricing, missing refund or cancel info, surprises at checkout</td></tr>
        <tr><td className="py-2 pr-4">Technical evaluator</td><td className="py-2 pr-4">Goes straight to docs and details</td><td className="py-2">Missing docs, broken links, claims with no proof</td></tr>
        <tr><td className="py-2 pr-4">AI assistant</td><td className="py-2 pr-4">Reads page structure, not visuals; takes things literally</td><td className="py-2">Pages ChatGPT-style tools can&apos;t find or misdescribe (see <Link className="underline" href="/guides/check-if-ai-can-read-your-website">our AI-readability check</Link>)</td></tr>
      </tbody></table></div>
      <p>Edit each persona to look like your real visitors (&quot;a gym owner on her phone between classes&quot; beats &quot;a user&quot;). Selling in more than one language? Point a test at the translated pages with a persona who speaks that language.</p>

      <H2 id="read">Step 4: Watch the replays, then read the findings</H2>
      <p>Each persona works through the task in its own browser, clicking, scrolling and reading. When it finishes, you get a replay for every persona: a screenshot of each step, the action taken and what the persona was thinking (&quot;I expected this to open pricing&quot;). Those expectation gaps are often the most useful part, so don&apos;t skip straight to the summary.</p>
      <p>Then read the report. An independent AI reviewer judges each session from the evidence and filters out the persona&apos;s own mistakes. Findings are ranked by impact, not by how many personas hit them:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Critical:</b> blocks the main task. Fix these first.</li>
        <li><b>Medium:</b> real friction a visitor can work around. In Phanera&apos;s own demo store, this caught a cart whose quantity could go to −1 and knock money off the order.</li>
        <li><b>Low:</b> polish, like buttons with no accessible name.</li>
      </ul>
      <p>Each finding is also tagged <i>confirmed</i> (a screenshot or step shows it), <i>likely</i> or <i>hypothesis</i>. Act on confirmed ones; double-check the rest yourself.</p>

      <H2 id="fix">Step 5: Fix the top problem with your agent, then test again</H2>
      <p>Take the single most important finding and paste this into your coding agent or app builder:</p>
      <Code>{fixPrompt}</Code>
      <p>Look at the change on your laptop and your phone, publish it, then rerun the <b>same task with the same personas</b> so you can compare like with like. One fix per round keeps it obvious what helped. If you want your agent to click through the flow itself after each change, see <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">how to let your AI agent test your app in your browser</Link>.</p>
      <p><b>When you have traffic:</b> AI personas tell you <i>why</i> people get stuck; an A/B test tells you which version real visitors actually prefer. <T s="pagent">pagent</T> (on Product Hunt on December 3, 2026) is an &quot;AI Experiment Engineer&quot; that researches, builds and runs those tests on your live site in your own design, with your approval for each one (7-day free trial, then from €79 a month). Its makers suggest roughly 15,000+ visitors a month before tests settle quickly, so for most new sites, Phanera first and A/B tests later is the right order.</p>

      <H2 id="extras">Two more launches from this week</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>A fast, cheap open model for long agent sessions:</b> <T s="amazon-ergo">Amazon Ergo</T> (launched December 1, 2026) is Amazon&apos;s first open-weight model built for coding and agents, with a 1M-token context, 400+ tokens per second on Amazon Bedrock and $1/$3 per million input/output tokens. It works with Codex, OpenCode, Kiro and Claude Code (via a LiteLLM proxy). See <Link className="underline" href="/guides/pick-an-ai-model-for-your-coding-agent">how to pick a model for your coding agent</Link>.</li>
        <li><b>Agents on more than one machine:</b> <T s="hrun">HRun</T> is a free, open-source launcher that opens any project on your laptop or a remote server in your terminal with Claude Code, Codex or another agent already running, keeps remote sessions alive when you close the lid, and shows which agent is waiting for you.</li>
      </ul>
      <p className="text-sm text-gray-500">Also this week: Cursor is now called Grok Build. The app works as before; if you tag @Cursor in Slack or GitHub, switch to @Build from December 7. See <T s="cursor">Cursor (now Grok Build)</T>.</p>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Pick one task your site must do, and test the live site.</li><li>Run three different AI personas in Phanera (first 5 tests free) and watch the replays, not just the summary.</li><li>Fix the top confirmed finding with your agent, rerun the same test, and save A/B tests for when you have traffic.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/make-your-app-multilingual">make your app multilingual</Link>, <Link className="underline" href="/guides/check-if-ai-can-read-your-website">check if ChatGPT and AI agents can read your site</Link>, <Link className="underline" href="/guides/add-an-animated-background-to-your-landing-page">add an animated background to your landing page</Link>, <Link className="underline" href="/guides/make-a-launch-video-with-your-ai-coding-agent">make a launch video with your agent</Link>, <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI-written code before you ship</Link>, <Link className="underline" href="/use-case/app-builders">the best AI app builders</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
