import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/config";
import { getGuide } from "@/lib/guides";
import ToolCard from "@/components/ToolCard";
import { getTool } from "@/lib/data";
const g = getGuide("review-your-ai-coding-year")!;
const url = `${SITE.url}/guides/${g.slug}`;export const metadata: Metadata = { title: g.title, description: g.description, alternates: { canonical: url }, openGraph: { title: g.title, description: g.description, url, type: "article" } };
const steps = [
  {
    "name": "Check your computer",
    "text": "Ask your coding agent to check your operating system and Node.js version. Meanwhile, open the Left on README demo to see a sample report without installing anything."
  },
  {
    "name": "Open your private report",
    "text": "Run npx left-on-readme in the terminal on the computer where you use your coding agents. The report opens in your browser and reads the chats saved on that computer."
  },
  {
    "name": "Understand the cost estimate",
    "text": "Look at the bill in the report, or run npx left-on-readme bill. Find the projects and models with the most usage, and compare the estimate with what you actually paid."
  },
  {
    "name": "Finish unanswered questions and save repeated rules",
    "text": "Reopen a chat where an agent asked you something you never answered. Choose the instructions you repeat often and ask your coding agent to propose adding them to your project's instruction file."
  },
  {
    "name": "Decide what to keep and share",
    "text": "Decide whether to keep your agent history for longer, and share only the picture or short video the app makes if you want others to see your review."
  }
];
const faq = [
  {
    "q": "Is Left on README free?",
    "a": "Yes. Left on README is free and open source under the MIT license. It needs no account, and you can try its online demo on sample data before installing it."
  },
  {
    "q": "Does Left on README upload my chats?",
    "a": "The project's README says the app runs on your machine, has no tracking and uploads nothing. Even so, your chats may contain private information, so check any screenshot before you share it. To compare usage with a friend, the app uses a code that contains numbers."
  },
  {
    "q": "Is the cost shown what I actually paid?",
    "a": "No. The dollar amount is an estimate based on public API prices, which are the prices for paying per use. If you pay for a monthly subscription, your actual bill is different. The maker also notes that estimates can be slightly low because some agents do not log every detail."
  },
  {
    "q": "Why is part of my history missing?",
    "a": "Claude Code and Gemini CLI delete chats that have not been used for 30 days by default. Each agent keeps history differently, and the report shows the dates it found for each one. Changing the retention setting now does not bring deleted chats back."
  },
  {
    "q": "Does it work on Windows or with Cursor?",
    "a": "Not yet. It supports macOS and Linux and needs Node.js 22.15 or newer, excluding versions 23.0 through 23.7. It reads local chats from Claude Code, Codex, OpenCode, Gemini CLI, Copilot CLI and Grok Build, but not Cursor, cloud sessions, or the Claude and ChatGPT apps."
  }
];
const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="pt-4 text-2xl font-bold text-white">{children}</h2>;
const Code = ({ children }: { children: string }) => <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-black/50 p-4 text-sm text-cyan-200"><code>{children}</code></pre>;
const T = ({ s, children }: { s: string; children: React.ReactNode }) => <Link className="underline" href={"/tools/" + s}>{children}</Link>;
const prompts: Record<string, string> = {
  "prep": "Tell me which operating system and Node.js version this computer has. Left on README needs macOS or Linux and Node.js 22.15 or newer; versions 23.0 through 23.7 do not work. Check whether this computer meets those requirements and explain how to fix anything missing. Do not install or change anything until I confirm.",
  "cost": "I reviewed my coding agent history and these were the things that used the most usage: [paste the projects, models or MCP servers, leaving out anything private]. I pay [subscription or API usage]. Suggest three simple changes that could reduce waste without losing useful work. Separate what follows from these numbers from what would need more checking. Do not change my settings.",
  "rules": "My coding history shows that I often repeat these instructions: [paste a few repeated instructions]. Read this project's existing instruction file, such as CLAUDE.md or AGENTS.md. Separate instructions that apply only to this project from general ones, and show me a short proposed edit. Do not duplicate existing rules or save anything until I approve.",
  "keep": "Show me the current settings for how long my coding agent keeps saved chats. I am considering keeping Claude Code chats for 365 days by setting cleanupPeriodDays to 365. Explain where that setting goes, whether it applies to one project or all projects, and the privacy tradeoff. Do not change or delete anything until I confirm.",
  "app": "Explain in plain English what happens when a user [signs up / pays / deletes their account] in this app. List the checks, the data that is saved and the reasons the action can fail, with file names and line numbers. Mark anything you are unsure about. Do not change any code."
};
const rows: [string, React.ReactNode][] = [
  ["Review saved coding chats and estimate past usage", <T key="l" s="left-on-readme">Left on README</T>],
  ["Understand how an AI-written app works", <T key="w" s="workflou">workflou</T>],
  ["Keep your app's documentation up to date", <T key="f" s="fumadocs-factory">Fumadocs Factory</T>],
  ["Run tests and dev servers for several agents in the cloud", <T key="t" s="tesser">Tesser</T>],
  ["Build a dashboard from your Notion data", <T key="n" s="notion-custom-blocks">Notion Custom Blocks</T>],
  ["Save the changes and continue building", <span key="g"><T s="claude-code">Claude Code</T> or <T s="openai-codex">OpenAI Codex</T></span>],
];
export default function Guide() {
  const jsonLd = [
    { "@context": "https://schema.org", "@type": "HowTo", name: g.title, description: g.description,
      tool: ["Left on README", "Node.js", "Claude Code, Codex or another coding agent"].map((name) => ({ "@type": "HowToTool", name })), step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ];
  const featured = (g.tools ?? []).map(getTool).filter((t) => t !== undefined);
  return (
    <article className="mx-auto max-w-3xl space-y-4 pt-6 leading-relaxed text-gray-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/guides" className="text-sm text-gray-500">← Guides</Link>
      <h1 className="text-4xl font-bold text-white">{g.title}</h1>
      <p className="text-lg text-gray-400">A plain-English guide for vibe coders and founders. About a 6-minute read. Updated December 31, 2026.</p>

      <p>You have asked your AI coding agent to build features, fix bugs and explain errors many times. What did all of that use, and did any of its questions get lost along the way? A short review at the end of the year, or at the end of any month, helps you start the next project with better habits.</p>
      <p><T s="left-on-readme">Left on README</T> is a free, open-source app that turns the chat history saved on your computer into a report. It works with <T s="claude-code">Claude Code</T>, <T s="openai-codex">OpenAI Codex</T>, <T s="opencode">OpenCode</T>, <T s="gemini-cli">Gemini CLI</T>, Copilot CLI and Grok Build. The report includes a playful label from each agent, but the useful parts are the usage breakdown, unanswered questions and instructions you keep repeating.</p>

      <H2>The 5-step routine</H2>
      <ol className="list-decimal space-y-3 pl-6">{steps.map((s) => <li key={s.name}><b>{s.name}.</b> {s.text}</li>)}</ol>

      <H2 id="prepare">Step 1: Check your computer</H2>
      <p>If you only want to see what the report looks like, open the <a className="underline" href="https://rajsb.github.io/left-on-readme/demo.html">Left on README demo</a>. It uses sample data. For your own report, use the Mac or Linux computer where you ran your coding agents. The app needs <b>Node.js</b>, a program that runs this kind of tool, version 22.15 or newer. Node.js 23.0 through 23.7 will not work.</p>
      <Code>{prompts.prep}</Code>
      <p>You can also open Terminal on a Mac and type <code>node --version</code> yourself. If you use Windows, there is no supported version yet.</p>

      <H2 id="open">Step 2: Open your private report</H2>
      <p>Run this command in the terminal:</p>
      <Code>{"npx left-on-readme"}</Code>
      <p><code>npx</code> downloads and runs the app. It may ask you to confirm that you want to download it. The report opens at <code>left-on-readme.localhost</code>, an address on your own computer. If that does not open, the maker says to use <code>localhost</code> with the same number and key.</p>
      <p>To review a specific year, add <code>--year</code>:</p>
      <Code>{"npx left-on-readme --year 2026"}</Code>
      <p>Look at the dates shown for each agent first. The report can only use history that is still saved. Claude Code and Gemini CLI remove chats that have not been used for 30 days by default, so a shorter history does not necessarily mean you did less work.</p>

      <H2 id="cost">Step 3: Understand the cost estimate</H2>
      <Code>{"npx left-on-readme bill"}</Code>
      <p>The bill shows <b>tokens</b>, the small pieces of text AI models read and write, and estimates their cost at public API prices. You can compare agents, projects, models, months and individual chats. It also shows which <b>MCP servers</b>, the add-ons that connect your agent to other tools and data, you used or never touched.</p>
      <p>If you pay a monthly subscription, do not treat this estimate as your actual bill. Check your subscription or provider account for what you really paid. Use the report to find where usage went, then decide whether one or two changes would help:</p>
      <Code>{prompts.cost}</Code>
      <p>For more ways to reduce usage, see <Link className="underline" href="/guides/cut-your-ai-agent-token-bill">how to cut your AI agent&apos;s token bill</Link>.</p>

      <H2 id="rules">Step 4: Finish unanswered questions and save repeated rules</H2>
      <p>The report lists questions from your agent that you left unanswered, each with the command that reopens that chat. Open the ones that still matter, answer them or decide to drop them. The maker says it misses about one real question in four, so check any recently unfinished project yourself too.</p>
      <p>Next, look at what you keep typing. If you often tell your agent to use the same package manager or to explain changes in plain English, save that instruction where the agent reads it automatically.</p>
      <Code>{prompts.rules}</Code>
      <p>Review the proposed edit before approving it. Leave passwords, API keys and customer details out of instruction files.</p>

      <H2 id="keep">Step 5: Decide what to keep and share</H2>
      <p>If you want a fuller review next year, you can ask your agent about keeping chats longer. More saved history also means more private information stored on your computer.</p>
      <Code>{prompts.keep}</Code>
      <p>Left on README can make a picture or a short video for sharing. According to its README, these contain numbers, dates, a label and agent names, and leave out messages, folder names and MCP server names. Use that export rather than a screenshot of a chat if you decide to share your results.</p>

      <H2>Review the apps you built, too</H2>
      <p>After reviewing your habits, pick one app you built and make sure you still understand how it works. <T s="workflou">workflou</T> describes an app&apos;s processes in plain English and points to the related code. You can also ask your coding agent directly:</p>
      <Code>{prompts.app}</Code>
      <p>If the app&apos;s help pages are out of date, update them before the next release. <T s="fumadocs-factory">Fumadocs Factory</T> can propose documentation changes as a pull request, which is a set of changes you review before accepting. If several agents made your laptop slow, <T s="tesser">Tesser</T> can run their dev servers and tests on separate cloud machines.</p>

      <H2>Which tool for what</H2>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm">
        <thead><tr className="border-b border-white/10 text-gray-400"><th className="py-2 pr-4">You want to...</th><th className="py-2 pr-4">Use</th></tr></thead>
        <tbody>{rows.map(([want, use]) => <tr key={want} className="border-b border-white/5"><td className="py-2 pr-4">{want}</td><td className="py-2 pr-4">{use}</td></tr>)}</tbody>
      </table></div>

      {featured.length > 0 && <><H2>Tools in this guide</H2><div className="grid gap-4 sm:grid-cols-2">{featured.map((t) => <ToolCard key={t.slug} tool={t} />)}</div></>}

      <H2>FAQ</H2>
      {faq.map((f) => <div key={f.q}><h3 className="pt-2 text-lg font-semibold text-white">{f.q}</h3><p>{f.a}</p></div>)}

      <H2>Quick recap</H2>
      <ul className="list-disc space-y-1 pl-6"><li>Open a private local report and check which dates it covers.</li><li>Treat the cost as an estimate, and compare it with what you actually paid.</li><li>Answer unfinished questions, save repeated instructions, and share only if you want to.</li></ul>
      <p className="text-sm text-gray-500">Sources: <a className="underline" href="https://github.com/rajsb/left-on-readme">Left on README on GitHub</a>, <a className="underline" href="https://workflou.com">workflou</a>, <a className="underline" href="https://www.fumadocs.dev/docs/cli/factory">Fumadocs Factory documentation</a> and <a className="underline" href="https://tesser.sh">Tesser</a>.</p>
      <p className="text-sm text-gray-500">Related: <Link className="underline" href="/guides/cut-your-ai-agent-token-bill">cut your AI agent&apos;s token bill</Link>, <Link className="underline" href="/guides/switch-ai-coding-agents-without-losing-work">switch AI coding agents without losing work</Link>, <Link className="underline" href="/guides/check-ai-code-before-you-ship">check AI-written code before you ship</Link>, or <Link className="underline" href="/new">the newest AI tools</Link>.</p>
    </article>
  );
}
