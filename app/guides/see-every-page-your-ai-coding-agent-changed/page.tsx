import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("see-every-page-your-ai-coding-agent-changed")!;
const url = `${SITE.url}/guides/${g.slug}`;
export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  {
    "name": "Save your starting point",
    "text": "Ask your coding agent to check whether your project runs on Node.js 20 or later and whether it is built with Vite or Next.js. Save your current working version as a git commit so you have something to return to."
  },
  {
    "name": "Draw a map of your app",
    "text": "Start your app's development server, then run npx vibegarden --no-init in the app's folder. This opens a tree of your pages without changing the app. Point at a page to see its picture and when it last changed."
  },
  {
    "name": "Turn on automatic change tracking",
    "text": "If you like the map, run npx vibegarden to connect it to your Vite or Next.js app. Read the list of files it changed, and keep those setup changes separate from your next feature if you can."
  },
  {
    "name": "Make one change and compare",
    "text": "Give your agent one small task. When it finishes, open the change in Vibegarden and look at every page it lists, comparing the before and after pictures and reading the summary of any logic changes."
  },
  {
    "name": "Test the app and save",
    "text": "Click through the changed pages yourself, especially forms, sign-in and payments, because Vibegarden's screenshot browser clicks nothing and misses some logic changes. Ask the agent to fix anything unexpected, check again, then commit."
  }
];
const faq = [
  {
    "q": "What is Vibegarden?",
    "a": "Vibegarden is a free, open-source tool that draws your web app's pages as a tree. It shows a picture of each page, when the page last changed, and which pages changed after each prompt to your coding agent."
  },
  {
    "q": "Is Vibegarden free?",
    "a": "Yes. It is free and open source under the Apache-2.0 license, and you may use it in commercial work. Building the map from your routes and git history does not use an AI model."
  },
  {
    "q": "Can I try Vibegarden without changing my project?",
    "a": "Yes. Start your development server and run npx vibegarden --no-init. The normal first run on a Vite or Next.js app edits your dev config and package.json, adds a Claude Code hook and adds a note for your coding agent, and it lists the files it changed."
  },
  {
    "q": "Does Vibegarden work with Lovable or Bolt?",
    "a": "Yes, through its skill. In Lovable, import the skills folder https://github.com/lunox-work/vibegarden/tree/main/skills/vibegarden; the address of the whole repository does not work there. Bolt can import the whole repository. Anyone with a shared preview link can see the map in preview mode, so use a made-up demo account for signed-in pages."
  },
  {
    "q": "Does Vibegarden replace testing?",
    "a": "No. It helps you see where to look. Its authors say it still misses many changes in logic, and the browser that takes its pictures does not click anything. Test important user flows yourself."
  }
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const prep = "Check whether this project uses Vite or Next.js and whether Node.js 20 or later is installed. Tell me how to start the development server. Do not change anything yet. After I confirm, help me save my current working version as a git commit, leaving out passwords, API keys and .env files.";
const cmds = "# 1. Start your app's development server in one terminal, as you normally do.\n# For many projects that is:\nnpm run dev\n\n# 2. In a second terminal, in the same app folder, take a first look\n#    without changing any files:\nnpx vibegarden --no-init";
const agentSetup = "# Cursor, Gemini CLI and other local agents; also Replit's project shell\nnpx skills add lunox-work/vibegarden\n\n# Claude Code, inside Claude Code\n/plugin install vibegarden --marketplace lunox-work/vibegarden\n\n# Codex: Plugins > Add a marketplace > lunox-work/vibegarden, then install Vibegarden";
const change = "Change the heading on my home page to \"<new heading>\". Keep everything else as it is. When you finish, stop and tell me which pages you changed. Do not commit or publish yet.";
const fix = "I compared the before and after pictures in Vibegarden.\n- Expected: <what looks right>.\n- Unexpected: <page and what changed>.\nExplain why the unexpected change happened. Then fix only that part, keep the change I originally asked for, and stop so I can check again.";
const rows: [string, React.ReactNode][] = [
  ["See every page in your app and which ones a prompt changed", <T key="v" s="vibegarden">Vibegarden</T>],
  ["Build a feature and review its code, terminal and browser preview in one desktop app", <T key="s" s="step-code">Step Code</T>],
  ["Review a very large code change visually", <T key="w" s="whiteboard">Whiteboard</T>],
  ["Let teammates edit website text and review it as a pull request", <T key="o" s="orso">Orso</T>],
  ["Add an animation or launch clip once the page is right", <T key="n" s="nuko">Nuko</T>],
];
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: g.title, description: g.description, totalTime: "PT15M",
      tool: ["Vibegarden", "Claude Code, Codex or Cursor", "Node.js"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = (g.tools ?? []).map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 29, 2026.</p>

      <p>You ask your AI agent to update the pricing page. It says it&apos;s done, and the pricing page looks right. Did it also change the home page? A code diff lists changed files, which is hard to read if you don&apos;t code. <T s="vibegarden">Vibegarden</T>, a free, open-source tool shown on Hacker News on December 28, 2026, draws your web app as a tree of pages and shows the before and after of each one.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="prepare">Step 1: Save your starting point</H2>
      <p>A development server is the copy of your app that runs on your own computer while you build it, usually at an address starting with <code>localhost</code>. Vibegarden needs that server running and Node.js 20 or later. Its automatic integration works with Vite and Next.js apps. Paste this into <T s="claude-code">Claude Code</T>, <T s="cursor">Cursor</T>, <T s="openai-codex">OpenAI Codex</T> or <T s="step-code">Step Code</T>:</p>
      <Code>{prep}</Code>

      <H2 id="map">Step 2: Draw a map of your app</H2>
      <p>Start by looking without changing anything. If your agent told you that your project starts with a different command, use that command in the first terminal:</p>
      <Code>{cmds}</Code>
      <p>The map opens in your browser. It is built from your app&apos;s routes (the list of pages) and its git history, without using an AI model, so it also shows changes you made earlier. Point at a page to see a picture and when it last changed, or click it to open the page. Deleted pages are marked on the tree too.</p>

      <H2 id="setup">Step 3: Turn on automatic change tracking</H2>
      <p>When you&apos;re ready to track new changes automatically, run <code>npx vibegarden</code> without <code>--no-init</code>. On its first run in a Vite or Next.js app, it also adds the map to your dev server at <code>/vibegarden</code>. It changes your dev config and <code>package.json</code>, adds a Claude Code hook, and adds a note asking your coding agent to write down what each change did. It lists every file it changed, so read that list before you save.</p>
      <p>Prefer to let your agent do it? Add the skill or plugin:</p>
      <Code>{agentSetup}</Code>
      <p>Then ask your agent to &quot;show this app as a Vibegarden&quot;. The skill draws the tree first and then connects Vibegarden to the app; if you only want to look, say so and tell it not to change the app.</p>
      <p>Building in <T s="lovable">Lovable</T>? Go to <b>Account settings</b> → <b>Skills</b> (or <b>Workspace settings</b> → <b>Skills</b> for a team), open the menu beside <b>Add skill</b>, choose <b>Import skills</b> → <b>GitHub</b>, and paste <code>https://github.com/lunox-work/vibegarden/tree/main/skills/vibegarden</code>. In <T s="bolt">Bolt</T>, go to <b>Skills</b> → <b>Add skill</b> → <b>From GitHub</b> and paste <code>https://github.com/lunox-work/vibegarden</code>. <T s="replit">Replit</T> can use the skills command above in the project&apos;s shell. In these builders, anyone with the preview link can see a preview map, so don&apos;t show real customer data and use a made-up account for pages that need a sign-in.</p>

      <H2 id="compare">Step 4: Make one change and compare</H2>
      <p>Save the setup changes as their own commit if you want to keep them separate. Then give your agent one small task:</p>
      <Code>{change}</Code>
      <p>After Claude Code finishes a turn, the Vibegarden hook gives you a link to the change before you commit anything. Edits from other agents, or by hand, appear as soon as they are saved, under &quot;Not committed yet&quot;. Compare the pictures side by side, with a slider, or as a morph. Vibegarden also describes some changes in how the app behaves, such as a free trial going from 14 days to 30.</p>
      <p>If something changed that you didn&apos;t ask for:</p>
      <Code>{fix}</Code>

      <H2 id="test">Step 5: Test the app and save</H2>
      <p>Pictures can show a moved button, but not whether the button works. Vibegarden&apos;s screenshot browser clicks nothing in your running app. It can&apos;t save to local addresses or your app&apos;s own <T s="supabase">Supabase</T>; if your app saves to another hosted backend, add that backend in Vibegarden&apos;s settings to stop saves there too. Pages behind a sign-in can be pictured after you run <code>npx vibegarden signin</code> and sign in, or with a made-up account.</p>
      <p>Click through the changed pages and any page that links to them. Test sign-in, forms and payments yourself. The Vibegarden authors say it still misses many changes in logic, so use it to find where to look. When everything works, commit the change. See also <Link className="underline" href="/guides/check-ai-code-before-you-ship">how to check AI-written code before you ship it</Link>.</p>

      <H2>Which tool for what</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>{rows.map(([want, use]) => <tr key={want} className="border-b border-white/5"><td className="py-2 pr-4">{want}</td><td className="py-2 pr-4">{use}</td></tr>)}</tbody>
      </table></div>

      <H2 id="other">After your pages look right</H2>
      <ul className="list-disc space-y-1 pl-6">
        <li><T s="orso">Orso</T> lets you and your teammates edit the text of a GitHub-based website visually on a Mac, with every change reviewed as a pull request. It is currently in alpha.</li>
        <li><T s="nuko">Nuko</T> makes animations in your browser, by hand or with Claude or ChatGPT, that you can export as video or embed on your site. Its free plan includes 100 MCP calls a week.</li>
        <li><T s="step-code">Step Code</T> can publish a static site to a shareable link and roll back to an earlier version.</li>
      </ul>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Save your working version, then run Vibegarden with <code>--no-init</code> to see a map of your app.</li><li>Connect it to track new changes, and compare each page before and after a prompt.</li><li>Test buttons, forms and sign-in yourself before you commit.</li></ul>
      <p className="text-sm text-gray-500">Source: <a className="underline" href="https://github.com/lunox-work/vibegarden">Vibegarden documentation on GitHub</a>.</p>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/see-what-your-ai-agent-changed-before-you-merge">see what your AI agent changed before you merge</Link>, <Link className="underline" href="/guides/review-a-huge-ai-written-pull-request">review a huge AI-written pull request</Link>, <Link className="underline" href="/guides/let-your-ai-agent-test-your-app-in-your-browser">let your AI agent test your app in your browser</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
