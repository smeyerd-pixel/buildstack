import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("build-an-app-with-ai-for-free")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  { name: "Pick where you'll build and check what's free where you live", text: "Decide whether you want an app on your computer, a browser tab or a terminal. Freebuff runs in all three plus your phone. It has full access in the US, Canada, the UK, much of Europe, Australia, New Zealand and South Korea; anywhere else (or on a VPN) it still works for free in a limited mode with fewer models." },
  { name: "Install a free coding agent and open one project folder", text: "Install the Freebuff desktop app (or run npm install -g freebuff in a terminal, or use it in the browser), sign in with no card, and open a new, empty folder for your app. One folder per app keeps the agent focused and your files easy to find." },
  { name: "Plan before any code gets written", text: "Type /interview so the agent asks you questions about the app, then /plan to get a written plan you can read and change. On a Mac, you can also have your agent draw the screens first with the free Doan app, so you agree on the look before it builds." },
  { name: "Build one small step at a time and save each working version", text: "Ask for the first step of the plan only, try it, then ask for the next. Run /review before you move on, and ask the agent to save a version with git after each step that works, so a bad change is one command to undo." },
  { name: "Publish for free, then keep your secrets out of free models", text: "Publish with Freebuff Website Builder, or deploy to Vercel's or Netlify's free tier and use Supabase's free tier for a database. Some free models may use your prompts for training, so never paste passwords, API keys or customer data into the chat." },
];
const faq = [
  { q: "Is Freebuff really free? What's the catch?", a: "It's paid for by ads, and you don't need a card, an API key or a subscription. The free plan refills 30 hours of agent time every day (about 15 hours on DeepSeek V4.1 Flash), which is far more than most beginners use. The trade-offs: you'll see ads, some free models may use your data for training, and optional paid plans ($8 to $60 a month) unlock more parallel time and extra models such as Claude Haiku 5.5 and GPT-6 Luna." },
  { q: "How good are free coding models now?", a: "Good enough to build real beginner apps. Freebuff's default, DeepSeek V4.1 Flash, scores close to top paid models on DeepSeek's published coding benchmarks. Benchmarks aren't everything: on big, messy projects a paid model can still save you rounds of fixes, which is why many builders start free and only pay once they hit a wall." },
  { q: "I'm outside the US or Europe. Can I still use it?", a: "Yes. Outside the full-access countries (or on a VPN) Freebuff runs in a free limited mode with a smaller set of models, still with no card. If that's too limited, try the other free options in the table below, or run a model on your own laptop." },
  { q: "Do I need to know how to code?", a: "No, but you need to be able to describe what you want and test the result. The plan step does most of the work: if the plan is clear, the code usually is too. Read our guide on writing a spec your agent will follow if you get stuck." },
  { q: "When should I start paying?", a: "When the free option is clearly slowing you down: the agent keeps going in circles on the same bug, you want several agents working at once, or you need a specific model. Even then, start with the cheapest plan of the one tool you actually use most." },
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={`/tools/${s}`}>{children}</Link>;
const firstPrompt = `I want to build a simple app: [one sentence, e.g. "a page where
my fitness clients can book a class and get an email reminder"].
I'm a beginner and I don't write code.
1. Ask me up to 5 questions about what it must do (not how).
2. Then write a short plan in PLAN.md: the screens, the data it
   saves, and 4-6 small build steps. Don't write any code yet.`;
const stepPrompt = `Build only step 1 from PLAN.md.
When it works, tell me exactly how to open it and what to click
to test it. Then save this version with git and a short message.
Don't start step 2 until I say so.`;
const safetyNote = `Never paste into a free AI chat:
- passwords or login codes
- API keys or anything that starts with sk_, pk_live_, ghp_ ...
- real customer names, emails or payment details
Instead: put keys in a .env file and tell the agent
"read the key from .env, don't show it to me".`;
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: "How to build an app with an AI coding agent for free", description: g.description, totalTime: "PT1H", estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      tool: ["Freebuff", "Doan", "Vercel", "Supabase"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = ["freebuff", "doan", "intent", "agnost-ai", "github-copilot", "opencode"].map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 9, 2026.</p>
      <p>You don&apos;t need a $20-a-month (or $200-a-month) subscription to find out whether building with AI is for you. In December 2026 there are free coding agents good enough to build a real first app. This guide uses <T s="freebuff">Freebuff</T>, an ad-supported coding agent from the team behind Codebuff whose new assistant, Buffy, was #1 on Product Hunt on December 8, and walks you through a 5-step routine to go from idea to a live link without spending anything. If Freebuff isn&apos;t for you, the table further down lists other free ways in.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="where">Step 1: Pick where you&apos;ll build</H2>
      <p>If you&apos;ve never used a terminal, use the desktop app (macOS, Windows or Linux) or the browser version; there&apos;s also an iPhone and Android app for checking in later. Freebuff gives full access in the US, Canada, the UK, much of Europe, Australia, New Zealand and South Korea. Everywhere else, and on a VPN, it switches to a free limited mode with fewer models, still with no card. It&apos;s worth knowing before you start, so a smaller model list doesn&apos;t surprise you.</p>

      <H2 id="install">Step 2: Install it and open one project folder</H2>
      <p>Download the desktop app from freebuff.com and sign in. No card, no API key. (Comfortable with a terminal? <code>npm install -g freebuff</code> works too.) Make a new, empty folder called something like <code>my-first-app</code> and open it in Freebuff. Keep one folder per app: the agent reads what&apos;s in the folder, so a clean one means fewer mix-ups.</p>

      <H2 id="plan">Step 3: Plan before any code gets written</H2>
      <p>The most common beginner mistake is typing &quot;build me an app&quot; and hoping. Freebuff has built-in commands for planning: <code>/interview</code> (it asks you questions) and <code>/plan</code> (it writes the plan). Or paste this:</p>
      <Code>{firstPrompt}</Code>
      <p>Read the plan and change anything that&apos;s wrong now, while it&apos;s cheap. Want to see the screens first? On a Mac with Apple silicon, the free, open-source <T s="doan">Doan</T> app (on Product Hunt today) lets your agent draw each screen as a canvas in your project folder; you click the exact button or box you want changed and talk it through, then the agent builds what you agreed on. Doan works with Claude Code, Codex, Grok Build, Antigravity and GitHub Copilot sign-ins (GitHub Copilot and Cursor/Grok Build both have free plans), so you can use it alongside Freebuff.</p>

      <H2 id="build">Step 4: Build one small step at a time</H2>
      <Code>{stepPrompt}</Code>
      <p>Test each step yourself, like a customer would. When it works, run <code>/review</code> so the agent&apos;s code reviewer checks its own work, then move to the next step. Saving a version after every working step (git does this for free; the agent can run it for you) means a bad change is easy to undo. Freebuff also has a browser helper that can click through your app to test it.</p>

      <H2 id="publish">Step 5: Publish for free, and keep secrets out</H2>
      <p>The quickest route is Freebuff Website Builder, which publishes a full-stack site with sign-in and a database for free. Building your own project instead? Ask the agent to deploy it to <T s="vercel">Vercel</T>&apos;s free hobby tier or <T s="netlify">Netlify</T>&apos;s free tier, with <T s="supabase">Supabase</T>&apos;s free tier for the database. See <Link className="underline" href="/guides/let-your-ai-agent-set-up-your-app-backend">letting your agent set up your backend</Link> for that part. One rule matters more with free tools:</p>
      <Code>{safetyNote}</Code>

      <H2 id="other-free">Other free ways to code with AI</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="text-white"><tr><th className="py-2 pr-4">Tool</th><th className="py-2 pr-4">What&apos;s free</th><th className="py-2">Good for</th></tr></thead><tbody className="divide-y divide-white/10">
        <tr><td className="py-2 pr-4"><T s="freebuff">Freebuff</T></td><td className="py-2 pr-4">Ad-supported; 30 hours of agent time refilled daily, no card</td><td className="py-2">Beginners who want one free app for coding, chat and publishing</td></tr>
        <tr><td className="py-2 pr-4"><T s="github-copilot">GitHub Copilot</T></td><td className="py-2 pr-4">Free tier (paid from $10/mo)</td><td className="py-2">People already using GitHub or VS Code</td></tr>
        <tr><td className="py-2 pr-4"><T s="cursor">Cursor (Grok Build)</T></td><td className="py-2 pr-4">Free plan (paid from $8/mo)</td><td className="py-2">An AI code editor you can grow into</td></tr>
        <tr><td className="py-2 pr-4"><T s="openai-codex">OpenAI Codex</T></td><td className="py-2 pr-4">Limited use on ChatGPT Free/Go</td><td className="py-2">Trying Codex with the ChatGPT account you have</td></tr>
        <tr><td className="py-2 pr-4"><T s="opencode">OpenCode</T></td><td className="py-2 pr-4">Open source, with free models included</td><td className="py-2">Terminal users who want to switch models freely</td></tr>
        <tr><td className="py-2 pr-4"><T s="lovable">Lovable</T></td><td className="py-2 pr-4">Free daily credits</td><td className="py-2">Building a web app by chatting, no folders or installs</td></tr>
        <tr><td className="py-2 pr-4">A model on your laptop</td><td className="py-2 pr-4">Free forever, works offline</td><td className="py-2">Privacy; see <Link className="underline" href="/guides/run-an-ai-coding-model-on-your-laptop">running a coding model on your laptop</Link></td></tr>
      </tbody></table></div>
      <p className="text-sm text-gray-500">Free tiers change often; check each tool&apos;s page for the latest limits.</p>

      <H2 id="extras">Two more launches for when you grow</H2>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Your app has an AI chatbot or agent:</b> <T s="agnost-ai">Agnost AI</T> (#2 on Product Hunt December 8) reads your agent&apos;s real conversations, flags frustrated users and broken tool calls, turns failures into tests, and can open a pull request with a fix for you to review. Its free plan covers 100,000 events a month.</li>
        <li><b>One agent isn&apos;t enough anymore:</b> <T s="intent">Intent</T> is a free, open-source workspace where a planning agent writes a spec you approve, then hands the tasks to Claude Code, Codex or Cursor agents working in parallel, each in its own space. See <Link className="underline" href="/guides/run-ai-coding-agents-in-parallel">running several agents at once</Link>.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Start with a free agent like Freebuff (no card), one folder per app, and check whether your country gets full or limited mode.</li><li>Plan first with /interview and /plan (or draw the screens in Doan), then build one step at a time and save each working version.</li><li>Publish on a free tier, never paste secrets into a free model, and only pay once free is clearly holding you back.</li></ul>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/write-a-spec-for-your-ai-coding-agent">write a spec your coding agent will follow</Link>, <Link className="underline" href="/guides/pick-an-ai-model-for-your-coding-agent">which AI model your coding agent should use</Link>, <Link className="underline" href="/guides/cut-your-ai-agent-token-bill">cut your AI agent&apos;s token bill</Link>, <Link className="underline" href="/use-case/coding-agents">the best AI coding agents</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    <p className="text-sm text-gray-500">Want several people to see changes without refreshing? See <Link className="underline" href="/guides/build-a-realtime-app-with-your-ai-coding-agent">how to build a live realtime app with your AI coding agent</Link>.</p>
    </article>
  );
}
