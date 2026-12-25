import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("get-a-second-ai-review-before-you-push")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Check your setup", text: "You need Node 22 or newer, git, and Claude Code or Codex installed and logged in, because OpenQodex uses that login as its reviewer. It runs on macOS and Linux; on Windows, use WSL. Make sure your project is a git repository with at least one commit." },
  { name: "Let your agent install OpenQodex", text: "Open your project in Claude Code, Codex, Cursor, Cline or Goose and paste the install prompt. OpenQodex sets itself up for your agent, adds a pre-push check to the repository, and reviews your current change if there is one." },
  { name: "Ask for a review before every push", text: "When your agent says a task is done, ask it to review the change with OpenQodex, or run the review command yourself in a terminal. OpenQodex checks the commits you haven't pushed yet plus any work you haven't committed yet." },
  { name: "Read the verdict and the report", text: "The review ends with a verdict, passed or blocked, and points to an HTML report. Open the report, read each finding with the code lines it cites, and ignore style notes that don't change how the app works unless you care about them." },
  { name: "Fix, review again, then push and test", text: "Send real problems back to your coding agent to fix, run the review again, and push only when it passes. Then open the app and try the feature yourself, because a passed review is not the same as a working app." },
];
const faq = [
  { q: "Why not just ask my coding agent to review its own work?", a: "An agent that wrote the code tends to defend its own choices. OpenQodex starts a separate reviewer in a fresh process with no memory of your session, and it has to confirm or drop each possible problem with a reason. That second opinion catches things the first agent waved through." },
  { q: "Is OpenQodex free?", a: "Yes for local review. The open-source tool (Apache 2.0) is free, needs no OpenQodex account, and reviews use your existing Claude Code or Codex plan or your own API key. There is also hosted review on GitHub pull requests: a Free plan covers 20 pull requests a month for one developer, and connecting your own subscription or key covers 200 a month with no hosting fee, then $99 a month for the team. Model usage is billed by your provider." },
  { q: "Does OpenQodex send my code anywhere?", a: "According to OpenQodex, the scanners send no code anywhere, and the reviewer sends your change only to the model you chose. Local review needs no OpenQodex account. It also collects anonymous usage data, never your code, which you can turn off." },
  { q: "What if I don't have Claude Code or Codex?", a: "Without either one, OpenQodex still runs the scanners, says \"Full review unavailable\", and names the command your agent can use to review the change itself. For the full second-opinion review, install and log in to Claude Code or Codex first." },
  { q: "Will the pre-push check stop me from pushing?", a: "Not by default. The hook checks whether the change has been reviewed, but according to the OpenQodex docs the push gate only blocks a push when your .openqodex/config.yaml sets review.block_on_severity. Then it stops a push that has no review, or whose review was blocked, and asks which findings to fix. If you'd rather not have the hook at all, install with --hook none." },
  { q: "How is this different from reviewing a pull request?", a: "This check happens on your computer before the code leaves it. Once a change is on GitHub as a pull request, you can review it there instead: see how to review a huge AI-written pull request, and how to see what your AI agent changed before you merge." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const installPrompt = `Install OpenQodex for yourself with \`npx -y openqodex@latest init --yes --agent <host>\`.
Use the agent you are as <host>: claude-code, codex, cursor, cline or goose.
Run the command from this repository. Run it in the background and wait
until it exits. It ends with a review of my current change when a reviewer
can start. Tell me the verdict and the findings. If there was no review,
tell me what its last lines say is missing.`;
const reviewPrompt = `Before anything is pushed, review my current change with OpenQodex.
Run the review, then tell me in plain English:
1. Did it pass or was it blocked?
2. For each finding: what is the problem, which file and line, and is it serious?
3. Which findings would you fix, and how?
Don't change any files and don't push until I say so.`;
const fixPrompt = `Please fix the OpenQodex findings listed below, and nothing else.
Explain each fix in one plain-English sentence.
Then run the OpenQodex review again and tell me the new verdict.

Findings to fix:
- <paste finding 1>
- <paste finding 2>`;
const manual = `# In your own terminal, from your project folder
npx openqodex init

# After an npx install, run later commands through the launcher:
~/.openqodex/bin/openqodex review`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to get a second AI to review your code before you push it", description: g.description, totalTime: "PT15M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["OpenQodex", "Claude Code", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["openqodex", "raycast-agents", "whiteboard", "claude-code", "openai-codex", "coderabbit-verify"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 21, 2026.</p>
      <p>Your AI coding agent says &quot;done&quot;, and if you ask it to check its own work, it often says everything looks fine. A better habit is to get a second opinion from a reviewer that didn&apos;t write the code, before the change is pushed to GitHub. <T s="openqodex">OpenQodex</T>, an open-source code reviewer launched on Product Hunt on December 18, 2026, does exactly that: it checks your change on your own computer, using the Claude Code or Codex login you already have. This guide shows a 15-minute routine for setting it up and using it before every push.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="setup">Step 1: Check your setup</H2>
      <p>OpenQodex needs Node 22 or newer and git. You can check Node by running <code>node --version</code> in a terminal. It also needs <T s="claude-code">Claude Code</T> or <T s="openai-codex">Codex</T> installed and logged in, because that is the reviewer it starts. It works on macOS and Linux; on Windows, use WSL. Your project should be a git repository with at least one commit, since the review compares your change with earlier commits.</p>

      <H2 id="install">Step 2: Let your agent install OpenQodex</H2>
      <p>Open your project in your coding agent and paste this prompt, taken from the OpenQodex quickstart:</p>
      <Code>{installPrompt}</Code>
      <p>Codex runs commands in a sandbox that usually can&apos;t reach the network or write outside the project, so if you use Codex, run the install yourself in your terminal instead. The manual way looks like this:</p>
      <Code>{manual}</Code>
      <p>During install, OpenQodex finds the agents on your computer and asks once before writing files. Inside a repository it also adds a git pre-push hook, so every push is checked for a review, and adds a short review section to your <code>CLAUDE.md</code> or <code>AGENTS.md</code>. It prints what it wrote and how to undo it. If you want to see the plan first without changing anything, run <code>npx openqodex init --dry-run</code>.</p>

      <H2 id="review">Step 3: Ask for a review before every push</H2>
      <p>When your agent finishes a task, paste this before you let it push:</p>
      <Code>{reviewPrompt}</Code>
      <p>Here is what happens during a review, in plain English:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Stage</th><th className="py-2 pr-4">What it does</th><th className="py-2">Why it helps you</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">1. Scanners</td><td className="py-2 pr-4">22 built-in scanners check for leaked secrets, security problems, risky dependencies and lint errors, without using AI</td><td className="py-2">Catches a pasted API key or a known security hole before it reaches GitHub</td></tr>
        <tr><td className="py-2 pr-4">2. Changed lines only</td><td className="py-2 pr-4">Keeps only scanner findings on the lines your change added or edited</td><td className="py-2">You see problems from this change, not old problems from the rest of the project</td></tr>
        <tr><td className="py-2 pr-4">3. Fresh reviewer</td><td className="py-2 pr-4">A separate Claude Code or Codex reviewer, with no memory of your session, reads a frozen copy of the change</td><td className="py-2">A second opinion that isn&apos;t the agent that wrote the code</td></tr>
        <tr><td className="py-2 pr-4">4. Verdict</td><td className="py-2 pr-4">Ends with passed or blocked, plus an HTML report of every finding with the code lines it cites</td><td className="py-2">A clear answer, and a report you can read in your browser</td></tr>
      </tbody></table></div>

      <H2 id="report">Step 4: Read the verdict and the report</H2>
      <p>Open the HTML report the review points to. For each finding, look at the file, the line and the explanation. Ask yourself three questions: could this leak a secret, could it break something for users, and could it expose data? Style, naming and wording notes show up as observations and don&apos;t affect the verdict, so you can decide later whether to tidy them up.</p>
      <p>If a finding doesn&apos;t make sense, ask your coding agent to explain it in plain English before you change anything. And remember that a reviewer is still an AI: it can miss bugs, so keep your own checks from <Link className="underline" href="/guides/check-ai-code-before-you-ship">the checklist for checking AI-written code before you ship</Link>.</p>

      <H2 id="fix">Step 5: Fix, review again, then push and test</H2>
      <p>For findings that are real problems, paste this to your coding agent:</p>
      <Code>{fixPrompt}</Code>
      <p>Repeat until the review passes. Then push, and open the app to try the changed feature yourself, including one wrong input such as an empty field. If the change later becomes a big pull request, <Link className="underline" href="/guides/review-a-huge-ai-written-pull-request">review it as a visual walkthrough</Link> before you merge. To make sure checks must pass before anything reaches your main branch, see <Link className="underline" href="/guides/keep-ai-code-behind-a-quality-gate">how to keep AI code behind a quality gate</Link>.</p>

      <H2>Which tool fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>A free second opinion before you push:</b> <T s="openqodex">OpenQodex</T>, open source, runs on your own Claude Code or Codex login.</li>
        <li><b>Reviewing changes inside one Mac app:</b> <T s="raycast-agents">Raycast Agents</T> runs Claude Code and Codex side by side, shows each change in a Changes tab, and can ask other models to check it with <code>/review</code>.</li>
        <li><b>Understanding a big pull request after it&apos;s opened:</b> <T s="whiteboard">Whiteboard</T>, free for small teams.</li>
        <li><b>Checking that the app actually works on a pull request:</b> <T s="coderabbit-verify">CodeRabbit Verify</T> runs your app on each pull request.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Install OpenQodex in your repo with your agent, or with <code>npx openqodex init</code> in your terminal.</li><li>Before every push, review the change: scanners check for secrets and security problems, then a fresh reviewer gives a second opinion.</li><li>Read the verdict and report, send real problems back to your agent, review again, and test the app yourself before you rely on it.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI code before you ship</Link>, <Link className="underline" href="/guides/review-a-huge-ai-written-pull-request">review a huge AI-written pull request</Link>, <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">see what your AI agent changed before you merge</Link>, <Link className="underline" href="/guides/keep-ai-code-behind-a-quality-gate">keep AI code behind a quality gate</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Does your app call Stripe, OpenAI or another outside API? See <Link className="underline" href="/guides/catch-retired-api-calls-in-ai-written-code">how to catch retired API calls in AI-written code before you merge</Link>.</p>
    </article>
  );
}
