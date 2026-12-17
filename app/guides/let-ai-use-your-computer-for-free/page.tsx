import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("let-ai-use-your-computer-for-free")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Pick the app that fits your computer and plan", text: "ChatGPT Skydive is the easiest if you already pay for ChatGPT Pro and use a Mac. If you don't, Opensky is a free, open-source alternative with signed installers for Mac and Windows and an AppImage for Linux. DeskDive is a smaller open-source app that also lets Claude Code, Codex or Cursor click through desktop apps for you over MCP." },
  { name: "Try it first with no account and no AI", text: "Install Opensky and, when setup asks you to choose an AI, press Decide later. Press Ctrl+Space (Control+Space on a Mac), type label Hello and press Enter, then type open downloads. Built-in commands like these run entirely on your computer, so you learn how the bar works before anything is sent anywhere." },
  { name: "Choose where your screen and voice go", text: "Keep it on this Mac or PC downloads a 1.9 GB vision model once and runs it with on-device speech recognition, so nothing you say or show leaves your computer and it costs nothing. Use ChatGPT signs in with your existing plan. An API key (OpenAI, Google, OpenRouter and others) bills you per use. A live conversation shares your mic and screen with that company until you press Stop." },
  { name: "Decide when it must ask you first", text: "By default Opensky shows what it's about to do and waits for Allow before it sends, buys, deletes, moves or records anything, and paying or deleting need a click or a key. For your first week, switch Settings → Ask before to every click and keystroke. Learn the stop controls: say or press Stop, or press Esc during a task." },
  { name: "Practice on sample data, then give it real chores", text: "Close private windows, password managers and banking tabs. Start with harmless jobs like scrolling a long page, finding a button, or filling a test form in your own app's staging site. Once it does those reliably, try the repetitive app setup and dashboard clicking you actually want to hand off, and watch each action." },
];
const faq = [
  { q: "What does \"AI using my computer\" actually mean?", a: "A small app takes a screenshot of your screen (or a live video, in some modes), sends it with your request to an AI model that can see pictures, and gets back an action like \"click the blue Save button\" or \"type this text\". The app then moves the mouse or presses keys for you, takes another look and repeats. It can work in any app you can see, not just your browser, which is why it can help with desktop tools that have no API." },
  { q: "Is Opensky really free?", a: "Yes. Opensky is open source under the MIT license. Its built-in commands and the Keep it on this Mac/PC mode have no fees at all. If you sign in with ChatGPT, requests count toward your existing ChatGPT plan, and if you paste an API key you pay that company; the developer estimates about $0.22 to $1.33 for an hour of steady voice commands with OpenAI's realtime models." },
  { q: "Can it do something I didn't want, like buy or delete things?", a: "It can make mistakes: a model can misread a request, pick the wrong window or follow instructions hidden on a web page. That's why Opensky pauses before sending, buying, deleting, moving or recording, and why you should turn on approval for every click while you learn. Stop ends the session, but it can't undo a click that already happened, so keep sensitive windows closed and test on sample data first." },
  { q: "Opensky, DeskDive or Skydive: what's the difference?", a: "Skydive is OpenAI's own feature inside the ChatGPT Mac app for Pro and Business Premium plans, launched December 14, 2026, and not yet available to Pro users in the EEA, UK and Switzerland. Opensky is a free, open-source desktop app for Mac, Windows and Linux where you choose the AI, including a fully offline mode. DeskDive is a tiny open-source Rust app, mainly tested on Linux, that also works as an MCP server so your coding agent can operate desktop apps." },
  { q: "Can my coding agent use this to test the app it built?", a: "Yes, with DeskDive: add it as an MCP server and Claude Code, Codex, Cursor or OpenCode can click through a native desktop app they built. DeskDive keeps a local Confirm button for destructive clicks that the agent can't bypass. For web apps, a browser-testing tool is usually simpler; see our guide on letting your AI agent test your app in your browser." },
  { q: "I want an assistant that keeps working on tasks, not just clicks. What should I look at?", a: "Arden is a free, open-source personal agent for Apple Silicon Macs that keeps projects in Spaces, runs Tasks until they're done and Automations on a schedule, and can see your screen when you open its Aside panel. It stores everything locally and works with ChatGPT sign-in, API keys or a local model." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const firstTries = `label Hello
open downloads
next tab
zoom in
show numbers        (labels every button in the active window)
click 2             (check the preview, then approve)`;
const firstRequests = `point to the Search button
scroll down a bit
explain what's on this screen in two sentences
open my app's staging site in Chrome and fill the sign-up form
  with test@example.com, but stop before pressing Submit`;
const ollamaSetup = `# Linux, or to use your own local model:
ollama pull qwen3-vl:2b-instruct
# then in Opensky: Settings → Your AI → Switch →
# Connect your own server → http://localhost:11434/v1`;
const agentPrompt = `I'm about to let a desktop AI agent (Opensky) click and type on
this computer. Before I do, help me get ready:
1. List the apps and browser tabs I should close first because they
   show private data (email, banking, password manager, customer data).
2. Suggest 5 safe practice tasks using only my app's staging site
   and fake test data.
3. Write a one-page checklist I can keep next to me: how to stop it,
   what to approve, and what never to ask it to do.
Don't install or run anything.`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to let AI click around your computer for you, for free (and safely)", description: g.description, totalTime: "PT20M", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Opensky", "DeskDive", "ChatGPT Skydive"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["opensky", "deskdive", "chatgpt-skydive", "arden", "claude-code", "openai-codex"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 17, 2026.</p>
      <p>This week AI that operates your whole computer went mainstream. OpenAI launched <T s="chatgpt-skydive">Skydive</T> on December 14, 2026, but only for ChatGPT Pro and Business Premium on Macs. Within two days, free open-source alternatives took off: <T s="deskdive">DeskDive</T>, and <T s="opensky">Opensky</T>, which drew 560+ points on Hacker News on December 16 and passed 4,000 GitHub stars. This guide shows a 20-minute routine to try one for free, keep your private stuff private, and stay in control of every click.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="pick">Step 1: Pick the app that fits you</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">App</th><th className="py-2 pr-4">Runs on</th><th className="py-2 pr-4">Cost</th><th className="py-2">Best for</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4"><T s="chatgpt-skydive">ChatGPT Skydive</T></td><td className="py-2 pr-4">ChatGPT app on macOS</td><td className="py-2 pr-4">Included with ChatGPT Pro / Business Premium</td><td className="py-2">You already pay for Pro and want the most polished option</td></tr>
        <tr><td className="py-2 pr-4"><T s="opensky">Opensky</T></td><td className="py-2 pr-4">Mac, Windows, Linux</td><td className="py-2 pr-4">Free; optional ChatGPT plan or API key</td><td className="py-2">Beginners without Pro, Windows/Linux users, or anyone who wants it fully offline</td></tr>
        <tr><td className="py-2 pr-4"><T s="deskdive">DeskDive</T></td><td className="py-2 pr-4">Linux (best tested), Mac, Windows</td><td className="py-2 pr-4">Free; bring your own model</td><td className="py-2">Letting Claude Code or Codex click through a desktop app they built (MCP)</td></tr>
      </tbody></table></div>
      <p>The rest of this guide uses Opensky because it&apos;s free, works on all three systems and has the most beginner-friendly setup. Download it from the <a className="underline" href="https://github.com/saadkamal/opensky/releases" rel="noopener">official GitHub releases page</a> only; the Mac and Windows installers are signed, and Apple has notarized the Mac app.</p>

      <H2 id="try">Step 2: Try it with no account and no AI</H2>
      <p>During setup, Opensky tests your microphone and asks for the permissions it needs to see the screen and control the mouse. When it asks you to choose an AI, press <b>Decide later</b>. Then press <kbd>Ctrl</kbd>+<kbd>Space</kbd> (<kbd>⌃</kbd> <kbd>Space</kbd> on a Mac) to open the bar and type these one at a time:</p>
      <Code>{firstTries}</Code>
      <p>These built-in commands run on your computer without calling any AI model. They&apos;re a safe way to see how the bar, the previews and the Allow button work.</p>

      <H2 id="where">Step 3: Choose where your screen and voice go</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Setup choice</th><th className="py-2 pr-4">What leaves your computer</th><th className="py-2">Cost</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4">Built-in commands only</td><td className="py-2 pr-4">Nothing (no model call)</td><td className="py-2">Free</td></tr>
        <tr><td className="py-2 pr-4">Keep it on this Mac / this PC</td><td className="py-2 pr-4">Nothing; a 2B vision model and speech recognition run locally after a one-time 1.9 GB download</td><td className="py-2">Free</td></tr>
        <tr><td className="py-2 pr-4">Use ChatGPT</td><td className="py-2 pr-4">Your request and screenshots go to OpenAI</td><td className="py-2">Counts toward your ChatGPT plan</td></tr>
        <tr><td className="py-2 pr-4">API key (OpenAI, Google, OpenRouter, DeepSeek...)</td><td className="py-2 pr-4">Requests and screenshots go to that company</td><td className="py-2">Pay per use</td></tr>
        <tr><td className="py-2 pr-4">Live conversation (Gemini Live, OpenAI Realtime)</td><td className="py-2 pr-4">Your mic and primary screen stream to that company until you press Stop, even when you&apos;re silent</td><td className="py-2">Pay per use, costs more</td></tr>
      </tbody></table></div>
      <p>Not sure? Start with <b>Keep it on this Mac/PC</b>: private and free, and good enough for pointing, scrolling and explaining what&apos;s on screen. Switch to ChatGPT later for longer multi-step jobs. On Linux, or to use a bigger local model, connect <a className="underline" href="https://ollama.com" rel="noopener">Ollama</a> (see our guide to <Link className="underline" href="/guides/run-an-ai-coding-model-on-your-laptop">running an AI model on your laptop</Link>):</p>
      <Code>{ollamaSetup}</Code>

      <H2 id="ask">Step 4: Decide when it must ask you first</H2>
      <p>Opensky always shows exactly what it&apos;s about to do before it <b>sends, buys, deletes, moves or records</b> something, and waits for you to press or say Allow. Paying and deleting need a real click or key press, not just your voice. While you&apos;re learning, go to <b>Settings → Ask before</b> and choose every click and keystroke. Know your brakes: say or press <b>Stop</b>, press <b>Esc</b> during a task, or use Stop in the menu bar or tray. Stop cancels pending work but can&apos;t undo a click that already happened.</p>

      <H2 id="practice">Step 5: Practice on sample data, then hand off real chores</H2>
      <p>The developer&apos;s own advice: a model can misread a request, pick the wrong window, or follow malicious instructions on a web page. So close private windows, and test on a separate desktop or with fake data. Good first requests:</p>
      <Code>{firstRequests}</Code>
      <p>Want your coding agent to prepare you? Paste this into <T s="claude-code">Claude Code</T> or <T s="openai-codex">Codex</T>:</p>
      <Code>{agentPrompt}</Code>

      <H2>Which option fits you</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Have ChatGPT Pro on a Mac:</b> try <T s="chatgpt-skydive">Skydive</T> first, it&apos;s built in.</li>
        <li><b>No Pro plan, or on Windows/Linux:</b> <T s="opensky">Opensky</T> with Keep it on this PC, then ChatGPT sign-in if you need more power.</li>
        <li><b>Want your coding agent to test a desktop app it built:</b> <T s="deskdive">DeskDive</T> as an MCP server, or for web apps, <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">let your AI agent test your app in your browser</Link>.</li>
        <li><b>Want an assistant that remembers projects and keeps working on tasks:</b> <T s="arden">Arden</T>, a free, local-first personal agent for Apple Silicon Macs.</li>
        <li><b>Worried about what an agent could reach:</b> read <Link className="underline" href="/guides/check-what-a-hijacked-ai-agent-can-reach">what a hijacked AI agent could reach</Link> and <Link className="underline" href="/guides/keep-customer-data-out-of-your-ai-coding-agent">how to keep customer data and API keys away from AI agents</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>You don&apos;t need ChatGPT Pro: Opensky is free and open source on Mac, Windows and Linux, and can run fully offline.</li><li>Try built-in commands first, pick private on-device mode or ChatGPT, and make it ask before every click while you learn.</li><li>Close private windows, practice on sample data, and keep Stop and Esc in mind. It can still make mistakes, so watch what it does.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/give-ai-agent-a-phone-safely">give an AI agent a phone safely</Link>, <Link className="underline" href="/guides/build-an-app-with-ai-for-free">build your app with an AI coding agent for $0</Link>, <Link className="underline" href="/guides/run-ai-coding-agents-in-a-sandbox">run AI agents in a sandbox</Link>, <Link className="underline" href="/use-case/automation-agents">the best automation and agent tools</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
