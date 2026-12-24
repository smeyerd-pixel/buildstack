import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("pick-ui-sketches-before-your-coding-agent-builds")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Install tastelab", text: "On macOS or Linux, run the one-line installer from the tastelab README; on Windows, download the zip from the GitHub Releases page. tastelab is free and open source, and it runs only on your own computer." },
  { name: "Connect it to your coding agent", text: "Add tastelab as an MCP server in Claude Code, Codex, Cursor, OpenCode or Pi with the command or config snippet from the README, then restart the agent so it picks up the new server." },
  { name: "Ask for sketches before any code", text: "Describe the screen and tell your agent to start a tastelab session before it edits any files. A browser tab opens on your computer with the first sketches, questions or copy options." },
  { name: "Pick, comment and refine", text: "Mark each sketch Accept, Maybe or Reject, click text to rewrite it, pin comments or draw on a sketch. Click Next batch to see a refined round, Pivot direction for a different idea, or Done, build this when one is right." },
  { name: "Let the agent build the winner and compare", text: "After you click Done, the agent builds the version you chose in your project. Open the app and compare it with the sketch, and fix one difference at a time." },
];
const faq = [
  { q: "What is tastelab?", a: "tastelab is a free, open-source MCP server from PostHog. An MCP server is a small add-on that gives an AI agent extra tools. When your coding agent has a design decision to make, tastelab shows you sketches, copy options or short questions in a browser tab on your computer, and passes your picks back to the agent." },
  { q: "Is tastelab free?", a: "Yes. It is free and open source under the MIT license, and it runs locally. The sketches themselves are made by your coding agent, so they use your agent's normal plan or usage." },
  { q: "Which coding agents work with tastelab?", a: "The tastelab README lists Claude Code, Codex, Cursor, OpenCode and Pi, with a connect command or config snippet for each." },
  { q: "How is this different from designing in Elyx first?", a: "Elyx is a design app where you and an agent create design files that live in your repo, and you can edit them by hand on a canvas. tastelab is lighter: your coding agent shows you quick sketches in a browser tab and builds the one you pick. You can use both, for example tastelab to choose a direction and Elyx to polish a full design." },
  { q: "Can I show my agent a website I like instead?", a: "Yes. Cherrypick is a free reference board where you pick the exact parts of screenshots you like, add notes, and copy an AI prompt or connect it to your agent through MCP. Use Cherrypick to collect inspiration, then tastelab to choose between the sketches your agent makes from it." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const install = `# macOS and Linux (installs to ~/.local/bin/tastelab)
curl -fsSL https://raw.githubusercontent.com/PostHog/tastelab/main/install.sh | sh

# Update later
tastelab update`;
const connect = `# Claude Code
claude mcp add --transport stdio tastelab -- tastelab mcp

# Codex
codex mcp add tastelab -- tastelab mcp

# Cursor: add to ~/.cursor/mcp.json or .cursor/mcp.json
# OpenCode: add to opencode.json   Pi: add to ~/.pi/agent/mcp.json
{
  "mcpServers": {
    "tastelab": {
      "command": "tastelab",
      "args": ["mcp"]
    }
  }
}`;
const startPrompt = `Use tastelab before editing any code.
Start a session for our <screen name, e.g. "pricing page">.
First ask me 2 short questions about the look I want, then show me
3 different layout sketches side by side in the browser.
Keep going with new batches based on my picks until I click "Done, build this".
Don't change any project files until then.`;
const drawPrompt = `Start a tastelab session with a sketch canvas so I can draw
the layout I picture for the <screen name>.
Use my drawing to generate 3 visual directions in the next step.`;
const copyPrompt = `Start a tastelab session for the empty state on the <page name>.
Show me 3 copy options (direct, friendly, playful) and 2 UI sketches
where I can edit the headline and button text inline.`;
const buildPrompt = `I picked the winning sketch in tastelab. Build it now.
Match its layout, spacing and wording, and reuse our existing
components and styles. Only change files needed for this screen.
When you're done, start the app, tell me the local URL,
and list anything you couldn't match exactly.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to pick UI sketches before your coding agent builds them", description: g.description, totalTime: "PT20M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["tastelab", "Claude Code", "OpenAI Codex"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["tastelab", "cherrypick", "elyx", "no-slop-ui", "claude-code", "openai-codex"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 23, 2026.</p>
      <p>Describing a screen in words is hard, and AI coding agents fill the gaps with their own taste. It is much easier to look at a few quick sketches and point at the one you like. <T s="tastelab">tastelab</T>, a free, open-source MCP server from PostHog that was on Product Hunt on December 22, 2026, does exactly that: your agent shows you sketches in a browser tab, you pick and comment, and it builds the version you chose. This guide shows a simple routine.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="install">Step 1: Install tastelab</H2>
      <p>tastelab runs on your own computer and only listens on your machine (127.0.0.1). The installer checks the download before installing it. On Windows, download <code>tastelab-windows-x64.zip</code> from the GitHub Releases page and put <code>tastelab.exe</code> in a folder on your PATH.</p>
      <Code>{install}</Code>
      <p>If your agent can&apos;t find the <code>tastelab</code> command, make sure <code>~/.local/bin</code> is on your PATH, or restart your terminal.</p>

      <H2 id="connect">Step 2: Connect it to your coding agent</H2>
      <p>MCP is the standard way to plug extra tools into AI agents. Connect tastelab once:</p>
      <Code>{connect}</Code>
      <p>For Cursor, the README also explains where the config file lives. Restart the agent afterwards.</p>

      <H2 id="ask">Step 3: Ask for sketches before any code</H2>
      <p>Open your project in your coding agent and paste this prompt. Replace the screen name with yours:</p>
      <Code>{startPrompt}</Code>
      <p>A browser tab opens with the first step. If it doesn&apos;t open, go to <code>http://127.0.0.1:4179</code>. If you already know roughly what you want, you can draw it yourself:</p>
      <Code>{drawPrompt}</Code>

      <H2 id="pick">Step 4: Pick, comment and refine</H2>
      <p>You don&apos;t need design words. Reacting is enough: this one feels too busy, that button text is better. tastelab can show several kinds of choices:</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">What tastelab shows</th></tr></thead>
        <tbody>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Choose a layout</td><td className="py-2 pr-4">UI sketches you rate Accept, Maybe or Reject</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Compare two options directly</td><td className="py-2 pr-4">A side-by-side pair with Prefer A and Prefer B buttons</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Fix the wording</td><td className="py-2 pr-4">Two or three copy options you can edit by clicking the text</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Explain your taste</td><td className="py-2 pr-4">Short questions: write an answer, pick options, or rate on a 1 to 5 scale</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Show what you picture</td><td className="py-2 pr-4">A sketch canvas where you draw, paste or upload an image</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Check a page that already runs</td><td className="py-2 pr-4">A preview of your local dev server (localhost only)</td></tr>
        </tbody>
      </table></div>
      <p>To work on the words as well as the layout, try:</p>
      <Code>{copyPrompt}</Code>
      <p>The step strip at the top of the page lets you look back at earlier rounds.</p>

      <H2 id="build">Step 5: Let the agent build the winner and compare</H2>
      <p>When you click <b>Done, build this</b>, tastelab tells the agent to build the version you chose. If the agent seems to stop, paste:</p>
      <Code>{buildPrompt}</Code>
      <p>Open the app and compare it with the sketch side by side. Mention one difference at a time. If the built screen still feels cluttered, our guide on <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">making AI-built app screens easy to use</Link> has review prompts.</p>

      <H2 id="references">Start from websites you like with Cherrypick</H2>
      <p>If you have screenshots of sites you like, <T s="cherrypick">Cherrypick</T> (free, open source, on Product Hunt on December 23, 2026) helps you explain them. You drag to pick the exact parts that matter, add a note to each, mark parts the AI should not copy, and copy an AI prompt or download one PNG of your picks. Paste that into the tastelab session so the first sketches start closer to your taste.</p>

      <H2 id="other">Other tools in this guide</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><b>Full design files in your repo:</b> <T s="elyx">Elyx</T> is a free design app where designs are saved next to your code. See <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">how to design your app screens with AI before you build them</Link>.</li>
        <li><b>Clear, usable screens:</b> <T s="no-slop-ui">No Slop UI</T> is a free design skill that helps your agent avoid cluttered layouts.</li>
        <li><b>Your agents:</b> <T s="claude-code">Claude Code</T> and <T s="openai-codex">Codex</T> both connect to tastelab.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Install free tastelab and connect it to Claude Code, Codex, Cursor, OpenCode or Pi as an MCP server.</li><li>Ask your agent for sketches before it writes code, then pick, comment, edit copy or draw in the browser tab.</li><li>Click Done, build this, compare the built screen with your sketch, and use Cherrypick to start from websites you like.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/design-app-screens-with-ai-before-you-build">design your app screens with AI before you build them</Link>, <Link className="underline" href="/guides/make-your-ai-built-app-screens-easy-to-use">make your AI-built app screens easy to use</Link>, <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">write a spec your coding agent will follow</Link>, <Link className="underline" href="/use-case/ui-design">the best AI UI and design tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
      <p className="text-sm text-gray-500">Want your agent to remember what you like from one session to the next? See <Link className="underline" href="/guides/teach-your-ai-coding-agent-your-design-taste">how to teach your AI coding agent your design taste</Link>.</p>
    </article>
  );
}
