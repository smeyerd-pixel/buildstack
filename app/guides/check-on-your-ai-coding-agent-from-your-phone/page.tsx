import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("check-on-your-ai-coding-agent-from-your-phone")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Connect your phone to the agent before you leave", text: "In Claude Code, Codex, Cursor or any agent that can run commands, type \"connect me to pippin.chat\" (or have it run npx -y pippin-chat in your project). It shows a QR code; scan it with your phone camera. Free, no account and no app." },
  { name: "Tell the agent which steps need your tap", text: "Before you go, say what it may do alone (edit files, run tests, commit on a branch) and what it must ask you first (pushing, deploying, deleting, installing, spending money). Pippin's ask and approve commands turn those into tap-to-answer messages on your phone." },
  { name: "Make the risky ones press-and-hold", text: "For anything hard to undo, ask the agent to use approve --careful, so you have to press and hold instead of tapping by accident. An approval nobody answers counts as \"no\"." },
  { name: "Stay reachable without babysitting", text: "Ask the agent to listen for your messages in the background, so you can send new instructions from your phone, and to send a short message when it finishes, with a link to what it made." },
  { name: "Review the diff before anything merges", text: "Approving from your phone is for small decisions. Keep merges to main and deploys for when you can read the changes on a bigger screen, or take over the computer with a remote desktop like DeskFleet." },
];
const faq = [
  { q: "Is it safe to approve agent actions from my phone?", a: "Safer than leaving the agent with permission to do everything while you're away, as long as you keep the list of \"ask me first\" actions short and clear. Pippin messages are end-to-end encrypted (the key is the part after the # in the room link, which browsers never send to the server) and every message is signed, so the agent follows only you even if someone else gets the link. Treat the room link and the start code like a password." },
  { q: "Do I need to install an app?", a: "Not for Pippin: it runs in your phone's browser. On iPhone, add it to your Home Screen to get notifications. DeskFleet has iOS and Android apps if you want its remote desktop on your phone." },
  { q: "Can't I just use Telegram or Slack for this?", a: "You can, and some tools (like Hub by Icons8) talk to you over Telegram. The difference is setup and trust: Pippin needs no bot, account or keys, the agent sets it up with one command, and it's built around questions and approvals that only you can answer." },
  { q: "What if my agent runs on another computer or a server?", a: "Pippin works anywhere the agent can run a command. If you have agents on several machines or Claude accounts and want them in one list, messaging each other and using your signed-in browser, look at Fleetlayer (free, self-hosted). If you want to see and control the other computer's screen, DeskFleet streams it to your desktop or phone." },
  { q: "What does this cost?", a: "Pippin is free. DeskFleet and Fleetlayer are free and open source to self-host (Apache-2.0); DeskFleet's hosted team plan has a free start and Fleetlayer's hosted service isn't out yet. WebBrain is free with a local model or your own API key, or $5/month for its hosted Compass model. Your agent's own subscription (Claude, ChatGPT and so on) is separate." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const prompt = `I'm stepping away from my desk. Connect me to pippin.chat so I can follow you from my phone.
While I'm away:
1. You may edit files, run the tests and commit on the branch "agent-work". Send me a quiet status update after each big step.
2. Ask me first (approve) before you push, open a pull request, install anything, change the database or call a paid API.
3. Use approve --careful for anything hard to undo: deleting files or data, force-pushing, deploying. If I don't answer, the answer is no.
4. Never merge into main or deploy to production from a phone approval. Leave that for when I'm back.
5. Listen for my messages in the background, and message me when you're done with a link to what you made.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to check on your AI coding agent from your phone and approve its next step safely", description: g.description, totalTime: "PT10M",
      tool: ["Pippin", "Claude Code", "OpenAI Codex", "DeskFleet"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["pippin", "deskfleet", "fleetlayer", "webbrain", "icons8-hub", "herdr"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">How to check on your AI coding agent from your phone (and approve its next step safely)</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated November 30, 2026.</p>
      <p>You give <T s="claude-code">Claude Code</T> or <T s="openai-codex">Codex</T> a 30-minute task, go make dinner, and come back to find it stopped after two minutes to ask &quot;Should I install this package?&quot;. Or worse, you gave it permission to do everything and it did. This guide shows a middle path: your phone gets the agent&apos;s questions and approvals, you answer with a tap, and the risky steps still wait for you. The main tool is <T s="pippin">Pippin</T>, a free, no-account way to message your agents that was shown on Hacker News on November 28, 2026.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="connect">Step 1: Connect your phone (one sentence, one QR code)</H2>
      <p>In your project, tell your agent: <b>connect me to pippin.chat</b>. If it can&apos;t open websites, give it this command instead (it needs Node 22 or newer):</p>
      <Code>{"npx -y pippin-chat"}</Code>
      <p>It creates a room for this project and shows a QR code and a link. Scan the code with your phone camera; the first person to open it owns the room, and the agent works only for that person. Running it again later reuses the same room. On iPhone, add the page to your Home Screen so you get notifications.</p>

      <H2 id="rules">Step 2: Tell the agent what needs your tap (copy-paste prompt)</H2>
      <p>The most useful minute you&apos;ll spend is saying, before you leave, what the agent may do alone and what it must ask about. Paste this and edit it to fit your project:</p>
      <Code>{prompt}</Code>
      <p>Behind the scenes the agent uses Pippin commands like these (you don&apos;t need to run them yourself):</p>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">The agent runs</th><th className="py-2">What you see on your phone</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4"><code>status &quot;Tests 3/7&quot;</code></td><td className="py-2">A quiet progress line, no notification</td></tr>
        <tr><td className="py-2 pr-4"><code>say &quot;Done: PR #42&quot;</code></td><td className="py-2">A message with a notification</td></tr>
        <tr><td className="py-2 pr-4"><code>ask &quot;Which region?&quot; --options &quot;eu,us&quot;</code></td><td className="py-2">A question with buttons to tap</td></tr>
        <tr><td className="py-2 pr-4"><code>approve &quot;Delete 7 merged branches?&quot;</code></td><td className="py-2">Approve or Not now</td></tr>
        <tr><td className="py-2 pr-4"><code>approve ... --careful</code></td><td className="py-2">Press and hold to approve</td></tr>
      </tbody></table></div>

      <H2 id="careful">Step 3: Make the risky steps press-and-hold</H2>
      <p>Phone taps are easy to do by accident, half-asleep or on a bumpy bus. That&apos;s why the prompt asks for <code>--careful</code> on anything hard to undo. Pippin also treats an unanswered approval as &quot;no&quot; after 30 minutes by default, so a missed notification doesn&apos;t become a yes. If your agent tool has its own permission prompts, keep them on: Pippin can&apos;t see them, and a good agent tells you in the room when one blocked it instead of working around it.</p>

      <H2 id="reachable">Step 4: Stay reachable without babysitting</H2>
      <p>Ask the agent to listen for your messages in the background (in Claude Code it runs Pippin&apos;s <code>wait</code> command as a background task, which uses no tokens while it waits). Then you can type &quot;also fix the footer&quot; or &quot;stop, I changed my mind&quot; from your phone and it picks it up. If your agent can&apos;t listen in the background, it checks its inbox at the start of each turn instead. Running several agents? Our guide on <Link className="underline" href="/guides/know-which-ai-coding-agent-needs-you">knowing which agent needs you</Link> covers workspaces like <T s="herdr">Herdr</T>, and <T s="icons8-hub">Hub</T> by Icons8 can bring decisions from many sessions to your browser or Telegram.</p>

      <H2 id="review">Step 5: Review on a big screen before anything merges</H2>
      <p>A phone is great for &quot;yes, open the pull request&quot; and bad for reading 400 lines of changes. Keep merging to main and deploying for when you&apos;re back, and read <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">how to see what your agent changed</Link> first. If you really need to step in from afar, <T s="deskfleet">DeskFleet</T> (#10 on Product Hunt on November 26, 2026) lets you review the diff, approve the next command or take over the computer&apos;s screen from its desktop, web or phone apps, with remote access switched off on each machine until you turn it on.</p>

      <H2 id="extras">Three more launches from this week</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Agents on more than one machine:</b> <T s="fleetlayer">Fleetlayer</T> (shown on Hacker News on November 28, 2026) connects Claude Code and Codex sessions across your laptop, home server and VPS, so they can message each other and use your signed-in browser, with access rules, approvals and an audit log. Free and self-hosted; the makers say you don&apos;t need it if you use one Claude account on one laptop.</li>
        <li><b>Your agent&apos;s team view:</b> <T s="deskfleet">DeskFleet</T> also lets an agent on your laptop use MCP tools and the desktop of another computer in your team, which is handy for testing an installer on a Windows PC from a Mac.</li>
        <li><b>A browser agent that runs on local models:</b> <T s="webbrain">WebBrain</T> (shown on Hacker News on November 29, 2026) is a free, open-source side-panel agent for Chrome, Firefox and Edge that reads pages, fills forms and clicks through sites using Ollama, llama.cpp or your own API key. Useful for clicking through your own app after the agent says it&apos;s done; see also <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">letting your agent test your app in your browser</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Before you leave, say &quot;connect me to pippin.chat&quot; and scan the QR code.</li><li>Write down what the agent may do alone and what needs your tap, with press-and-hold for anything hard to undo.</li><li>Approve small steps from your phone; merge and deploy from a big screen.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/know-which-ai-coding-agent-needs-you">know which agent needs you</Link>, <Link className="underline" href="/guides/run-ai-coding-agents-in-parallel">run agents in parallel</Link>, <Link className="underline" href="/guides/let-ai-review-and-approve-your-pull-requests">let AI review your pull requests safely</Link>, <Link className="underline" href="/guides/stop-ai-agent-deleting-your-database">stop your agent deleting your database</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
