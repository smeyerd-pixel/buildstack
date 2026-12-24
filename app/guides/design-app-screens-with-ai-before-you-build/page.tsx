import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("design-app-screens-with-ai-before-you-build")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Install Elyx and its agent skills", text: "Download Elyx for macOS (Apple silicon, macOS 26 or later), Windows or Linux. No account is needed. In the first-run walkthrough, click Install to add the free Elyx CLI and the Elyx skills, which teach Claude Code, Codex and other agents to read and write Elyx design files." },
  { name: "Put the design next to your code", text: "If your app already exists, choose Add Elyx to your project and pick your repo folder; Elyx lets an agent set up the design folders to fit your code. Otherwise create a new project. Then write a few lines in the project's AGENTS.md about what your app is for and who uses it." },
  { name: "Ask for a few directions, not one", text: "Describe the screen in plain words and ask for two or three different versions on the canvas. Seeing options side by side is much easier than judging one localhost tab at a time." },
  { name: "Fix it by eye", text: "Drag layers into place, change colors and spacing in the inspector, and delete the directions you don't like. Small visual fixes are quicker by hand than by writing another paragraph to your agent." },
  { name: "Hand the chosen design to your coding agent", text: "Commit the design to git, then ask Claude Code, Codex or Cursor to build the chosen screen from its .elyx file and to run elyx diagnostics to check the design file first. Open the app and compare it with the design." },
];
const faq = [
  { q: "Do I need to be a designer to use Elyx?", a: "No. Elyx says you don't need to be a designer: it gives you a canvas to try ideas on, which is faster and cheaper than having your agent build working code for every idea. You also don't need to be a developer; you can sketch an app idea in Elyx and use that design to guide an agent that writes the code." },
  { q: "Is Elyx free?", a: "Yes for solo work. You don't need an account: the editor, the .elyx format, the CLI and Git all work without signing in, and you can run one built-in agent at a time on your own Anthropic, OpenAI or xAI account or API key. Pro is a paid plan that adds jets (several agents working at once), share links, comments and worktrees." },
  { q: "How is this different from designing in Figma?", a: "Figma designs usually live in Figma's cloud, separate from your code. Elyx saves each design as a plain-text file in your project folder, so it sits next to your code, goes into the same git history, and any coding agent can read it directly. You can also import existing Figma files into an Elyx project as a starting point." },
  { q: "Can my coding agent read Elyx files?", a: "Yes. Install the Elyx skills or plugin for your agent (the Elyx app installs them during onboarding, or use the plugin commands in the Elyx docs). The skills teach the agent the Elyx language and how to use the elyx CLI to check and render designs. The elyx-code skill adds guidance for turning designs into web code and back." },
  { q: "My landing page works but looks generic. What helps?", a: "Pick a ready-made animated section instead of asking your agent to invent one. MotionUIKit has animated React sections, components, backgrounds and templates that you can preview in motion, and your agent can install the original files through its CLI or MCP server. For a moving hero background, see our guide on adding an animated background to your landing page." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const briefPrompt = `Open AGENTS.md in this project and help me replace the placeholder text.
Ask me up to 5 short questions, one at a time, about:
- what the app does and who uses it
- the main job a user comes here to do
- the look I want (for example calm, playful, premium) and any colors or fonts I like
- screens that already exist and should stay consistent
Then write a short brief in AGENTS.md. Don't change any design or code files.`;
const directionsPrompt = `Read AGENTS.md, then design the <screen name, e.g. "pricing page"> in Elyx.
Make 3 different directions as separate .elyx files in the screens folder,
laid out side by side on the canvas so I can compare them.
For each one, tell me in one plain sentence what makes it different.
Use the project's tokens and existing components where they fit.
Don't write app code yet, and don't delete any existing design.`;
const buildPrompt = `Build the <screen name> from the design file <path/to/screen.elyx>.
First run elyx diagnostics on that file and tell me if it reports problems.
Match the layout, spacing, colors and text in the design, and reuse our existing
components and styles. Only change files needed for this screen.
When you're done, start the app, tell me the local URL, and list anything
you couldn't match exactly.`;
const polishPrompt = `My <landing page / dashboard> works but looks generic.
Use the MotionUIKit MCP tools (or CLI) to suggest 3 options for a <hero section>,
and tell me for each: its name, whether it is Free or Pro, and why it fits.
Wait for me to pick one. Then install only that one, keep my text and links,
and show me how to preview it. Don't install Pro items unless I say so.`;
const agents = `# Claude Code
claude plugin marketplace add elyx-design/agents
claude plugin install elyx@elyx

# Codex (needs Node.js 22 or later), then restart Codex
codex plugin marketplace add elyx-design/agents
codex plugin add elyx@elyx

# Other agents that support Agent Skills
npx skills add elyx-design/agents --skill '*'`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to design your app screens with AI before you build them", description: g.description, totalTime: "PT30M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Elyx", "Claude Code", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["elyx", "motionuikit", "no-slop-ui", "magic-patterns", "claude-code", "openai-codex"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 22, 2026.</p>
      <p>When you ask an AI coding agent to &quot;build a pricing page&quot;, it picks a layout for you, and you only see it once the code exists. If it isn&apos;t what you wanted, you spend more prompts (and tokens) nudging it. It is often quicker to look at a few design options first, fix them by eye, and only then ask for code. <T s="elyx">Elyx</T>, a free design tool for working with AI agents that was on Product Hunt on December 21, 2026, makes this easy: each screen is a readable text file saved in your project, next to your code, so your coding agent can read the design you chose. This guide shows a simple routine.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="install">Step 1: Install Elyx and its agent skills</H2>
      <p>Download Elyx from its website and open it. You don&apos;t need an Elyx account. During the first-run walkthrough, the CLI and skills step has an Install button that adds the <code>elyx</code> command-line tool and the Elyx skills for your agents. If you skipped it, choose Help &gt; Show Onboarding to see it again. The skills are what let Claude Code, Codex or Cursor understand <code>.elyx</code> files.</p>
      <p>If you prefer to install the plugin for your agent yourself, these are the commands from the Elyx docs:</p>
      <Code>{agents}</Code>
      <p>For Cursor, open Customize, choose From GitHub Repository, import <code>https://github.com/elyx-design/agents</code>, and install the Elyx plugin.</p>

      <H2 id="project">Step 2: Put the design next to your code</H2>
      <p>On the welcome screen, pick <b>Add Elyx to your project</b> if your app already has code, and choose your repo folder. Elyx hands the setup to an agent, which looks through your code and sets up the design folders to fit it. For a brand-new idea, pick <b>Create a new project</b>. New to Elyx? Open the sample project first to see how files fit together.</p>
      <p>Each project gets an <code>AGENTS.md</code> file, a short brief that agents read before they work. Fill it in with this prompt in your coding agent:</p>
      <Code>{briefPrompt}</Code>

      <H2 id="directions">Step 3: Ask for a few directions, not one</H2>
      <p>You can ask for designs inside Elyx: press Ctrl+J (⌘J on a Mac) or use the chat bar at the bottom, after connecting your own Claude, ChatGPT or xAI account or an API key. Without Pro, one agent works at a time. Or ask your usual coding agent, now that it has the Elyx skills:</p>
      <Code>{directionsPrompt}</Code>
      <p>Open the new files in Elyx. Each one is plain text, so you can also read it, but the canvas is where you judge how it looks.</p>

      <H2 id="fix">Step 4: Fix it by eye</H2>
      <p>Pick the direction you like best. Then make small changes directly: drag a layer, resize a frame, or adjust colors and spacing in the inspector. Elyx saves changes as you go, but saving isn&apos;t the same as keeping a version: if your project uses Git, commit when you have a version you like, so you can always go back.</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Try this</th></tr></thead>
        <tbody>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">See several ideas at once</td><td className="py-2 pr-4">Ask for 2 or 3 directions as separate files and compare them on the canvas</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Move or resize something</td><td className="py-2 pr-4">Drag it on the canvas instead of describing it in a prompt</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Keep colors and fonts consistent</td><td className="py-2 pr-4">Use the project&apos;s tokens (shared color, spacing and font values)</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Reuse a button you already built</td><td className="py-2 pr-4">Import the real React component from your repo into the design</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Get feedback from a client</td><td className="py-2 pr-4">Share links and comments are Pro features; otherwise export the design or share a screenshot</td></tr>
        </tbody>
      </table></div>

      <H2 id="build">Step 5: Hand the chosen design to your coding agent</H2>
      <p>Commit the design, then open your project in <T s="claude-code">Claude Code</T>, <T s="openai-codex">Codex</T> or Cursor and paste this prompt:</p>
      <Code>{buildPrompt}</Code>
      <p>Then open the app and compare it with the design side by side. Tell your agent about anything that doesn&apos;t match, one thing at a time. When the design and the code change later, keep them in the same repo so one commit can update both.</p>

      <H2 id="polish">Make a generic landing page feel designed</H2>
      <p>Designing first helps with layout, but many AI-built sites still look alike. <T s="motionuikit">MotionUIKit</T> is a library of animated React sections, components, backgrounds and templates: you watch each one move before you pick it, and your agent can install the original files through its CLI, a short prompt or its MCP server, which works on the free plan too. If it is connected, try:</p>
      <Code>{polishPrompt}</Code>
      <p>The free plan only includes items marked Free, with daily limits, so check the label before you pick.</p>

      <H2>Other tools that help</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><b>Clear, usable screens:</b> <T s="no-slop-ui">No Slop UI</T> is a free design skill that helps your agent avoid cluttered layouts.</li>
        <li><b>Designing in the browser:</b> <T s="magic-patterns">Magic Patterns (MagicOS)</T> generates UI designs and prototypes you can hand to your coding agent.</li>
        <li><b>Planning before design:</b> write down what the app should do first with <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">a spec your coding agent will follow</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Install free Elyx and its agent skills, and add it to your app&apos;s repo so designs sit next to the code.</li><li>Ask for two or three design directions, compare them on the canvas, and fix the best one by eye.</li><li>Commit the design, have your coding agent build it from the .elyx file, and compare the result; use MotionUIKit for animated sections if the page looks generic.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your AI-built app screens easy to use</Link>, <Link className="underline" href="/guides/add-an-animated-background-to-your-landing-page">add an animated background to your landing page</Link>, <Link className="underline" href="/guides/save-your-claude-design-projects-before-it-closes">save your Claude Design projects</Link>, <Link className="underline" href="/use-case/ui-design">the best AI UI and design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Want your agent to show you quick sketches and build the one you pick? See <Link className="underline" href="/guides/pick-ui-sketches-before-your-coding-agent-builds">how to pick UI sketches before your coding agent builds them</Link>.</p>
      <p className="text-sm text-gray-500">Want your agent to remember what you like from one session to the next? See <Link className="underline" href="/guides/teach-your-ai-coding-agent-your-design-taste">how to teach your AI coding agent your design taste</Link>.</p>
    </article>
  );
}
