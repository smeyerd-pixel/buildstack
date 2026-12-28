import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("give-your-ai-tools-one-shared-memory")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Set up your Second Brain", text: "Download the free Second Brain desktop app for Mac or Windows, choose a password, and sign in to Cloudflare or create a free account. The app builds your memory in your own Cloudflare account and shows you two links: your dashboard and your AI connection link, which ends in /mcp." },
  { name: "Connect your AI tools", text: "Let the desktop app connect Claude Code and Cursor, and follow its copy-and-paste steps for ChatGPT and Claude on the web. Or add the connection link yourself as an MCP server and sign in with your Second Brain password on the page that opens." },
  { name: "Save the things you keep repeating", text: "Tell any connected AI to remember your project decisions, preferences and open tasks: the stack you chose, how you like answers written, what you decided about hosting. Save a few important facts, not every chat line." },
  { name: "Ask each tool to recall before it works", text: "At the start of a new chat or coding session, ask the AI to check your Second Brain first. Add the ready-made Second Brain instructions for each tool so it recalls on its own and saves new decisions as you work." },
  { name: "Review, undo and keep it tidy", text: "Open your memories in the dashboard, or ask \"show me my memories\" in Claude or ChatGPT to browse them in the chat. Fix or forget anything wrong; undo reverses the last change, and forgotten memories stay in a 14-day trash." },
];
const faq = [
  { q: "What is a shared AI memory?", a: "It is one place where your AI tools save and look up facts about you and your projects, such as decisions, preferences and open tasks. Because every tool reads the same place, you don't have to explain the same project again in Claude, ChatGPT and your coding agent." },
  { q: "Is Second Brain for AI free?", a: "Yes. It is free and open source under the MIT license. It runs in your own Cloudflare account, which the project says works on Cloudflare's free tier, so you need a Cloudflare account, which is free to create." },
  { q: "Where are my memories stored?", a: "In your own Cloudflare account, not on a third-party memory service. The project says its maintainers cannot see your memories or credentials." },
  { q: "Which AI tools can use it?", a: "Any client that supports MCP, the standard way to plug extra tools into AI apps, including Claude, ChatGPT, Cursor, Claude Code and Codex CLI. There are also hooks and plugins for tools such as Devin, OpenCode, VS Code Copilot and Gemini CLI, and ways to save notes from Obsidian, Notion, a browser extension and iOS Shortcuts." },
  { q: "What if an AI saves something wrong?", a: "Open the memory in the dashboard and edit or forget it. Every change is recorded, so one undo reverses the most recent change, and a forgotten memory can be restored from the trash for 14 days. You can mark an important memory as canonical so agents cannot overwrite it." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const setupNote = `1. Download the desktop app: https://github.com/rahilp/second-brain-cloudflare/releases/latest
   Mac: Second Brain_<version>_universal.dmg   Windows: Second Brain_<version>_x64-setup.exe
2. Open it and choose "for you" (or "for your team").
3. Choose a password and keep it somewhere safe. It is how your AI tools sign in.
4. Sign in to Cloudflare, or create a free account in the same window.
5. Let the app build your Second Brain and connect your AI tools.
6. Keep the two links it shows: your dashboard address and your AI connection link (.../mcp).`;
const connectCommands = `# One line for Claude Code and Codex CLI (macOS, Linux, WSL or Git Bash)
curl -fsSL https://raw.githubusercontent.com/rahilp/second-brain-cloudflare/main/scripts/connect-ai-clients.sh | bash -s -- https://YOUR-WORKER-URL

# Or add them one at a time
claude mcp add --transport http second-brain https://YOUR-WORKER-URL/mcp
codex mcp add second-brain --url https://YOUR-WORKER-URL/mcp

# Cursor: add the same address in Cursor Settings, MCP
# https://YOUR-WORKER-URL/mcp`;
const chatgptSteps = `ChatGPT
1. Open Settings, then Security and login, and turn on Developer mode.
2. Open ChatGPT Plugins (https://chatgpt.com/plugins) and select the plus button.
3. Name it "Second Brain".
4. Under Connection, enter https://YOUR-WORKER-URL/mcp and create it.
5. Start a new chat with the connection turned on in the tools menu, and sign in
   with your Second Brain password when asked.`;
const savePrompt = `Remember these in my Second Brain, under the project "<project name>":
- My app is built with <stack, for example Next.js and Supabase> and hosted on <host>.
- Decisions so far: <for example, payments with Stripe, sign-in with email links>.
- How I like to work: <for example, explain changes in plain English before editing>.
- Open tasks: <what is left to do>.
Then tell me what you saved.`;
const recallPrompt = `Before you start, check my Second Brain for what we decided about
<project name>: the stack, past decisions, my preferences and open tasks.
Summarise what you found in a few lines, then <your task>.
If you find nothing, say so instead of guessing.`;
const endPrompt = `We are done for today. Save to my Second Brain, under "<project name>",
what we decided, what changed, and what is still open.
Don't save passwords, API keys or personal customer data.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to give Claude, ChatGPT and Cursor one shared memory", description: g.description, totalTime: "PT20M",
      tool: ["Second Brain for AI", "Claude", "ChatGPT", "Cursor", "Cloudflare"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["second-brain-for-ai", "ravens", "t3-code", "claude-code", "openai-codex", "cursor"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 28, 2026.</p>
      <p>You plan your app in ChatGPT, build it in Cursor or <T s="claude-code">Claude Code</T>, and ask Claude for help along the way. Each tool starts from zero, so you paste the same project notes, decisions and preferences into every new chat. <T s="second-brain-for-ai">Second Brain for AI</T>, a free, open-source memory whose version 4.2 was #2 on Product Hunt on December 26, 2026, gives those tools one shared memory that runs in your own Cloudflare account. This guide shows a simple routine to set it up and use it.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="setup">Step 1: Set up your Second Brain</H2>
      <p>Second Brain runs as a small Cloudflare Worker with a database and search index in your own account. You don&apos;t need to understand those parts: the desktop app creates them for you in about two minutes, with no terminal. The Mac build is signed and notarized by Apple, and Windows release builds are code-signed.</p>
      <Code>{setupNote}</Code>
      <p>Prefer to deploy it yourself? The project also has a Deploy to Cloudflare button. If you use it, set your own password: version 4.2.6, released December 25, 2026, fixed a problem where a brain set up with that button could keep an example password from the repository. When you sign in to an affected brain, it asks you to set your own password.</p>

      <H2 id="connect">Step 2: Connect your AI tools</H2>
      <p>MCP is the standard way to plug extra tools into AI apps; our guide on <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">adding MCP servers to Claude Code and Codex</Link> explains it. Every tool connects to the same address, your connection link ending in <code>/mcp</code>. Replace <code>https://YOUR-WORKER-URL</code> with your own Second Brain address. Most tools open a sign-in page where you enter your Second Brain password. Never put your password in the address itself.</p>
      <Code>{connectCommands}</Code>
      <p>For ChatGPT:</p>
      <Code>{chatgptSteps}</Code>
      <p>Connecting a tool lets it use your memory, but it doesn&apos;t tell the tool when to use it. The project provides ready-made instructions for each tool (for Claude Code, Codex, ChatGPT and a Cursor rule) that tell it to recall first and save as you work. The one-line setup script installs them for Claude Code and Codex CLI.</p>

      <H2 id="save">Step 3: Save the things you keep repeating</H2>
      <p>Start with the facts you type most often. In any connected tool, paste:</p>
      <Code>{savePrompt}</Code>
      <p>When something is saved, Second Brain sorts it, checks for duplicates and contradictions, links related notes and makes it searchable by meaning, so a later question finds it even if you use different words. It also finds exact names, ticket numbers and version strings. Group memories by project so each app&apos;s notes stay together; connected agents try to detect the current project on their own.</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Keep decisions and preferences across Claude, ChatGPT and Cursor</td><td className="py-2 pr-4">Second Brain for AI</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">See what your AI tools have saved</td><td className="py-2 pr-4">The Second Brain dashboard, or &quot;show me my memories&quot; in Claude or ChatGPT</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Hand one unfinished task and its brief to another AI</td><td className="py-2 pr-4">Ravens</td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Move a coding task to another agent without starting over</td><td className="py-2 pr-4">See <Link className="underline" href="/guides/switch-ai-coding-agents-without-losing-work">switching AI coding agents without losing work</Link></td></tr>
          <tr className="border-b border-white/5"><td className="py-2 pr-4">Run several coding agents from one window</td><td className="py-2 pr-4">T3 Code</td></tr>
        </tbody>
      </table></div>

      <H2 id="recall">Step 4: Ask each tool to recall before it works</H2>
      <p>At the start of a session, ask the tool to look before it acts:</p>
      <Code>{recallPrompt}</Code>
      <p>At the end of a session, ask it to save what changed:</p>
      <Code>{endPrompt}</Code>
      <p>Read the summary it gives you. If it recalled something out of date, fix that memory so the next tool gets the right answer. Keep secrets out: don&apos;t save passwords, API keys or your customers&apos; personal data in any AI memory.</p>

      <H2 id="review">Step 5: Review, undo and keep it tidy</H2>
      <p>Your dashboard lets you browse, edit, connect, export or remove any memory. In Claude and ChatGPT, which support MCP Apps, asking &quot;show me my memories&quot; opens a read-only Memory Explorer panel in the chat, where you can search, filter by project and attach a memory to your next message without changing anything. Every change is recorded, so one undo reverses the last one, and forgotten memories stay in a 14-day trash. Recall can also answer what was true on a past date. If a decision must not be overwritten, mark it as canonical.</p>
      <p>Once in a while, delete memories that are stale or were saved by mistake. A small, accurate memory helps more than a large, messy one.</p>

      <H2 id="other">Other tools in this guide</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><b>Handing a task to another AI:</b> <T s="ravens">Ravens</T> is a free inbox where one AI saves a brief and another picks it up.</li>
        <li><b>One window for several coding agents:</b> <T s="t3-code">T3 Code</T> runs Claude Code, Codex, Cursor and others side by side.</li>
        <li><b>Your coding agents:</b> <T s="claude-code">Claude Code</T>, <T s="openai-codex">OpenAI Codex</T> and <T s="cursor">Cursor</T> can all connect to Second Brain.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Set up Second Brain with the free desktop app, in your own Cloudflare account.</li><li>Connect Claude, ChatGPT, Cursor, Claude Code or Codex to the same memory link, and add each tool&apos;s Second Brain instructions.</li><li>Save the decisions and preferences you keep repeating, ask each tool to recall them before it works, and review or undo memories now and then.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/switch-ai-coding-agents-without-losing-work">switch AI coding agents without losing work</Link>, <Link className="underline" href="/guides/add-mcp-servers-to-claude-code-and-codex">add MCP servers to Claude Code and Codex</Link>, <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">write a spec for your AI coding agent</Link>, <Link className="underline" href="/guides/keep-customer-data-out-of-your-ai-coding-agent">keep customer data out of your AI coding agent</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
